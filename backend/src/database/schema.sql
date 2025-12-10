-- IAM Lead Qualifier Database Schema
-- SQLite database for storing leads, sessions, and processing data

-- Processing sessions table
CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    file_name TEXT NOT NULL,
    target_company_name TEXT NOT NULL,
    total_leads INTEGER NOT NULL,
    processed_leads INTEGER DEFAULT 0,
    qualified_leads INTEGER DEFAULT 0,
    not_qualified_leads INTEGER DEFAULT 0,
    failed_leads INTEGER DEFAULT 0,
    status TEXT NOT NULL CHECK(status IN ('pending', 'processing', 'completed', 'failed')),
    started_at TEXT NOT NULL,
    completed_at TEXT,
    error_message TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Leads table
CREATE TABLE IF NOT EXISTS leads (
    id TEXT PRIMARY KEY,
    session_id TEXT NOT NULL,

    -- Raw lead data from LinkedIn
    name TEXT NOT NULL,
    location TEXT NOT NULL,
    job_position TEXT NOT NULL,
    company_name TEXT NOT NULL,
    industry TEXT NOT NULL,
    years_in_company INTEGER,
    company_size TEXT NOT NULL,
    mutual_connections TEXT,
    email TEXT,
    linkedin_url TEXT NOT NULL,
    person_status TEXT,

    -- Processing status
    processing_status TEXT NOT NULL CHECK(processing_status IN ('pending', 'processing', 'completed', 'failed')),
    qualification_status TEXT CHECK(qualification_status IN ('qualified', 'not_qualified', 'needs_review')),

    -- AI analysis results (stored as JSON)
    analysis_json TEXT,

    -- Timestamps
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    processed_at TEXT,
    error_message TEXT,

    FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE
);

-- Ping-Pong relationships table
CREATE TABLE IF NOT EXISTS ping_pong_relationships (
    id TEXT PRIMARY KEY,
    source_lead_id TEXT NOT NULL,
    target_lead_id TEXT NOT NULL,
    relationship_type TEXT NOT NULL CHECK(relationship_type IN ('ping', 'pong')),
    connection_strength REAL,
    shared_connections TEXT,
    network_depth INTEGER,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (source_lead_id) REFERENCES leads(id) ON DELETE CASCADE,
    FOREIGN KEY (target_lead_id) REFERENCES leads(id) ON DELETE CASCADE,
    UNIQUE(source_lead_id, target_lead_id)
);

-- Google Sheets exports table
CREATE TABLE IF NOT EXISTS sheets_exports (
    id TEXT PRIMARY KEY,
    session_id TEXT NOT NULL,
    spreadsheet_id TEXT NOT NULL,
    spreadsheet_url TEXT NOT NULL,
    leads_exported INTEGER NOT NULL,
    sheets_created TEXT NOT NULL, -- JSON array
    exported_at TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE
);

-- Processing logs table
CREATE TABLE IF NOT EXISTS processing_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT NOT NULL,
    lead_id TEXT,
    level TEXT NOT NULL CHECK(level IN ('info', 'warn', 'error', 'debug')),
    message TEXT NOT NULL,
    context TEXT, -- JSON
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE,
    FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE SET NULL
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_leads_session_id ON leads(session_id);
CREATE INDEX IF NOT EXISTS idx_leads_processing_status ON leads(processing_status);
CREATE INDEX IF NOT EXISTS idx_leads_qualification_status ON leads(qualification_status);
CREATE INDEX IF NOT EXISTS idx_leads_company_name ON leads(company_name);
CREATE INDEX IF NOT EXISTS idx_leads_industry ON leads(industry);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON sessions(status);
CREATE INDEX IF NOT EXISTS idx_sessions_started_at ON sessions(started_at);
CREATE INDEX IF NOT EXISTS idx_ping_pong_source ON ping_pong_relationships(source_lead_id);
CREATE INDEX IF NOT EXISTS idx_ping_pong_target ON ping_pong_relationships(target_lead_id);
CREATE INDEX IF NOT EXISTS idx_logs_session_id ON processing_logs(session_id);
CREATE INDEX IF NOT EXISTS idx_logs_level ON processing_logs(level);

-- Triggers for updated_at timestamps
CREATE TRIGGER IF NOT EXISTS update_sessions_timestamp
AFTER UPDATE ON sessions
BEGIN
    UPDATE sessions SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;

CREATE TRIGGER IF NOT EXISTS update_leads_timestamp
AFTER UPDATE ON leads
BEGIN
    UPDATE leads SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;
