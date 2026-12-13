-- Provisioning saga: one Workflow instance per approved request, plus an event log of
-- every forward step and compensation so an operator can see exactly what happened.
ALTER TABLE signups ADD COLUMN workflow_id TEXT;
ALTER TABLE signups ADD COLUMN updated_at TEXT;

CREATE TABLE saga_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  signup_id TEXT NOT NULL REFERENCES signups(id),
  at TEXT NOT NULL,
  step TEXT NOT NULL,
  kind TEXT NOT NULL, -- forward | rollback | note
  detail TEXT NOT NULL DEFAULT ''
);
CREATE INDEX saga_events_signup ON saga_events (signup_id, id);

-- statuses: requested | provisioning | ready | needs_attention | failed | declined
DROP INDEX signups_open_subdomain;
CREATE UNIQUE INDEX signups_open_subdomain ON signups (subdomain)
  WHERE status IN ('requested', 'provisioning', 'ready', 'needs_attention');
