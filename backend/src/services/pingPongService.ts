import type { Lead, PingPongContext, LeadClassification } from '../../../shared/types/index.js';
import { getDatabase } from '../database/db.js';
import { generateId } from '../utils/helpers.js';
import { log } from '../utils/logger.js';

/**
 * Ping-Pong relationship data
 */
export interface PingPongRelationship {
  id: string;
  sourceLeadId: string;
  targetLeadId: string;
  relationshipType: 'ping' | 'pong';
  connectionStrength?: number;
  sharedConnections?: string[];
  networkDepth: number;
  createdAt: string;
}

/**
 * Store a Ping-Pong relationship
 */
export async function storePingPongRelationship(
  relationship: Omit<PingPongRelationship, 'id' | 'createdAt'>
): Promise<string> {
  const db = getDatabase();
  const id = generateId('pp');

  const stmt = db.prepare(`
    INSERT INTO ping_pong_relationships (
      id, source_lead_id, target_lead_id, relationship_type,
      connection_strength, shared_connections, network_depth
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    id,
    relationship.sourceLeadId,
    relationship.targetLeadId,
    relationship.relationshipType,
    relationship.connectionStrength || null,
    relationship.sharedConnections ? JSON.stringify(relationship.sharedConnections) : null,
    relationship.networkDepth
  );

  log.debug(`Stored Ping-Pong relationship: ${id}`);

  return id;
}

/**
 * Build Ping-Pong context for a lead
 */
export async function buildPingPongContext(
  lead: Lead,
  existingLeads: Lead[]
): Promise<PingPongContext> {
  // Find potential connections based on mutual connections or company
  const connections = existingLeads.filter((existing) => {
    if (existing.id === lead.id) return false;

    // Check if same company
    if (existing.companyName.toLowerCase() === lead.companyName.toLowerCase()) {
      return true;
    }

    // Check for mutual connections (if available)
    if (lead.mutualConnections && existing.mutualConnections) {
      return true;
    }

    return false;
  });

  if (connections.length === 0) {
    return {
      networkDepth: 0,
    };
  }

  // Find the best connection (highest qualified)
  const bestConnection = connections
    .filter((c) => c.analysis && c.qualified === true)
    .sort((a, b) => (b.analysis?.leadScore || 0) - (a.analysis?.leadScore || 0))[0];

  if (bestConnection && bestConnection.analysis) {
    // Determine relationship type
    const relationshipType: 'ping' | 'pong' =
      bestConnection.analysis.classification === 'ping' ? 'pong' : 'ping';

    // Calculate connection strength (0-1)
    const connectionStrength = calculateConnectionStrength(lead, bestConnection);

    // Get shared connections
    const sharedConnections = extractSharedConnections(lead, bestConnection);

    // Calculate network depth
    const networkDepth = await getNetworkDepth(bestConnection.id) + 1;

    return {
      sourceLead: bestConnection,
      relationshipType,
      connectionStrength,
      sharedConnections,
      networkDepth,
    };
  }

  return {
    networkDepth: 0,
  };
}

/**
 * Calculate connection strength between two leads
 */
function calculateConnectionStrength(lead1: Lead, lead2: Lead): number {
  let strength = 0;

  // Same company (highest weight)
  if (lead1.companyName.toLowerCase() === lead2.companyName.toLowerCase()) {
    strength += 0.5;
  }

  // Same industry
  if (lead1.industry.toLowerCase() === lead2.industry.toLowerCase()) {
    strength += 0.2;
  }

  // Same location (city/region)
  const location1 = lead1.location.split(',')[0].trim().toLowerCase();
  const location2 = lead2.location.split(',')[0].trim().toLowerCase();
  if (location1 === location2) {
    strength += 0.15;
  }

  // Mutual connections
  if (lead1.mutualConnections && lead2.mutualConnections) {
    strength += 0.15;
  }

  return Math.min(strength, 1.0);
}

/**
 * Extract shared connections (simplified - would need LinkedIn API in production)
 */
function extractSharedConnections(lead1: Lead, lead2: Lead): string[] {
  // In a real implementation, this would parse mutual connections
  // For now, return empty array as LinkedIn export may not include names
  return [];
}

/**
 * Get network depth for a lead
 */
async function getNetworkDepth(leadId: string): Promise<number> {
  const db = getDatabase();

  const result = db
    .prepare(
      `
    SELECT MAX(network_depth) as max_depth
    FROM ping_pong_relationships
    WHERE target_lead_id = ?
  `
    )
    .get(leadId) as { max_depth: number | null };

  return result.max_depth || 0;
}

/**
 * Get all relationships for a lead
 */
export async function getLeadRelationships(leadId: string): Promise<PingPongRelationship[]> {
  const db = getDatabase();

  const rows = db
    .prepare(
      `
    SELECT
      id, source_lead_id as sourceLeadId, target_lead_id as targetLeadId,
      relationship_type as relationshipType, connection_strength as connectionStrength,
      shared_connections as sharedConnections, network_depth as networkDepth,
      created_at as createdAt
    FROM ping_pong_relationships
    WHERE source_lead_id = ? OR target_lead_id = ?
  `
    )
    .all(leadId, leadId) as PingPongRelationship[];

  return rows.map((row) => ({
    ...row,
    sharedConnections: row.sharedConnections
      ? JSON.parse(row.sharedConnections as unknown as string)
      : undefined,
  }));
}

/**
 * Determine if a lead should be classified as Ping or Pong
 */
export function determinePingPongClassification(
  lead: Lead,
  context?: PingPongContext
): LeadClassification {
  if (!lead.analysis) {
    return 'neutral';
  }

  const { leadScore, iamRelevanceScore, decisionMakerScore } = lead.analysis;

  // High-value decision maker in ideal industry = Ping
  if (
    leadScore >= 75 &&
    iamRelevanceScore >= 70 &&
    decisionMakerScore >= 75
  ) {
    return 'ping';
  }

  // Connected to a Ping and has decent scores = Pong
  if (
    context?.sourceLead &&
    context.sourceLead.analysis?.classification === 'ping' &&
    leadScore >= 60
  ) {
    return 'pong';
  }

  // Has connections but lower scores = Pong
  if (leadScore >= 60 && (context?.networkDepth || 0) > 0) {
    return 'pong';
  }

  return 'neutral';
}

/**
 * Get Ping-Pong network statistics
 */
export async function getNetworkStatistics(sessionId: string): Promise<{
  totalPings: number;
  totalPongs: number;
  averageNetworkDepth: number;
  maxNetworkDepth: number;
  strongestConnections: Array<{
    sourceName: string;
    targetName: string;
    strength: number;
  }>;
}> {
  const db = getDatabase();

  // Count Pings and Pongs
  const counts = db
    .prepare(
      `
    SELECT
      SUM(CASE WHEN JSON_EXTRACT(analysis_json, '$.classification') = 'ping' THEN 1 ELSE 0 END) as totalPings,
      SUM(CASE WHEN JSON_EXTRACT(analysis_json, '$.classification') = 'pong' THEN 1 ELSE 0 END) as totalPongs
    FROM leads
    WHERE session_id = ? AND analysis_json IS NOT NULL
  `
    )
    .get(sessionId) as { totalPings: number; totalPongs: number };

  // Network depth statistics
  const depthStats = db
    .prepare(
      `
    SELECT
      AVG(network_depth) as avgDepth,
      MAX(network_depth) as maxDepth
    FROM ping_pong_relationships
    WHERE source_lead_id IN (SELECT id FROM leads WHERE session_id = ?)
  `
    )
    .get(sessionId) as { avgDepth: number; maxDepth: number };

  return {
    totalPings: counts.totalPings || 0,
    totalPongs: counts.totalPongs || 0,
    averageNetworkDepth: depthStats.avgDepth || 0,
    maxNetworkDepth: depthStats.maxDepth || 0,
    strongestConnections: [],
  };
}
