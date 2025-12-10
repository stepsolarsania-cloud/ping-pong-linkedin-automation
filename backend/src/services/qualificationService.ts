import type { Lead, RawLeadData } from '../../../shared/types/index.js';
import { qualifyLead } from './geminiService.js';
import { buildPingPongContext, determinePingPongClassification, storePingPongRelationship } from './pingPongService.js';
import {
  createLead,
  updateLeadAnalysis,
  updateLeadStatus,
  getPendingLeads,
  getLeadsBySession,
  getQualifiedLeads,
} from '../models/Lead.js';
import {
  updateSessionStatus,
  incrementSessionCounters,
  getSessionById,
} from '../models/Session.js';
import { log } from '../utils/logger.js';
import { delay } from '../utils/helpers.js';
import { exportLeadsWithServiceAccount } from './googleSheetsService.js';

/**
 * Process a single lead through qualification pipeline
 */
export async function processLead(
  leadId: string,
  existingLeads: Lead[]
): Promise<void> {
  try {
    const { getLeadById } = await import('../models/Lead.js');
    const lead = getLeadById(leadId);

    if (!lead) {
      throw new Error(`Lead not found: ${leadId}`);
    }

    // Get session to determine target company
    const session = getSessionById(lead.sessionId);
    if (!session) {
      throw new Error(`Session not found: ${lead.sessionId}`);
    }

    const targetCompanyName = session.targetCompanyName;

    log.info(`Processing lead for ${targetCompanyName}: ${lead.name} at ${lead.companyName}`, {
      leadId,
      sessionId: lead.sessionId,
      targetCompany: targetCompanyName
    });

    // Update status to processing
    updateLeadStatus(leadId, 'processing');

    // Build Ping-Pong context
    const pingPongContext = await buildPingPongContext(lead, existingLeads);

    // Qualify lead using Claude AI with company-specific targeting
    const analysis = await qualifyLead(lead, targetCompanyName, pingPongContext);

    // Override classification based on Ping-Pong logic
    const finalClassification = determinePingPongClassification(
      { ...lead, analysis },
      pingPongContext
    );

    analysis.classification = finalClassification;

    // Store analysis
    updateLeadAnalysis(leadId, analysis);

    // Store Ping-Pong relationship if applicable
    if (pingPongContext.sourceLead && pingPongContext.relationshipType) {
      await storePingPongRelationship({
        sourceLeadId: pingPongContext.sourceLead.id,
        targetLeadId: leadId,
        relationshipType: pingPongContext.relationshipType,
        connectionStrength: pingPongContext.connectionStrength,
        sharedConnections: pingPongContext.sharedConnections,
        networkDepth: pingPongContext.networkDepth || 0,
      });
    }

    // Update session counters
    incrementSessionCounters(lead.sessionId, {
      processed: 1,
      [analysis.qualified ? 'qualified' : 'notQualified']: 1,
    });

    log.info(`Lead processed successfully: ${lead.name}`, {
      leadId,
      qualified: analysis.qualified,
      score: analysis.leadScore,
    });
  } catch (error) {
    log.error(`Failed to process lead: ${leadId}`, error);

    // Update lead status to failed
    const { getLeadById } = await import('../models/Lead.js');
    const lead = getLeadById(leadId);

    if (lead) {
      updateLeadStatus(leadId, 'failed', (error as Error).message);

      // Increment failed counter
      incrementSessionCounters(lead.sessionId, {
        failed: 1,
        processed: 1,
      });
    }

    throw error;
  }
}

/**
 * Process all pending leads for a session
 */
export async function processSession(sessionId: string): Promise<void> {
  log.info(`Starting session processing: ${sessionId}`);

  try {
    // Update session status
    updateSessionStatus(sessionId, 'processing');

    // Get all existing leads (for Ping-Pong context)
    const allLeads = getLeadsBySession(sessionId);
    const completedLeads = allLeads.filter(
      (l) => l.processingStatus === 'completed'
    );

    // Get pending leads
    const pendingLeads = getPendingLeads(sessionId);

    if (pendingLeads.length === 0) {
      log.info(`No pending leads for session: ${sessionId}`);
      updateSessionStatus(sessionId, 'completed');
      return;
    }

    log.info(`Processing ${pendingLeads.length} leads for session: ${sessionId}`);

    // Process leads sequentially to build Ping-Pong context
    for (let i = 0; i < pendingLeads.length; i++) {
      const lead = pendingLeads[i];

      try {
        // Build context from completed leads plus already processed in this batch
        const contextLeads = [
          ...completedLeads,
          ...pendingLeads.slice(0, i).filter(
            (l) => l.processingStatus === 'completed'
          ),
        ];

        await processLead(lead.id, contextLeads);

        // Small delay to avoid overwhelming the API
        await delay(100);
      } catch (error) {
        log.error(`Error processing lead ${lead.id}, continuing with next`, error);
        // Continue processing other leads
      }
    }

    // Check if all leads are processed
    const session = getSessionById(sessionId);
    if (session && session.processedLeads >= session.totalLeads) {
      updateSessionStatus(sessionId, 'completed');
      log.info(`Session completed: ${sessionId}`);

      // Auto-export to Google Sheets using Service Account (FREE!)
      try {
        const qualifiedLeads = getQualifiedLeads(sessionId);
        if (qualifiedLeads.length > 0) {
          log.info(`Auto-exporting ${qualifiedLeads.length} qualified leads to Google Sheets...`);
          await exportLeadsWithServiceAccount(qualifiedLeads, session.targetCompanyName);
        }
      } catch (error) {
        log.error('Failed to auto-export to sheets:', error);
        // Don't fail the session if export fails
      }
    }
  } catch (error) {
    log.error(`Session processing failed: ${sessionId}`, error);
    updateSessionStatus(sessionId, 'failed', (error as Error).message);
    throw error;
  }
}

/**
 * Import leads from file and create session
 */
export async function importLeadsFromFile(
  filePath: string,
  fileName: string,
  leads: RawLeadData[],
  targetCompanyName: string
): Promise<string> {
  const { createSession } = await import('../models/Session.js');

  log.info(`Importing ${leads.length} leads from file: ${fileName} for company: ${targetCompanyName}`);

  try {
    // Create session
    const session = createSession(fileName, leads.length, targetCompanyName);

    log.info(`Created session: ${session.id}`, { sessionId: session.id, targetCompanyName });

    // Create lead records
    for (const rawLead of leads) {
      createLead({
        ...rawLead,
        sessionId: session.id,
      });
    }

    log.info(`Successfully imported ${leads.length} leads`, {
      sessionId: session.id,
      targetCompanyName,
    });

    return session.id;
  } catch (error) {
    log.error('Failed to import leads', error);
    throw new Error(`Import failed: ${(error as Error).message}`);
  }
}

/**
 * Get session progress
 */
export function getSessionProgress(sessionId: string): {
  session: ReturnType<typeof getSessionById>;
  progress: number;
  estimatedTimeRemaining?: number;
} {
  const session = getSessionById(sessionId);

  if (!session) {
    throw new Error(`Session not found: ${sessionId}`);
  }

  const progress =
    session.totalLeads > 0
      ? (session.processedLeads / session.totalLeads) * 100
      : 0;

  // Estimate time remaining (rough estimate: ~3 seconds per lead)
  const remainingLeads = session.totalLeads - session.processedLeads;
  const estimatedTimeRemaining =
    session.status === 'processing' ? remainingLeads * 3 : undefined;

  return {
    session,
    progress,
    estimatedTimeRemaining,
  };
}

/**
 * Resume a failed or interrupted session
 */
export async function resumeSession(sessionId: string): Promise<void> {
  const session = getSessionById(sessionId);

  if (!session) {
    throw new Error(`Session not found: ${sessionId}`);
  }

  if (session.status === 'completed') {
    throw new Error('Session already completed');
  }

  log.info(`Resuming session: ${sessionId}`);

  // Reset status and continue processing
  updateSessionStatus(sessionId, 'processing');
  await processSession(sessionId);
}
