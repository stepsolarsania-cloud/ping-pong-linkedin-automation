# Company-Specific Lead Scraping & Qualification

## Overview

The system now intelligently qualifies leads based on the **target company** specified during scraping. Each company (TrustAxis and Advanced Mechanix) has its own business profile, target industries, and ideal customer criteria.

## 🎯 Supported Companies

### 1. TrustAxis (IAM Services)

**What They Do:**
- Identity and Access Management (IAM)
- Security infrastructure
- Compliance solutions

**Target Industries:**
- Healthcare & Hospitals
- Banking & Financial Services
- Insurance
- Oil & Gas
- Construction
- Retail (with sensitive data)

**Ideal Decision Makers:**
- CIO, CISO, CTO
- VP/Director of IT
- Head of Security
- Head of Compliance
- Risk Management Directors

**Company Size:** 500+ employees

### 2. Advanced Mechanix (Engineering Services)

**What They Do:**
- Electrical design and drafting
- Civil & structural engineering
- 3D modeling and BIM services
- Solar backend engineering
- Industrial power system design

**Target Industries:**
- Mining and mineral operations
- Industrial manufacturing
- Commercial real estate/construction
- Solar energy companies
- Utility and power distribution
- Engineering consulting firms

**Ideal Decision Makers:**
- Engineering Managers
- Project Managers
- Director of Engineering
- VP of Operations
- Head of Facilities
- Chief Engineer
- Plant Managers

**Company Size:** 200+ employees

## 🔄 How It Works

### Step 1: Scraping with Company Button

When you click either button in the Chrome extension:
```
🎯 TrustAxis Button → Tags leads for TrustAxis
⚙️ Advanced Mechanix Button → Tags leads for Advanced Mechanix
```

### Step 2: Data Upload

- Leads are automatically uploaded to the backend
- **Company name is included** in the upload
- System creates a session tagged with the target company

### Step 3: AI Qualification (Company-Specific)

Claude AI receives a **customized prompt** for each company:

**For TrustAxis Leads:**
```
"You are qualifying leads for TrustAxis IAM services.
Focus on:
- Data security needs
- Compliance requirements
- IT/Security decision makers
- Industries handling sensitive data"
```

**For Advanced Mechanix Leads:**
```
"You are qualifying leads for Advanced Mechanix engineering services.
Focus on:
- Engineering project needs
- Industrial/commercial construction
- Power system requirements
- Engineering department decision makers"
```

### Step 4: Scoring Criteria (Company-Adapted)

**For TrustAxis:**
- IAM Service Fit (40%): Need for identity/access management
- Decision Power (30%): Authority in IT/Security
- Industry Risk (30%): Data sensitivity and compliance

**For Advanced Mechanix:**
- Service Fit (40%): Need for engineering/design services
- Decision Power (30%): Authority in Engineering/Operations
- Industry Need (30%): Project complexity and scale

### Step 5: Google Sheets Organization

Results are organized in **company-specific sheets**:

```
Your Google Sheet
├── TrustAxis (sheet)
│   ├── Lead 1: Healthcare CIO
│   ├── Lead 2: Banking CISO
│   └── Lead 3: Insurance IT Director
│
└── Advanced Mechanix (sheet)
    ├── Lead 1: Mining Engineering Manager
    ├── Lead 2: Solar Project Manager
    └── Lead 3: Manufacturing Plant Manager
```

## 📊 Qualification Examples

### Example 1: Healthcare CIO for TrustAxis

**Input:**
- Name: John Smith
- Position: Chief Information Officer
- Company: Memorial Hospital
- Industry: Healthcare

**TrustAxis Analysis:**
- ✅ Service Fit: 95/100 (Healthcare = high data sensitivity)
- ✅ Decision Power: 95/100 (CIO = top authority)
- ✅ Industry Risk: 95/100 (HIPAA compliance critical)
- **Overall Score: 95 - HIGH PRIORITY**
- Classification: PING (primary target)

### Example 2: Same Person for Advanced Mechanix

**Advanced Mechanix Analysis:**
- ❌ Service Fit: 20/100 (Healthcare IT ≠ engineering needs)
- ❌ Decision Power: 30/100 (Wrong department)
- ❌ Industry Need: 15/100 (No engineering projects)
- **Overall Score: 22 - NOT QUALIFIED**
- Classification: NEUTRAL

### Example 3: Mining Engineering Manager for Advanced Mechanix

**Input:**
- Name: Sarah Johnson
- Position: Senior Engineering Manager
- Company: Rio Tinto Mining
- Industry: Mining

**Advanced Mechanix Analysis:**
- ✅ Service Fit: 92/100 (Mining = ideal industry)
- ✅ Decision Power: 88/100 (Engineering Manager = key role)
- ✅ Industry Need: 90/100 (Complex power systems)
- **Overall Score: 90 - HIGH PRIORITY**
- Classification: PING (primary target)

### Example 4: Same Person for TrustAxis

**TrustAxis Analysis:**
- ⚠️ Service Fit: 45/100 (Mining has security needs but not primary)
- ✅ Decision Power: 70/100 (Manager level, but not IT)
- ⚠️ Industry Risk: 55/100 (Some data sensitivity)
- **Overall Score: 54 - LOW PRIORITY**
- Classification: PONG (possible connection)

## 🚀 Usage Workflow

### Scraping for TrustAxis

1. Go to LinkedIn Sales Navigator
2. Search: "CIO OR CISO OR IT Director" + "Healthcare OR Banking OR Insurance"
3. Open Chrome Extension
4. Click **🎯 TrustAxis** button
5. AI qualifies based on IAM needs
6. Results in "TrustAxis" sheet tab

### Scraping for Advanced Mechanix

1. Go to LinkedIn Sales Navigator
2. Search: "Engineering Manager OR Project Manager" + "Mining OR Construction OR Solar"
3. Open Chrome Extension
4. Click **⚙️ Advanced Mechanix** button
5. AI qualifies based on engineering needs
6. Results in "Advanced Mechanix" sheet tab

## 📁 Database Organization

Each session is tagged:
```sql
sessions table:
├── session_id
├── file_name
├── target_company_name ← "TrustAxis" or "Advanced Mechanix"
├── total_leads
└── ...

leads table:
├── lead_id
├── session_id (links to session with company name)
├── name
├── company
└── qualification_status
```

## 🎨 Key Differences in Qualification

| Aspect | TrustAxis | Advanced Mechanix |
|--------|-----------|-------------------|
| **Primary Focus** | Data security & compliance | Engineering expertise & projects |
| **Target Titles** | CIO, CISO, IT Director | Engineering Manager, Project Manager |
| **Target Departments** | IT, Security, Compliance | Engineering, Operations, Facilities |
| **Industry Signals** | Regulatory compliance, data breaches | Large projects, infrastructure, manufacturing |
| **Disqualifiers** | Small companies, non-sensitive data | Non-technical roles, simple needs |
| **Decision Triggers** | Security incidents, audits, compliance | Project scale, technical complexity |

## 💡 Tips for Best Results

### For TrustAxis:
- Search for security-related job titles
- Target regulated industries
- Look for companies 500+ employees
- Recent security news is a plus
- Focus on IT/Security departments

### For Advanced Mechanix:
- Search for engineering-related titles
- Target industrial/construction sectors
- Look for companies 200+ employees
- Focus on project-based roles
- Engineering/Operations departments

## 🔧 Adding New Companies

To add a new target company, edit:
```
backend/src/config/companyProfiles.ts
```

Add a new profile with:
- Services offered
- Target industries
- Ideal customer profile
- Problems solved
- Disqualifiers

The system will automatically use the new profile when scraping!

## 📊 Reporting

View results in Google Sheets:
- Each company has its own sheet tab
- Analytics can be generated per company
- Compare performance across companies
- Track which industries respond best

## ✅ Benefits

1. **Accurate Targeting**: AI understands each company's unique needs
2. **Reduced Noise**: Filters out irrelevant leads automatically
3. **Better Insights**: Company-specific reasoning and recommendations
4. **Easy Organization**: Separate sheets for clear tracking
5. **Scalable**: Easy to add more target companies

## 🎉 Result

You now have an intelligent scraper that:
- ✅ Knows what TrustAxis needs (IAM/Security leads)
- ✅ Knows what Advanced Mechanix needs (Engineering leads)
- ✅ Scores leads differently based on target company
- ✅ Organizes results in separate Google Sheets
- ✅ Provides company-specific insights and actions

**Happy Scraping! 🚀**
