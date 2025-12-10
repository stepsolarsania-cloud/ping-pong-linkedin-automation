# 🚀 COMPLETE Setup Guide - Step by Step

**Follow this guide EXACTLY to set up your FREE lead scraping system!**

---

## 📋 Table of Contents

1. [Get FREE Gemini API Key](#step-1-get-free-gemini-api-key)
2. [Create Google Service Account](#step-2-create-google-service-account)
3. [Configure the System](#step-3-configure-the-system)
4. [Test Everything Works](#step-4-test-everything-works)

---

# Step 1: Get FREE Gemini API Key

## 1.1 Go to Google AI Studio

**Open this link in your browser:**
```
https://aistudio.google.com/app/apikey
```

## 1.2 Sign In

- Sign in with your Google account
- If you don't have one, create a free Google account

## 1.3 Create API Key

1. Click the **"Create API Key"** button (big blue button)
2. You'll see two options:
   - **"Create API key in new project"** ← Choose this if first time
   - **"Create API key in existing project"** ← Only if you already have a Google Cloud project

3. Click **"Create API key in new project"**

## 1.4 Copy Your API Key

1. A popup will appear with your API key
2. It looks like: `AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567`
3. Click the **"Copy"** button
4. **SAVE THIS KEY SOMEWHERE SAFE** (you'll need it in Step 3)

✅ **You're done with Step 1!** No credit card required, 100% free forever!

---

# Step 2: Create Google Service Account

## 2.1 Go to Google Cloud Console

**Open this link:**
```
https://console.cloud.google.com/
```

## 2.2 Create a New Project

1. Click the **project dropdown** (top left, next to "Google Cloud")
2. Click **"New Project"** (top right of popup)
3. Fill in:
   - **Project name:** `Lead Scraper` (or anything you want)
   - **Location:** Leave as "No organization"
4. Click **"Create"**
5. Wait 10 seconds for project creation

## 2.3 Enable Google Sheets API

1. Make sure your new project is selected (check top left)
2. Click **☰ Menu** (three lines, top left)
3. Go to: **APIs & Services** → **Library**
4. In the search box, type: `Google Sheets API`
5. Click on **"Google Sheets API"**
6. Click the big blue **"Enable"** button
7. Wait 5 seconds

## 2.4 Create Service Account

1. Click **☰ Menu** (three lines, top left)
2. Go to: **APIs & Services** → **Credentials**
3. Click **"+ Create Credentials"** (top button)
4. Select **"Service Account"**

### Fill in the form:

**Step 1: Service account details**
- **Service account name:** `scraper-service`
- **Service account ID:** (auto-filled, leave as is)
- **Description:** `Lead scraper service`
- Click **"Create and Continue"**

**Step 2: Grant access (SKIP THIS)**
- Click **"Continue"** (don't fill anything)

**Step 3: Grant users access (SKIP THIS)**
- Click **"Done"** (don't fill anything)

## 2.5 Download Service Account Key (JSON File)

1. You'll see your service account in the list
2. Click on the **service account email** (looks like: `scraper-service@lead-scraper-xxxxx.iam.gserviceaccount.com`)
3. Click the **"Keys"** tab (top menu)
4. Click **"Add Key"** → **"Create new key"**
5. Choose format: **JSON** (selected by default)
6. Click **"Create"**
7. **A JSON file will download automatically to your Downloads folder**

## 2.6 Move the JSON File to Your Project

### Windows:

1. Open your **Downloads** folder
2. Find the file (looks like: `lead-scraper-xxxxx-abc123.json`)
3. **Right-click** → **Rename** → Change name to exactly: `service-account.json`
4. **Copy** this file
5. Navigate to: `C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\`
6. **Paste** the file here

**Final location should be:**
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\service-account.json
```

## 2.7 Share Your Google Sheet with Service Account

1. **Open the JSON file** you just moved (`backend\config\service-account.json`)
2. Look for the line that says `"client_email":`
3. Copy the email address (example: `scraper-service@lead-scraper-xxxxx.iam.gserviceaccount.com`)

4. **Open your Google Sheet:**
   ```
   https://docs.google.com/spreadsheets/d/1ExFvqVf2Jf9vzeotB_QCecsW2Nj4WeF6OrspDTckCc0/edit
   ```

5. Click the **"Share"** button (top right, green button)
6. Paste the service account email in the text box
7. Change permission to: **"Editor"** (click the dropdown)
8. **UNCHECK** "Notify people" (very important!)
9. Click **"Share"** or **"Send"**

✅ **You're done with Step 2!** The hardest part is over!

---

# Step 3: Configure the System

You have **TWO options** to configure the system:

## Option A: Automated Setup (RECOMMENDED - Easy!)

### 1. Make Sure Servers Are Running

Open Command Prompt and run:
```bash
cd "C:\Users\Hamza\Documents\Ping-Pong Automation System"
npm run dev
```

Wait until you see:
```
✅ IAM Lead Qualifier API is ready!
```

### 2. Open Auto-Setup Page

Double-click this file:
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\auto-setup.html
```

Or open it in your browser by typing:
```
file:///C:/Users/Hamza/Documents/Ping-Pong%20Automation%20System/auto-setup.html
```

### 3. Follow the 3-Step Wizard

**Step 1: Gemini API Key**
1. Paste your Gemini API key from Step 1
2. Click **"Save & Continue"**

**Step 2: Service Account**
1. Open `backend\config\service-account.json` in Notepad
2. Copy **ALL** the text (Ctrl+A, then Ctrl+C)
3. Paste it in the text area
4. Click **"Save & Continue"**
5. You'll see an alert with the service account email - **make sure you shared your Google Sheet with this email!**

**Step 3: Test Configuration**
1. Click **"Test Configuration"**
2. Wait 5 seconds
3. If all tests pass, you're done! 🎉

---

## Option B: Manual Setup (Advanced)

### 1. Add Gemini API Key to .env

1. Open this file in Notepad:
   ```
   C:\Users\Hamza\Documents\Ping-Pong Automation System\.env
   ```

2. Find this line:
   ```env
   GEMINI_API_KEY=your-gemini-api-key-here
   ```

3. Replace `your-gemini-api-key-here` with your actual Gemini API key from Step 1:
   ```env
   GEMINI_API_KEY=AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567
   ```

4. Save the file (Ctrl+S)

### 2. Verify Service Account File

Make sure this file exists:
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\service-account.json
```

If not, go back to Step 2.6

### 3. Restart Backend Server

1. Press **Ctrl+C** in the terminal where backend is running
2. Run again:
   ```bash
   cd backend
   npm run dev
   ```

3. Wait for:
   ```
   ✅ IAM Lead Qualifier API is ready!
   ```

---

# Step 4: Test Everything Works

## 4.1 Check Backend is Running

Open your browser and go to:
```
http://localhost:3002/api/health
```

You should see:
```json
{
  "status": "healthy",
  "timestamp": "2025-12-09T..."
}
```

## 4.2 Check Frontend is Running

Open your browser and go to:
```
http://localhost:5177
```

You should see the lead scraper interface with 3 company buttons:
- 🎯 TrustAxis
- ⚙️ Advanced Mechanix
- 🤖 OptiScheduleAI

## 4.3 Test with Sample Lead (Optional)

Create a test CSV file with this content:

**test-leads.csv:**
```csv
Name,Location,Job Position,Company,Industry,Years in Company,Company Size,Mutual Connections,Email,LinkedIn URL
John Smith,San Francisco CA,VP of Engineering,Tech Corp,Software,3,500-1000,12,john@techcorp.com,https://linkedin.com/in/johnsmith
```

1. Go to http://localhost:5177
2. Click **🎯 TrustAxis** button
3. Upload the CSV file
4. Wait 10-20 seconds
5. Check your Google Sheet - the lead should appear in the "TrustAxis" tab!

---

# 🎉 You're All Set!

Your system is now ready to scrape and qualify leads for FREE!

## What to Do Next:

### Use Chrome Extension:
1. Go to: `chrome://extensions`
2. Enable "Developer mode" (toggle, top right)
3. Click "Load unpacked"
4. Select folder: `C:\Users\Hamza\Documents\Ping-Pong Automation System\chrome-extension`
5. Go to LinkedIn Sales Navigator
6. Click the extension icon
7. Select a company (TrustAxis, Advanced Mechanix, or OptiScheduleAI)
8. Click "Start"
9. Leads automatically scrape and appear in Google Sheets!

### Upload CSV Files:
1. Go to http://localhost:5177
2. Click company button
3. Upload your CSV file
4. Leads automatically qualify and export to Google Sheets!

---

# 🆘 Troubleshooting

## "Backend server not running"
```bash
cd "C:\Users\Hamza\Documents\Ping-Pong Automation System"
npm run dev
```

## "Service account file not found"
- Check file is at: `backend\config\service-account.json`
- File name must be exactly `service-account.json`

## "Invalid API key"
- Check `.env` has correct Gemini API key
- Key should start with `AIzaSy`
- No spaces before or after the key

## "Permission denied" on Google Sheets
- Share your Google Sheet with service account email
- Give "Editor" permission (not "Viewer")
- Email is in `service-account.json` under `client_email`

## "Rate limit exceeded"
- Free tier: 15 requests per minute
- Wait 1 minute and try again
- System automatically handles rate limiting

## Leads not appearing in Google Sheet
1. Check backend logs for errors
2. Make sure service account file exists
3. Make sure Google Sheet is shared with service account
4. Check spreadsheet ID in `.env` matches your sheet

---

# 💰 Cost Breakdown

✅ **Google Sheets API:** FREE forever
✅ **Google Service Account:** FREE forever
✅ **Google Gemini API:** FREE forever
✅ **Rate Limits:** 15 requests/minute = ~900 leads/hour
✅ **No credit card required!**
✅ **No expiration!**

**Total Cost: $0 FOREVER!** 🎉

---

# 📚 Additional Resources

- **Gemini API Docs:** https://ai.google.dev/docs
- **Google Sheets API:** https://developers.google.com/sheets/api
- **Service Account Guide:** See `GOOGLE-SERVICE-ACCOUNT-SETUP.md`
- **Free Setup Guide:** See `FREE-COMPLETE-SETUP.md`

---

# ✅ Quick Checklist

Before you start scraping, make sure:

- [ ] Gemini API key obtained from https://aistudio.google.com/app/apikey
- [ ] Service account created in Google Cloud Console
- [ ] Google Sheets API enabled
- [ ] Service account JSON downloaded
- [ ] JSON file renamed to `service-account.json`
- [ ] JSON file moved to `backend\config\service-account.json`
- [ ] Google Sheet shared with service account email
- [ ] Gemini API key added to `.env` file (or via auto-setup)
- [ ] Backend server running on port 3002
- [ ] Frontend running on port 5177
- [ ] Test lead successfully added to Google Sheet

**If all boxes are checked, you're ready to scrape leads! 🚀**
