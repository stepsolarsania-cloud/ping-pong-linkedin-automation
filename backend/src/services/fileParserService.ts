import Papa from 'papaparse';
import XLSX from 'xlsx';
import { readFileSync } from 'fs';
import type { RawLeadData } from '../../../shared/types/index.js';
import { log } from '../utils/logger.js';
import { isValidEmail } from '../utils/helpers.js';

/**
 * Result of file parsing
 */
export interface ParseResult {
  leads: RawLeadData[];
  totalRows: number;
  validRows: number;
  invalidRows: number;
  errors: string[];
}

/**
 * Field mapping for LinkedIn export columns
 */
const FIELD_MAPPINGS: Record<string, keyof RawLeadData> = {
  name: 'name',
  'full name': 'name',
  'first name + last name': 'name',
  location: 'location',
  'job title': 'jobPosition',
  'job position': 'jobPosition',
  title: 'jobPosition',
  position: 'jobPosition',
  'current position': 'jobPosition',
  company: 'companyName',
  'company name': 'companyName',
  organization: 'companyName',
  industry: 'industry',
  'company industry': 'industry',
  'years in company': 'yearsInCompany',
  tenure: 'yearsInCompany',
  'time in current role': 'yearsInCompany',
  'company size': 'companySize',
  'employee count': 'companySize',
  size: 'companySize',
  'mutual connections': 'mutualConnections',
  'shared connections': 'mutualConnections',
  connections: 'mutualConnections',
  email: 'email',
  'email address': 'email',
  'linkedin url': 'linkedinUrl',
  'profile url': 'linkedinUrl',
  'linkedin profile': 'linkedinUrl',
  url: 'linkedinUrl',
  'person status': 'personStatus',
  status: 'personStatus',
};

/**
 * Parse CSV file
 */
function parseCSV(filePath: string): ParseResult {
  const fileContent = readFileSync(filePath, 'utf-8');

  const parseResult = Papa.parse<Record<string, string>>(fileContent, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim().toLowerCase(),
  });

  return processRows(parseResult.data, 'CSV');
}

/**
 * Parse Excel file (XLSX/XLS)
 */
function parseExcel(filePath: string): ParseResult {
  const workbook = XLSX.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];

  const data = XLSX.utils.sheet_to_json<Record<string, string>>(worksheet, {
    raw: false,
    defval: '',
  });

  // Normalize headers
  const normalizedData = data.map((row) => {
    const normalizedRow: Record<string, string> = {};
    for (const [key, value] of Object.entries(row)) {
      normalizedRow[key.trim().toLowerCase()] = value;
    }
    return normalizedRow;
  });

  return processRows(normalizedData, 'Excel');
}

/**
 * Process parsed rows and map to RawLeadData
 */
function processRows(
  rows: Record<string, string>[],
  fileType: string
): ParseResult {
  const leads: RawLeadData[] = [];
  const errors: string[] = [];
  let validRows = 0;
  let invalidRows = 0;

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const rowNumber = i + 2; // Account for header row

    try {
      const lead = mapRowToLead(row, rowNumber);

      if (validateLead(lead)) {
        leads.push(lead);
        validRows++;
      } else {
        invalidRows++;
        errors.push(`Row ${rowNumber}: Missing required fields`);
      }
    } catch (error) {
      invalidRows++;
      errors.push(`Row ${rowNumber}: ${(error as Error).message}`);
    }
  }

  log.info(`Parsed ${fileType} file: ${validRows} valid, ${invalidRows} invalid rows`);

  return {
    leads,
    totalRows: rows.length,
    validRows,
    invalidRows,
    errors,
  };
}

/**
 * Map a row to RawLeadData
 */
function mapRowToLead(row: Record<string, string>, rowNumber: number): RawLeadData {
  const lead: Partial<RawLeadData> = {};

  // Map fields using field mappings
  for (const [column, value] of Object.entries(row)) {
    const normalizedColumn = column.trim().toLowerCase();
    const mappedField = FIELD_MAPPINGS[normalizedColumn];

    if (mappedField && value) {
      const trimmedValue = value.trim();

      if (mappedField === 'yearsInCompany') {
        // Parse years as number
        const years = parseFloat(trimmedValue);
        if (!isNaN(years)) {
          (lead as Record<string, unknown>)[mappedField] = years;
        }
      } else if (mappedField === 'email') {
        // Validate email format
        if (isValidEmail(trimmedValue)) {
          lead[mappedField] = trimmedValue;
        }
      } else {
        (lead as Record<string, string>)[mappedField] = trimmedValue;
      }
    }
  }

  return lead as RawLeadData;
}

/**
 * Validate required fields in a lead
 */
function validateLead(lead: Partial<RawLeadData>): lead is RawLeadData {
  const requiredFields: Array<keyof RawLeadData> = [
    'name',
    'location',
    'jobPosition',
    'companyName',
    'industry',
    'companySize',
    'linkedinUrl',
  ];

  for (const field of requiredFields) {
    if (!lead[field] || String(lead[field]).trim() === '') {
      return false;
    }
  }

  return true;
}

/**
 * Parse file based on extension
 */
export async function parseFile(filePath: string): Promise<ParseResult> {
  const extension = filePath.toLowerCase().split('.').pop();

  log.info(`Parsing file: ${filePath} (type: ${extension})`);

  try {
    let result: ParseResult;

    switch (extension) {
      case 'csv':
        result = parseCSV(filePath);
        break;
      case 'xlsx':
      case 'xls':
        result = parseExcel(filePath);
        break;
      default:
        throw new Error(`Unsupported file type: ${extension}`);
    }

    log.info(
      `File parsed successfully: ${result.validRows} valid leads, ${result.invalidRows} invalid rows`
    );

    return result;
  } catch (error) {
    log.error('File parsing failed', error);
    throw new Error(`Failed to parse file: ${(error as Error).message}`);
  }
}

/**
 * Detect field mappings from headers
 */
export function detectFieldMappings(
  headers: string[]
): Record<string, keyof RawLeadData | null> {
  const mappings: Record<string, keyof RawLeadData | null> = {};

  for (const header of headers) {
    const normalizedHeader = header.trim().toLowerCase();
    mappings[header] = FIELD_MAPPINGS[normalizedHeader] || null;
  }

  return mappings;
}

/**
 * Get sample data from file (first N rows)
 */
export async function getFileSample(
  filePath: string,
  rowCount = 5
): Promise<Record<string, string>[]> {
  const extension = filePath.toLowerCase().split('.').pop();

  try {
    if (extension === 'csv') {
      const fileContent = readFileSync(filePath, 'utf-8');
      const parseResult = Papa.parse<Record<string, string>>(fileContent, {
        header: true,
        preview: rowCount,
        skipEmptyLines: true,
      });
      return parseResult.data;
    } else if (extension === 'xlsx' || extension === 'xls') {
      const workbook = XLSX.readFile(filePath);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json<Record<string, string>>(worksheet, {
        raw: false,
        defval: '',
      });
      return data.slice(0, rowCount);
    }

    throw new Error(`Unsupported file type: ${extension}`);
  } catch (error) {
    log.error('Failed to get file sample', error);
    throw error;
  }
}
