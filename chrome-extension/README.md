# IAM Lead Scraper - Chrome Extension

A Chrome extension for scraping LinkedIn Sales Navigator leads with separate buttons for **TrustAxis** and **Advanced Mechanix** companies, following the Ping-Pong strategy.

## Features

- 🎯 **Company-Specific Scraping**: Separate buttons for TrustAxis and Advanced Mechanix
- 🔄 **Automatic Data Export**: Scraped leads are automatically sent to your IAM Lead Qualifier backend
- 📊 **Real-time Progress**: See scraping progress in real-time
- 💾 **CSV Generation**: Converts scraped data to CSV format automatically
- 🎨 **Beautiful UI**: Modern, gradient-based interface with status indicators

## Installation

### 1. Load the Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in the top right corner)
3. Click **Load unpacked**
4. Navigate to and select the `chrome-extension` folder:
   ```
   C:\Users\Hamza\Documents\Ping-Pong Automation System\chrome-extension
   ```
5. The extension icon should now appear in your Chrome toolbar

### 2. Add Extension Icons (Optional but Recommended)

The extension requires icon files. You can:

**Option A: Use placeholder icons (temporary)**
- The extension will work without icons, but Chrome will show a default icon

**Option B: Add custom icons**
1. Create or download 3 PNG images:
   - `icon16.png` (16x16 pixels)
   - `icon48.png` (48x48 pixels)
   - `icon128.png` (128x128 pixels)
2. Save them in the `chrome-extension/icons/` folder
3. Reload the extension in Chrome

**Quick icon creation:**
You can use any online icon generator or create simple colored squares with the IAM logo/text.

### 3. Verify Backend is Running

Make sure your IAM Lead Qualifier backend is running:
```bash
# Should be running on http://localhost:3002
npm run dev
```

## Usage

### Step 1: Navigate to LinkedIn Sales Navigator

1. Go to [LinkedIn Sales Navigator](https://www.linkedin.com/sales/)
2. Perform a search for your target leads
3. Make sure you're on the search results page

### Step 2: Open the Extension

1. Click the extension icon in your Chrome toolbar
2. The popup will appear with two company buttons

### Step 3: Select Target Company

**For TrustAxis:**
- Click the **🎯 TrustAxis** button

**For Advanced Mechanix:**
- Click the **⚙️ Advanced Mechanix** button

### Step 4: Watch the Scraping Progress

- The extension will:
  - Extract lead data from the current page
  - Show real-time progress (e.g., "Scraped 15 of 25 leads")
  - Convert data to CSV format
  - Automatically upload to your backend with the company name
  - Show a success notification when complete

### Step 5: View Results

- Scraped leads are automatically processed by your backend
- Check the frontend dashboard at `http://localhost:5177`
- Leads will be organized by company name in Google Sheets

## What Data is Scraped?

The extension extracts the following information from each lead:

- ✅ **Name**: Person's full name
- ✅ **Location**: City, State, Country
- ✅ **Job Position**: Current job title
- ✅ **Company Name**: Current company
- ✅ **Industry**: Company industry
- ✅ **Years in Company**: Tenure (if available)
- ✅ **Company Size**: Number of employees
- ✅ **LinkedIn URL**: Profile link

## Important Notes

### ⚠️ LinkedIn Terms of Service

- This extension is for educational and authorized business use only
- Ensure you comply with LinkedIn's Terms of Service
- Use responsibly and respect rate limits
- Only scrape publicly available information

### 🔒 Data Privacy

- Scraped data is sent directly to your local backend server
- No data is stored in the extension or sent to third parties
- Data is processed according to your IAM Lead Qualifier settings

### 🐛 Troubleshooting

**Extension doesn't start:**
- Make sure you're on a LinkedIn Sales Navigator search results page
- Check that your backend is running on `http://localhost:3002`
- Open Chrome DevTools (F12) and check for console errors

**No leads found:**
- Verify you're on the search results page (URL should contain `/sales/search`)
- Wait for the page to fully load before clicking the button
- Try refreshing the LinkedIn page

**Upload fails:**
- Check that your backend server is running
- Verify the API endpoint is accessible at `http://localhost:3002/api/upload`
- Check browser console (F12) for error messages

### 📊 How It Works

1. **Content Script Injection**: When you click a company button, the extension injects a content script into the LinkedIn page
2. **DOM Parsing**: The script extracts lead information from LinkedIn's DOM elements
3. **CSV Conversion**: Scraped data is converted to CSV format
4. **Automatic Upload**: Data is sent to your backend via FormData with the company name
5. **Processing**: Your backend processes the leads using Claude AI
6. **Google Sheets Export**: Results are organized in company-specific sheets

### 🎯 Ping-Pong Strategy Integration

The extension automatically tags leads with the target company name, which enables:
- Separate tracking for each company in the database
- Company-specific sheets in Google Sheets
- Independent Ping-Pong analysis per company
- Easy filtering and reporting by company

## Development

### File Structure

```
chrome-extension/
├── manifest.json          # Extension configuration
├── popup.html            # Extension popup UI
├── popup.js              # Popup logic and event handlers
├── content.js            # LinkedIn page scraping logic
├── background.js         # Background service worker
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # This file
```

### Making Changes

1. Edit the files in the `chrome-extension` folder
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test your changes

### Debugging

- **Popup debugging**: Right-click the extension icon → Inspect popup
- **Content script debugging**: Open DevTools on LinkedIn page → Console tab
- **Background script debugging**: chrome://extensions/ → Background page (inspect views)

## Support

If you encounter issues:
1. Check the browser console for errors (F12)
2. Verify your backend is running and accessible
3. Make sure you have the latest version of Chrome
4. Check LinkedIn's page structure hasn't changed

## License

Internal use only - IAM Lead Qualifier project.
