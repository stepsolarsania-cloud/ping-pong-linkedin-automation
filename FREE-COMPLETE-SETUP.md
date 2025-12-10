# 🚀 Complete FREE Setup Guide

**Everything you need to start scraping leads for 100% FREE!**

## What You Need (All FREE!)

1. ✅ Google Service Account (for Google Sheets) - **FREE**
2. ✅ Google Gemini API Key (for AI lead qualification) - **100% FREE FOREVER**

---

## Part 1: Google Sheets Setup (FREE - 5 minutes)

Follow the detailed guide in: `GOOGLE-SERVICE-ACCOUNT-SETUP.md`

**Quick summary:**
1. Create Google Cloud project
2. Enable Google Sheets API
3. Create service account
4. Download JSON key file
5. Put it in `backend/config/service-account.json`
6. Share your Google Sheet with the service account email

---

## Part 2: Google Gemini AI Setup (100% FREE FOREVER - 2 minutes)

### Get Your FREE API Key:

1. Go to: https://aistudio.google.com/app/apikey
2. Click "Get API Key" or "Create API Key"
3. Select "Create API key in new project" (or use existing project)
4. **Copy the key** (starts with `AIzaSy...`)
5. **No credit card required!**
6. **No usage limits for free tier!**

### Why Gemini is Better:

✅ **100% FREE** - No trial period, no credit card
✅ **Generous rate limits** - 15 requests per minute on free tier
✅ **Same quality** - Google's latest AI model
✅ **No expiration** - Free tier lasts forever
✅ **No credit required** - Unlike Anthropic's $5 trial

### Add to Your Project:

**Option 1: Use the Auto-Setup Interface (Recommended)**
1. Open `auto-setup.html` in your browser
2. Follow the 3-step wizard
3. Paste your Gemini API key when prompted
4. Done!

**Option 2: Manual Setup**
1. Open file: `.env` in your project root
2. Find the line: `GEMINI_API_KEY=your-gemini-api-key-here`
3. Replace it with your real key:
   ```env
   GEMINI_API_KEY=AIzaSy-your-actual-key-here
   ```
4. Save the file

---

## Part 3: Final Check

### Your `.env` File Should Look Like:

```env
# Google Gemini API Configuration (FREE!)
GEMINI_API_KEY=AIzaSy-YOUR-REAL-KEY-HERE  ← Your real key

# Google Sheets API Configuration
GOOGLE_CLIENT_ID=test-client-id.apps.googleusercontent.com  ← Keep as is
GOOGLE_CLIENT_SECRET=test-client-secret  ← Keep as is
GOOGLE_REDIRECT_URI=http://localhost:3002/api/sheets/callback  ← Keep as is
GOOGLE_SPREADSHEET_ID=1ExFvqVf2Jf9vzeotB_QCecsW2Nj4WeF6OrspDTckCc0  ← Your sheet ID

# Rest stays the same...
```

### Your Service Account File:

```
backend/config/service-account.json  ← Should exist
```

---

## Part 4: Start the System

### Restart Servers:

```bash
# Stop current servers (Ctrl+C in both terminal windows)

# Start backend
cd backend
npm run dev

# In another terminal, start frontend
cd frontend
npm run dev
```

---

## 🎉 You're Ready!

### Test It Now:

**Method 1: Upload CSV**
1. Go to: http://localhost:5177
2. Click company button (🎯 TrustAxis, ⚙️ Advanced Mechanix, 🤖 OptiScheduleAI)
3. Upload CSV file
4. Watch leads appear in Google Sheet!

**Method 2: Chrome Extension**
1. Reload extension in Chrome
2. Go to LinkedIn Sales Navigator
3. Click extension → Select company → Start scraping
4. Leads automatically added to Google Sheet!

---

## 💰 Total Cost: $0 FOREVER!

- ✅ Google Sheets API: **FREE forever**
- ✅ Service Account: **FREE forever**
- ✅ Google Gemini API: **FREE forever** (no trial, no expiration!)
- ✅ Rate Limits: 15 requests/minute = ~900 leads/hour
- ✅ No credit card required for anything!

---

## Troubleshooting

### "Service account file not found"
- File must be at exactly: `backend/config/service-account.json`

### "Invalid API key" (Gemini)
- Check `.env` has your real Gemini key
- Make sure it starts with `AIzaSy`
- Restart backend server after changing `.env`

### "Permission denied" (Google Sheets)
- Share your Google Sheet with the service account email (from JSON file)
- Give it "Editor" permission

### Leads don't appear in Google Sheet
- Check backend logs for errors
- Make sure service account file exists
- Make sure sheet is shared with service account

---

## Next Steps

Once you've completed setup:
1. Test with a small CSV (2-3 leads)
2. Check Google Sheet for results
3. Start scraping real leads!
4. System will automatically:
   - Qualify leads with AI (FREE!)
   - Add them to correct company sheet
   - Organize by PING/PONG classification

**Happy Scraping! 🎯**
