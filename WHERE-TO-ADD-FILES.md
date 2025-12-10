# 📁 WHERE TO ADD FILES - Visual Guide

**Exact file locations for setup**

---

## 🗂️ Project Folder Structure

```
C:\Users\Hamza\Documents\Ping-Pong Automation System\
│
├── .env                           ← ADD GEMINI API KEY HERE
│
├── auto-setup.html                ← DOUBLE-CLICK TO OPEN SETUP WIZARD
│
├── backend\
│   ├── config\
│   │   └── service-account.json   ← PUT SERVICE ACCOUNT JSON FILE HERE
│   │
│   └── (other backend files)
│
├── frontend\
│   └── (frontend files)
│
├── chrome-extension\
│   └── (extension files)
│
└── (documentation files)
```

---

## 📝 FILE 1: Gemini API Key

### Location:
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\.env
```

### How to Edit:

**Step 1:** Right-click the file → "Open with" → "Notepad"

**Step 2:** Find this line:
```env
GEMINI_API_KEY=your-gemini-api-key-here
```

**Step 3:** Replace `your-gemini-api-key-here` with your actual key:
```env
GEMINI_API_KEY=AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567
```

**Step 4:** Save the file (Ctrl+S)

### Where to Get Gemini API Key:
```
https://aistudio.google.com/app/apikey
```
Click "Create API Key" → Copy the key

---

## 🔑 FILE 2: Service Account JSON

### Location:
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\service-account.json
```

### How to Add:

**Step 1:** Download service account JSON from Google Cloud Console

**Step 2:** Rename the downloaded file to exactly:
```
service-account.json
```

**Step 3:** Move it to this folder:
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\
```

### Navigating to the Folder:

1. Open File Explorer
2. Click in address bar and paste:
   ```
   C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config
   ```
3. Press Enter
4. Paste your `service-account.json` file here

### Where to Get Service Account JSON:
1. Go to: https://console.cloud.google.com/
2. Create project → Enable Google Sheets API
3. Create service account → Download JSON key
4. See `COMPLETE-SETUP-GUIDE.md` for detailed steps

---

## ✅ Verify Files Are in Correct Location

### Check Gemini API Key:

**1. Open File Explorer**

**2. Navigate to:**
```
C:\Users\Hamza\Documents\Ping-Pong Automation System
```

**3. Find file:** `.env`

**4. Right-click → Open with Notepad**

**5. Check this line exists:**
```env
GEMINI_API_KEY=AIzaSy...
```
(Should have your actual API key, not "your-gemini-api-key-here")

---

### Check Service Account JSON:

**1. Open File Explorer**

**2. Navigate to:**
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config
```

**3. Look for file:** `service-account.json`

**4. Open it in Notepad to verify it looks like:**
```json
{
  "type": "service_account",
  "project_id": "lead-scraper-xxxxx",
  "private_key_id": "abc123...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...",
  "client_email": "scraper-service@lead-scraper-xxxxx.iam.gserviceaccount.com",
  "client_id": "123456789...",
  ...
}
```

**5. Copy the `client_email` value** (you need to share your Google Sheet with this email)

---

## 🚀 Easy Setup Methods

### Method 1: Automated Setup (Recommended)

**1. Start the backend:**
```bash
cd "C:\Users\Hamza\Documents\Ping-Pong Automation System"
npm run dev
```

**2. Double-click this file:**
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\auto-setup.html
```

**3. Follow the 3-step wizard:**
- Step 1: Paste Gemini API key
- Step 2: Paste entire service-account.json contents
- Step 3: Test configuration

This method automatically updates both files for you!

---

### Method 2: Manual Setup

**1. Edit .env file** (see "FILE 1" above)

**2. Move service-account.json** (see "FILE 2" above)

**3. Restart backend:**
```bash
cd backend
npm run dev
```

---

## 📍 Other Important Locations

### Frontend URL:
```
http://localhost:5177
```
Open this in your browser to upload CSV files

### Backend Health Check:
```
http://localhost:3002/api/health
```
Should show: `{"status":"healthy",...}`

### Your Google Sheet:
```
https://docs.google.com/spreadsheets/d/1ExFvqVf2Jf9vzeotB_QCecsW2Nj4WeF6OrspDTckCc0/edit
```
This is where scraped leads appear

### Chrome Extension Folder:
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\chrome-extension
```
Load this folder in Chrome (chrome://extensions)

---

## 🆘 Common Issues

### "Can't find .env file"
- It's in the root folder: `C:\Users\Hamza\Documents\Ping-Pong Automation System\.env`
- It starts with a dot (.)
- In File Explorer: View → Show → File name extensions
- Should see: `.env` not just `env`

### "Can't find backend\config folder"
- Full path: `C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config`
- If `config` folder doesn't exist, create it:
  1. Go to `backend` folder
  2. Right-click → New → Folder
  3. Name it exactly: `config`

### "Service account JSON is wrong"
- File must be named exactly: `service-account.json`
- Should be valid JSON format (opens in Notepad showing JSON text)
- Download from: Google Cloud Console → Service Account → Keys → Create key → JSON

### "Gemini API key not working"
- Should start with: `AIzaSy`
- No quotes around the key
- No spaces before or after
- Format: `GEMINI_API_KEY=AIzaSy...` (no spaces)

---

## ✅ Final Checklist

Before starting backend, ensure:

- [ ] File exists: `.env` in project root
- [ ] `.env` contains: `GEMINI_API_KEY=AIzaSy...` (your real key)
- [ ] Folder exists: `backend\config\`
- [ ] File exists: `backend\config\service-account.json`
- [ ] JSON file has `client_email` field
- [ ] Google Sheet shared with that `client_email`
- [ ] Backend started with: `npm run dev`
- [ ] See "✅ IAM Lead Qualifier API is ready!" message

**All checked? You're ready! 🎉**

---

## 💡 Quick Reference

| What | Where | How |
|------|-------|-----|
| Gemini API Key | `.env` | Get from https://aistudio.google.com/app/apikey |
| Service Account | `backend\config\service-account.json` | Download from Google Cloud Console |
| Auto Setup | `auto-setup.html` | Double-click to open |
| Frontend | http://localhost:5177 | Open in browser |
| Backend Test | http://localhost:3002/api/health | Open in browser |
| Google Sheet | Your spreadsheet URL | Share with service account email |
| Extension | `chrome-extension` folder | Load in Chrome extensions |

---

## 🎯 Next Steps

1. **Verify both files are in place** (checklist above)
2. **Start backend:** `npm run dev`
3. **Open auto-setup.html** or configure manually
4. **Test:** Upload a CSV or use Chrome extension
5. **Check Google Sheet** for results

Need help? See `COMPLETE-SETUP-GUIDE.md` for detailed instructions!
