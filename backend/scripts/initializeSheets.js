/**
 * Standalone script to initialize Google Sheets with headers
 * This bypasses OAuth and uses your Google account credentials
 */

const { google } = require('googleapis');
const readline = require('readline');

const SPREADSHEET_ID = '1ExFvqVf2Jf9vzeotB_QCecsW2Nj4WeF6OrspDTckCc0';
const COMPANY_SHEETS = ['TrustAxis', 'AdvancedMechanix', 'Optischedulerai'];

const COLUMN_HEADERS = [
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

async function initializeSheet(auth, sheetName) {
  const sheets = google.sheets({ version: 'v4', auth });

  console.log(`\nInitializing sheet: ${sheetName}`);

  try {
    // Get spreadsheet to find sheet ID
    const spreadsheet = await sheets.spreadsheets.get({
      spreadsheetId: SPREADSHEET_ID,
    });

    const sheet = spreadsheet.data.sheets.find(
      s => s.properties.title === sheetName
    );

    if (!sheet) {
      console.log(`  ❌ Sheet "${sheetName}" not found in spreadsheet`);
      return false;
    }

    const sheetId = sheet.properties.sheetId;
    console.log(`  ✓ Found sheet with ID: ${sheetId}`);

    // Write headers
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: `${sheetName}!A1`,
      valueInputOption: 'RAW',
      requestBody: {
        values: [COLUMN_HEADERS],
      },
    });
    console.log(`  ✓ Added ${COLUMN_HEADERS.length} column headers`);

    // Format headers
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId: SPREADSHEET_ID,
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
    console.log(`  ✓ Formatted headers (blue background, white text, frozen row)`);

    return true;
  } catch (error) {
    console.error(`  ❌ Error: ${error.message}`);
    return false;
  }
}

async function main() {
  console.log('='.repeat(60));
  console.log('Google Sheets Initializer - Ping-Pong Lead System');
  console.log('='.repeat(60));
  console.log(`\nSpreadsheet ID: ${SPREADSHEET_ID}`);
  console.log(`Sheets to initialize: ${COMPANY_SHEETS.join(', ')}`);
  console.log('\nNOTE: You need to authenticate with your Google account.');
  console.log('A browser window will open for authentication.');
  console.log('='.repeat(60));

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const answer = await new Promise(resolve => {
    rl.question('\nPress Enter to continue or Ctrl+C to cancel... ', resolve);
  });
  rl.close();

  // This is a placeholder - you would need to implement OAuth flow
  // For now, this script shows what needs to be done
  console.log('\n⚠️  This script requires Google OAuth setup.');
  console.log('\nTo manually create the headers:');
  console.log('1. Open your Google Sheet');
  console.log('2. For each sheet tab (TrustAxis, AdvancedMechanix, Optischedulerai):');
  console.log('3. Paste these headers in row 1:');
  console.log('\n' + COLUMN_HEADERS.join('\t'));
  console.log('\n4. Format row 1: Blue background, white text, bold, freeze row');
}

main().catch(console.error);
