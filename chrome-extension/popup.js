// Popup script for IAM Lead Scraper
const API_URL = 'http://localhost:3002/api';

// Company buttons
const trustaxisBtn = document.getElementById('trustaxis-btn');
const advancedMechanixBtn = document.getElementById('advanced-mechanix-btn');
const optischeduleaiBtn = document.getElementById('optischeduleai-btn');
const statusDiv = document.getElementById('status');
const statsDiv = document.getElementById('stats');
const scrapedCountSpan = document.getElementById('scraped-count');
const totalCountSpan = document.getElementById('total-count');

// State
let currentScraping = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  setupEventListeners();
});

function setupEventListeners() {
  trustaxisBtn.addEventListener('click', () => startScraping('TrustAxis'));
  advancedMechanixBtn.addEventListener('click', () => startScraping('Advanced Mechanix'));
  optischeduleaiBtn.addEventListener('click', () => startScraping('OptiScheduleAI'));
}

async function startScraping(companyName) {
  try {
    // Check if on LinkedIn
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab.url || !tab.url.includes('linkedin.com')) {
      updateStatus('Please navigate to LinkedIn Sales Navigator first.', 'error');
      return;
    }

    // Update UI
    currentScraping = companyName;
    updateUI(companyName, 'scraping');
    updateStatus(`Scraping leads for ${companyName}...`, 'active');
    statsDiv.style.display = 'grid';

    // Try to send message to content script
    try {
      await chrome.tabs.sendMessage(tab.id, {
        action: 'startScraping',
        companyName: companyName
      });
    } catch (messageError) {
      // Content script not loaded, inject it first
      console.log('Content script not loaded, injecting...');

      try {
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['content.js']
        });

        // Wait a bit for script to initialize
        await new Promise(resolve => setTimeout(resolve, 500));

        // Try sending message again
        await chrome.tabs.sendMessage(tab.id, {
          action: 'startScraping',
          companyName: companyName
        });
      } catch (injectError) {
        throw new Error('Failed to initialize scraper. Please refresh the LinkedIn page and try again.');
      }
    }

  } catch (error) {
    console.error('Error starting scrape:', error);
    updateStatus(`Error: ${error.message}`, 'error');
    resetUI();
  }
}

function updateUI(companyName, state) {
  let btn, statusSpan;

  if (companyName === 'TrustAxis') {
    btn = trustaxisBtn;
    statusSpan = document.getElementById('trustaxis-status');
  } else if (companyName === 'Advanced Mechanix') {
    btn = advancedMechanixBtn;
    statusSpan = document.getElementById('advanced-mechanix-status');
  } else if (companyName === 'OptiScheduleAI') {
    btn = optischeduleaiBtn;
    statusSpan = document.getElementById('optischeduleai-status');
  }

  if (state === 'scraping') {
    btn.classList.add('scraping');
    statusSpan.innerHTML = '<span class="spinner"></span>';

    // Disable other buttons
    [trustaxisBtn, advancedMechanixBtn, optischeduleaiBtn].forEach(button => {
      if (button !== btn) {
        button.disabled = true;
        button.style.opacity = '0.5';
      }
    });
  }
}

function resetUI() {
  [trustaxisBtn, advancedMechanixBtn, optischeduleaiBtn].forEach(btn => {
    btn.classList.remove('scraping');
    btn.disabled = false;
    btn.style.opacity = '1';
  });

  document.getElementById('trustaxis-status').textContent = 'Start';
  document.getElementById('advanced-mechanix-status').textContent = 'Start';
  document.getElementById('optischeduleai-status').textContent = 'Start';

  currentScraping = null;
}

function updateStatus(message, type = 'active') {
  statusDiv.textContent = message;
  statusDiv.className = `status ${type}`;
}

function updateStats(scraped, total) {
  scrapedCountSpan.textContent = scraped;
  totalCountSpan.textContent = total;
}

function saveState() {
  chrome.storage.local.set({
    currentScraping,
    timestamp: Date.now()
  });
}

function loadState() {
  chrome.storage.local.get(['currentScraping', 'scrapedCount', 'totalCount'], (result) => {
    if (result.currentScraping) {
      currentScraping = result.currentScraping;
      updateUI(currentScraping, 'scraping');
      updateStatus(`Scraping ${currentScraping}...`, 'active');
    }

    if (result.scrapedCount !== undefined) {
      updateStats(result.scrapedCount, result.totalCount);
      statsDiv.style.display = 'grid';
    }
  });
}

// Listen for messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'scrapingProgress') {
    updateStats(message.scraped, message.total);
    updateStatus(`Scraped ${message.scraped} of ${message.total} leads`, 'active');
  } else if (message.action === 'scrapingComplete') {
    updateStatus(`✅ Successfully scraped ${message.count} leads for ${message.companyName}!`, 'success');
    resetUI();

    // Show completion message for 3 seconds
    setTimeout(() => {
      updateStatus('Ready to scrape. Select a company to begin.');
      statsDiv.style.display = 'none';
    }, 3000);
  } else if (message.action === 'scrapingError') {
    updateStatus(`❌ Error: ${message.error}`, 'error');
    resetUI();
  }

  return true;
});
