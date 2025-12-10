// Background service worker for IAM Lead Scraper

chrome.runtime.onInstalled.addListener(() => {
  console.log('IAM Lead Scraper extension installed');

  // Initialize storage
  chrome.storage.local.set({
    scrapedCount: 0,
    totalCount: 0,
    currentScraping: null
  });
});

// Listen for messages from content script or popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Background received message:', message);

  if (message.action === 'scrapingProgress') {
    // Store progress
    chrome.storage.local.set({
      scrapedCount: message.scraped,
      totalCount: message.total
    });
  } else if (message.action === 'scrapingComplete') {
    // Clear scraping state
    chrome.storage.local.set({
      currentScraping: null,
      scrapedCount: 0,
      totalCount: 0
    });

    // Show notification
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon128.png',
      title: 'Scraping Complete',
      message: `Successfully scraped ${message.count} leads for ${message.companyName}!`
    });
  } else if (message.action === 'scrapingError') {
    // Clear scraping state
    chrome.storage.local.set({
      currentScraping: null
    });

    // Show error notification
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon128.png',
      title: 'Scraping Error',
      message: message.error
    });
  }

  return true;
});

// Handle extension icon click
chrome.action.onClicked.addListener((tab) => {
  // Open popup (this is handled automatically by manifest)
});

console.log('IAM Lead Scraper background service worker loaded');
