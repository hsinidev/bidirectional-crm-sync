import { 
  SyncRecordDTO, 
  ConnectorHealthDTO, 
  SyncStatsDTO 
} from '../types/ipc';

export const isTauriEnvironment = (): boolean => {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
};

export const INITIAL_STATS: SyncStatsDTO = {
  throughput_per_sec: 124800,
  contested_conflicts: 2,
  p99_latency_ms: 0.38,
  parity_rate: 99.98,
  total_records: 482910,
};

export const DEFAULT_CONNECTORS: ConnectorHealthDTO[] = [
  {
    name: 'HubSpot Enterprise CRM',
    platform: 'HubSpot REST v3',
    latency_ms: 12,
    status: 'healthy',
    records_synced_today: 241455,
  },
  {
    name: 'Salesforce Core Enterprise',
    platform: 'Salesforce GraphQL / Bulk v2',
    latency_ms: 18,
    status: 'healthy',
    records_synced_today: 241455,
  },
  {
    name: 'PostgreSQL Real-Time CDC Replica',
    platform: 'Wal2json Logical Decoding',
    latency_ms: 2,
    status: 'healthy',
    records_synced_today: 482910,
  }
];

export const DEFAULT_RECORDS: SyncRecordDTO[] = [
  {
    id: 'REC-90412',
    entity_type: 'Account',
    source_a_name: 'HubSpot',
    source_b_name: 'Salesforce',
    entity_label: 'Vanguard Technologies Group',
    conflict_state: 'contested',
    diff_fields: ['annual_revenue', 'billing_country', 'lifecycle_stage'],
    source_a_payload: {
      annual_revenue: '$18,500,000.00',
      billing_country: 'United States',
      lifecycle_stage: 'Sales Qualified Lead',
      owner: 'alex.v@growth.io',
      updated_at: '2026-08-16 14:02:10 UTC'
    },
    source_b_payload: {
      annual_revenue: '$22,000,000.00',
      billing_country: 'United States',
      lifecycle_stage: 'Customer (Closed Won)',
      owner: 'alex.v@growth.io',
      updated_at: '2026-08-16 14:02:11 UTC'
    },
    ai_resolution_note: "Salesforce record contains signed DocuSign contract amendment uploaded 1 second later. Recommended Action: Accept Salesforce (Source B) revenue ($22.0M) and sync back to HubSpot.",
    last_synced_at: 'Contested (CDC Queue Halted)'
  },
  {
    id: 'REC-90413',
    entity_type: 'Contact',
    source_a_name: 'HubSpot',
    source_b_name: 'Salesforce',
    entity_label: 'Dr. Sarah Lin (VP Engineering)',
    conflict_state: 'clean',
    diff_fields: [],
    source_a_payload: {
      full_name: 'Dr. Sarah Lin',
      email: 'sarah.lin@datascale.ai',
      job_title: 'VP of Distributed Engineering',
      phone: '+1 (415) 890-2199',
      updated_at: '2026-08-16 13:45:00 UTC'
    },
    source_b_payload: {
      full_name: 'Dr. Sarah Lin',
      email: 'sarah.lin@datascale.ai',
      job_title: 'VP of Distributed Engineering',
      phone: '+1 (415) 890-2199',
      updated_at: '2026-08-16 13:45:00 UTC'
    },
    ai_resolution_note: "Bitwise identical payload SHA-256 matches. Zero-copy state verified.",
    last_synced_at: 'Synced (0.24ms SIMD match)'
  },
  {
    id: 'REC-90414',
    entity_type: 'Deal',
    source_a_name: 'HubSpot',
    source_b_name: 'Salesforce',
    entity_label: 'Apex Logistics Q3 Platform Modernization',
    conflict_state: 'contested',
    diff_fields: ['amount', 'close_date'],
    source_a_payload: {
      deal_name: 'Apex Logistics Q3 Platform Modernization',
      amount: '$145,000.00',
      close_date: '2026-09-30',
      pipeline: 'Enterprise Mid-Market',
      updated_at: '2026-08-16 12:10:00 UTC'
    },
    source_b_payload: {
      deal_name: 'Apex Logistics Q3 Platform Modernization',
      amount: '$180,000.00',
      close_date: '2026-10-15',
      pipeline: 'Enterprise Mid-Market',
      updated_at: '2026-08-16 12:10:04 UTC'
    },
    ai_resolution_note: "Salesforce record includes professional services add-on (+ $35,000). Recommended Action: Accept Source B ($180k) with amended close date.",
    last_synced_at: 'Contested (Timestamp Collision)'
  },
  {
    id: 'REC-90415',
    entity_type: 'Account',
    source_a_name: 'HubSpot',
    source_b_name: 'Salesforce',
    entity_label: 'FinVantage Capital LLC',
    conflict_state: 'resolved',
    diff_fields: [],
    source_a_payload: {
      company_name: 'FinVantage Capital LLC',
      domain: 'finvantage.co',
      status: 'Active Partner',
      updated_at: '2026-08-16 11:00:00 UTC'
    },
    source_b_payload: {
      company_name: 'FinVantage Capital LLC',
      domain: 'finvantage.co',
      status: 'Active Partner',
      updated_at: '2026-08-16 11:00:00 UTC'
    },
    ai_resolution_note: "Resolved via Operator confirmation. Master source established as HubSpot.",
    last_synced_at: 'Resolved (Zero Drift)'
  }
];

export async function fetchSyncRecords(): Promise<SyncRecordDTO[]> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<SyncRecordDTO[]>('fetch_sync_records');
    } catch (e) {
      console.warn('Tauri IPC fetch_sync_records fallback:', e);
    }
  }
  return DEFAULT_RECORDS;
}

export async function resolveSyncConflict(recordId: string, resolution: string): Promise<boolean> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<boolean>('resolve_sync_conflict', { payload: { record_id: recordId, resolution } });
    } catch (e) {
      console.warn('Tauri IPC resolve_sync_conflict fallback:', e);
    }
  }
  return true;
}

export async function triggerFullResync(): Promise<boolean> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<boolean>('trigger_full_resync');
    } catch (e) {
      console.warn('Tauri IPC trigger_full_resync fallback:', e);
    }
  }
  return true;
}

export async function exportSyncAuditLog(format: string): Promise<string> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<string>('export_sync_audit_log', { format });
    } catch (e) {
      console.warn('Tauri IPC export_sync_audit_log fallback:', e);
    }
  }
  return `Exported ${format}`;
}
