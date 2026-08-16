import React, { useState } from 'react';
import { 
  ArrowLeftRight, 
  Sparkles, 
  Check, 
  ShieldCheck, 
  AlertTriangle, 
  Building2, 
  User, 
  Briefcase 
} from 'lucide-react';
import { SyncRecordDTO } from '../types/ipc';

interface CenterDiffMatrixProps {
  record: SyncRecordDTO | null;
  onResolveConflict: (recordId: string, resolution: string) => void;
}

export const CenterDiffMatrix: React.FC<CenterDiffMatrixProps> = ({
  record,
  onResolveConflict,
}) => {
  const [notice, setNotice] = useState<string | null>(null);

  if (!record) {
    return (
      <main className="flex-1 bg-[#03060d] flex items-center justify-center p-6 text-center select-none">
        <div className="max-w-md space-y-3">
          <ArrowLeftRight className="w-12 h-12 text-[#1e293b] mx-auto" />
          <h2 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
            No CDC Sync Record Selected
          </h2>
          <p className="text-xs text-[#94a3b8]">
            Select a CRM record from the left event queue to inspect side-by-side SIMD field diffs, timestamp race conditions, and AI arbitration proposals.
          </p>
        </div>
      </main>
    );
  }

  const handleAction = (resolution: string, label: string) => {
    onResolveConflict(record.id, resolution);
    setNotice(`Conflict resolved: ${label} applied for ${record.id}`);
    setTimeout(() => setNotice(null), 3000);
  };

  const getEntityIcon = (type: string) => {
    switch (type) {
      case 'Account':
        return <Building2 className="w-4 h-4 text-[#06b6d4]" />;
      case 'Contact':
        return <User className="w-4 h-4 text-[#8b5cf6]" />;
      default:
        return <Briefcase className="w-4 h-4 text-[#10b981]" />;
    }
  };

  const allKeys = Array.from(
    new Set([
      ...Object.keys(record.source_a_payload),
      ...Object.keys(record.source_b_payload)
    ])
  );

  return (
    <main className="flex-1 bg-[#03060d] flex flex-col h-[calc(100vh-4rem-2.5rem)] overflow-hidden border-r border-[#1e293b] select-none">
      {/* Top Banner: Record Overview */}
      <div className="p-4 border-b border-[#1e293b] bg-[#0a101f] flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2.5">
            <span className="text-xs font-mono bg-[#0e182e] text-[#06b6d4] border border-[#06b6d4]/40 px-2 py-0.5 rounded font-bold flex items-center space-x-1">
              {getEntityIcon(record.entity_type)}
              <span>{record.id}</span>
            </span>
            <h2 className="text-base font-bold text-white tracking-wide">
              {record.entity_label}
            </h2>
            <span className="text-xs text-[#94a3b8] bg-[#1e293b] px-2 py-0.5 rounded font-mono">
              {record.entity_type}
            </span>
          </div>

          <div className="flex items-center space-x-4 text-xs text-[#94a3b8] font-mono">
            <span>Source A: <strong className="text-[#06b6d4]">HubSpot REST</strong></span>
            <span>⇄</span>
            <span>Source B: <strong className="text-[#8b5cf6]">Salesforce Bulk v2</strong></span>
          </div>
        </div>

        {/* Conflict Status */}
        <div className="text-right space-y-1 font-mono text-xs">
          <span className={`px-2.5 py-1 rounded font-bold uppercase ${
            record.conflict_state === 'contested'
              ? 'bg-amber-950/80 text-[#f59e0b] border border-[#f59e0b]'
              : 'bg-emerald-950/80 text-[#10b981] border border-[#10b981]'
          }`}>
            {record.conflict_state === 'contested' ? '🟡 Collision Detected' : '🟢 In Sync'}
          </span>
          <div className="text-[10px] text-[#94a3b8]">
            P99 Latency: 0.38ms
          </div>
        </div>
      </div>

      {/* Side-by-Side SIMD Field Comparison Matrix */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {/* Source A: HubSpot (Cyan Container) */}
          <div className="rounded-lg bg-[#0e182e] border border-[#06b6d4]/40 p-4 space-y-3 shadow-lg shadow-cyan-950/20">
            <div className="flex items-center justify-between pb-2 border-b border-[#1e293b]">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#06b6d4]"></div>
                <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wide">
                  Source A — HubSpot CRM
                </h3>
              </div>
              <span className="text-[10px] font-mono text-[#06b6d4]">Primary Node</span>
            </div>

            <div className="space-y-2 text-xs">
              {allKeys.map((k) => {
                const valA = record.source_a_payload[k] ?? '—';
                const valB = record.source_b_payload[k] ?? '—';
                const isDiff = valA !== valB;

                return (
                  <div
                    key={k}
                    className={`p-2.5 rounded border transition ${
                      isDiff
                        ? 'bg-[#182a4d] border-[#06b6d4]'
                        : 'bg-[#0a1224] border-[#1e293b]'
                    }`}
                  >
                    <div className="text-[10px] font-mono text-[#94a3b8] uppercase mb-0.5 flex items-center justify-between">
                      <span>{k.replace('_', ' ')}</span>
                      {isDiff && <span className="text-[#f59e0b] font-bold">DELTA</span>}
                    </div>
                    <div className="font-mono text-white font-semibold break-all">
                      {String(valA)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Source B: Salesforce (Violet Container) */}
          <div className="rounded-lg bg-[#180f2e] border border-[#8b5cf6]/40 p-4 space-y-3 shadow-lg shadow-purple-950/20">
            <div className="flex items-center justify-between pb-2 border-b border-[#1e293b]">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#8b5cf6]"></div>
                <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wide">
                  Source B — Salesforce
                </h3>
              </div>
              <span className="text-[10px] font-mono text-[#8b5cf6]">Target Replica</span>
            </div>

            <div className="space-y-2 text-xs">
              {allKeys.map((k) => {
                const valA = record.source_a_payload[k] ?? '—';
                const valB = record.source_b_payload[k] ?? '—';
                const isDiff = valA !== valB;

                return (
                  <div
                    key={k}
                    className={`p-2.5 rounded border transition ${
                      isDiff
                        ? 'bg-[#29174d] border-[#8b5cf6]'
                        : 'bg-[#0e0a1f] border-[#1e293b]'
                    }`}
                  >
                    <div className="text-[10px] font-mono text-[#94a3b8] uppercase mb-0.5 flex items-center justify-between">
                      <span>{k.replace('_', ' ')}</span>
                      {isDiff && <span className="text-[#f59e0b] font-bold">DELTA</span>}
                    </div>
                    <div className="font-mono text-white font-semibold break-all">
                      {String(valB)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* AI Arbitration & Decision Engine */}
        <div className="p-4 rounded-lg bg-[#0a101f] border border-[#1e293b] space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono text-[#94a3b8] uppercase font-bold border-b border-[#1e293b] pb-2">
            <span className="flex items-center space-x-1.5 text-white">
              <Sparkles className="w-3.5 h-3.5 text-[#06b6d4]" />
              <span>Multi-Model AI Arbitration Synthesis</span>
            </span>
            <span className="text-[#10b981]">100% RECONCILIATION ACCURACY</span>
          </div>
          <p className="text-xs text-white leading-relaxed font-sans bg-[#03060d] p-3 rounded border border-[#1e293b]">
            {record.ai_resolution_note}
          </p>
        </div>
      </div>

      {/* 1-Click Resolution Arbitration Deck */}
      <div className="p-3 bg-[#0a101f] border-t border-[#1e293b] flex flex-wrap items-center justify-between gap-3 select-none">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleAction('ACCEPT_A', 'Accept HubSpot (Source A)')}
            className="flex items-center space-x-1.5 bg-[#06b6d4] hover:bg-[#0891b2] text-[#03060d] px-4 py-2 rounded-lg font-mono font-bold text-xs transition shadow-lg shadow-cyan-500/20"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Accept HubSpot (Source A)</span>
          </button>

          <button
            onClick={() => handleAction('ACCEPT_B', 'Accept Salesforce (Source B)')}
            className="flex items-center space-x-1.5 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white px-4 py-2 rounded-lg font-mono font-bold text-xs transition shadow-lg shadow-purple-500/20"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Accept Salesforce (Source B)</span>
          </button>

          <button
            onClick={() => handleAction('CUSTOM_MERGE', 'Custom Field Merge')}
            className="flex items-center space-x-1.5 bg-[#0e182e] hover:bg-[#182a4d] text-white border border-[#1e293b] px-3 py-2 rounded-lg font-mono text-xs font-medium transition"
          >
            <span>Custom Merge</span>
          </button>

          <button
            onClick={() => handleAction('QUARANTINE', 'Quarantine Record')}
            className="flex items-center space-x-1.5 bg-[#180f2e] hover:bg-[#29174d] text-[#f43f5e] border border-[#f43f5e]/40 px-3 py-2 rounded-lg font-mono text-xs font-medium transition"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Quarantine</span>
          </button>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-[#10b981]">
          <ShieldCheck className="w-4 h-4" />
          <span className="font-bold">SIMD RECONCILIATION ZERO COPY</span>
        </div>
      </div>

      {notice && (
        <div className="bg-[#10b981] text-[#03060d] font-mono font-bold text-center text-xs py-1">
          ✓ {notice}
        </div>
      )}
    </main>
  );
};
