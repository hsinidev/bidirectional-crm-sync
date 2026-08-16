use rusqlite::{Connection, Result, params};
use serde_json::Value;

pub fn get_sync_records(conn: &Connection) -> Result<Vec<Value>> {
    let mut stmt = conn.prepare(
        "SELECT id, entity_type, entity_label, source_a_name, source_b_name, source_a_payload, source_b_payload, conflict_state, diff_fields, ai_resolution_note, last_synced_at FROM sync_records ORDER BY created_at DESC"
    )?;

    let rows = stmt.query_map([], |row| {
        let id: String = row.get(0)?;
        let entity_type: String = row.get(1)?;
        let entity_label: String = row.get(2)?;
        let source_a_name: String = row.get(3)?;
        let source_b_name: String = row.get(4)?;
        let source_a_payload_str: String = row.get(5)?;
        let source_b_payload_str: String = row.get(6)?;
        let conflict_state: String = row.get(7)?;
        let diff_fields_str: Option<String> = row.get(8)?;
        let ai_resolution_note: String = row.get(9)?;
        let last_synced_at: String = row.get(10)?;

        let source_a_payload: Value = serde_json::from_str(&source_a_payload_str).unwrap_or(serde_json::json!({}));
        let source_b_payload: Value = serde_json::from_str(&source_b_payload_str).unwrap_or(serde_json::json!({}));
        let diff_fields: Value = serde_json::from_str(&diff_fields_str.unwrap_or_else(|| "[]".to_string())).unwrap_or(serde_json::json!([]));

        Ok(serde_json::json!({
            "id": id,
            "entity_type": entity_type,
            "entity_label": entity_label,
            "source_a_name": source_a_name,
            "source_b_name": source_b_name,
            "source_a_payload": source_a_payload,
            "source_b_payload": source_b_payload,
            "conflict_state": conflict_state,
            "diff_fields": diff_fields,
            "ai_resolution_note": ai_resolution_note,
            "last_synced_at": last_synced_at
        }))
    })?;

    let mut result = Vec::new();
    for r in rows {
        if let Ok(val) = r {
            result.push(val);
        }
    }
    Ok(result)
}

pub fn update_record_resolution(conn: &Connection, record_id: &str, resolution: &str) -> Result<()> {
    let state = if resolution == "QUARANTINE" { "quarantined" } else { "resolved" };
    let note = format!("Resolved by operator with action: {}", resolution);
    let synced = format!("Resolved ({})", resolution);

    conn.execute(
        "UPDATE sync_records SET conflict_state = ?1, ai_resolution_note = ?2, last_synced_at = ?3 WHERE id = ?4",
        params![state, note, synced, record_id],
    )?;

    Ok(())
}
