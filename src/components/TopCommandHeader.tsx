import React from 'react';
import { 
  ArrowLeftRight, 
  Activity, 
  AlertTriangle, 
  Zap, 
  ShieldCheck, 
  Settings, 
  RefreshCw 
} from 'lucide-react';
import { SyncStatsDTO } from '../types/ipc';

interface TopCommandHeaderProps {
  stats: SyncStatsDTO;
  isResyncing: boolean;
  onTriggerResync: () => void;
  onOpenAISettings: () => void;
}

export const TopCommandHeader: React.FC<TopCommandHeaderProps> = ({
  stats,
  isResyncing,
  onTriggerResync,
  onOpenAISettings,
}) => {
  return (
    <header className="h-16 bg-[#0a101f] border-b border-[#1e293b] px-4 flex items-center justify-between select-none relative z-20">
      {/* Brand & Bridge Identity */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-lg bg-[#03060d] border border-[#06b6d4] flex items-center justify-center shadow-lg shadow-cyan-500/10">
          <ArrowLeftRight className="w-5 h-5 text-[#06b6d4]" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
              Quantum Sync
            </h1>
            <span className="text-[10px] bg-[#0e182e] text-[#06b6d4] border border-[#06b6d4]/40 px-1.5 py-0.5 rounded font-mono font-semibold">
              SYNC-12
            </span>
          </div>
          <p className="text-[11px] text-[#94a3b8] flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
            <span>Bidirectional CRM Bridge Active (HubSpot ⇄ Salesforce)</span>
          </p>
        </div>
      </div>

      {/* Telemetry Bar */}
      <div className="hidden lg:flex items-center space-x-6">
        <div className="flex items-center space-x-2.5 bg-[#03060d] px-3 py-1.5 rounded-lg border border-[#1e293b]">
          <Activity className="w-4 h-4 text-[#06b6d4]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">Throughput</div>
            <div className="text-xs font-bold text-white font-mono">{(stats.throughput_per_sec / 1000).toFixed(1)}k rec/s</div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 bg-[#03060d] px-3 py-1.5 rounded-lg border border-[#1e293b]">
          <AlertTriangle className="w-4 h-4 text-[#f59e0b]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">Contested Conflicts</div>
            <div className="text-xs font-bold text-[#f59e0b] font-mono">{stats.contested_conflicts} Collisions</div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 bg-[#03060d] px-3 py-1.5 rounded-lg border border-[#1e293b]">
          <Zap className="w-4 h-4 text-[#8b5cf6]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">P99 Diff Latency</div>
            <div className="text-xs font-bold text-white font-mono">{stats.p99_latency_ms}ms SIMD</div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 bg-[#03060d] px-3 py-1.5 rounded-lg border border-[#1e293b]">
          <ShieldCheck className="w-4 h-4 text-[#10b981]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">Data Parity</div>
            <div className="text-xs font-bold text-[#10b981] font-mono">{stats.parity_rate}% Congruent</div>
          </div>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-2.5">
        <button
          onClick={onTriggerResync}
          disabled={isResyncing}
          className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition shadow-md ${
            isResyncing
              ? 'bg-[#1e293b] text-[#94a3b8] cursor-not-allowed'
              : 'bg-[#06b6d4] hover:bg-[#0891b2] text-[#03060d] shadow-cyan-500/20'
          }`}
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isResyncing ? 'animate-spin' : ''}`} />
          <span>{isResyncing ? 'Re-Syncing...' : 'Trigger Re-Sync'}</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-1.5 bg-[#0e182e] hover:bg-[#18274d] text-[#94a3b8] hover:text-white border border-[#1e293b] rounded-lg transition shadow-sm"
          title="Configure Arbitration AI Models"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
