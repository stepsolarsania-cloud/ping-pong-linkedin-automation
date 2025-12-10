# Setup Guide - IAM Lead Qualifier

## Quick Start (5 Minutes)

Follow these steps to get your AI-Powered Lead Qualification System running:

### Step 1: Install Dependencies (2 minutes)

```bash
# Navigate to project directory
cd "C:\Users\Hamza\Documents\Ping-Pong Automation System"

# Install all dependencies
npm install
```

This will install dependencies for root, frontend, and backend.

### Step 2: Configure Environment Variables (2 minutes)

1. **Copy the environment template:**

```bash
copy .env.example .env
```

2. **Edit `.env` file** and add your credentials:

```env
# Required: Your Anthropic API Key
ANTHROPIC_API_KEY=sk-ant-your-key-here

# Required: Your Google OAuth Credentials
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:3000/auth/google/callback
```

**Where to get these:**
- **Anthropic API Key**: https://console.anthropic.com/settings/keys
- **Google OAuth Credentials**: https://console.cloud.google.com/apis/credentials

### Step 3: Initialize Database (30 seconds)

```bash
npm run db:init
```

You should see: "✓ Database initialization complete!"

### Step 4: Start the Application (30 seconds)

```bash
npm run dev
```

The application will start:
- 🎨 **Frontend**: http://localhost:5173
- 🚀 **Backend API**: http://localhost:3001

## Getting Google OAuth Credentials

### Quick Setup (5 minutes)

1. **Go to Google Cloud Console:**
   - Visit: https://console.cloud.google.com/
   - Sign in with your Google account

2. **Create a New Project:**
   - Click "Select a Project" → "New Project"
   - Name: "IAM Lead Qualifier"
   - Click "Create"

3. **Enable Google Sheets API:**
   - Navigate to "APIs & Services" → "Library"
   - Search for "Google Sheets API"
   - Click "Enable"

4. **Create OAuth Credentials:**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - Choose "Web application"
   - Name: "IAM Lead Qualifier"
   - Add Authorized redirect URI: `http://localhost:3000/auth/google/callback`
   - Click "Create"

5. **Copy Credentials:**
   - Copy the "Client ID" and "Client secret"
   - Paste them into your `.env` file

## Testing Your Setup

### 1. Check Backend Health

Open in browser: http://localhost:3001/api/health

Should return:
```json
{
  "status": "healthy",
  "timestamp": "2025-..."
}
```

### 2. Test File Upload

1. Create a sample CSV file (`test-leads.csv`):

```csv
Name,Location,Job Position,Company Name,Industry,Years in Company,Company Size,Mutual Connections,Email,LinkedIn URL
John Smith,San Francisco CA,VP of IT Security,HealthCare Corp,Hospital & Health Care,3,5000-10000,12,john.smith@healthcare.com,https://linkedin.com/in/johnsmith
Sarah Johnson,New York NY,Director of Information Security,Global Insurance Inc,Insurance,5,10000+,8,sarah.j@globalins.com,https://linkedin.com/in/sarahjohnson
```

2. Upload the file through the web interface
3. Watch the processing in real-time
4. View the qualified leads

## Common Issues & Solutions

### Issue: "ANTHROPIC_API_KEY is required"

**Solution**: Make sure you've added your API key to `.env`:
```env
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
```

### Issue: "Port 3001 is already in use"

**Solution**: Kill the process using the port:

**Windows:**
```bash
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -i :3001
kill -9 <PID>
```

### Issue: "Database initialization failed"

**Solution**: Ensure the `data` directory exists:
```bash
mkdir data
npm run db:init
```

### Issue: Google Sheets authentication fails

**Solution**:
1. Check that redirect URI in Google Console matches exactly
2. Enable Google Sheets API in Google Cloud Console
3. Try re-authorizing through the app

## File Structure Overview

```
iam-lead-qualifier/
├── backend/           # Node.js/Express API
│   ├── src/
│   │   ├── services/  # Business logic (Claude AI, file parsing, etc.)
│   │   ├── models/    # Database operations
│   │   └── server.ts  # Main server file
│   └── package.json
│
├── frontend/          # React application
│   ├── src/
│   │   ├── components/# UI components
│   │   ├── services/  # API calls
│   │   └── App.tsx    # Main app
│   └── package.json
│
├── shared/            # Shared TypeScript types
├── data/              # SQLite database (created on init)
├── uploads/           # Uploaded files (created on first upload)
├── .env               # Your configuration (create from .env.example)
└── README.md          # Full documentation
```

## Next Steps

1. **Upload Your First File:**
   - Export leads from LinkedIn Sales Navigator
   - Drag & drop into the application
   - Watch Claude AI qualify each lead

2. **Review Results:**
   - Check lead scores and classifications
   - Read AI reasoning for each decision
   - Filter by qualification status

3. **Export to Google Sheets:**
   - Click "Export to Google Sheets"
   - Authorize (first time only)
   - View your organized leads with analytics

## Development Commands

```bash
# Start development servers
npm run dev

# Start only backend
npm run dev:backend

# Start only frontend
npm run dev:frontend

# Build for production
npm run build

# Run tests
npm test

# Format code
npm run format

# Lint code
npm run lint
```

## Getting Help

- **Documentation**: See `README.md` for full documentation
- **API Docs**: See `docs/API.md` for API endpoints
- **Deployment**: See `docs/DEPLOYMENT.md` for production setup

## Tips for Best Results

1. **LinkedIn Export Quality:**
   - Include all available fields
   - Export only decision-makers (Directors+)
   - Focus on target industries

2. **API Usage:**
   - Claude AI processes ~3 leads per second
   - 100 leads ≈ 5 minutes
   - Monitor your API quota

3. **Data Organization:**
   - Use descriptive file names
   - Export to separate sheets per campaign
   - Review analytics regularly

## Sample LinkedIn Export Columns

Ensure your LinkedIn export includes these columns:
- ✅ Name (required)
- ✅ Location (required)
- ✅ Job Position (required)
- ✅ Company Name (required)
- ✅ Industry (required)
- ✅ Company Size (required)
- ✅ LinkedIn URL (required)
- ⚪ Years in Company (optional)
- ⚪ Mutual Connections (optional)
- ⚪ Email (optional)
- ⚪ Person Status (optional)

## System Requirements

- **OS**: Windows 10+, macOS 10.15+, or Linux
- **RAM**: 4GB minimum, 8GB recommended
- **Disk**: 500MB free space
- **Browser**: Chrome, Firefox, Safari, or Edge (latest versions)
- **Internet**: Stable connection for API calls

## Success!

If you see the dashboard and can upload a file, you're all set! 🎉

The system is now:
- ✅ Processing LinkedIn exports
- ✅ Qualifying leads with Claude AI
- ✅ Implementing Ping-Pong strategy
- ✅ Exporting to Google Sheets
- ✅ Providing real-time analytics

Happy prospecting! 🚀
