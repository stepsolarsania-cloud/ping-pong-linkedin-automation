import type { ProcessingSession, ProcessingStatus } from '../../../shared/types/index.js';
import { getDatabase } from '../database/db.js';
import { generateId, formatTimestamp } from '../utils/helpers.js';

/**
 * Create a new processing session
 */
export function createSession(fileName: string, totalLeads: number, targetCompanyName: string): ProcessingSession {
  const db = getDatabase();
  const id = generateId('session');
  const now = formatTimestamp();

  const stmt = db.prepare(`
    INSERT INTO sessions (
      id, file_name, target_company_name, total_leads, processed_leads, qualified_leads,
      not_qualified_leads, failed_leads, status, started_at, created_at, updated_at
    ) VALUES (?, ?, ?, ?, 0, 0, 0, 0, 'pending', ?, ?, ?)
  `);

  stmt.run(id, fileName, targetCompanyName, totalLeads, now, now, now);

  return {
    id,
    fileName,
    targetCompanyName,
    totalLeads,
    processedLeads: 0,
    qualifiedLeads: 0,
    notQualifiedLeads: 0,
    failedLeads: 0,
    status: 'pending',
    startedAt: now,
  };
}

/**
 * Update session status
 */
export function updateSessionStatus(
  sessionId: string,
  status: ProcessingStatus,
  errorMessage?: string
): void {
  const db = getDatabase();
  const now = formatTimestamp();

  const stmt = db.prepare(`
    UPDATE sessions
    SET
      status = ?,
      error_message = ?,
      completed_at = ?,
      updated_at = ?
    WHERE id = ?
  `);

  stmt.run(
    status,
    errorMessage || null,
    status === 'completed' || status === 'failed' ? now : null,
    now,
    sessionId
  );
}

/**
 * Update session progress
 */
export function updateSessionProgress(
  sessionId: string,
  processed: number,
  qualified: number,
  notQualified: number,
  failed: number
): void {
  const db = getDatabase();

  const stmt = db.prepare(`
    UPDATE sessions
    SET
      processed_leads = ?,
      qualified_leads = ?,
      not_qualified_leads = ?,
      failed_leads = ?,
      updated_at = ?
    WHERE id = ?
  `);

  stmt.run(
    processed,
    qualified,
    notQualified,
    failed,
    formatTimestamp(),
    sessionId
  );
}

/**
 * Increment session counters
 */
export function incrementSessionCounters(
  sessionId: string,
  updates: {
    processed?: number;
    qualified?: number;
    notQualified?: number;
    failed?: number;
  }
): void {
  const db = getDatabase();

  const setClauses: string[] = [];
  const values: (number | string)[] = [];

  if (updates.processed) {
    setClauses.push('processed_leads = processed_leads + ?');
    values.push(updates.processed);
  }
  if (updates.qualified) {
    setClauses.push('qualified_leads = qualified_leads + ?');
    values.push(updates.qualified);
  }
  if (updates.notQualified) {
    setClauses.push('not_qualified_leads = not_qualified_leads + ?');
    values.push(updates.notQualified);
  }
  if (updates.failed) {
    setClauses.push('failed_leads = failed_leads + ?');
    values.push(updates.failed);
  }

  if (setClauses.length === 0) return;

  setClauses.push('updated_at = ?');
  values.push(formatTimestamp());

  values.push(sessionId);

  const query = `UPDATE sessions SET ${setClauses.join(', ')} WHERE id = ?`;
  db.prepare(query).run(...values);
}

/**
 * Get session by ID
 */
export function getSessionById(sessionId: string): ProcessingSession | null {
  const db = getDatabase();

  const row = db
    .prepare(
      `
    SELECT
      id, file_name as fileName, target_company_name as targetCompanyName,
      total_leads as totalLeads, processed_leads as processedLeads,
      qualified_leads as qualifiedLeads, not_qualified_leads as notQualifiedLeads,
      failed_leads as failedLeads, status, started_at as startedAt,
      completed_at as completedAt, error_message as errorMessage
    FROM sessions
    WHERE id = ?
  `
    )
    .get(sessionId) as ProcessingSession | undefined;

  return row || null;
}

/**
 * Get all sessions
 */
export function getAllSessions(limit = 50): ProcessingSession[] {
  const db = getDatabase();

  const rows = db
    .prepare(
      `
    SELECT
      id, file_name as fileName, target_company_name as targetCompanyName,
      total_leads as totalLeads, processed_leads as processedLeads,
      qualified_leads as qualifiedLeads, not_qualified_leads as notQualifiedLeads,
      failed_leads as failedLeads, status, started_at as startedAt,
      completed_at as completedAt, error_message as errorMessage
    FROM sessions
    ORDER BY started_at DESC
    LIMIT ?
  `
    )
    .all(limit) as ProcessingSession[];

  return rows;
}

/**
 * Get active sessions (processing or pending)
 */
export function getActiveSessions(): ProcessingSession[] {
  const db = getDatabase();

  const rows = db
    .prepare(
      `
    SELECT
      id, file_name as fileName, target_company_name as targetCompanyName,
      total_leads as totalLeads, processed_leads as processedLeads,
      qualified_leads as qualifiedLeads, not_qualified_leads as notQualifiedLeads,
      failed_leads as failedLeads, status, started_at as startedAt,
      completed_at as completedAt, error_message as errorMessage
    FROM sessions
    WHERE status IN ('pending', 'processing')
    ORDER BY started_at DESC
  `
    )
    .all() as ProcessingSession[];

  return rows;
}

/**
 * Delete session and all related data
 */
export function deleteSession(sessionId: string): void {
  const db = getDatabase();
  // Cascade delete will handle related leads
  db.prepare('DELETE FROM sessions WHERE id = ?').run(sessionId);
}
