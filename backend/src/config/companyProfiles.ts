/**
 * Company-specific profiles for targeted lead qualification
 * Each target company has its own business context and ideal customer profile
 */

export interface CompanyProfile {
  name: string;
  services: string[];
  targetIndustries: string[];
  idealCustomerProfile: {
    seniority: string[];
    departments: string[];
    companySizes: string[];
    specificCriteria: string[];
  };
  problemsSolved: string[];
  disqualifiers: string[];
}

export const COMPANY_PROFILES: Record<string, CompanyProfile> = {
  'TrustAxis': {
    name: 'TrustAxis',
    services: [
      'Identity and Access Management (IAM)',
      'Access control systems',
      'Security infrastructure',
      'Compliance solutions',
      'Identity governance',
      'Privileged access management'
    ],
    targetIndustries: [
      'Healthcare & Hospitals',
      'Banking & Financial Services',
      'Insurance',
      'Oil & Gas',
      'Construction',
      'Retail (with sensitive customer data)',
      'Government',
      'Technology companies handling sensitive data'
    ],
    idealCustomerProfile: {
      seniority: [
        'Experienced Manager',
        'Director',
        'VP',
        'President',
        'CXO (CIO, CISO, CTO)',
        'Owner',
        'Head of Security',
        'Head of IT'
      ],
      departments: [
        'IT',
        'Information Security',
        'Cybersecurity',
        'Compliance',
        'Risk Management',
        'Operations',
        'Infrastructure'
      ],
      companySizes: [
        '501-1000 employees',
        '1001-5000 employees',
        '5001-10000 employees',
        '10000+ employees'
      ],
      specificCriteria: [
        'Companies with sensitive data (PII, PHI, financial)',
        'Subject to regulatory compliance (HIPAA, SOX, PCI-DSS, GDPR)',
        'Growth rate: 3%-1000% headcount growth',
        'Recent security incidents or audit findings',
        'Digital transformation initiatives',
        'Cloud migration projects'
      ]
    },
    problemsSolved: [
      'Managing complex user access across multiple systems',
      'Ensuring regulatory compliance (HIPAA, SOX, PCI-DSS)',
      'Preventing data breaches and unauthorized access',
      'Streamlining user provisioning and deprovisioning',
      'Implementing zero-trust security architecture',
      'Managing privileged accounts and credentials'
    ],
    disqualifiers: [
      'Small companies (<100 employees) with simple needs',
      'Industries with minimal data sensitivity',
      'Junior roles with no decision-making authority',
      'Companies not subject to compliance requirements'
    ]
  },

  'Advanced Mechanix': {
    name: 'Advanced Mechanix',
    services: [
      'Electrical design and drafting',
      'Civil & structural engineering',
      '3D modeling and BIM services',
      'Solar backend engineering',
      'Industrial power system design',
      'Control systems engineering',
      '2D to 3D conversion',
      'Permit packages and regulatory coordination',
      'Data analytics for industrial operations'
    ],
    targetIndustries: [
      'Mining and mineral operations',
      'Industrial manufacturing',
      'Commercial real estate development',
      'High-rise construction',
      'Solar energy companies',
      'Utility and power distribution',
      'Engineering consulting firms',
      'Facilities management',
      'Industrial plant operations'
    ],
    idealCustomerProfile: {
      seniority: [
        'Engineering Manager',
        'Project Manager',
        'Director of Engineering',
        'VP of Operations',
        'Head of Facilities',
        'Chief Engineer',
        'Operations Director',
        'Plant Manager',
        'Owner',
        'Managing Partner'
      ],
      departments: [
        'Engineering',
        'Project Management',
        'Operations',
        'Facilities Planning',
        'Design',
        'Construction Management',
        'Technical Services',
        'Business Development'
      ],
      companySizes: [
        '201-500 employees',
        '501-1000 employees',
        '1001-5000 employees',
        '5000+ employees'
      ],
      specificCriteria: [
        'Engineering firms needing specialized expertise',
        'Companies with large-scale infrastructure projects',
        'Organizations requiring permit and compliance support',
        'Businesses converting legacy 2D documentation to 3D',
        'Solar companies needing backend engineering',
        'Mining operations requiring electrical system design',
        'Manufacturing facilities with complex power systems',
        'Commercial developers building high-rise projects'
      ]
    },
    problemsSolved: [
      'Access to specialized engineering expertise without hiring full-time',
      'Complex electrical system documentation for large infrastructure',
      'Legacy 2D documentation conversion to modern 3D BIM models',
      'Cost reduction through offshore-onshore team integration',
      'Solar permit packages and regulatory coordination',
      'Industrial power system design and optimization',
      'Data analytics for predictive maintenance',
      'Compliance with engineering standards and codes'
    ],
    disqualifiers: [
      'Small residential contractors',
      'Companies with simple electrical needs',
      'Non-technical roles (HR, Marketing, Sales)',
      'Retail or service businesses without engineering needs',
      'Startups without established projects'
    ]
  },

  'OptiScheduleAI': {
    name: 'OptiScheduleAI',
    services: [
      'AI-powered industrial scheduling optimization',
      'Workforce allocation and labor optimization',
      'SAP enterprise system integration',
      'Real-time schedule adjustments for break-in work',
      'Multi-site resource optimization',
      'Shutdown and turnaround planning',
      'Preventive maintenance scheduling',
      'Constraint-based planning automation'
    ],
    targetIndustries: [
      'Mining & Resources',
      'Oil & Gas',
      'Manufacturing',
      'Construction',
      'Energy & Utilities',
      'Industrial facilities with planned shutdowns',
      'Heavy industry with complex scheduling needs'
    ],
    idealCustomerProfile: {
      seniority: [
        'CFO',
        'COO',
        'VP of Operations',
        'Operations Manager',
        'Maintenance Manager',
        'Planning Manager',
        'Scheduling Manager',
        'Project Director',
        'Director of Operations',
        'Plant Manager',
        'Site Manager',
        'Head of Maintenance',
        'CIO',
        'VP of Digital Transformation'
      ],
      departments: [
        'Operations',
        'Maintenance',
        'Planning & Scheduling',
        'Project Management',
        'Finance (cost reduction)',
        'IT & Digital Transformation',
        'Asset Management',
        'Production Planning'
      ],
      companySizes: [
        '501-1000 employees',
        '1001-5000 employees',
        '5001-10000 employees',
        '10000+ employees'
      ],
      specificCriteria: [
        'Large industrial operations with 300+ workers',
        'Companies with frequent shutdowns or turnarounds',
        'SAP-integrated enterprise environments',
        'Organizations with high labor costs',
        'Multi-site industrial operations',
        'Complex resource allocation requirements',
        'Companies seeking 15-30% cost reduction',
        'Operations with constraint violation challenges'
      ]
    },
    problemsSolved: [
      'Reduce schedule generation time from weeks to minutes',
      'Achieve 20-50% staff reduction while maintaining throughput',
      'Eliminate scheduling constraint violations',
      'Enable rapid replanning for break-in work (20 seconds)',
      'Reduce overall project costs by 15-30%',
      'Optimize workforce allocation across multiple sites',
      'Integrate scheduling with SAP and enterprise systems',
      'Deliver ROI within 60 days'
    ],
    disqualifiers: [
      'Small companies with simple scheduling needs',
      'Organizations without SAP or enterprise systems',
      'Companies with less than 200 employees',
      'Businesses without industrial operations',
      'Non-technical roles without operational authority',
      'Service industries without complex resource allocation'
    ]
  }
};

/**
 * Company name aliases for different naming conventions
 */
const COMPANY_ALIASES: Record<string, string> = {
  'AdvancedMechanix': 'Advanced Mechanix',
  'Advanced Mechanix': 'Advanced Mechanix',
  'advancedmechanix': 'Advanced Mechanix',
  'Optischedulerai': 'OptiScheduleAI',
  'OptiScheduleAI': 'OptiScheduleAI',
  'optischeduleai': 'OptiScheduleAI',
  'TrustAxis': 'TrustAxis',
  'trustaxis': 'TrustAxis',
};

/**
 * Google Sheets tab names (exact match required)
 */
const GOOGLE_SHEETS_NAMES: Record<string, string> = {
  'TrustAxis': 'TrustAxis',
  'Advanced Mechanix': 'AdvancedMechanix',
  'OptiScheduleAI': 'Optischedulerai',
};

/**
 * Get company profile by name
 */
export function getCompanyProfile(companyName: string): CompanyProfile {
  const normalizedName = companyName.trim();

  // Try alias lookup first (handles different naming conventions)
  const aliasedName = COMPANY_ALIASES[normalizedName] ||
                      COMPANY_ALIASES[normalizedName.toLowerCase()];

  if (aliasedName && COMPANY_PROFILES[aliasedName]) {
    return COMPANY_PROFILES[aliasedName];
  }

  // Try exact match
  if (COMPANY_PROFILES[normalizedName]) {
    return COMPANY_PROFILES[normalizedName];
  }

  // Try case-insensitive match
  const lowerName = normalizedName.toLowerCase();
  const matchingKey = Object.keys(COMPANY_PROFILES).find(
    key => key.toLowerCase() === lowerName
  );

  if (matchingKey) {
    return COMPANY_PROFILES[matchingKey];
  }

  // Default to TrustAxis if no match (backwards compatibility)
  console.warn(`Company profile not found for: ${companyName}, using TrustAxis as default`);
  return COMPANY_PROFILES['TrustAxis'];
}

/**
 * Get Google Sheets tab name for a company
 */
export function getGoogleSheetsName(companyName: string): string {
  const normalizedName = companyName.trim();

  // Try alias lookup first
  const aliasedName = COMPANY_ALIASES[normalizedName] ||
                      COMPANY_ALIASES[normalizedName.toLowerCase()];

  if (aliasedName && GOOGLE_SHEETS_NAMES[aliasedName]) {
    return GOOGLE_SHEETS_NAMES[aliasedName];
  }

  // Try direct lookup
  if (GOOGLE_SHEETS_NAMES[normalizedName]) {
    return GOOGLE_SHEETS_NAMES[normalizedName];
  }

  // Return as-is if no mapping found
  return normalizedName;
}

/**
 * Check if a company profile exists
 */
export function hasCompanyProfile(companyName: string): boolean {
  const normalizedName = companyName.trim().toLowerCase();
  return Object.keys(COMPANY_PROFILES).some(
    key => key.toLowerCase() === normalizedName
  );
}
