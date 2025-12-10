# 🔌 Chrome Extension Setup - LinkedIn Scraper

## 📋 STEPS TO INSTALL EXTENSION

I've opened Chrome's extensions page. Follow these steps exactly:

### **STEP 1: Enable Developer Mode**

1. Look at the **top right** of the extensions page
2. Find the toggle that says **"Developer mode"**
3. **Turn it ON** (it should turn blue)

### **STEP 2: Load the Extension**

1. Click the **"Load unpacked"** button (appears after enabling Developer mode)
2. A file browser will open
3. Navigate to:
   ```
   C:\Users\Hamza\Documents\Ping-Pong Automation System\chrome-extension
   ```
4. Click **"Select Folder"**

### **STEP 3: Verify Extension is Loaded**

You should see a new extension card with:
- **Name:** Lead Scraper (or similar)
- **ID:** A random string
- **Status:** Enabled

---

## 🚀 HOW TO USE THE EXTENSION

### **STEP 1: Go to LinkedIn Sales Navigator**

Open a new tab and go to:
```
https://www.linkedin.com/sales/
```

Log in if needed, then search for your target leads.

### **STEP 2: Open the Extension**

1. **Click the puzzle piece icon** (🧩) in Chrome toolbar (top right)
2. **Find "Lead Scraper"** in the list
3. **Click it** to open the popup

You should see 3 company buttons:
- 🎯 **TrustAxis**
- ⚙️ **Advanced Mechanix**
- 🤖 **OptiScheduleAI**

### **STEP 3: Select Company and Start Scraping**

1. **Click the company button** for the leads you're scraping
   - Button will turn blue when selected

2. **Click "Start" button** at the bottom

3. **Watch the scraping happen:**
   - Extension scrapes visible leads on the page
   - Sends them to backend API
   - Gemini AI qualifies each lead
   - Exports to Google Sheets automatically

4. **Check your Google Sheet** - Leads appear in the correct company tab!

---

## 📊 WHAT GETS SCRAPED

The extension extracts from LinkedIn Sales Navigator:
- ✅ Name
- ✅ Job Position
- ✅ Company Name
- ✅ Location
- ✅ Industry
- ✅ Company Size
- ✅ Mutual Connections
- ✅ LinkedIn Profile URL
- ✅ Email (if visible)
- ✅ Years in Company (if visible)

---

## 🎯 SCRAPING WORKFLOW

```
LinkedIn → Extension → Backend API → Gemini AI → Google Sheets
```

1. **You:** Search for leads on LinkedIn Sales Navigator
2. **Extension:** Scrapes lead data from the page
3. **Backend:** Receives leads and queues them for processing
4. **Gemini AI:** Qualifies each lead (scores, classification)
5. **Google Sheets:** Leads appear in correct company tab

**All automated! All FREE!** 🎉

---

## 💡 PRO TIPS

### Scrape Multiple Pages:
1. Scrape current page
2. Go to next page in LinkedIn
3. Open extension again
4. Scrape again
5. Repeat for all pages

### Best Practices:
- ✅ Select company BEFORE clicking Start
- ✅ Wait for scraping to complete before closing
- ✅ Scrape in batches (don't overload at once)
- ✅ Check Google Sheet after each batch
- ✅ Gemini processes ~15 leads/minute (free tier)

### Multiple Companies:
- Scrape for TrustAxis → Click TrustAxis button → Start
- Scrape for Advanced Mechanix → Click Advanced Mechanix button → Start
- Each company's leads go to its own sheet tab

---

## 🆘 TROUBLESHOOTING

### Extension not showing up?
- Make sure Developer mode is ON
- Click "Load unpacked" and select the `chrome-extension` folder
- Reload the extensions page (F5)

### "Receiving end does not exist" error?
- This is normal on first load
- Extension will automatically inject the content script
- Try clicking Start again after 2 seconds

### No leads scraped?
- Make sure you're on LinkedIn Sales Navigator search results page
- Extension only works on sales navigator, not regular LinkedIn
- Check backend logs for errors

### Leads not appearing in Google Sheet?
- Check that backend is running (terminal should show "API is ready!")
- Verify Google Sheet is shared with service account
- Check backend logs for API errors
- Refresh the Google Sheet page

### Wrong company tab?
- Make sure you clicked the correct company button BEFORE clicking Start
- The button you click determines which tab leads go to

---

## 📍 EXTENSION FILE LOCATION

```
C:\Users\Hamza\Documents\Ping-Pong Automation System\chrome-extension\
├── manifest.json        ← Extension configuration
├── popup.html          ← Extension popup interface (3 buttons)
├── popup.js            ← Handles company selection and scraping
├── content.js          ← Scrapes data from LinkedIn page
├── background.js       ← Manages communication
└── styles.css          ← Popup styling
```

---

## ✅ VERIFICATION

After loading extension, you should see:

1. **In chrome://extensions:**
   - Extension card with name and ID
   - Status: Enabled
   - No errors shown

2. **When you click the extension:**
   - Popup appears
   - Shows 3 company buttons
   - Shows "Start" button
   - All buttons are clickable

3. **On LinkedIn Sales Navigator:**
   - Extension icon is active (not grayed out)
   - Clicking it opens the popup
   - Scraping works without errors

---

## 🎉 YOU'RE READY!

Once the extension is loaded:
1. Go to LinkedIn Sales Navigator
2. Search for your target leads
3. Open the extension (🧩 → Lead Scraper)
4. Select company
5. Click Start
6. Watch leads appear in Google Sheets!

**Happy Scraping! 🚀**
