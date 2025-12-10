// Content script for scraping LinkedIn Sales Navigator
const API_URL = 'http://localhost:3002/api';

let isScrapingActive = false;
let scrapedLeads = [];
let currentCompany = null;

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'startScraping') {
    startScraping(message.companyName);
    sendResponse({ success: true });
  }
  return true;
});

async function startScraping(companyName) {
  if (isScrapingActive) {
    console.log('Scraping already in progress');
    return;
  }

  isScrapingActive = true;
  currentCompany = companyName;
  scrapedLeads = [];

  try {
    console.log(`Starting scrape for ${companyName}`);

    // Check if we're on Sales Navigator search results
    const isSearchResults = window.location.href.includes('linkedin.com/sales/search');

    if (!isSearchResults) {
      throw new Error('Please navigate to LinkedIn Sales Navigator search results page');
    }

    // Scrape current page
    await scrapePage();

    // Send scraped data to backend
    if (scrapedLeads.length > 0) {
      await sendToBackend(companyName, scrapedLeads);

      chrome.runtime.sendMessage({
        action: 'scrapingComplete',
        count: scrapedLeads.length,
        companyName: companyName
      });
    } else {
      throw new Error('No leads found on this page');
    }

  } catch (error) {
    console.error('Scraping error:', error);
    chrome.runtime.sendMessage({
      action: 'scrapingError',
      error: error.message
    });
  } finally {
    isScrapingActive = false;
  }
}

async function scrapePage() {
  console.log('Scraping current page...');

  // Wait for page to load
  await sleep(1000);

  // Find all lead cards on the page
  const leadCards = document.querySelectorAll('li.artdeco-list__item');

  console.log(`Found ${leadCards.length} potential lead cards`);

  for (let i = 0; i < leadCards.length; i++) {
    try {
      const leadData = extractLeadData(leadCards[i]);

      if (leadData && leadData.name && leadData.companyName) {
        scrapedLeads.push(leadData);

        // Update progress
        chrome.runtime.sendMessage({
          action: 'scrapingProgress',
          scraped: scrapedLeads.length,
          total: leadCards.length
        });
      }
    } catch (error) {
      console.error('Error extracting lead data:', error);
    }
  }

  console.log(`Scraped ${scrapedLeads.length} leads from current page`);
}

function extractLeadData(cardElement) {
  try {
    // Extract name
    const nameElement = cardElement.querySelector('span[data-anonymize="person-name"]') ||
                       cardElement.querySelector('.artdeco-entity-lockup__title') ||
                       cardElement.querySelector('a.app-aware-link span[aria-hidden="true"]');
    const name = nameElement?.textContent?.trim();

    // Extract job title/position
    const titleElement = cardElement.querySelector('.artdeco-entity-lockup__subtitle') ||
                        cardElement.querySelector('div.t-14.t-black--light.t-normal');
    const jobPosition = titleElement?.textContent?.trim();

    // Extract company
    const companyElement = cardElement.querySelector('.artdeco-entity-lockup__caption') ||
                          cardElement.querySelector('div.t-12.t-black--light.t-normal span');
    const companyName = companyElement?.textContent?.trim();

    // Extract location
    const locationElement = cardElement.querySelector('.artdeco-entity-lockup__caption span');
    const location = locationElement?.textContent?.trim() || '';

    // Extract LinkedIn URL
    const linkElement = cardElement.querySelector('a.app-aware-link');
    const linkedinUrl = linkElement?.href || '';

    // Extract industry (if available)
    const industryElement = cardElement.querySelector('[data-anonymize="industry"]');
    const industry = industryElement?.textContent?.trim() || 'Not specified';

    // Extract company size (if available)
    const companySizeElement = cardElement.querySelector('[data-anonymize="company-size"]');
    const companySize = companySizeElement?.textContent?.trim() || 'Not specified';

    // Extract years in company/role
    const tenureElement = cardElement.querySelector('.t-12.t-black--light span');
    const yearsText = tenureElement?.textContent?.trim() || '';
    const yearsMatch = yearsText.match(/(\d+)\s*yr/);
    const yearsInCompany = yearsMatch ? parseInt(yearsMatch[1]) : undefined;

    if (!name || !companyName) {
      return null;
    }

    return {
      name,
      location: location || 'Not specified',
      jobPosition: jobPosition || 'Not specified',
      companyName,
      industry,
      yearsInCompany,
      companySize,
      mutualConnections: '',
      email: '',
      linkedinUrl,
      personStatus: ''
    };
  } catch (error) {
    console.error('Error extracting lead data from card:', error);
    return null;
  }
}

async function sendToBackend(companyName, leads) {
  console.log(`Sending ${leads.length} leads to backend for ${companyName}`);

  try {
    // Create a FormData object to simulate file upload
    const formData = new FormData();

    // Convert leads to CSV format
    const csv = convertToCSV(leads);
    const blob = new Blob([csv], { type: 'text/csv' });
    const file = new File([blob], `${companyName}-leads-${Date.now()}.csv`, { type: 'text/csv' });

    formData.append('file', file);
    formData.append('targetCompanyName', companyName);

    // Send to backend
    const response = await fetch(`${API_URL}/upload`, {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to upload leads');
    }

    const result = await response.json();
    console.log('Upload successful:', result);

    return result;
  } catch (error) {
    console.error('Error sending to backend:', error);
    throw error;
  }
}

function convertToCSV(leads) {
  const headers = [
    'Name',
    'Location',
    'Job Position',
    'Company Name',
    'Industry',
    'Years in Company',
    'Company Size',
    'Mutual Connections',
    'Email',
    'LinkedIn URL',
    'Person Status'
  ];

  const rows = leads.map(lead => [
    escapeCSV(lead.name),
    escapeCSV(lead.location),
    escapeCSV(lead.jobPosition),
    escapeCSV(lead.companyName),
    escapeCSV(lead.industry),
    lead.yearsInCompany || '',
    escapeCSV(lead.companySize),
    escapeCSV(lead.mutualConnections),
    escapeCSV(lead.email),
    escapeCSV(lead.linkedinUrl),
    escapeCSV(lead.personStatus)
  ]);

  return [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');
}

function escapeCSV(value) {
  if (!value) return '';

  const stringValue = String(value);

  if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }

  return stringValue;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

console.log('IAM Lead Scraper content script loaded');
