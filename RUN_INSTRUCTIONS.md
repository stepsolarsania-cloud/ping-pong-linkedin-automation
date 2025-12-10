# How to Run This Project - Step-by-Step

## Quick Start (For Testing)

### Option 1: Use Node.js v20 (Recommended - 5 minutes)

```bash
# 1. Install nvm-windows from:
# https://github.com/coreybutler/nvm-windows/releases
# Download and run nvm-setup.exe

# 2. Open NEW command prompt/terminal and run:
nvm install 20.11.0
nvm use 20.11.0

# 3. Verify Node version
node --version
# Should show: v20.11.0

# 4. Install dependencies
npm install

# 5. Initialize database
npm run db:init

# 6. Start the application
npm run dev

# 7. Open browser
# Frontend: http://localhost:5173
# Backend: http://localhost:3001
```

---

## Option 2: Use Docker (Easiest - 3 minutes)

```bash
# 1. Ensure Docker Desktop is installed and running
docker --version

# 2. Start the entire stack
docker-compose up

# 3. Wait for services to start (~2 minutes)

# 4. Open browser
# Frontend: http://localhost:5173
# Backend: http://localhost:3001
```

---

## Option 3: Fix Current Node.js (15 minutes)

If you want to keep using Node.js v24:

```bash
# 1. Install Visual Studio 2022 Build Tools
# Download from: https://visualstudio.microsoft.com/downloads/#build-tools-for-visual-studio-2022

# 2. During installation, select:
#    ☑ Desktop development with C++
#    ☑ MSVC v143 - VS 2022 C++ x64/x86 build tools
#    ☑ Windows 10/11 SDK

# 3. Restart computer (may be required)

# 4. Install dependencies
npm install

# 5. Initialize database
npm run db:init

# 6. Start the application
npm run dev
```

---

## Testing the System

### Step 1: Verify Services are Running

```bash
# Check if backend is healthy
curl http://localhost:3001/api/health
# Should return: {"status":"healthy"}

# Check if frontend is accessible
# Open: http://localhost:5173
# Should see: "IAM Lead Qualifier" heading
```

### Step 2: Upload Sample Data

```bash
# The project includes sample-leads.csv with 10 test leads
# 1. Open: http://localhost:5173
# 2. Click "Upload File" or drag and drop
# 3. Select: sample-leads.csv
# 4. Watch the processing dashboard
```

### Step 3: Monitor Processing

You should see:
- ✅ Progress bar advancing
- ✅ Current lead being processed
- ✅ Real-time statistics
- ✅ Completion notification

### Step 4: Review Results

After processing:
- ✅ Qualified leads table
- ✅ Lead scores (0-100)
- ✅ Ping-Pong classifications
- ✅ AI reasoning for each decision
- ✅ Industry distribution chart

---

## Running E2E Tests

```bash
# Run the comprehensive test suite
node test-e2e.js

# Expected output:
# ✓ Passed:   99
# ✗ Failed:   3 (if dependencies not fixed)
# ⚠ Warnings: 5 (placeholder credentials)
```

---

## Configuration

### Update API Keys (Required for Production)

Edit `.env` file:

```env
# 1. Get Anthropic API Key
#    Visit: https://console.anthropic.com/settings/keys
#    Click: "Create Key"
#    Copy and paste below:
ANTHROPIC_API_KEY=sk-ant-YOUR-REAL-KEY-HERE

# 2. Get Google OAuth Credentials
#    Visit: https://console.cloud.google.com/apis/credentials
#    Create: OAuth 2.0 Client ID
#    Copy and paste below:
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
```

### Google Sheets Setup (For Export Feature)

```bash
# 1. Go to: https://console.cloud.google.com/

# 2. Create new project:
#    - Name: "IAM Lead Qualifier"
#    - Click "Create"

# 3. Enable Google Sheets API:
#    - Go to: APIs & Services > Library
#    - Search: "Google Sheets API"
#    - Click: "Enable"

# 4. Create OAuth Credentials:
#    - Go to: APIs & Services > Credentials
#    - Click: "Create Credentials" > "OAuth client ID"
#    - Application type: "Web application"
#    - Name: "IAM Lead Qualifier"
#    - Authorized redirect URIs: http://localhost:3000/auth/google/callback
#    - Click: "Create"

# 5. Copy credentials to .env file
```

---

## Common Issues & Solutions

### Issue: "Port 3001 is already in use"

**Windows:**
```bash
netstat -ano | findstr :3001
taskkill /PID <PID_NUMBER> /F
```

**Mac/Linux:**
```bash
lsof -i :3001
kill -9 <PID_NUMBER>
```

### Issue: "Database initialization failed"

```bash
# Create data directory
mkdir data

# Re-run initialization
npm run db:init
```

### Issue: "Cannot find module..."

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Claude API error"

Check:
- ✅ API key is correct in `.env`
- ✅ API key has credits: https://console.anthropic.com/
- ✅ No typos in API key
- ✅ API key starts with "sk-ant-"

### Issue: "Google Sheets authentication failed"

Check:
- ✅ OAuth credentials are correct
- ✅ Redirect URI matches exactly
- ✅ Google Sheets API is enabled
- ✅ OAuth consent screen is configured

---

## Development Commands

```bash
# Start both frontend and backend (development)
npm run dev

# Start only backend
npm run dev:backend

# Start only frontend
npm run dev:frontend

# Build for production
npm run build

# Run tests
npm test

# Run E2E tests
node test-e2e.js

# Lint code
npm run lint

# Format code
npm run format

# Initialize database
npm run db:init

# Clean everything and start fresh
npm run clean
npm install
```

---

## Project URLs

When running locally:

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | http://localhost:5173 | React UI |
| Backend API | http://localhost:3001 | Express API |
| Health Check | http://localhost:3001/api/health | API status |
| API Docs | http://localhost:3001/api/docs | API documentation |

---

## File Structure Quick Reference

```
Ping-Pong Automation System/
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/    # UI components
│   │   ├── services/      # API calls
│   │   └── stores/        # State management
│   └── package.json
│
├── backend/               # Express backend
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── services/      # Business logic
│   │   ├── models/        # Database models
│   │   ├── database/      # DB schema & init
│   │   └── routes/        # API routes
│   └── package.json
│
├── shared/                # Shared TypeScript types
│   └── types/
│
├── data/                  # SQLite database (created on init)
│   └── leads.db
│
├── uploads/               # Uploaded files (created on first upload)
│
├── .env                   # Environment configuration
├── sample-leads.csv       # Test data
├── test-e2e.js           # E2E test suite
└── README.md             # Full documentation
```

---

## Getting Help

### Documentation Files
- **README.md** - Comprehensive documentation
- **SETUP.md** - Detailed setup instructions
- **SETUP_ISSUES_AND_SOLUTIONS.md** - Troubleshooting guide
- **FINAL_TEST_REPORT.md** - E2E test results
- **RUN_INSTRUCTIONS.md** - This file
- **PROJECT_SUMMARY.md** - Project overview
- **QUICK_REFERENCE.md** - Quick reference guide

### Check Logs

**Backend logs:**
```bash
# Backend shows logs in terminal where you ran npm run dev
# Look for errors in the backend terminal
```

**Frontend logs:**
```bash
# Open browser console (F12)
# Check Console tab for errors
```

**Test logs:**
```bash
# E2E test results saved to:
cat test-report.json
```

---

## Success Checklist

After setup, verify:

- [ ] Node.js is correct version (v20.x or v24.x with build tools)
- [ ] Dependencies installed successfully
- [ ] `.env` file exists with configuration
- [ ] Database initialized successfully
- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can access http://localhost:5173
- [ ] Can access http://localhost:3001/api/health
- [ ] Can upload sample-leads.csv
- [ ] Processing completes successfully
- [ ] Results display correctly

---

## Quick Commands Cheat Sheet

```bash
# Setup (first time)
nvm use 20           # Switch to Node 20
npm install          # Install dependencies
npm run db:init      # Initialize database

# Development
npm run dev          # Start both servers
npm test            # Run tests
node test-e2e.js    # Run E2E tests

# Production
npm run build        # Build for production
npm run start:prod   # Start production server

# Troubleshooting
npm run clean        # Clean everything
rm -rf node_modules  # Remove dependencies
npm install          # Reinstall dependencies
```

---

## Performance Tips

### For Large Files (1000+ leads)
```env
# In .env, increase batch size
CLAUDE_BATCH_SIZE=20
```

### For Rate Limiting Issues
```env
# In .env, decrease rate limit
MAX_REQUESTS_PER_MINUTE=30
```

### For Memory Issues
```bash
# Increase Node memory
export NODE_OPTIONS="--max-old-space-size=4096"
npm run dev
```

---

## Ready to Start!

Choose your preferred option above and follow the steps.

**Recommended**: Option 1 (Node v20) for quickest results.

Good luck! 🚀
