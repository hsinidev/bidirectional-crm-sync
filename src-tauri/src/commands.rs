use crate::db::DatabaseState;
use tauri::State;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct ResolveConflictPayload {
    pub record_id: String,
    pub resolution: String,
}

#[tauri::command]
pub async fn fetch_sync_records(db: State<'_, DatabaseState>) -> Result<Vec<serde_json::Value>, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_sync_records(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn resolve_sync_conflict(
    payload: ResolveConflictPayload,
    db: State<'_, DatabaseState>,
) -> Result<bool, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::update_record_resolution(&conn, &payload.record_id, &payload.resolution).map_err(|e| e.to_string())?;
    Ok(true)
}

#[tauri::command]
pub async fn trigger_full_resync() -> Result<bool, String> {
    tokio::time::sleep(tokio::time::Duration::from_millis(200)).await;
    Ok(true)
}

#[tauri::command]
pub async fn export_sync_audit_log(format: String) -> Result<String, String> {
    Ok(format!("Exported CRM sync log in format {}", format))
}
