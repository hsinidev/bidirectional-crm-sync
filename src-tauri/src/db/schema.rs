pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS sync_connectors (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    source_a_platform TEXT NOT NULL,
    source_b_platform TEXT NOT NULL,
    sync_direction TEXT CHECK(sync_direction IN ('A_TO_B', 'B_TO_A', 'BIDIRECTIONAL')) DEFAULT 'BIDIRECTIONAL',
    status TEXT CHECK(status IN ('active', 'paused', 'error')) DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sync_records (
    id TEXT PRIMARY KEY,
    connector_id TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_label TEXT NOT NULL,
    source_a_name TEXT NOT NULL,
    source_b_name TEXT NOT NULL,
    source_a_payload TEXT NOT NULL,
    source_b_payload TEXT NOT NULL,
    conflict_state TEXT CHECK(conflict_state IN ('clean', 'contested', 'resolved', 'quarantined')) DEFAULT 'clean',
    diff_fields TEXT,
    ai_resolution_note TEXT,
    last_synced_at TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_sync_conflict ON sync_records(conflict_state, entity_type);
CREATE INDEX IF NOT EXISTS idx_sync_conn ON sync_records(connector_id);
"#;
