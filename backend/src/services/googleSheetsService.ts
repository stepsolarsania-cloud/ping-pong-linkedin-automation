import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';
import { JWT } from 'google-auth-library';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';
import type { Lead, SheetsExportConfig, SheetsExportResult } from '../../../shared/types/index.js';
import { config } from '../config/index.js';
import { log } from '../utils/logger.js';
import { formatTimestamp } from '../utils/helpers.js';
import { getGoogleSheetsName } from '../config/companyProfiles.js';

const sheets = google.sheets('v4');

/**
 * Create Service Account client (FREE - no OAuth needed!)
 */
function createServiceAccountClient(): JWT | null {
  const serviceAccountPath = join(process.cwd(), 'backend', 'config', 'service-account.json');

  if (!existsSync(serviceAccountPath)) {
    log.warn('Service account file not found at:', serviceAccountPath);
    return null;
  }

  try {
    const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'));

    const client = new JWT({
      email: serviceAccount.client_email,
      key: serviceAccount.private_key,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    log.info('Service account client created successfully');
    return client;
  } catch (error) {
    log.error('Failed to create service account client:', error);
    return null;
  }
}

/**
 * Create OAuth2 client
 */
export function createOAuth2Client(): OAuth2Client {
  return new google.auth.OAuth2(
    config.google.clientId,
    config.google.clientSecret,
    config.google.redirectUri
  );
}

/**
 * Get authorization URL
 */
export function getAuthorizationUrl(oauth2Client: OAuth2Client): string {
  const scopes = [
    'https://www.googleapis.com/auth/spreadsheets',
    'https://www.googleapis.com/auth/drive.file',
  ];

  return oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
    prompt: 'consent',
  });
}

/**
 * Exchange authorization code for tokens
 */
export async function getTokensFromCode(
  oauth2Client: OAuth2Client,
  code: string
): Promise<{ access_token?: string | null; refresh_token?: string | null }> {
  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);
  return tokens;
}

/**
 * Create a new spreadsheet with company-specific sheets
 */
async function createSpreadsheet(
  auth: OAuth2Client,
  title: string,
  companyNames: string[]
): Promise<{ spreadsheetId: string; spreadsheetUrl: string }> {
  const sheetConfigs = companyNames.map((companyName) => ({
    properties: {
      title: companyName,
    },
  }));

  const response = await sheets.spreadsheets.create({
    auth,
    requestBody: {
      properties: {
        title,
      },
      sheets: sheetConfigs,
    },
  });

  const spreadsheetId = response.data.spreadsheetId!;
  const spreadsheetUrl = response.data.spreadsheetUrl!;

  log.info(`Created spreadsheet: ${spreadsheetId} with ${companyNames.length} company sheets`);

  return { spreadsheetId, spreadsheetUrl };
}

/**
 * Export leads using Service Account (FREE METHOD!)
 */
export async function exportLeadsWithServiceAccount(
  leads: Lead[],
  targetCompanyName: string
): Promise<boolean> {
  const auth = createServiceAccountClient();

  if (!auth) {
    log.error('Service account not configured. Please add service-account.json to backend/config/');
    return false;
  }

  const spreadsheetId = config.google.spreadsheetId;
  if (!spreadsheetId) {
    log.error('No spreadsheet ID configured in .env');
    return false;
  }

  try {
    const exportConfig: SheetsExportConfig = {
      spreadsheetId,
      targetCompanyName,
      createNew: false,
      includeNotQualified: false,
      includeAnalytics: false,
    };

    await exportToSheets(auth, leads, exportConfig);
    log.info(`Successfully exported ${leads.length} leads for ${targetCompanyName}`);
    return true;
  } catch (error) {
    log.error('Failed to export with service account:', error);
    return false;
  }
}

/**
 * Initialize all company sheets with headers
 */
export async function initializeAllSheets(
  auth: OAuth2Client | JWT,
  spreadsheetId: string
): Promise<void> {
  const companyNames = ['TrustAxis', 'AdvancedMechanix', 'Optischedulerai'];

  log.info(`Initializing ${companyNames.length} company sheets with headers`);

  for (const companyName of companyNames) {
    try {
      await getOrCreateCompanySheet(auth, spreadsheetId, companyName);
      log.info(`Successfully initialized sheet: ${companyName}`);
    } catch (error) {
      log.error(`Failed to initialize sheet ${companyName}`, error);
      throw error;
    }
  }

  log.info('All company sheets initialized successfully');
}

/**
 * Get column headers for lead data
 */
function getColumnHeaders(): string[] {
  return [
    'Name',
    'Location',
    'Job Position',
    'Company',
    'Industry',
    'Years in Company',
    'Company Size',
    'Mutual Connections',
    'Email',
    'LinkedIn URL',
    'Person Status',
    'Lead Score',
    'Service Fit Score',
    'Decision Maker Score',
    'Industry Need Score',
    'Classification',
    'Priority',
    'AI Reasoning',
    'Recommended Action',
    'Processed Date',
  ];
}

/**
 * Initialize sheet with headers
 */
async function initializeSheetHeaders(
  auth: OAuth2Client,
  spreadsheetId: string,
  sheetName: string,
  sheetId: number
): Promise<void> {
  try {
    const headers = getColumnHeaders();

    // Write headers
    await sheets.spreadsheets.values.update({
      auth,
      spreadsheetId,
      range: `${sheetName}!A1`,
      valueInputOption: 'RAW',
      requestBody: {
        values: [headers],
      },
    });

    // Format header row
    await sheets.spreadsheets.batchUpdate({
      auth,
      spreadsheetId,
      requestBody: {
        requests: [
          {
            repeatCell: {
              range: {
                sheetId: sheetId,
                startRowIndex: 0,
                endRowIndex: 1,
              },
              cell: {
                userEnteredFormat: {
                  backgroundColor: { red: 0.2, green: 0.5, blue: 0.8 },
                  textFormat: {
                    bold: true,
                    foregroundColor: { red: 1, green: 1, blue: 1 },
                  },
                  horizontalAlignment: 'CENTER',
                },
              },
              fields: 'userEnteredFormat(backgroundColor,textFormat,horizontalAlignment)',
            },
          },
          {
            updateSheetProperties: {
              properties: {
                sheetId: sheetId,
                gridProperties: {
                  frozenRowCount: 1,
                },
              },
              fields: 'gridProperties.frozenRowCount',
            },
          },
        ],
      },
    });

    log.info(`Initialized headers for sheet: ${sheetName}`);
  } catch (error) {
    log.error(`Failed to initialize headers for sheet ${sheetName}`, error);
    throw error;
  }
}

/**
 * Get or create a sheet for a specific company
 */
async function getOrCreateCompanySheet(
  auth: OAuth2Client,
  spreadsheetId: string,
  companyName: string
): Promise<number> {
  try {
    // Get existing sheets
    const spreadsheet = await sheets.spreadsheets.get({
      auth,
      spreadsheetId,
    });

    const existingSheet = spreadsheet.data.sheets?.find(
      (sheet) => sheet.properties?.title === companyName
    );

    if (existingSheet?.properties?.sheetId !== undefined) {
      log.info(`Found existing sheet for company: ${companyName}`);

      // Check if sheet has headers, if not, initialize them
      const sheetId = existingSheet.properties.sheetId;
      try {
        const data = await sheets.spreadsheets.values.get({
          auth,
          spreadsheetId,
          range: `${companyName}!A1:T1`,
        });

        if (!data.data.values || data.data.values.length === 0) {
          log.info(`Sheet ${companyName} is empty, adding headers`);
          await initializeSheetHeaders(auth, spreadsheetId, companyName, sheetId);
        }
      } catch (error) {
        log.warn(`Could not check headers for ${companyName}, will initialize`, error);
        await initializeSheetHeaders(auth, spreadsheetId, companyName, sheetId);
      }

      return sheetId;
    }

    // Create new sheet for this company
    const response = await sheets.spreadsheets.batchUpdate({
      auth,
      spreadsheetId,
      requestBody: {
        requests: [
          {
            addSheet: {
              properties: {
                title: companyName,
              },
            },
          },
        ],
      },
    });

    const sheetId = response.data.replies?.[0]?.addSheet?.properties?.sheetId;
    if (sheetId === undefined) {
      throw new Error('Failed to get sheet ID from response');
    }

    log.info(`Created new sheet for company: ${companyName} with ID: ${sheetId}`);

    // Initialize headers for new sheet
    await initializeSheetHeaders(auth, spreadsheetId, companyName, sheetId);

    return sheetId;
  } catch (error) {
    log.error(`Failed to get or create sheet for company ${companyName}`, error);
    throw error;
  }
}

/**
 * Format lead data for spreadsheet
 */
function formatLeadForSheet(lead: Lead): (string | number)[] {
  return [
    lead.name,
    lead.location,
    lead.jobPosition,
    lead.companyName,
    lead.industry,
    lead.yearsInCompany || '',
    lead.companySize,
    lead.mutualConnections || '',
    lead.email || '',
    lead.linkedinUrl,
    lead.personStatus || '',
    lead.analysis?.leadScore || 0,
    lead.analysis?.iamRelevanceScore || 0,
    lead.analysis?.decisionMakerScore || 0,
    lead.analysis?.industryRiskScore || 0,
    lead.analysis?.classification || '',
    lead.analysis?.priorityLevel || '',
    lead.analysis?.reasoning || '',
    lead.analysis?.recommendedAction || '',
    lead.processedAt || '',
  ];
}

/**
 * Export leads to Google Sheets (company-specific sheet)
 */
export async function exportToSheets(
  auth: OAuth2Client,
  leads: Lead[],
  exportConfig: SheetsExportConfig
): Promise<SheetsExportResult> {
  log.info(`Exporting ${leads.length} leads to Google Sheets for company: ${exportConfig.targetCompanyName}`);

  try {
    let spreadsheetId: string;
    let spreadsheetUrl: string;
    let sheetId: number;

    // Convert company name to Google Sheets tab name
    const sheetsTabName = getGoogleSheetsName(exportConfig.targetCompanyName);

    // Create new spreadsheet or use existing
    if (exportConfig.createNew || !exportConfig.spreadsheetId) {
      const sheetName =
        exportConfig.spreadsheetName ||
        `IAM Leads - Ping Pong Strategy`;
      const result = await createSpreadsheet(auth, sheetName, [sheetsTabName]);
      spreadsheetId = result.spreadsheetId;
      spreadsheetUrl = result.spreadsheetUrl;
      sheetId = 0; // First sheet
    } else {
      spreadsheetId = exportConfig.spreadsheetId;
      spreadsheetUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}`;

      // Get or create sheet for this company using the correct Google Sheets tab name
      sheetId = await getOrCreateCompanySheet(auth, spreadsheetId, sheetsTabName);
    }

    // Filter leads based on config
    const leadsToExport = exportConfig.includeNotQualified
      ? leads
      : leads.filter((l) => l.qualificationStatus === 'qualified');

    const rows = leadsToExport.map(formatLeadForSheet);

    // Get current data to find next empty row
    const sheetName = sheetsTabName;
    let nextRow = 2; // Start after headers (row 1)

    try {
      const existingData = await sheets.spreadsheets.values.get({
        auth,
        spreadsheetId,
        range: `${sheetName}!A:A`,
      });

      if (existingData.data.values && existingData.data.values.length > 0) {
        nextRow = existingData.data.values.length + 1;
      }
    } catch (error) {
      log.warn(`Could not get existing data for ${sheetName}, starting at row 2`, error);
    }

    // Append data to company-specific sheet
    await sheets.spreadsheets.values.update({
      auth,
      spreadsheetId,
      range: `${sheetName}!A${nextRow}`,
      valueInputOption: 'RAW',
      requestBody: {
        values: rows,
      },
    });

    // Auto-resize columns for better readability
    await sheets.spreadsheets.batchUpdate({
      auth,
      spreadsheetId,
      requestBody: {
        requests: [
          {
            autoResizeDimensions: {
              dimensions: {
                sheetId: sheetId,
                dimension: 'COLUMNS',
                startIndex: 0,
                endIndex: 20, // Number of columns
              },
            },
          },
        ],
      },
    });

    const sheetsCreated = [sheetName];

    // Create Analytics sheet if requested
    if (exportConfig.includeAnalytics) {
      await createAnalyticsSheet(auth, spreadsheetId, leadsToExport, exportConfig.targetCompanyName);
      sheetsCreated.push(`${exportConfig.targetCompanyName} - Analytics`);
    }

    log.info(`Successfully exported ${leadsToExport.length} leads to Google Sheets (${exportConfig.targetCompanyName})`);

    return {
      spreadsheetId,
      spreadsheetUrl,
      leadsExported: leadsToExport.length,
      sheetsCreated,
      exportedAt: formatTimestamp(),
    };
  } catch (error) {
    log.error('Failed to export to Google Sheets', error);
    throw new Error(`Google Sheets export failed: ${(error as Error).message}`);
  }
}

/**
 * Create analytics sheet for a company
 */
async function createAnalyticsSheet(
  auth: OAuth2Client,
  spreadsheetId: string,
  leads: Lead[],
  companyName: string
): Promise<void> {
  const sheetTitle = `${companyName} - Analytics`;

  // Add new sheet
  await sheets.spreadsheets.batchUpdate({
    auth,
    spreadsheetId,
    requestBody: {
      requests: [
        {
          addSheet: {
            properties: {
              title: sheetTitle,
            },
          },
        },
      ],
    },
  });

  // Calculate analytics
  const totalLeads = leads.length;
  const qualifiedCount = leads.filter((l) => l.qualificationStatus === 'qualified').length;
  const averageScore =
    leads.reduce((sum, l) => sum + (l.analysis?.leadScore || 0), 0) / totalLeads;

  const industryCount = leads.reduce(
    (acc, l) => {
      acc[l.industry] = (acc[l.industry] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const classificationCount = leads.reduce(
    (acc, l) => {
      const classification = l.analysis?.classification || 'unknown';
      acc[classification] = (acc[classification] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  // Prepare analytics data
  const analyticsData = [
    [`IAM Lead Qualification Analytics - ${companyName}`],
    [''],
    ['Summary'],
    ['Total Leads', totalLeads],
    ['Qualified Leads', qualifiedCount],
    ['Qualification Rate', `${((qualifiedCount / totalLeads) * 100).toFixed(2)}%`],
    ['Average Lead Score', averageScore.toFixed(2)],
    [''],
    ['Industry Distribution'],
    ['Industry', 'Count'],
    ...Object.entries(industryCount).sort((a, b) => b[1] - a[1]),
    [''],
    ['Classification Distribution'],
    ['Classification', 'Count'],
    ...Object.entries(classificationCount),
  ];

  // Write analytics data
  await sheets.spreadsheets.values.update({
    auth,
    spreadsheetId,
    range: `${sheetTitle}!A1`,
    valueInputOption: 'RAW',
    requestBody: {
      values: analyticsData,
    },
  });
}

/**
 * Test Google Sheets API connection
 */
export async function testSheetsConnection(auth: OAuth2Client): Promise<boolean> {
  try {
    // Try to create a test spreadsheet
    const result = await createSpreadsheet(auth, 'IAM Lead Qualifier - Test');

    // Delete the test spreadsheet
    const drive = google.drive({ version: 'v3', auth });
    await drive.files.delete({ fileId: result.spreadsheetId });

    return true;
  } catch (error) {
    log.error('Google Sheets connection test failed', error);
    return false;
  }
}
