# ⚡ QUICK START - 5 Minutes Setup

**The fastest way to get your FREE lead scraper running!**

---

## 🎯 What You'll Do:

1. Get FREE Gemini API key (1 minute)
2. Create Google Service Account (3 minutes)
3. Configure system (1 minute)

**Total Time: 5 minutes | Total Cost: $0 FOREVER**

---

## 📝 Step 1: Get FREE Gemini API Key (1 minute)

### 1. Open this link:
```
https://aistudio.google.com/app/apikey
```

### 2. Click "Create API Key"
- Choose: **"Create API key in new project"**

### 3. Copy your key
- It looks like: `AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567`
- **Keep this key ready - you'll need it in Step 3!**

✅ Done with Step 1!

---

## 🔑 Step 2: Google Service Account (3 minutes)

### Part A: Create Service Account

**1. Go to:** https://console.cloud.google.com/

**2. Create Project:**
- Click project dropdown (top left)
- Click "New Project"
- Name: `Lead Scraper`
- Click "Create"

**3. Enable Google Sheets API:**
- Menu ☰ → APIs & Services → Library
- Search: `Google Sheets API`
- Click it → Click "Enable"

**4. Create Service Account:**
- Menu ☰ → APIs & Services → Credentials
- Click "+ Create Credentials" → "Service Account"
- Name: `scraper-service`
- Click "Create and Continue" → "Continue" → "Done"

**5. Download JSON Key:**
- Click on the service account email
- Go to "Keys" tab
- Click "Add Key" → "Create new key"
- Choose "JSON"
- Click "Create"
- **A JSON file downloads to your Downloads folder**

### Part B: Move JSON File to Project

**1. Rename the downloaded file:**
- Find it in Downloads folder
- Rename to exactly: `service-account.json`

**2. Move it to this EXACT location:**
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\service-account.json
```

**How to get there:**
1. Open File Explorer
2. Navigate to: `C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\`
3. Paste the `service-account.json` file here

### Part C: Share Google Sheet

**1. Open the JSON file you just moved:**
```
backend\config\service-account.json
```

**2. Find this line:**
```json
"client_email": "scraper-service@lead-scraper-xxxxx.iam.gserviceaccount.com"
```

**3. Copy that email address**

**4. Open your Google Sheet:**
```
https://docs.google.com/spreadsheets/d/1ExFvqVf2Jf9vzeotB_QCecsW2Nj4WeF6OrspDTckCc0/edit
```

**5. Share the sheet:**
- Click "Share" button (green, top right)
- Paste the service account email
- Set permission to: **"Editor"**
- **UNCHECK** "Notify people"
- Click "Share"

✅ Done with Step 2!

---

## ⚙️ Step 3: Configure System (1 minute)

### Option A: Automated Setup (EASIEST!)

**1. Make sure backend is running:**
```bash
cd "C:\Users\Hamza\Documents\Ping-Pong Automation System"
npm run dev
```

**2. Open auto-setup page:**
- Double-click: `auto-setup.html`
- Or open in browser

**3. Complete 3 steps in the wizard:**

**Step 1:** Paste your Gemini API key → Click "Save & Continue"

**Step 2:**
- Open `backend\config\service-account.json` in Notepad
- Copy ALL text (Ctrl+A, Ctrl+C)
- Paste in the text area
- Click "Save & Continue"

**Step 3:** Click "Test Configuration"

✅ If tests pass, you're done! 🎉

---

### Option B: Manual Setup (Advanced)

**1. Edit .env file:**

Open in Notepad:
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\.env
```

Find this line:
```env
GEMINI_API_KEY=your-gemini-api-key-here
```

Replace with your actual key:
```env
GEMINI_API_KEY=AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567
```

Save file (Ctrl+S)

**2. Restart backend:**
```bash
cd backend
npm run dev
```

✅ Done!

---

## 🚀 Start Scraping!

### Test It Works:

**1. Open frontend:**
```
http://localhost:5177
```

**2. You should see 3 company buttons:**
- 🎯 TrustAxis
- ⚙️ Advanced Mechanix
- 🤖 OptiScheduleAI

**3. Upload a test CSV or use Chrome extension**

**4. Check your Google Sheet - leads should appear automatically!**

---

## 🆘 Quick Troubleshooting

### "Backend not running"
```bash
cd "C:\Users\Hamza\Documents\Ping-Pong Automation System"
npm run dev
```

### "Service account file not found"
Check this file exists:
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\service-account.json
```

### "Permission denied on Google Sheet"
- Share your Google Sheet with the service account email
- Email is in `service-account.json` → `client_email` field
- Give "Editor" permission

### "Invalid API key"
- Check `.env` file has correct Gemini key
- Should start with `AIzaSy`
- Restart backend after editing `.env`

---

## 📍 Important File Locations

### Files You Need to Edit:

**Gemini API Key goes here:**
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\.env
```

**Service Account JSON goes here:**
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\service-account.json
```

### Files to Open:

**Auto-setup (recommended):**
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\auto-setup.html
```

**Frontend interface:**
```
http://localhost:5177
```

**Backend health check:**
```
http://localhost:3002/api/health
```

**Your Google Sheet:**
```
https://docs.google.com/spreadsheets/d/1ExFvqVf2Jf9vzeotB_QCecsW2Nj4WeF6OrspDTckCc0/edit
```

---

## ✅ Verification Checklist

Before you start scraping, verify:

- [ ] Gemini API key copied from https://aistudio.google.com/app/apikey
- [ ] Service account JSON file at: `backend\config\service-account.json`
- [ ] Google Sheet shared with service account email
- [ ] Gemini API key in `.env` file (or configured via auto-setup)
- [ ] Backend running: http://localhost:3002/api/health shows "healthy"
- [ ] Frontend running: http://localhost:5177 shows company buttons

**All checked? Start scraping! 🎉**

---

## 💡 Pro Tips

### Chrome Extension Setup:
1. Open: `chrome://extensions`
2. Enable "Developer mode" (top right toggle)
3. Click "Load unpacked"
4. Select: `C:\Users\Hamza\Documents\Ping-Pong Automation System\chrome-extension`
5. Extension ready to use on LinkedIn!

### CSV Upload:
- Your CSV should have these columns:
  - Name, Location, Job Position, Company, Industry
  - Years in Company, Company Size, Mutual Connections
  - Email (optional), LinkedIn URL
- Click a company button BEFORE uploading
- System automatically qualifies and exports to Google Sheets

### Check Logs:
- Backend logs show in the terminal where you ran `npm run dev`
- Watch for errors or success messages

---

## 🎯 What Happens When You Scrape:

1. **You upload CSV or scrape LinkedIn** → System receives leads
2. **Gemini AI qualifies each lead** (FREE!) → Analyzes fit for your company
3. **Classifies as PING/PONG/NEUTRAL** → Prioritizes best leads
4. **Auto-exports to Google Sheets** → Organized by company
5. **Ready to contact!** → Start reaching out to qualified leads

**All 100% automated and 100% FREE! 🚀**

---

## 📚 Need More Help?

See detailed guide:
```
COMPLETE-SETUP-GUIDE.md
```

See free setup info:
```
FREE-COMPLETE-SETUP.md
```

See Google Service Account details:
```
GOOGLE-SERVICE-ACCOUNT-SETUP.md
```
