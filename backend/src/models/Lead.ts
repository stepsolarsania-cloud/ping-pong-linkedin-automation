import type { Lead, RawLeadData, QualificationAnalysis, ProcessingStatus, QualificationStatus } from '../../../shared/types/index.js';
import { getDatabase } from '../database/db.js';
import { generateId, formatTimestamp, safeJsonParse } from '../utils/helpers.js';

/**
 * Create a new lead in the database
 */
export function createLead(data: RawLeadData & { sessionId: string }): Lead {
  const db = getDatabase();
  const id = generateId('lead');
  const now = formatTimestamp();

  const stmt = db.prepare(`
    INSERT INTO leads (
      id, session_id, name, location, job_position, company_name, industry,
      years_in_company, company_size, mutual_connections, email, linkedin_url,
      person_status, processing_status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    id,
    data.sessionId,
    data.name,
    data.location,
    data.jobPosition,
    data.companyName,
    data.industry,
    data.yearsInCompany || null,
    data.companySize,
    data.mutualConnections || null,
    data.email || null,
    data.linkedinUrl,
    data.personStatus || null,
    'pending',
    now,
    now
  );

  return {
    id,
    sessionId: data.sessionId,
    ...data,
    processingStatus: 'pending',
    qualificationStatus: 'needs_review',
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Update lead with analysis results
 */
export function updateLeadAnalysis(
  leadId: string,
  analysis: QualificationAnalysis
): void {
  const db = getDatabase();
  const now = formatTimestamp();

  const qualificationStatus: QualificationStatus = analysis.qualified
    ? 'qualified'
    : 'not_qualified';

  const stmt = db.prepare(`
    UPDATE leads
    SET
      analysis_json = ?,
      qualification_status = ?,
      processing_status = 'completed',
      processed_at = ?,
      updated_at = ?
    WHERE id = ?
  `);

  stmt.run(
    JSON.stringify(analysis),
    qualificationStatus,
    now,
    now,
    leadId
  );
}

/**
 * Update lead processing status
 */
export function updateLeadStatus(
  leadId: string,
  status: ProcessingStatus,
  errorMessage?: string
): void {
  const db = getDatabase();

  const stmt = db.prepare(`
    UPDATE leads
    SET processing_status = ?, error_message = ?, updated_at = ?
    WHERE id = ?
  `);

  stmt.run(status, errorMessage || null, formatTimestamp(), leadId);
}

/**
 * Get lead by ID
 */
export function getLeadById(leadId: string): Lead | null {
  const db = getDatabase();

  const row = db
    .prepare(
      `
    SELECT
      id, session_id as sessionId, name, location, job_position as jobPosition,
      company_name as companyName, industry, years_in_company as yearsInCompany,
      company_size as companySize, mutual_connections as mutualConnections,
      email, linkedin_url as linkedinUrl, person_status as personStatus,
      processing_status as processingStatus, qualification_status as qualificationStatus,
      analysis_json as analysisJson, created_at as createdAt, updated_at as updatedAt,
      processed_at as processedAt, error_message as errorMessage
    FROM leads
    WHERE id = ?
  `
    )
    .get(leadId) as Lead & { analysisJson: string | null } | undefined;

  if (!row) return null;

  return {
    ...row,
    analysis: safeJsonParse<QualificationAnalysis>(row.analysisJson, undefined),
  };
}

/**
 * Get all leads for a session
 */
export function getLeadsBySession(sessionId: string): Lead[] {
  const db = getDatabase();

  const rows = db
    .prepare(
      `
    SELECT
      id, session_id as sessionId, name, location, job_position as jobPosition,
      company_name as companyName, industry, years_in_company as yearsInCompany,
      company_size as companySize, mutual_connections as mutualConnections,
      email, linkedin_url as linkedinUrl, person_status as personStatus,
      processing_status as processingStatus, qualification_status as qualificationStatus,
      analysis_json as analysisJson, created_at as createdAt, updated_at as updatedAt,
      processed_at as processedAt, error_message as errorMessage
    FROM leads
    WHERE session_id = ?
    ORDER BY created_at DESC
  `
    )
    .all(sessionId) as (Lead & { analysisJson: string | null })[];

  return rows.map((row) => ({
    ...row,
    analysis: safeJsonParse<QualificationAnalysis>(row.analysisJson, undefined),
  }));
}

/**
 * Get pending leads for a session
 */
export function getPendingLeads(sessionId: string): Lead[] {
  const db = getDatabase();

  const rows = db
    .prepare(
      `
    SELECT
      id, session_id as sessionId, name, location, job_position as jobPosition,
      company_name as companyName, industry, years_in_company as yearsInCompany,
      company_size as companySize, mutual_connections as mutualConnections,
      email, linkedin_url as linkedinUrl, person_status as personStatus,
      processing_status as processingStatus, qualification_status as qualificationStatus,
      analysis_json as analysisJson, created_at as createdAt, updated_at as updatedAt,
      processed_at as processedAt, error_message as errorMessage
    FROM leads
    WHERE session_id = ? AND processing_status = 'pending'
    ORDER BY created_at ASC
  `
    )
    .all(sessionId) as (Lead & { analysisJson: string | null })[];

  return rows.map((row) => ({
    ...row,
    analysis: safeJsonParse<QualificationAnalysis>(row.analysisJson, undefined),
  }));
}

/**
 * Get qualified leads for a session
 */
export function getQualifiedLeads(sessionId: string): Lead[] {
  const db = getDatabase();

  const rows = db
    .prepare(
      `
    SELECT
      id, session_id as sessionId, name, location, job_position as jobPosition,
      company_name as companyName, industry, years_in_company as yearsInCompany,
      company_size as companySize, mutual_connections as mutualConnections,
      email, linkedin_url as linkedinUrl, person_status as personStatus,
      processing_status as processingStatus, qualification_status as qualificationStatus,
      analysis_json as analysisJson, created_at as createdAt, updated_at as updatedAt,
      processed_at as processedAt, error_message as errorMessage
    FROM leads
    WHERE session_id = ? AND qualification_status = 'qualified'
    ORDER BY JSON_EXTRACT(analysis_json, '$.leadScore') DESC
  `
    )
    .all(sessionId) as (Lead & { analysisJson: string | null })[];

  return rows.map((row) => ({
    ...row,
    analysis: safeJsonParse<QualificationAnalysis>(row.analysisJson, undefined),
  }));
}

/**
 * Delete all leads for a session
 */
export function deleteLeadsBySession(sessionId: string): void {
  const db = getDatabase();
  db.prepare('DELETE FROM leads WHERE session_id = ?').run(sessionId);
}

/**
 * Get lead count by status
 */
export function getLeadCountByStatus(sessionId: string): {
  total: number;
  pending: number;
  processing: number;
  completed: number;
  failed: number;
  qualified: number;
  notQualified: number;
} {
  const db = getDatabase();

  const result = db
    .prepare(
      `
    SELECT
      COUNT(*) as total,
      SUM(CASE WHEN processing_status = 'pending' THEN 1 ELSE 0 END) as pending,
      SUM(CASE WHEN processing_status = 'processing' THEN 1 ELSE 0 END) as processing,
      SUM(CASE WHEN processing_status = 'completed' THEN 1 ELSE 0 END) as completed,
      SUM(CASE WHEN processing_status = 'failed' THEN 1 ELSE 0 END) as failed,
      SUM(CASE WHEN qualification_status = 'qualified' THEN 1 ELSE 0 END) as qualified,
      SUM(CASE WHEN qualification_status = 'not_qualified' THEN 1 ELSE 0 END) as notQualified
    FROM leads
    WHERE session_id = ?
  `
    )
    .get(sessionId) as {
    total: number;
    pending: number;
    processing: number;
    completed: number;
    failed: number;
    qualified: number;
    notQualified: number;
  };

  return result;
}
