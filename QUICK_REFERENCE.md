# Quick Reference Card

## 🚀 Start the App
```bash
cd "C:\Users\Hamza\Documents\Ping-Pong Automation System"
npm run dev
```

## 🌐 URLs
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health

## 📝 Essential Commands

| Command | Purpose |
|---------|---------|
| `npm install` | Install all dependencies |
| `npm run dev` | Start both frontend & backend |
| `npm run db:init` | Initialize database |
| `npm run build` | Build for production |
| `npm test` | Run tests |

## ⚙️ Environment Variables

Required in `.env`:
```env
ANTHROPIC_API_KEY=sk-ant-your-key-here
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-secret
```

## 📊 Lead Scoring

- **90-100**: Exceptional fit (immediate priority)
- **75-89**: Strong fit (high priority)
- **60-74**: Good fit (medium priority)
- **Below 60**: Not qualified

## 🎯 Classifications

- **PING**: Primary target (decision maker in ideal industry)
- **PONG**: Valuable connection (related to other targets)
- **NEUTRAL**: Doesn't fit strategy

## 📁 File Requirements

**Required Columns:**
- Name
- Company Name
- Job Position
- Industry
- Location
- Company Size
- LinkedIn URL

**Supported Formats**: CSV, XLSX, XLS (max 10MB)

## 🔑 API Keys

### Anthropic
1. Go to: https://console.anthropic.com/settings/keys
2. Create API key
3. Copy to `.env`

### Google OAuth
1. Go to: https://console.cloud.google.com/apis/credentials
2. Create OAuth 2.0 Client ID
3. Add redirect URI: `http://localhost:3000/auth/google/callback`
4. Copy credentials to `.env`

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port in use | Kill process: `taskkill /F /IM node.exe` |
| API key error | Check `.env` file exists and has valid keys |
| Database error | Run: `npm run db:init` |
| Google auth fails | Verify redirect URI matches exactly |

## 📦 Project Structure

```
├── backend/src/
│   ├── services/      # Claude AI, file parsing, Google Sheets
│   ├── models/        # Database operations
│   └── server.ts      # Main server
├── frontend/src/
│   ├── components/    # UI components
│   └── App.tsx        # Main app
└── .env               # Configuration (YOU CREATE THIS)
```

## 🎓 Workflow

1. **Upload** → CSV/Excel from LinkedIn
2. **Process** → AI qualification (3 sec/lead)
3. **Review** → Filter and examine results
4. **Export** → Google Sheets with analytics

## 💡 Pro Tips

✅ Export only decision-makers from LinkedIn
✅ Include email addresses when available
✅ Focus on target industries
✅ Review AI reasoning to improve targeting
✅ Use Ping-Pong classification for strategic outreach
✅ Export to Sheets for team collaboration

## 📞 Documentation

- **Full Guide**: README.md
- **Setup**: SETUP.md
- **Deployment**: docs/DEPLOYMENT.md
- **Summary**: PROJECT_SUMMARY.md

## 🎯 Target Profiles

**Ideal Lead:**
- Title: Director, VP, CXO, Owner
- Industry: Healthcare, Banking, Insurance, Oil & Gas
- Company Size: 500+ employees
- Department: IT, Security, Compliance

**Key Indicators:**
- High data sensitivity industry
- Regulatory compliance requirements
- Large organization with complex security needs
- Decision-making authority

---

**Need Help?** Check README.md or SETUP.md for detailed instructions.
