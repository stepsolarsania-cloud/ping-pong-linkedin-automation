# 🔥 SCRAPE DIRECTLY FROM LINKEDIN SALES NAVIGATOR

## 📋 STEP-BY-STEP INSTRUCTIONS

### **STEP 1: Install Chrome Extension**

I've opened Chrome extensions page (`chrome://extensions/`). Follow these steps:

#### **1.1 Enable Developer Mode**
- Look at **top right corner**
- Find toggle: **"Developer mode"**
- **Turn it ON** (should turn blue)

#### **1.2 Load Extension**
- Click **"Load unpacked"** button (top left)
- File browser will open
- Navigate to: `C:\Users\Hamza\Documents\Ping-Pong Automation System\chrome-extension`
- Click **"Select Folder"**

#### **1.3 Verify Extension Loaded**
- You should see extension card appear
- Name: "Lead Scraper" or "Ping-Pong Lead Scraper"
- Status: **Enabled** (toggle is blue)
- No error messages

✅ **Extension is now installed!**

---

### **STEP 2: Go to LinkedIn Sales Navigator**

Open a new tab and go to:
```
https://www.linkedin.com/sales/search/people
```

**Log in if needed**, then:

1. **Search for your target leads**
   - Use filters (job title, industry, location, company size, etc.)
   - Click "Search"

2. **Wait for results to load**
   - You should see a list of leads
   - Each lead shows: Name, Job Title, Company, Location

3. **Make sure you're on the search results page**
   - URL should contain `/sales/search/people`
   - Leads are visible on the page

---

### **STEP 3: Open the Extension**

Once you're on Sales Navigator with search results:

#### **3.1 Find the Extension Icon**
- Look at Chrome toolbar (top right)
- Click the **puzzle piece icon** (🧩)
- Find **"Lead Scraper"** in the dropdown
- Click it to open

**OR** if extension is pinned:
- Look for the extension icon in toolbar
- Click it directly

#### **3.2 Extension Popup Opens**
You should see:
- Title: "🚀 Lead Scraper"
- 3 company buttons
- Status text
- "Start" button at bottom

---

### **STEP 4: Select Company**

**IMPORTANT:** Click the company button BEFORE clicking Start!

Choose which company these leads are for:

**🎯 TrustAxis**
- For IAM/security/identity governance leads
- Leads go to "TrustAxis" tab in Google Sheet

**⚙️ Advanced Mechanix**
- For engineering/manufacturing/industrial leads
- Leads go to "AdvancedMechanix" tab in Google Sheet

**🤖 OptiScheduleAI**
- For AI/scheduling/optimization leads
- Leads go to "Optischedulerai" tab in Google Sheet

**Click ONE button** - it will turn blue/selected.

---

### **STEP 5: Click "Start" to Scrape**

1. **Click the "Start" button** at the bottom of the popup

2. **Watch the scraping happen:**
   - Extension status updates: "Scraping..."
   - Counter shows: "Scraped X leads"
   - Each lead is extracted from the page

3. **Wait for completion:**
   - Status: "Scraping complete!"
   - Shows total number of leads scraped

---

### **STEP 6: Leads Get Processed Automatically**

After scraping completes:

```
LinkedIn → Extension → Backend → Gemini AI → Google Sheets
```

1. **Extension** sends leads to backend API (http://localhost:3002)
2. **Backend** queues leads for processing
3. **Gemini AI** qualifies each lead:
   - Analyzes job title, company, industry
   - Scores them 0-100 on multiple factors
   - Classifies as PING/PONG/NEUTRAL
4. **Auto-Export** to Google Sheets in correct company tab

**Processing time:** ~4 seconds per lead (15 leads/minute with Gemini free tier)

---

### **STEP 7: Check Google Sheets**

1. **Go to your Google Sheet:**
   ```
   https://docs.google.com/spreadsheets/d/1ExFvqVf2Jf9vzeotB_QCecsW2Nj4WeF6OrspDTckCc0/edit
   ```

2. **Click the correct company tab** (bottom of sheet):
   - TrustAxis
   - Advanced Mechanix
   - Optischedulerai

3. **Refresh the page** (F5 or refresh button)

4. **Leads appear automatically!**
   - Name, Location, Job Position, Company
   - Email, LinkedIn URL, Mutual Connections
   - **AI Scores (0-100):**
     - Service Fit Score
     - Decision Maker Score
     - Industry Need Score
     - Overall Lead Score
   - **Classification:** PING/PONG/NEUTRAL
   - **Priority:** High/Medium/Low
   - **AI Reasoning:** Why they were qualified
   - **Recommended Action:** Next steps
   - **Processed Date:** When added

---

### **STEP 8: Scrape More Pages**

To scrape multiple pages of results:

1. **Scrape current page** (Steps 3-5 above)
2. **Go to next page** in LinkedIn (click "Next" button)
3. **Open extension again** (🧩 icon)
4. **Same company button** (or select different company)
5. **Click "Start"** to scrape next page
6. **Repeat** for all pages

**All leads accumulate in the same Google Sheet tab!**

---

## 🎯 WHAT GETS SCRAPED

The extension extracts from each lead card:

✅ **Name** - From lead profile
✅ **Job Position** - Current title
✅ **Company Name** - Current employer
✅ **Location** - City, State/Country
✅ **Industry** - Company industry
✅ **Company Size** - Number of employees
✅ **Mutual Connections** - Shared connections
✅ **LinkedIn URL** - Profile link
✅ **Email** (if visible) - Contact email
✅ **Years in Company** (if visible) - Tenure

---

## 💡 PRO TIPS

### **Scraping Strategy:**
1. **Search for leads** in LinkedIn Sales Navigator
2. **Refine filters** (job title, industry, location, etc.)
3. **Scrape page by page**
4. **Different companies?** Select different button for each search
5. **Check Google Sheet** after each batch

### **Best Practices:**
- ✅ Wait for page to fully load before scraping
- ✅ Select company button BEFORE clicking Start
- ✅ Scrape in batches (10-25 leads per page)
- ✅ Check backend logs for any errors
- ✅ Refresh Google Sheet to see new leads
- ✅ Gemini processes ~15 leads/minute (free tier)

### **For Multiple Companies:**
Search 1: VP Engineering → Click TrustAxis → Start → Leads go to TrustAxis tab
Search 2: Maintenance Manager → Click Advanced Mechanix → Start → Leads go to AdvancedMechanix tab
Search 3: Operations Director → Click OptiScheduleAI → Start → Leads go to Optischedulerai tab

---

## 🆘 TROUBLESHOOTING

### **Extension not showing up after loading?**
- Refresh extensions page (F5)
- Make sure Developer mode is ON
- Check for error messages on extension card
- Try removing and re-adding the extension

### **Extension popup is blank?**
- Right-click extension icon → "Inspect popup"
- Check console for errors
- Make sure `popup.html` file exists in chrome-extension folder

### **"Receiving end does not exist" error?**
- This is normal on first scrape attempt
- Extension auto-injects content script
- **Wait 2 seconds and click Start again**
- Should work on second try

### **No leads scraped (counter stays at 0)?**
- Make sure you're on Sales Navigator search results page
- URL should contain: `/sales/search/people`
- Leads must be visible on the page
- Try scrolling down to load more leads
- Extension only scrapes visible leads

### **Extension scrapes but leads don't appear in Google Sheet?**

**Check 1:** Backend running?
- Terminal should show: `✅ IAM Lead Qualifier API is ready!`
- If not, run: `npm run dev`

**Check 2:** Backend logs
- Watch terminal while scraping
- Should see: `POST /api/upload` or similar
- Look for error messages

**Check 3:** Gemini API key valid?
- Check `.env` file has: `GEMINI_API_KEY=AIzaSy...`
- Must be a valid key from Google AI Studio

**Check 4:** Service account configured?
- File exists: `backend/config/service-account.json`
- Google Sheet shared with service account email

**Check 5:** Google Sheet permissions?
- Sheet must be shared with: `scraper-service@lead-scrapper-480712.iam.gserviceaccount.com`
- Permission level: **Editor**

### **Leads appear but no AI scores?**
- Backend is processing them
- Takes ~4 seconds per lead
- Refresh Google Sheet after waiting
- Check backend logs for Gemini API errors

### **Wrong company tab?**
- Make sure you clicked correct company button BEFORE Start
- Button should be highlighted/selected
- Can't change after scraping starts

---

## 📊 MONITORING SCRAPING

### **Watch Backend Logs:**
While scraping, your terminal will show:
```
[INFO]: POST /api/upload
[INFO]: Processing 25 leads
[INFO]: Qualifying lead: John Smith
[INFO]: Lead qualified: Score 85
[INFO]: Exporting to Google Sheets
```

### **Check Google Sheet:**
- Refresh periodically
- New leads appear as they're processed
- Sorted by processed date (newest first)

---

## ✅ QUICK START CHECKLIST

Before you start scraping:

- [ ] Extension installed in Chrome
- [ ] Backend running (port 3002)
- [ ] On LinkedIn Sales Navigator search results page
- [ ] Leads visible on the page
- [ ] Extension popup opens when clicked
- [ ] 3 company buttons visible in popup

**All checked? Click a company button and click Start!** 🚀

---

## 🎉 YOU'RE READY!

1. **Install extension** (chrome://extensions/)
2. **Search leads** on LinkedIn Sales Navigator
3. **Open extension** (🧩 icon)
4. **Select company** (click button)
5. **Click "Start"**
6. **Check Google Sheet** for qualified leads!

**Happy Scraping! 🎯**
