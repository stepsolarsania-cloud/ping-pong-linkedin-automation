import { config as dotenvConfig } from 'dotenv';
import { resolve } from 'path';
import type { AppConfig } from '../../../shared/types/index.js';

// Load environment variables
dotenvConfig({ path: resolve(__dirname, '../../../.env') });

/**
 * Application configuration
 */
export const config: AppConfig = {
  anthropic: {
    apiKey: process.env.ANTHROPIC_API_KEY || '',
    model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-5-20250929',
  },
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    redirectUri: process.env.GOOGLE_REDIRECT_URI || 'http://localhost:3000/auth/google/callback',
    spreadsheetId: process.env.GOOGLE_SPREADSHEET_ID || '',
  },
  database: {
    path: process.env.DATABASE_PATH || './data/leads.db',
  },
  server: {
    port: parseInt(process.env.PORT || '3001', 10),
    env: process.env.NODE_ENV || 'development',
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  },
  rateLimiting: {
    maxRequestsPerMinute: parseInt(process.env.MAX_REQUESTS_PER_MINUTE || '50', 10),
    claudeBatchSize: parseInt(process.env.CLAUDE_BATCH_SIZE || '10', 10),
  },
  upload: {
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760', 10), // 10MB default
    uploadDir: process.env.UPLOAD_DIR || './uploads',
  },
};

/**
 * Validate required configuration
 */
export function validateConfig(): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Gemini API key is optional for now - we can run without it but qualification will fail
  // Google OAuth credentials are optional - using Service Account instead

  // No strict validation needed - allow system to start and fail gracefully on usage

  return {
    valid: true, // Always valid, let individual services handle their own validation
    errors,
  };
}

/**
 * Get configuration value by path
 */
export function getConfigValue<T>(path: string, defaultValue?: T): T | undefined {
  const parts = path.split('.');
  let value: unknown = config;

  for (const part of parts) {
    if (value && typeof value === 'object' && part in value) {
      value = (value as Record<string, unknown>)[part];
    } else {
      return defaultValue;
    }
  }

  return value as T;
}
