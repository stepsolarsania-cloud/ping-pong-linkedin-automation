import { Request, Response } from 'express';
import {
  createOAuth2Client,
  getAuthorizationUrl,
  getTokensFromCode,
  exportToSheets,
  initializeAllSheets,
} from '../services/googleSheetsService.js';
import { getQualifiedLeads, getLeadsBySession } from '../models/Lead.js';
import { log } from '../utils/logger.js';
import { config } from '../config/index.js';
import type { ApiResponse, SheetsExportConfig, SheetsExportResult } from '../../../shared/types/index.js';

// Store OAuth tokens in memory (in production, use secure storage)
const tokenStore = new Map<string, { access_token: string; refresh_token?: string }>();

/**
 * Get Google OAuth authorization URL
 */
export async function getGoogleAuthUrl(req: Request, res: Response): Promise<void> {
  try {
    const oauth2Client = createOAuth2Client();
    const authUrl = getAuthorizationUrl(oauth2Client);

    res.json({
      success: true,
      data: { authUrl },
    } as ApiResponse);
  } catch (error) {
    log.error('Get auth URL failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}

/**
 * Handle OAuth callback
 */
export async function handleGoogleCallback(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { code } = req.query;

    if (!code || typeof code !== 'string') {
      res.status(400).json({
        success: false,
        error: 'Authorization code is required',
      } as ApiResponse);
      return;
    }

    const oauth2Client = createOAuth2Client();
    const tokens = await getTokensFromCode(oauth2Client, code);

    // Store tokens (use user ID in production)
    const userId = 'default'; // In production, get from session/JWT
    tokenStore.set(userId, {
      access_token: tokens.access_token!,
      refresh_token: tokens.refresh_token,
    });

    res.json({
      success: true,
      message: 'Google Sheets connected successfully',
      data: { authenticated: true },
    } as ApiResponse);
  } catch (error) {
    log.error('Google callback failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}

/**
 * Check if user is authenticated with Google
 */
export async function checkGoogleAuth(req: Request, res: Response): Promise<void> {
  try {
    const userId = 'default'; // In production, get from session/JWT
    const tokens = tokenStore.get(userId);

    res.json({
      success: true,
      data: { authenticated: !!tokens },
    } as ApiResponse);
  } catch (error) {
    log.error('Check auth failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}

/**
 * Initialize all company sheets with headers
 */
export async function handleInitializeSheets(
  req: Request,
  res: Response
): Promise<void> {
  try {
    // Get OAuth client with stored tokens
    const userId = 'default'; // In production, get from session/JWT
    const tokens = tokenStore.get(userId);

    if (!tokens) {
      res.status(401).json({
        success: false,
        error: 'Not authenticated with Google Sheets',
      } as ApiResponse);
      return;
    }

    const oauth2Client = createOAuth2Client();
    oauth2Client.setCredentials(tokens);

    // Use configured spreadsheet ID
    const spreadsheetId = config.google.spreadsheetId;
    if (!spreadsheetId) {
      res.status(400).json({
        success: false,
        error: 'No spreadsheet ID configured',
      } as ApiResponse);
      return;
    }

    // Initialize all sheets
    await initializeAllSheets(oauth2Client, spreadsheetId);

    res.json({
      success: true,
      message: 'Successfully initialized all company sheets with headers',
    } as ApiResponse);
  } catch (error) {
    log.error('Initialize sheets failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}

/**
 * Export leads to Google Sheets
 */
export async function handleExportToSheets(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { sessionId } = req.params;
    const exportConfig: SheetsExportConfig = req.body;

    // Get OAuth client with stored tokens
    const userId = 'default'; // In production, get from session/JWT
    const tokens = tokenStore.get(userId);

    if (!tokens) {
      res.status(401).json({
        success: false,
        error: 'Not authenticated with Google Sheets',
      } as ApiResponse);
      return;
    }

    const oauth2Client = createOAuth2Client();
    oauth2Client.setCredentials(tokens);

    // Get leads to export
    const leads = exportConfig.includeNotQualified
      ? getLeadsBySession(sessionId)
      : getQualifiedLeads(sessionId);

    if (leads.length === 0) {
      res.status(400).json({
        success: false,
        error: 'No leads to export',
      } as ApiResponse);
      return;
    }

    // Use configured spreadsheet ID if not provided in request
    if (!exportConfig.spreadsheetId && config.google.spreadsheetId) {
      exportConfig.spreadsheetId = config.google.spreadsheetId;
      exportConfig.createNew = false;
    }

    // Export to Google Sheets
    const result = await exportToSheets(oauth2Client, leads, exportConfig);

    res.json({
      success: true,
      data: result,
      message: `Successfully exported ${result.leadsExported} leads to Google Sheets`,
    } as ApiResponse<SheetsExportResult>);
  } catch (error) {
    log.error('Export to sheets failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}
