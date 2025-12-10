import Anthropic from '@anthropic-ai/sdk';
import type { RawLeadData, QualificationAnalysis, PingPongContext } from '../../../shared/types/index.js';
import { config } from '../config/index.js';
import { log } from '../utils/logger.js';
import { retryWithBackoff, RateLimiter } from '../utils/helpers.js';
import { getCompanyProfile } from '../config/companyProfiles.js';

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: config.anthropic.apiKey,
});

// Rate limiter for Claude API calls
const rateLimiter = new RateLimiter(
  config.rateLimiting.maxRequestsPerMinute,
  config.rateLimiting.maxRequestsPerMinute / 60 // per second
);

/**
 * Build the qualification prompt for Claude with company-specific context
 */
function buildQualificationPrompt(
  lead: RawLeadData,
  targetCompanyName: string,
  pingPongContext?: PingPongContext
): string {
  const companyProfile = getCompanyProfile(targetCompanyName);
  const contextSection = pingPongContext
    ? `
PING-PONG RELATIONSHIP CONTEXT:
${pingPongContext.sourceLead ? `- Connected to: ${pingPongContext.sourceLead.name} at ${pingPongContext.sourceLead.companyName}` : ''}
${pingPongContext.relationshipType ? `- Relationship Type: ${pingPongContext.relationshipType.toUpperCase()}` : ''}
${pingPongContext.sharedConnections ? `- Shared Connections: ${pingPongContext.sharedConnections.join(', ')}` : ''}
${pingPongContext.networkDepth ? `- Network Depth: ${pingPongContext.networkDepth}` : ''}
`
    : '';

  return `You are an expert B2B sales intelligence analyst for ${companyProfile.name}. Your role is to analyze lead profiles and determine their qualification level for ${companyProfile.name}'s services.

BUSINESS CONTEXT FOR ${companyProfile.name.toUpperCase()}:
- Company: ${companyProfile.name}
- Services Offered:
${companyProfile.services.map(s => `  • ${s}`).join('\n')}

- Target Industries:
${companyProfile.targetIndustries.map(i => `  • ${i}`).join('\n')}

- Problems We Solve:
${companyProfile.problemsSolved.map(p => `  • ${p}`).join('\n')}

IDEAL CUSTOMER PROFILE:
- Seniority Levels: ${companyProfile.idealCustomerProfile.seniority.join(', ')}
- Key Departments: ${companyProfile.idealCustomerProfile.departments.join(', ')}
- Company Sizes: ${companyProfile.idealCustomerProfile.companySizes.join(', ')}
- Specific Criteria:
${companyProfile.idealCustomerProfile.specificCriteria.map(c => `  • ${c}`).join('\n')}

DISQUALIFIERS (automatically low score):
${companyProfile.disqualifiers.map(d => `  • ${d}`).join('\n')}

PING-PONG SALES STRATEGY:
- PING: Primary decision-maker targets in ideal industries
- PONG: Connections of Pings who also fit target criteria
- Goal: Build network through relationship mapping
${contextSection}

LEAD PROFILE TO ANALYZE:
Name: ${lead.name}
Location: ${lead.location}
Job Position: ${lead.jobPosition}
Company: ${lead.companyName}
Industry: ${lead.industry}
Years in Company: ${lead.yearsInCompany || 'Unknown'}
Company Size: ${lead.companySize}
Mutual Connections: ${lead.mutualConnections || 'None'}
Email: ${lead.email || 'Not provided'}
LinkedIn: ${lead.linkedinUrl}
Person Status: ${lead.personStatus || 'Unknown'}

ANALYSIS REQUIRED:

1. Service Fit (0-100): How likely does this company/role need ${companyProfile.name}'s services?
   - Match against target industries
   - Company size alignment
   - Role's involvement in relevant decisions
   - Current problems they likely face

2. Decision Making Power (0-100): Can they influence buying decisions?
   - Seniority level
   - Department relevance
   - Budget authority indicators
   - Project oversight responsibilities

3. Company Need Profile (0-100): How critical are our services for them?
   - Industry-specific challenges
   - Project scale and complexity
   - Growth indicators
   - Regulatory/compliance requirements (if applicable)

4. Ping/Pong Classification:
   - "ping": Primary target (decision maker in ideal industry with clear need)
   - "pong": Valuable connection (related to other targets, fits some criteria)
   - "neutral": Doesn't fit strategy

5. Overall Lead Score (0-100): Combined qualification score
   - Weight: 40% Service Fit, 30% Decision Power, 30% Need Profile

SCORING GUIDELINES:
- 90-100: Exceptional fit, immediate priority
- 75-89: Strong fit, high priority
- 60-74: Good fit, medium priority
- 40-59: Possible fit, low priority
- 0-39: Poor fit, not qualified

OUTPUT REQUIRED - Respond ONLY with valid JSON:
{
  "qualified": boolean (true if leadScore >= 60),
  "leadScore": number (0-100, overall score),
  "iamRelevanceScore": number (0-100, service fit score - keep this field name for compatibility),
  "decisionMakerScore": number (0-100),
  "industryRiskScore": number (0-100, company need profile - keep this field name for compatibility),
  "classification": "ping" | "pong" | "neutral",
  "priorityLevel": "high" | "medium" | "low",
  "reasoning": "2-3 sentence explanation tailored to ${companyProfile.name}'s services and value proposition",
  "recommendedAction": "specific next step for ${companyProfile.name} sales team",
  "keyInsights": ["insight 1 relevant to ${companyProfile.name}", "insight 2", "insight 3"]
}

Analyze this lead now from ${companyProfile.name}'s perspective and provide ONLY the JSON response, no additional text.`;
}

/**
 * Qualify a single lead using Claude AI with company-specific targeting
 */
export async function qualifyLead(
  lead: RawLeadData,
  targetCompanyName: string,
  pingPongContext?: PingPongContext
): Promise<QualificationAnalysis> {
  log.debug(`Qualifying lead for ${targetCompanyName}: ${lead.name} at ${lead.companyName}`);

  // Wait for rate limiter
  await rateLimiter.acquire();

  try {
    const result = await retryWithBackoff(
      async () => {
        const prompt = buildQualificationPrompt(lead, targetCompanyName, pingPongContext);

        const message = await anthropic.messages.create({
          model: config.anthropic.model,
          max_tokens: 1024,
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
        });

        // Extract text content
        const textContent = message.content.find((c) => c.type === 'text');
        if (!textContent || textContent.type !== 'text') {
          throw new Error('No text response from Claude');
        }

        // Parse JSON response
        const responseText = textContent.text.trim();

        // Try to extract JSON if there's extra text
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        const jsonText = jsonMatch ? jsonMatch[0] : responseText;

        const analysis = JSON.parse(jsonText) as QualificationAnalysis;

        // Validate response structure
        validateAnalysis(analysis);

        return analysis;
      },
      {
        maxRetries: 3,
        initialDelay: 1000,
        maxDelay: 5000,
        onRetry: (attempt, error) => {
          log.warn(`Retrying Claude API call (attempt ${attempt}): ${error.message}`, {
            leadName: lead.name,
          });
        },
      }
    );

    log.info(`Lead qualified successfully: ${lead.name} - Score: ${result.leadScore}`, {
      leadName: lead.name,
      qualified: result.qualified,
      score: result.leadScore,
    });

    return result;
  } catch (error) {
    log.error(`Failed to qualify lead: ${lead.name}`, error);
    throw new Error(`Claude API error: ${(error as Error).message}`);
  }
}

/**
 * Batch qualify multiple leads
 */
export async function qualifyLeadsBatch(
  leads: RawLeadData[],
  pingPongContextMap?: Map<string, PingPongContext>,
  onProgress?: (completed: number, total: number) => void
): Promise<Map<string, QualificationAnalysis>> {
  const results = new Map<string, QualificationAnalysis>();
  const total = leads.length;
  let completed = 0;

  log.info(`Starting batch qualification of ${total} leads`);

  // Process leads sequentially to respect rate limits
  for (const lead of leads) {
    try {
      const context = pingPongContextMap?.get(lead.linkedinUrl);
      const analysis = await qualifyLead(lead, context);
      results.set(lead.linkedinUrl, analysis);

      completed++;
      if (onProgress) {
        onProgress(completed, total);
      }
    } catch (error) {
      log.error(`Failed to qualify lead in batch: ${lead.name}`, error);
      // Continue with other leads even if one fails
    }
  }

  log.info(`Batch qualification completed: ${results.size}/${total} successful`);

  return results;
}

/**
 * Validate analysis structure
 */
function validateAnalysis(analysis: unknown): asserts analysis is QualificationAnalysis {
  if (!analysis || typeof analysis !== 'object') {
    throw new Error('Invalid analysis response: not an object');
  }

  const required = [
    'qualified',
    'leadScore',
    'iamRelevanceScore',
    'decisionMakerScore',
    'industryRiskScore',
    'classification',
    'priorityLevel',
    'reasoning',
    'recommendedAction',
    'keyInsights',
  ];

  for (const field of required) {
    if (!(field in analysis)) {
      throw new Error(`Invalid analysis response: missing field '${field}'`);
    }
  }

  const a = analysis as QualificationAnalysis;

  // Validate score ranges
  const scores = [
    a.leadScore,
    a.iamRelevanceScore,
    a.decisionMakerScore,
    a.industryRiskScore,
  ];

  for (const score of scores) {
    if (typeof score !== 'number' || score < 0 || score > 100) {
      throw new Error(`Invalid score value: ${score}`);
    }
  }

  // Validate enums
  if (!['ping', 'pong', 'neutral'].includes(a.classification)) {
    throw new Error(`Invalid classification: ${a.classification}`);
  }

  if (!['high', 'medium', 'low'].includes(a.priorityLevel)) {
    throw new Error(`Invalid priority level: ${a.priorityLevel}`);
  }

  // Validate arrays
  if (!Array.isArray(a.keyInsights)) {
    throw new Error('keyInsights must be an array');
  }
}

/**
 * Test Claude API connection
 */
export async function testClaudeConnection(): Promise<boolean> {
  try {
    const testLead: RawLeadData = {
      name: 'John Smith',
      location: 'San Francisco, CA',
      jobPosition: 'VP of IT Security',
      companyName: 'Test Healthcare Corp',
      industry: 'Hospital & Health Care',
      yearsInCompany: 3,
      companySize: '5000-10000',
      mutualConnections: '12',
      email: 'john.smith@test.com',
      linkedinUrl: 'https://linkedin.com/in/test',
    };

    await qualifyLead(testLead);
    return true;
  } catch (error) {
    log.error('Claude API connection test failed', error);
    return false;
  }
}
