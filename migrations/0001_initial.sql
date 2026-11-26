-- Initial D1 schema for E-Lawyers V2
-- Apply locally:  npx wrangler d1 migrations apply e-lawyers-v2-db --local
-- Apply remotely: npx wrangler d1 migrations apply e-lawyers-v2-db --remote

CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  subject TEXT DEFAULT 'General Inquiry',
  consultant TEXT,
  date_time TEXT,
  message TEXT NOT NULL,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_term TEXT,
  utm_content TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_submissions_email ON submissions (email);

CREATE TABLE IF NOT EXISTS website_requests (
  request_id TEXT PRIMARY KEY,
  request_type TEXT NOT NULL DEFAULT 'Contact Inquiry',
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  subject TEXT,
  consultant TEXT,
  meeting_date_time TEXT,
  meeting_link TEXT,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'New',
  priority TEXT NOT NULL DEFAULT 'Medium',
  source_page TEXT,
  utm_json TEXT,
  extra_fields_json TEXT,
  notion_page_id TEXT,
  notion_url TEXT,
  notion_sync_status TEXT DEFAULT 'pending',
  notion_sync_error TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_website_requests_status ON website_requests (status);
CREATE INDEX IF NOT EXISTS idx_website_requests_created_at ON website_requests (created_at DESC);

CREATE TABLE IF NOT EXISTS appointments (
  id TEXT PRIMARY KEY,
  consultant_id TEXT NOT NULL,
  service_id TEXT,
  appointment_date TEXT NOT NULL,
  time_slot TEXT NOT NULL,
  appointment_type TEXT NOT NULL DEFAULT 'free',
  status TEXT NOT NULL DEFAULT 'confirmed',
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  client_phone TEXT DEFAULT '',
  company_name TEXT,
  notes TEXT,
  invoice_id TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (consultant_id, appointment_date, time_slot)
);

CREATE INDEX IF NOT EXISTS idx_appointments_consultant_date
  ON appointments (consultant_id, appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_client_email
  ON appointments (client_email);

CREATE TABLE IF NOT EXISTS documents (
  id TEXT PRIMARY KEY,
  object_key TEXT NOT NULL UNIQUE,
  filename TEXT NOT NULL,
  content_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  related_type TEXT NOT NULL DEFAULT 'general',
  related_id TEXT,
  owner_email TEXT,
  uploaded_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_documents_related ON documents (related_type, related_id);
CREATE INDEX IF NOT EXISTS idx_documents_owner ON documents (owner_email);
