use rusqlite::{params, Connection, Result};

pub fn seed_initial_sync(conn: &Connection) -> Result<()> {
    let conn_count: i64 = conn.query_row("SELECT COUNT(*) FROM sync_connectors", [], |row| row.get(0))?;
    if conn_count == 0 {
        conn.execute(
            "INSERT INTO sync_connectors (id, name, source_a_platform, source_b_platform, sync_direction, status) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
            params!["CONN-01", "HubSpot ⇄ Salesforce Primary", "HubSpot REST v3", "Salesforce Bulk v2", "BIDIRECTIONAL", "active"],
        )?;
    }

    let rec_count: i64 = conn.query_row("SELECT COUNT(*) FROM sync_records", [], |row| row.get(0))?;
    if rec_count == 0 {
        conn.execute(
            "INSERT INTO sync_records (id, connector_id, entity_type, entity_label, source_a_name, source_b_name, source_a_payload, source_b_payload, conflict_state, diff_fields, ai_resolution_note, last_synced_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)",
            params![
                "REC-90412",
                "CONN-01",
                "Account",
                "Vanguard Technologies Group",
                "HubSpot",
                "Salesforce",
                r#"{"annual_revenue":"$18,500,000.00","billing_country":"United States","lifecycle_stage":"Sales Qualified Lead","owner":"alex.v@growth.io","updated_at":"2026-08-16 14:02:10 UTC"}"#,
                r#"{"annual_revenue":"$22,000,000.00","billing_country":"United States","lifecycle_stage":"Customer (Closed Won)","owner":"alex.v@growth.io","updated_at":"2026-08-16 14:02:11 UTC"}"#,
                "contested",
                r#"["annual_revenue", "billing_country", "lifecycle_stage"]"#,
                "Salesforce record contains signed DocuSign contract amendment uploaded 1 second later. Recommended Action: Accept Salesforce (Source B) revenue ($22.0M) and sync back to HubSpot.",
                "Contested (CDC Queue Halted)"
            ],
        )?;

        conn.execute(
            "INSERT INTO sync_records (id, connector_id, entity_type, entity_label, source_a_name, source_b_name, source_a_payload, source_b_payload, conflict_state, diff_fields, ai_resolution_note, last_synced_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)",
            params![
                "REC-90413",
                "CONN-01",
                "Contact",
                "Dr. Sarah Lin (VP Engineering)",
                "HubSpot",
                "Salesforce",
                r#"{"full_name":"Dr. Sarah Lin","email":"sarah.lin@datascale.ai","job_title":"VP of Distributed Engineering","phone":"+1 (415) 890-2199","updated_at":"2026-08-16 13:45:00 UTC"}"#,
                r#"{"full_name":"Dr. Sarah Lin","email":"sarah.lin@datascale.ai","job_title":"VP of Distributed Engineering","phone":"+1 (415) 890-2199","updated_at":"2026-08-16 13:45:00 UTC"}"#,
                "clean",
                r#"[]"#,
                "Bitwise identical payload SHA-256 matches. Zero-copy state verified.",
                "Synced (0.24ms SIMD match)"
            ],
        )?;

        conn.execute(
            "INSERT INTO sync_records (id, connector_id, entity_type, entity_label, source_a_name, source_b_name, source_a_payload, source_b_payload, conflict_state, diff_fields, ai_resolution_note, last_synced_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)",
            params![
                "REC-90414",
                "CONN-01",
                "Deal",
                "Apex Logistics Q3 Platform Modernization",
                "HubSpot",
                "Salesforce",
                r#"{"deal_name":"Apex Logistics Q3 Platform Modernization","amount":"$145,000.00","close_date":"2026-09-30","pipeline":"Enterprise Mid-Market","updated_at":"2026-08-16 12:10:00 UTC"}"#,
                r#"{"deal_name":"Apex Logistics Q3 Platform Modernization","amount":"$180,000.00","close_date":"2026-10-15","pipeline":"Enterprise Mid-Market","updated_at":"2026-08-16 12:10:04 UTC"}"#,
                "contested",
                r#"["amount", "close_date"]"#,
                "Salesforce record includes professional services add-on (+ $35,000). Recommended Action: Accept Source B ($180k) with amended close date.",
                "Contested (Timestamp Collision)"
            ],
        )?;
    }

    Ok(())
}
