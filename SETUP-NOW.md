# 🚀 SETUP RIGHT NOW - Final Steps

## ✅ What You've Completed:
- ✅ Created Google Service Account
- ✅ Downloaded service-account.json file
- ✅ Backend running on port 3002
- ✅ Frontend running on port 5177

---

## 🎯 FINAL SETUP (2 Minutes):

### **Option 1: Use Auto-Setup Page (EASIEST!)**

I've opened `auto-setup.html` in your browser. Complete these 3 steps:

#### **Step 1: Gemini API Key**
1. Go to: https://aistudio.google.com/app/apikey
2. Click "Create API Key"
3. Copy the key (starts with `AIzaSy`)
4. Paste it in Step 1 of the auto-setup page
5. Click "Save & Continue"

#### **Step 2: Service Account JSON**
1. Open the service-account.json file you downloaded
2. Copy ALL the contents (Ctrl+A, Ctrl+C)
3. Paste in Step 2 of the auto-setup page
4. Click "Save & Continue"
5. **IMPORTANT:** Note the service account email shown
6. Share your Google Sheet with that email (Editor permission)

#### **Step 3: Test**
1. Click "Test Configuration"
2. If all green checkmarks → You're done! 🎉

---

### **Option 2: Manual Setup**

If auto-setup doesn't work, do this manually:

**1. Add Gemini API Key to .env:**
```bash
# Open this file:
C:\Users\Hamza\Documents\Ping-Pong Automation System\.env

# Add this line (replace with your actual key):
GEMINI_API_KEY=AIzaSyYourActualKeyHere
```

**2. Move service-account.json:**
```bash
# Move your downloaded file to:
C:\Users\Hamza\Documents\Ping-Pong Automation System\backend\config\service-account.json
```

**3. Restart backend:**
```bash
# Press Ctrl+C in terminal, then:
npm run dev
```

---

## 📊 START SCRAPING

Once setup is complete, you have 2 options:

### **Method 1: Upload CSV (http://localhost:5177)**

I've opened this in your browser. To use it:

1. **Click a company button:**
   - 🎯 **TrustAxis** - For IAM/security leads
   - ⚙️ **Advanced Mechanix** - For engineering/manufacturing leads
   - 🤖 **OptiScheduleAI** - For scheduling/optimization leads

2. **Upload your CSV file** with these columns:
   - Name
   - Location
   - Job Position
   - Company
   - Industry
   - Years in Company
   - Company Size
   - Mutual Connections
   - Email (optional)
   - LinkedIn URL

3. **Wait for processing** (you'll see progress)

4. **Check your Google Sheet** - leads appear automatically!
   - Sheet URL: https://docs.google.com/spreadsheets/d/1ExFvqVf2Jf9vzeotB_QCecsW2Nj4WeF6OrspDTckCc0/edit

---

### **Method 2: Chrome Extension (LinkedIn Scraper)**

**Setup Extension:**
1. Open Chrome
2. Go to: `chrome://extensions`
3. Enable "Developer mode" (toggle, top right)
4. Click "Load unpacked"
5. Select folder: `C:\Users\Hamza\Documents\Ping-Pong Automation System\chrome-extension`

**Use Extension:**
1. Go to LinkedIn Sales Navigator
2. Search for your target leads
3. Click the extension icon (puzzle piece → your extension)
4. Select company (TrustAxis, Advanced Mechanix, or OptiScheduleAI)
5. Click "Start"
6. Leads automatically scrape and appear in Google Sheets!

---

## 🔍 What Happens When You Scrape:

1. **Lead Data Captured** → Name, company, position, etc.
2. **AI Qualification** → Gemini AI analyzes each lead (FREE!)
3. **Scoring** → Gets service fit, decision maker, and industry scores
4. **Classification** → Marked as PING (primary target) or PONG (connection)
5. **Auto-Export** → Appears in your Google Sheet instantly
6. **Organized** → Sorted by company tab with all qualification data

---

## 📋 Your Google Sheet Tabs:

- **TrustAxis** - IAM/security leads
- **AdvancedMechanix** - Engineering/manufacturing leads
- **Optischedulerai** - Scheduling/optimization leads

Each tab has columns:
- Name, Location, Job Position, Company, Industry
- Contact info (Email, LinkedIn, Mutual Connections)
- Scores (Service Fit, Decision Maker, Industry Need, Overall Lead Score)
- Classification (PING/PONG/NEUTRAL)
- Priority (High/Medium/Low)
- AI Reasoning
- Recommended Action
- Processed Date

---

## 🆘 Troubleshooting

### "Backend not responding"
Check if backend is running:
```bash
# Should see: ✅ IAM Lead Qualifier API is ready!
# If not, restart:
cd "C:\Users\Hamza\Documents\Ping-Pong Automation System"
npm run dev
```

### "Permission denied on Google Sheets"
1. Open service-account.json
2. Find "client_email"
3. Go to your Google Sheet
4. Click "Share"
5. Paste that email
6. Set to "Editor"
7. Click "Share"

### "Invalid API key"
1. Get key from: https://aistudio.google.com/app/apikey
2. Add to .env: `GEMINI_API_KEY=AIzaSy...`
3. Restart backend

### Leads not appearing
1. Check backend logs for errors
2. Verify service-account.json exists in backend/config/
3. Verify Google Sheet is shared with service account
4. Check spreadsheet ID in .env matches your sheet

---

## ✅ Quick Verification:

**Check these are working:**
- [ ] Backend running: http://localhost:3002/api/health
- [ ] Frontend open: http://localhost:5177
- [ ] Gemini API key added
- [ ] Service account JSON in backend/config/
- [ ] Google Sheet shared with service account email

**If all checked, you're ready to scrape! 🚀**

---

## 💡 Example Test:

Create a file `test-lead.csv`:
```csv
Name,Location,Job Position,Company,Industry,Years in Company,Company Size,Mutual Connections,Email,LinkedIn URL
John Smith,San Francisco CA,VP of Engineering,Tech Corp,Software,3,500-1000,12,john@techcorp.com,https://linkedin.com/in/johnsmith
```

1. Go to http://localhost:5177
2. Click 🎯 TrustAxis
3. Upload test-lead.csv
4. Wait 10-20 seconds
5. Check your Google Sheet → "TrustAxis" tab
6. You should see John Smith with AI qualification!

---

## 🎉 You're All Set!

**Next:** Use the scraper to qualify your real leads and watch them automatically organize in Google Sheets!

**Cost:** $0 FOREVER (Gemini is completely free!)

**Questions?** See COMPLETE-SETUP-GUIDE.md
