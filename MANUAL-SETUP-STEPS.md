# ✅ MANUAL SETUP - Issue Fixed

The auto-setup page had a connection issue, but I've added your Gemini API key directly to the `.env` file!

---

## ✅ STEP 1: GEMINI API KEY - DONE!

Your API key has been added to `.env` file:
```
AIzaSyA3gph_f62jJBEa39O29%20b6volxLyACg
```

---

## 📝 STEP 2: ADD SERVICE ACCOUNT JSON

Now you just need to add your service account JSON file:

### **Option A: Move the Downloaded File**

1. **Find your downloaded JSON file:**
   - Look in your Downloads folder
   - File name looks like: `lead-scraper-xxxxx-abc123.json`

2. **Rename it:**
   - Right-click → Rename
   - Change to exactly: `service-account.json`

3. **Move it to:**
   ```
   C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\service-account.json
   ```

### **Option B: Haven't Downloaded Yet?**

If you haven't created/downloaded the service account yet:

1. Go to: https://console.cloud.google.com/
2. Create project: "Lead Scraper"
3. Enable Google Sheets API
4. Create Service Account: "scraper-service"
5. Download JSON key
6. Follow Option A above to move it

---

## 📧 STEP 3: SHARE GOOGLE SHEET

Once you've moved the service-account.json file:

1. **Open the JSON file in Notepad**
2. **Find this line:**
   ```json
   "client_email": "scraper-service@lead-scraper-xxxxx.iam.gserviceaccount.com"
   ```
3. **Copy that email address**

4. **Go to your Google Sheet:**
   ```
   https://docs.google.com/spreadsheets/d/1ExFvqVf2Jf9vzeotB_QCecsW2Nj4WeF6OrspDTckCc0/edit
   ```

5. **Share it:**
   - Click "Share" (green button, top right)
   - Paste the service account email
   - Set to "Editor"
   - Uncheck "Notify people"
   - Click "Share"

---

## 🔄 STEP 4: RESTART BACKEND

After adding the service account file, restart the backend to load the new configuration:

1. **In your terminal** (where backend is running)
2. **Press Ctrl+C** to stop the server
3. **Run again:**
   ```bash
   npm run dev
   ```

Or just close the terminal and run this in a new terminal:
```bash
cd "C:\Users\Hamza\Documents\Ping-Pong Automation System"
npm run dev
```

---

## ✅ VERIFICATION

Check these files exist:

### 1. Gemini API Key in .env
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\.env
```
Should contain:
```
GEMINI_API_KEY=AIzaSyA3gph_f62jJBEa39O29%20b6volxLyACg
```
✅ **DONE!**

### 2. Service Account JSON
```
C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\service-account.json
```
Should contain JSON with `client_email` and `private_key`
⏳ **TODO: Add this file**

### 3. Google Sheet Shared
Your sheet should be shared with the service account email from the JSON file
⏳ **TODO: Share the sheet**

---

## 🚀 READY TO SCRAPE!

Once all 3 items above are ✅, you can start scraping:

1. **Go to:** http://localhost:5177
2. **Click a company button:**
   - 🎯 TrustAxis
   - ⚙️ Advanced Mechanix
   - 🤖 OptiScheduleAI
3. **Upload CSV file**
4. **Watch leads appear in Google Sheets!**

---

## 🆘 NEED HELP?

### Can't find Downloads folder?
Press `Windows Key + E` → Click "Downloads" on the left

### Can't find service account file?
Look for a file that:
- Was recently downloaded
- Has `.json` extension
- Name contains your project name (like "lead-scraper")

### Backend won't restart?
```bash
# Kill all node processes
taskkill /F /IM node.exe

# Start fresh
cd "C:\Users\Hamza\Documents\Ping-Pong Automation System"
npm run dev
```

### Still having issues?
Check the backend logs in the terminal for any error messages.

---

**You're almost there! Just add the service account JSON file and share the Google Sheet!** 🎉
