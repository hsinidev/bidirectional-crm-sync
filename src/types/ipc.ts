export type ConflictState = 'clean' | 'contested' | 'resolved' | 'quarantined';
export type EntityType = 'Account' | 'Contact' | 'Deal';

export interface SyncRecordDTO {
  id: string;
  entity_type: EntityType;
  source_a_name: string;
  source_b_name: string;
  entity_label: string;
  conflict_state: ConflictState;
  diff_fields: string[];
  source_a_payload: Record<string, string | number>;
  source_b_payload: Record<string, string | number>;
  ai_resolution_note: string;
  last_synced_at: string;
}

export interface ConnectorHealthDTO {
  name: string;
  platform: string;
  latency_ms: number;
  status: 'healthy' | 'throttled' | 'degraded';
  records_synced_today: number;
}

export interface SyncStatsDTO {
  throughput_per_sec: number;
  contested_conflicts: number;
  p99_latency_ms: number;
  parity_rate: number;
  total_records: number;
}

export interface FilterMatrixState {
  searchQuery: string;
  conflictStates: ConflictState[];
  entityTypes: EntityType[];
  syncVector: 'all' | 'A_TO_B' | 'B_TO_A' | 'BIDIRECTIONAL';
  contestedOnly: boolean;
}
