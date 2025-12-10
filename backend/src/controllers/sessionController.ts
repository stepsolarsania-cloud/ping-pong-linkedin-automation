import { Request, Response } from 'express';
import {
  getSessionById,
  getAllSessions,
  getActiveSessions,
} from '../models/Session.js';
import { getLeadsBySession, getQualifiedLeads } from '../models/Lead.js';
import { getSessionProgress, resumeSession } from '../services/qualificationService.js';
import { getNetworkStatistics } from '../services/pingPongService.js';
import { log } from '../utils/logger.js';
import type { ApiResponse, ProcessingStatusResponse } from '../../../shared/types/index.js';

/**
 * Get session status and progress
 */
export async function getSessionStatus(req: Request, res: Response): Promise<void> {
  try {
    const { sessionId } = req.params;

    const { session, progress, estimatedTimeRemaining } = getSessionProgress(sessionId);

    if (!session) {
      res.status(404).json({
        success: false,
        error: 'Session not found',
      } as ApiResponse);
      return;
    }

    // Get current processing lead if in progress
    const leads = getLeadsBySession(sessionId);
    const currentLead = leads.find((l) => l.processingStatus === 'processing');

    res.json({
      success: true,
      data: {
        session,
        progress,
        currentLead: currentLead
          ? {
              name: currentLead.name,
              company: currentLead.companyName,
              position: session.processedLeads + 1,
            }
          : undefined,
        estimatedTimeRemaining,
      } as ProcessingStatusResponse,
    } as ApiResponse<ProcessingStatusResponse>);
  } catch (error) {
    log.error('Get session status failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}

/**
 * Get all sessions
 */
export async function getSessions(req: Request, res: Response): Promise<void> {
  try {
    const limit = parseInt(req.query.limit as string) || 50;
    const sessions = getAllSessions(limit);

    res.json({
      success: true,
      data: sessions,
    } as ApiResponse);
  } catch (error) {
    log.error('Get sessions failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}

/**
 * Get active sessions
 */
export async function getActiveSessionsList(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const sessions = getActiveSessions();

    res.json({
      success: true,
      data: sessions,
    } as ApiResponse);
  } catch (error) {
    log.error('Get active sessions failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}

/**
 * Get leads for a session
 */
export async function getSessionLeads(req: Request, res: Response): Promise<void> {
  try {
    const { sessionId } = req.params;
    const { qualified } = req.query;

    const leads =
      qualified === 'true'
        ? getQualifiedLeads(sessionId)
        : getLeadsBySession(sessionId);

    res.json({
      success: true,
      data: {
        leads,
        total: leads.length,
      },
    } as ApiResponse);
  } catch (error) {
    log.error('Get session leads failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}

/**
 * Get session analytics
 */
export async function getSessionAnalytics(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { sessionId } = req.params;

    const session = getSessionById(sessionId);
    if (!session) {
      res.status(404).json({
        success: false,
        error: 'Session not found',
      } as ApiResponse);
      return;
    }

    const leads = getLeadsBySession(sessionId);
    const networkStats = await getNetworkStatistics(sessionId);

    // Calculate analytics
    const qualifiedLeads = leads.filter((l) => l.qualificationStatus === 'qualified');
    const averageScore =
      qualifiedLeads.reduce((sum, l) => sum + (l.analysis?.leadScore || 0), 0) /
      (qualifiedLeads.length || 1);

    const industryDist = leads.reduce(
      (acc, l) => {
        acc[l.industry] = (acc[l.industry] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    const classificationDist = leads.reduce(
      (acc, l) => {
        const classification = l.analysis?.classification || 'unknown';
        acc[classification] = (acc[classification] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    const priorityDist = leads.reduce(
      (acc, l) => {
        const priority = l.analysis?.priorityLevel || 'unknown';
        acc[priority] = (acc[priority] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    res.json({
      success: true,
      data: {
        totalLeads: session.totalLeads,
        qualifiedLeads: session.qualifiedLeads,
        qualificationRate: (session.qualifiedLeads / session.totalLeads) * 100,
        averageLeadScore: averageScore,
        industryDistribution: industryDist,
        classificationDistribution: classificationDist,
        priorityDistribution: priorityDist,
        networkStatistics: networkStats,
      },
    } as ApiResponse);
  } catch (error) {
    log.error('Get session analytics failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}

/**
 * Resume a session
 */
export async function handleResumeSession(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { sessionId } = req.params;

    await resumeSession(sessionId);

    res.json({
      success: true,
      message: 'Session resumed successfully',
    } as ApiResponse);
  } catch (error) {
    log.error('Resume session failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}
