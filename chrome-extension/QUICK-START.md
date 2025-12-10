# Quick Start Guide - IAM Lead Scraper Extension

## 🚀 Installation (2 minutes)

### Step 1: Load Extension in Chrome

1. Open Chrome and go to: `chrome://extensions/`
2. Toggle **"Developer mode"** ON (top-right corner)
3. Click **"Load unpacked"** button
4. Select this folder: `C:\Users\Hamza\Documents\Ping-Pong Automation System\chrome-extension`
5. Extension loaded! ✅

### Step 2: Verify Backend is Running

Make sure your backend is running (it should already be):
- Backend: `http://localhost:3002` ✅
- Frontend: `http://localhost:5177` ✅

## 📖 How to Use

### 1. Go to LinkedIn Sales Navigator
Navigate to: https://www.linkedin.com/sales/search/people

### 2. Search for Leads
Perform your normal LinkedIn Sales Navigator search for the target company's contacts.

### 3. Open the Extension
Click the extension icon in your Chrome toolbar (top-right)

### 4. Choose Company & Start Scraping

**For TrustAxis leads:**
- Click the **"🎯 TrustAxis"** button

**For Advanced Mechanix leads:**
- Click the **"⚙️ Advanced Mechanix"** button

### 5. Watch the Magic Happen! ✨

The extension will:
1. ⚡ Extract all leads from the current page
2. 📊 Show real-time progress
3. 📤 Auto-upload to your backend with the company name
4. ✅ Show success notification when done
5. 🤖 Backend processes leads with Claude AI
6. 📊 Results appear in your Google Sheets (company-specific tabs!)

## 🎯 What You'll See

### In the Extension:
```
✅ Scraped 23 of 25 leads
Status: Scraping leads for TrustAxis...
```

### In Your Backend:
- Leads automatically uploaded
- AI qualification starts immediately
- Progress tracked in database

### In Google Sheets:
```
Your Sheet
├── TrustAxis (tab)          ← TrustAxis leads here
├── Advanced Mechanix (tab)   ← Advanced Mechanix leads here
└── Analytics (optional)
```

## ⚡ Tips & Tricks

### Best Practices:
- **Wait for page load**: Make sure LinkedIn page is fully loaded before scraping
- **One company at a time**: Complete one scraping session before starting another
- **Check results**: View processed leads at `http://localhost:5177`

### Common Issues:

**"Please navigate to LinkedIn Sales Navigator first"**
- Make sure you're on the search results page
- URL should contain: `/sales/search`

**"No leads found"**
- Refresh the LinkedIn page
- Wait a few seconds for content to load
- Scroll down to load more results

**Extension icon missing:**
- This is normal! The extension works without custom icons
- Chrome shows a default icon
- You can add custom icons later (see README.md)

## 📱 Visual Guide

```
Extension Popup
┌─────────────────────────────┐
│   🎯 IAM Lead Scraper       │
│   Ping-Pong Strategy        │
├─────────────────────────────┤
│                             │
│   Select Target Company     │
│                             │
│   ┌─────────────────────┐   │
│   │ 🎯 TrustAxis       │   │
│   │         [Start]    │   │
│   └─────────────────────┘   │
│                             │
│   ┌─────────────────────┐   │
│   │ ⚙️ Advanced Mechanix│   │
│   │         [Start]    │   │
│   └─────────────────────┘   │
│                             │
│   Status: Ready to scrape   │
│                             │
│   ⚠️ Make sure you're on    │
│   LinkedIn Sales Navigator  │
└─────────────────────────────┘
```

## 🎉 You're All Set!

Now you can:
1. Scrape leads from LinkedIn with one click
2. Automatically tag them by company (TrustAxis/Advanced Mechanix)
3. Let AI qualify them
4. View organized results in Google Sheets

**Each company gets its own sheet tab - no more mixing data!**

## 🆘 Need Help?

- Check the full README.md for detailed documentation
- Open Chrome DevTools (F12) for debugging
- Make sure backend is running on port 3002
- Verify you're on LinkedIn Sales Navigator search page

---

**Happy Scraping! 🚀**
