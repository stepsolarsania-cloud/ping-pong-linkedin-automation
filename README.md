# 🎯 Ping-Pong Lead Scraping & Qualification System

**100% FREE automated lead scraping, AI qualification, and Google Sheets export for 3 companies!**

---

## 🚀 Quick Start (5 Minutes)

**New to this system? Start here:**

### ⚡ Fastest Setup:
1. Read: **[QUICK-START.md](QUICK-START.md)** ← Start here!
2. Use: **auto-setup.html** (double-click to open)
3. Done in 5 minutes!

### 📖 Detailed Setup:
- **[COMPLETE-SETUP-GUIDE.md](COMPLETE-SETUP-GUIDE.md)** - Full step-by-step with screenshots
- **[WHERE-TO-ADD-FILES.md](WHERE-TO-ADD-FILES.md)** - Exact file locations and folder structure

### 🔧 Specific Guides:
- **[FREE-COMPLETE-SETUP.md](FREE-COMPLETE-SETUP.md)** - Why this is 100% free forever
- **[GOOGLE-SERVICE-ACCOUNT-SETUP.md](GOOGLE-SERVICE-ACCOUNT-SETUP.md)** - Detailed Google Cloud setup

---

## 💰 Total Cost: $0 FOREVER!

✅ **Google Gemini AI:** FREE (no credit card, no limits)
✅ **Google Sheets API:** FREE (forever)
✅ **Google Service Account:** FREE (forever)
✅ **Rate Limits:** 15 requests/min = ~900 leads/hour FREE

**No trial period. No expiration. No credit card. Actually FREE!**

---

## 🎯 What Does This Do?

This system automatically:

1. **Scrapes leads** from LinkedIn or CSV files
2. **Qualifies leads** using FREE Google Gemini AI
3. **Classifies as PING/PONG/NEUTRAL** based on sales strategy
4. **Exports to Google Sheets** automatically
5. **Organizes by company** (TrustAxis, Advanced Mechanix, OptiScheduleAI)

---

## 🏢 Supported Companies

### 🎯 TrustAxis
- **Services:** IAM consulting, identity governance, zero trust
- **Target:** Large enterprises (1000+), healthcare, finance, government

### ⚙️ Advanced Mechanix
- **Services:** Mechanical engineering, equipment maintenance, inspection
- **Target:** Manufacturing, mining, oil & gas, industrial

### 🤖 OptiScheduleAI
- **Services:** AI-powered scheduling, workforce optimization
- **Target:** Mining, oil & gas, manufacturing, utilities

---

## 📋 What You Need (Setup in 5 minutes)

### 1. Gemini API Key (FREE)
- Get from: https://aistudio.google.com/app/apikey
- Click "Create API Key"
- Copy it
- **No credit card required!**

### 2. Google Service Account (FREE)
- Create in Google Cloud Console
- Download JSON file
- Put in: `backend/config/service-account.json`
- Share your Google Sheet with service account email

### 3. Run Setup
- Option A: Use `auto-setup.html` (easiest!)
- Option B: Edit `.env` file manually

**See [QUICK-START.md](QUICK-START.md) for detailed instructions!**

---

## 🖥️ Installation

### Prerequisites
- Node.js 18+ installed
- Google Chrome browser
- Google account (free)

### Install Dependencies

```bash
# Install all dependencies
npm install

# Start the system
npm run dev
```

This starts:
- **Backend:** http://localhost:3002
- **Frontend:** http://localhost:5177

---

## 📁 Project Structure

```
Ping-Pong Automation System/
├── .env                          ← Add Gemini API key here
├── auto-setup.html               ← Easy setup wizard (double-click)
├── backend/
│   ├── config/
│   │   └── service-account.json  ← Add service account JSON here
│   └── src/                      ← Backend source code
├── frontend/
│   └── src/                      ← Frontend source code
├── chrome-extension/             ← LinkedIn scraper extension
└── docs/                         ← Setup guides
```

---

## 🎯 How to Use

### Method 1: Upload CSV File

1. Open: http://localhost:5177
2. Click a company button:
   - 🎯 TrustAxis
   - ⚙️ Advanced Mechanix
   - 🤖 OptiScheduleAI
3. Upload CSV file with leads
4. Wait for processing
5. Check your Google Sheet - leads appear automatically!

### Method 2: Chrome Extension (LinkedIn)

1. Load extension in Chrome:
   - Go to: `chrome://extensions`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select: `chrome-extension` folder

2. Go to LinkedIn Sales Navigator

3. Click extension icon → Select company → Click "Start"

4. Leads automatically scrape and appear in Google Sheets!

---

## 📊 What Gets Exported to Google Sheets

Each lead includes:

- **Basic Info:** Name, location, job position, company, industry
- **Contact:** Email, LinkedIn URL, mutual connections
- **Qualification Scores:**
  - Service Fit Score (0-100)
  - Decision Maker Score (0-100)
  - Industry Need Score (0-100)
  - Overall Lead Score (0-100)
- **Classification:** PING / PONG / NEUTRAL
- **Priority:** High / Medium / Low
- **AI Reasoning:** Why the lead was qualified
- **Recommended Action:** Next steps for sales team

---

## 🔍 PING-PONG Sales Strategy

### PING Leads (Primary Targets)
- Decision makers in ideal industries
- Strong service fit
- High priority for outreach

### PONG Leads (Network Connections)
- Connected to PING leads
- May not be primary targets themselves
- Valuable for warm introductions

### NEUTRAL Leads
- Don't fit target criteria
- Low priority or excluded

---

## 🛠️ Configuration

### Environment Variables (.env)

```env
# Google Gemini AI (FREE!)
GEMINI_API_KEY=AIzaSy...your-key-here

# Google Sheets
GOOGLE_SPREADSHEET_ID=your-spreadsheet-id-here

# Server
PORT=3002
FRONTEND_URL=http://localhost:5177

# Database
DATABASE_PATH=./data/leads.db
```

### Google Sheet Setup

1. Create or use existing Google Sheet
2. Get spreadsheet ID from URL:
   ```
   https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit
   ```
3. Share with service account email (from `service-account.json`)
4. Give "Editor" permission

---

## 🆘 Troubleshooting

### Backend won't start
```bash
cd "C:\Users\Hamza\Documents\Ping-Pong Automation System"
npm install
npm run dev
```

### "Service account file not found"
- Check: `backend/config/service-account.json` exists
- File name must be exactly: `service-account.json`

### "Permission denied" on Google Sheets
- Share your Google Sheet with service account email
- Email is in `service-account.json` → `client_email` field
- Set permission to "Editor"

### "Invalid API key"
- Check `.env` has correct Gemini API key
- Key should start with `AIzaSy`
- No spaces before or after the key
- Restart backend after editing `.env`

### Leads not appearing in Google Sheet
1. Check backend logs for errors
2. Verify service account file exists
3. Verify Google Sheet is shared with service account
4. Check spreadsheet ID in `.env` matches your sheet

**See [COMPLETE-SETUP-GUIDE.md](COMPLETE-SETUP-GUIDE.md) for more help!**

---

## 📚 Documentation

| Guide | Purpose |
|-------|---------|
| **[QUICK-START.md](QUICK-START.md)** | 5-minute setup guide |
| **[COMPLETE-SETUP-GUIDE.md](COMPLETE-SETUP-GUIDE.md)** | Detailed step-by-step with screenshots |
| **[WHERE-TO-ADD-FILES.md](WHERE-TO-ADD-FILES.md)** | Exact file locations and structure |
| **[FREE-COMPLETE-SETUP.md](FREE-COMPLETE-SETUP.md)** | Why it's free and how it works |
| **[GOOGLE-SERVICE-ACCOUNT-SETUP.md](GOOGLE-SERVICE-ACCOUNT-SETUP.md)** | Google Cloud setup details |
| **[COMPANY-SPECIFIC-SCRAPING.md](COMPANY-SPECIFIC-SCRAPING.md)** | How company profiles work |

---

## 🎯 Features

### ✅ Multi-Company Support
- Separate buttons for each company
- Company-specific AI qualification prompts
- Automatic routing to correct Google Sheet tab

### ✅ AI-Powered Qualification
- Uses FREE Google Gemini AI
- Analyzes service fit, decision-making power, industry need
- Provides reasoning and recommended actions

### ✅ PING-PONG Strategy
- Identifies primary targets (PING)
- Maps network connections (PONG)
- Prioritizes warm introductions

### ✅ Automatic Export
- Real-time export to Google Sheets
- Organized by company
- Formatted headers with frozen rows
- No manual work required

### ✅ Chrome Extension
- Scrape directly from LinkedIn
- Select company before scraping
- Automatic qualification and export
- Progress tracking

### ✅ CSV Upload
- Upload existing lead lists
- Bulk processing
- Same qualification and export

---

## 🚀 Tech Stack

- **Frontend:** React 18, TypeScript, Vite, TailwindCSS
- **Backend:** Node.js, Express, TypeScript
- **Database:** SQLite with better-sqlite3
- **AI:** Google Gemini Pro (FREE tier)
- **Sheets:** Google Sheets API v4 with Service Account
- **Extension:** Chrome Extension Manifest v3

---

## ⚙️ System Requirements

- **Node.js:** 18 or higher
- **Chrome:** Latest version (for extension)
- **OS:** Windows, macOS, or Linux
- **RAM:** 2GB minimum
- **Disk:** 500MB for dependencies

---

## 🎉 Get Started Now!

1. **Read:** [QUICK-START.md](QUICK-START.md)
2. **Get Gemini Key:** https://aistudio.google.com/app/apikey
3. **Create Service Account:** See guides
4. **Run:** `npm run dev`
5. **Scrape:** Start qualifying leads!

**Questions? See [COMPLETE-SETUP-GUIDE.md](COMPLETE-SETUP-GUIDE.md) for help!**

---

## 📄 License

This is a private lead qualification system. All rights reserved.

---

## 🙏 Support

For issues or questions:
1. Check [COMPLETE-SETUP-GUIDE.md](COMPLETE-SETUP-GUIDE.md) troubleshooting section
2. Verify all files are in correct locations (see [WHERE-TO-ADD-FILES.md](WHERE-TO-ADD-FILES.md))
3. Check backend logs for errors

---

**Happy Lead Scraping! 🎯**
