import { Request, Response } from 'express';
import { writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { log } from '../utils/logger.js';
import type { ApiResponse } from '../../../shared/types/index.js';
import { config } from '../config/index.js';

/**
 * Save Gemini API key to .env file
 */
export async function saveAnthropicKey(req: Request, res: Response): Promise<void> {
  try {
    const { apiKey } = req.body;

    if (!apiKey || apiKey.length < 20) {
      res.status(400).json({
        success: false,
        error: 'Invalid API key format',
      } as ApiResponse);
      return;
    }

    // Update .env file
    const envPath = join(process.cwd(), '.env');
    let envContent = '';

    try {
      const { readFileSync } = await import('fs');
      envContent = readFileSync(envPath, 'utf-8');
    } catch (error) {
      // .env doesn't exist, will create new one
    }

    // Replace or add Gemini key
    if (envContent.includes('GEMINI_API_KEY=')) {
      envContent = envContent.replace(
        /GEMINI_API_KEY=.*/,
        `GEMINI_API_KEY=${apiKey}`
      );
    } else {
      envContent = `GEMINI_API_KEY=${apiKey}\n` + envContent;
    }

    writeFileSync(envPath, envContent);

    // Update in-memory config
    process.env.GEMINI_API_KEY = apiKey;

    log.info('Gemini API key updated');

    res.json({
      success: true,
      message: 'API key saved successfully',
    } as ApiResponse);
  } catch (error) {
    log.error('Failed to save Gemini key:', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}

/**
 * Save Google Service Account JSON
 */
export async function saveServiceAccount(req: Request, res: Response): Promise<void> {
  try {
    const serviceAccountData = req.body;

    // Validate service account JSON
    if (!serviceAccountData.client_email || !serviceAccountData.private_key) {
      res.status(400).json({
        success: false,
        error: 'Invalid service account JSON',
      } as ApiResponse);
      return;
    }

    // Ensure config directory exists
    const configDir = join(process.cwd(), 'backend', 'config');
    if (!existsSync(configDir)) {
      mkdirSync(configDir, { recursive: true });
    }

    // Save service account file
    const serviceAccountPath = join(configDir, 'service-account.json');
    writeFileSync(serviceAccountPath, JSON.stringify(serviceAccountData, null, 2));

    log.info('Service account saved:', serviceAccountData.client_email);

    res.json({
      success: true,
      message: 'Service account saved successfully',
      data: {
        email: serviceAccountData.client_email,
      },
    } as ApiResponse);
  } catch (error) {
    log.error('Failed to save service account:', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}

/**
 * Test the complete configuration
 */
export async function testConfiguration(req: Request, res: Response): Promise<void> {
  try {
    const results = {
      anthropic: false,
      serviceAccount: false,
      googleSheets: false,
    };

    const errors: string[] = [];

    // Test Gemini API
    try {
      const { testGeminiConnection } = await import('../services/geminiService.js');
      results.anthropic = await testGeminiConnection();
      if (!results.anthropic) {
        errors.push('Gemini API key invalid or connection failed');
      }
    } catch (error) {
      errors.push(`Gemini test failed: ${(error as Error).message}`);
    }

    // Test Service Account file exists
    const serviceAccountPath = join(process.cwd(), 'backend', 'config', 'service-account.json');
    results.serviceAccount = existsSync(serviceAccountPath);
    if (!results.serviceAccount) {
      errors.push('Service account file not found');
    }

    // Test Google Sheets access
    if (results.serviceAccount && config.google.spreadsheetId) {
      try {
        const { google } = await import('googleapis');
        const { JWT } = await import('google-auth-library');
        const { readFileSync } = await import('fs');

        const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'));
        const auth = new JWT({
          email: serviceAccount.client_email,
          key: serviceAccount.private_key,
          scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const sheets = google.sheets({ version: 'v4', auth });
        await sheets.spreadsheets.get({
          spreadsheetId: config.google.spreadsheetId,
        });

        results.googleSheets = true;
      } catch (error) {
        errors.push(`Google Sheets access failed: ${(error as Error).message}`);
      }
    } else {
      errors.push('Cannot test Google Sheets without service account or spreadsheet ID');
    }

    const allPassed = results.anthropic && results.serviceAccount && results.googleSheets;

    if (allPassed) {
      res.json({
        success: true,
        message: 'All configuration tests passed',
        data: results,
      } as ApiResponse);
    } else {
      res.status(400).json({
        success: false,
        error: errors.join('; '),
        data: results,
      } as ApiResponse);
    }
  } catch (error) {
    log.error('Configuration test failed:', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}
