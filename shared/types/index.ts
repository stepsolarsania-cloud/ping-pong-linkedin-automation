/**
 * Shared types for IAM Lead Qualifier application
 */

// Lead classification types
export type LeadClassification = 'ping' | 'pong' | 'neutral';
export type PriorityLevel = 'high' | 'medium' | 'low';
export type QualificationStatus = 'qualified' | 'not_qualified' | 'needs_review';
export type ProcessingStatus = 'pending' | 'processing' | 'completed' | 'failed';

/**
 * Raw lead data from LinkedIn Sales Navigator export
 */
export interface RawLeadData {
  name: string;
  location: string;
  jobPosition: string;
  companyName: string;
  industry: string;
  yearsInCompany?: number;
  companySize: string;
  mutualConnections?: string | number;
  email?: string;
  linkedinUrl: string;
  personStatus?: string; // buyer/seller
}

/**
 * AI-generated qualification analysis
 */
export interface QualificationAnalysis {
  qualified: boolean;
  leadScore: number; // 0-100
  iamRelevanceScore: number; // 0-100
  decisionMakerScore: number; // 0-100
  industryRiskScore: number; // 0-100
  classification: LeadClassification;
  priorityLevel: PriorityLevel;
  reasoning: string;
  recommendedAction: string;
  keyInsights: string[];
}

/**
 * Complete lead profile with analysis
 */
export interface Lead extends RawLeadData {
  id: string;
  qualificationStatus: QualificationStatus;
  analysis?: QualificationAnalysis;
  processingStatus: ProcessingStatus;
  createdAt: string;
  updatedAt: string;
  processedAt?: string;
  errorMessage?: string;
  sessionId: string;
}

/**
 * Ping-Pong relationship context
 */
export interface PingPongContext {
  sourceLead?: Lead;
  relationshipType?: 'ping' | 'pong';
  connectionStrength?: number;
  sharedConnections?: string[];
  networkDepth?: number;
}

/**
 * File upload metadata
 */
export interface FileUploadMetadata {
  fileName: string;
  fileSize: number;
  fileType: string;
  rowCount: number;
  uploadedAt: string;
  sessionId: string;
}

/**
 * Processing session
 */
export interface ProcessingSession {
  id: string;
  fileName: string;
  targetCompanyName: string;
  totalLeads: number;
  processedLeads: number;
  qualifiedLeads: number;
  notQualifiedLeads: number;
  failedLeads: number;
  status: ProcessingStatus;
  startedAt: string;
  completedAt?: string;
  errorMessage?: string;
}

/**
 * Google Sheets export configuration
 */
export interface SheetsExportConfig {
  spreadsheetId?: string;
  spreadsheetName?: string;
  sheetName?: string;
  targetCompanyName: string;
  createNew: boolean;
  includeNotQualified: boolean;
  includeAnalytics: boolean;
}

/**
 * Google Sheets export result
 */
export interface SheetsExportResult {
  spreadsheetId: string;
  spreadsheetUrl: string;
  leadsExported: number;
  sheetsCreated: string[];
  exportedAt: string;
}

/**
 * Analytics data
 */
export interface Analytics {
  totalLeads: number;
  qualifiedLeads: number;
  qualificationRate: number;
  averageLeadScore: number;
  industryDistribution: Record<string, number>;
  classificationDistribution: Record<LeadClassification, number>;
  priorityDistribution: Record<PriorityLevel, number>;
  topCompanies: Array<{ name: string; count: number }>;
  topDecisionMakers: Array<{ name: string; score: number }>;
  processingTimeAverage: number;
}

/**
 * API request/response types
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface FileUploadResponse {
  sessionId: string;
  fileName: string;
  totalLeads: number;
  validLeads: number;
  invalidLeads: number;
}

export interface ProcessingStatusResponse {
  session: ProcessingSession;
  currentLead?: {
    name: string;
    company: string;
    position: number;
  };
  estimatedTimeRemaining?: number;
}

export interface LeadListResponse {
  leads: Lead[];
  total: number;
  page: number;
  pageSize: number;
  filters?: LeadFilters;
}

/**
 * Filtering and sorting
 */
export interface LeadFilters {
  qualificationStatus?: QualificationStatus[];
  classification?: LeadClassification[];
  priorityLevel?: PriorityLevel[];
  minLeadScore?: number;
  maxLeadScore?: number;
  industries?: string[];
  companySizes?: string[];
  searchQuery?: string;
}

export interface SortOptions {
  field: keyof Lead | 'analysis.leadScore';
  direction: 'asc' | 'desc';
}

/**
 * Error types
 */
export interface AppError {
  code: string;
  message: string;
  details?: unknown;
  timestamp: string;
}

/**
 * Configuration types
 */
export interface AppConfig {
  anthropic: {
    apiKey: string;
    model: string;
  };
  google: {
    clientId: string;
    clientSecret: string;
    redirectUri: string;
    spreadsheetId: string;
  };
  database: {
    path: string;
  };
  server: {
    port: number;
    env: string;
    frontendUrl: string;
  };
  rateLimiting: {
    maxRequestsPerMinute: number;
    claudeBatchSize: number;
  };
  upload: {
    maxFileSize: number;
    uploadDir: string;
  };
}

/**
 * Logger types
 */
export interface LogContext {
  sessionId?: string;
  leadId?: string;
  fileName?: string;
  [key: string]: unknown;
}
