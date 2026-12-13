-- Hosted workspace requests from withkiiro.com/start.
CREATE TABLE signups (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'requested', -- requested | provisioning | ready | declined
  workspace TEXT NOT NULL,
  subdomain TEXT NOT NULL,
  template TEXT NOT NULL,
  team_size TEXT NOT NULL,
  currency TEXT NOT NULL,
  timezone TEXT NOT NULL,
  locale TEXT NOT NULL,
  brand_color TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  owner_email TEXT NOT NULL,
  teammates TEXT NOT NULL DEFAULT '[]',
  agents INTEGER NOT NULL DEFAULT 0,
  mcp_clients TEXT NOT NULL DEFAULT '[]',
  notes TEXT NOT NULL DEFAULT '',
  notified INTEGER NOT NULL DEFAULT 0,
  ip_hash TEXT NOT NULL
);
-- One open request per address.
CREATE UNIQUE INDEX signups_open_subdomain ON signups (subdomain) WHERE status IN ('requested', 'provisioning', 'ready');
CREATE INDEX signups_ip_time ON signups (ip_hash, created_at);
