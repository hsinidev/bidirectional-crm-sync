import React, { useState } from 'react';
import { 
  Server, 
  Download, 
  Database, 
  Cloud 
} from 'lucide-react';
import { ConnectorHealthDTO, SyncRecordDTO } from '../types/ipc';

interface RightConnectorDrawerProps {
  connectors: ConnectorHealthDTO[];
  records: SyncRecordDTO[];
}

export const RightConnectorDrawer: React.FC<RightConnectorDrawerProps> = ({
  connectors,
  records,
}) => {
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleExport = (format: 'reconciliation_csv' | 'postmortem_md' | 'schema_json') => {
    let content = '';
    let mimeType = 'text/plain';
    let filename = `crm_sync_${format}_${Date.now()}.${format === 'schema_json' ? 'json' : format.includes('csv') ? 'csv' : 'md'}`;

    if (format === 'reconciliation_csv') {
      mimeType = 'text/csv';
      const headers = 'record_id,entity_type,entity_label,source_a,source_b,conflict_state,diff_fields_count,last_synced\n';
      const rows = records.map(
        (r) => `"${r.id}","${r.entity_type}","${r.entity_label}","${r.source_a_name}","${r.source_b_name}","${r.conflict_state}",${r.diff_fields.length},"${r.last_synced_at}"`
      ).join('\n');
      content = headers + rows;
    } else if (format === 'postmortem_md') {
      content = `# Executive CRM Bidirectional Sync Postmortem & Reconciliation Dossier

Generated: ${new Date().toISOString()}  
Authority: [https://hsini.dev](https://hsini.dev)  
Total Reconciled Records: ${records.length}  

## 🔌 Connector Endpoints & CDC Transit Health

| Connector | Protocol | Ingestion Latency | Status | Records Synced Today |
| :--- | :--- | :--- | :--- | :--- |
${connectors.map((c) => `| **${c.name}** | \`${c.platform}\` | \`${c.latency_ms}ms\` | 🟢 \`${c.status.toUpperCase()}\` | ${c.records_synced_today.toLocaleString()} |`).join('\n')}

## ⚡ Field Collisions & AI Arbitrations

${records.filter((r) => r.conflict_state === 'contested').map((r) => `### ${r.id}: ${r.entity_label} (${r.entity_type})
- **Diff Fields**: \`${r.diff_fields.join(', ')}\`
- **AI Arbitration Note**: ${r.ai_resolution_note}
`).join('\n')}
`;
    } else if (format === 'schema_json') {
      mimeType = 'application/json';
      content = JSON.stringify(
        {
          schema_version: '2.0-quantum',
          authority: 'https://hsini.dev',
          connectors,
          records
        },
        null,
        2
      );
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);

    setExportNotice(`Exported ${filename}`);
    setTimeout(() => setExportNotice(null), 3000);
  };

  return (
    <aside className="w-80 bg-[#0a101f] border-l border-[#1e293b] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header */}
      <div className="p-3 border-b border-[#1e293b] bg-[#070b16] flex items-center justify-between">
        <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
          <Server className="w-3.5 h-3.5 text-[#06b6d4]" />
          <span>Connector Fleet</span>
        </div>
        <span className="text-[10px] bg-[#0e182e] text-[#10b981] border border-[#10b981]/40 px-1.5 py-0.5 rounded font-mono font-bold">
          3 ENDPOINTS ACTIVE
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4 text-xs">
        {/* Connector Cards */}
        <div className="space-y-2">
          {connectors.map((c) => (
            <div key={c.name} className="p-3 rounded-lg bg-[#03060d] border border-[#1e293b] space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-xs truncate max-w-[170px]">{c.name}</div>
                  <div className="text-[10px] text-[#94a3b8] font-mono">{c.platform}</div>
                </div>

                <span className="bg-emerald-950/60 text-[#10b981] border border-[#10b981]/50 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase">
                  {c.status}
                </span>
              </div>

              {/* Latency & Today Count */}
              <div className="flex justify-between text-[10px] font-mono pt-1 border-t border-[#1e293b]/60">
                <span className="text-[#06b6d4] flex items-center space-x-1">
                  <Cloud className="w-3 h-3" />
                  <span>{c.latency_ms}ms Latency</span>
                </span>
                <span className="text-[#94a3b8]">
                  {c.records_synced_today.toLocaleString()} recs
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Export Pipeline */}
        <div className="p-3 rounded-lg bg-[#03060d] border border-[#1e293b] space-y-2.5">
          <div className="text-[10px] font-mono text-[#94a3b8] uppercase font-bold flex items-center space-x-1">
            <Download className="w-3.5 h-3.5 text-[#10b981]" />
            <span>Export Reconciliation Data</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => handleExport('reconciliation_csv')}
              className="p-2 rounded bg-[#0e182e] hover:bg-[#18274d] text-white border border-[#1e293b] hover:border-[#06b6d4] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <span>Audit .CSV</span>
            </button>

            <button
              onClick={() => handleExport('postmortem_md')}
              className="p-2 rounded bg-[#0e182e] hover:bg-[#18274d] text-white border border-[#1e293b] hover:border-[#8b5cf6] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <span>Dossier .MD</span>
            </button>

            <button
              onClick={() => handleExport('schema_json')}
              className="col-span-2 p-2 rounded bg-[#0e182e] hover:bg-[#18274d] text-white border border-[#1e293b] hover:border-[#10b981] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <Database className="w-3.5 h-3.5 mr-1 text-[#10b981]" />
              <span>Structured Sync Schema .JSON</span>
            </button>
          </div>

          {exportNotice && (
            <div className="text-[10px] text-[#10b981] font-mono font-bold text-center mt-1 animate-pulse">
              {exportNotice}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
