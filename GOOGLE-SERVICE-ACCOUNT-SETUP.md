# 🆓 FREE Google Sheets Setup (Service Account)

**No credit card needed! Completely free!**

## Step-by-Step Instructions (5 minutes)

### 1. Create Google Cloud Project (FREE)

1. Go to: https://console.cloud.google.com/
2. Click the project dropdown (top left)
3. Click "New Project"
4. Name: "Lead Scraper" (or anything you want)
5. Click "Create" ✅
6. Wait for project creation (10 seconds)

### 2. Enable Google Sheets API (FREE)

1. Make sure your new project is selected
2. Go to: "APIs & Services" → "Library"
3. Search for: "Google Sheets API"
4. Click on it
5. Click "Enable" ✅
6. Wait for it to enable (5 seconds)

### 3. Create Service Account (FREE)

1. Go to: "APIs & Services" → "Credentials"
2. Click "Create Credentials" (top button)
3. Select "Service Account"
4. Fill in:
   - Service account name: `scraper-service`
   - Service account ID: (auto-filled)
   - Description: "Lead scraper service"
5. Click "Create and Continue" ✅
6. **Skip** "Grant this service account access to project" (click "Continue")
7. **Skip** "Grant users access to this service account" (click "Done")

### 4. Download Service Account Key (JSON File)

1. You'll see your service account in the list
2. Click on the service account name
3. Go to the "Keys" tab (top menu)
4. Click "Add Key" → "Create new key"
5. Choose format: **JSON** (selected by default)
6. Click "Create" ✅
7. **A JSON file will download automatically**
8. **IMPORTANT**: Rename it to `service-account.json`

### 5. Put the File in Your Project

1. Move the downloaded `service-account.json` file to:
   ```
   C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\service-account.json
   ```

2. File structure should look like:
   ```
   Ping-Pong Automation System/
   └── backend/
       └── config/
           └── service-account.json  ← Put it here!
   ```

### 6. Share Your Google Sheet with Service Account

1. **Open the JSON file** you just moved (`service-account.json`)
2. Look for a line that says `"client_email"`
3. Copy the email (looks like: `scraper-service@lead-scraper-xxxxx.iam.gserviceaccount.com`)
4. Go to your Google Sheet: https://docs.google.com/spreadsheets/d/1ExFvqVf2Jf9vzeotB_QCecsW2Nj4WeF6OrspDTckCc0/edit
5. Click the **"Share"** button (top right)
6. Paste the service account email
7. Change permission to: **Editor**
8. **Uncheck** "Notify people"
9. Click "Share" or "Send" ✅

## ✅ That's It! You're Done!

Now when you scrape leads, they will **automatically** appear in your Google Sheet!

### Test It:

1. Go to: http://localhost:5177
2. Click a company button (🎯 TrustAxis, ⚙️ Advanced Mechanix, or 🤖 OptiScheduleAI)
3. Upload a CSV file or use the Chrome extension
4. Watch leads appear in your Google Sheet! 🎉

---

## Troubleshooting

### "Service account file not found"
- Make sure the file is at: `backend/config/service-account.json`
- Check the file name is exactly `service-account.json`

### "Permission denied"
- Make sure you shared the Google Sheet with the service account email
- Make sure you gave "Editor" permission (not "Viewer")

### "No spreadsheet ID configured"
- Check your `.env` file has: `GOOGLE_SPREADSHEET_ID=1ExFvqVf2Jf9vzeotB_QCecsW2Nj4WeF6OrspDTckCc0`

---

## 💰 Cost: $0 (FREE!)

✅ Google Cloud Project: FREE
✅ Google Sheets API: FREE
✅ Service Account: FREE
✅ No credit card required!
✅ No limits for your use case!

---

## 🔒 Security Note

- Keep `service-account.json` private (it's in `.gitignore`)
- Don't share it publicly
- It only has access to Google Sheets, nothing else
