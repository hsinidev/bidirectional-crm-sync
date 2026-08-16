import React from 'react';
import { 
  Filter, 
  Search, 
  RotateCcw, 
  Layers, 
  Building2, 
  User, 
  Briefcase 
} from 'lucide-react';
import { 
  FilterMatrixState, 
  SyncRecordDTO, 
  ConflictState, 
  EntityType 
} from '../types/ipc';

interface LeftFilterSidebarProps {
  records: SyncRecordDTO[];
  selectedRecordId: string | null;
  onSelectRecord: (id: string) => void;
  filters: FilterMatrixState;
  onUpdateFilters: (newFilters: Partial<FilterMatrixState>) => void;
  onResetFilters: () => void;
}

export const LeftFilterSidebar: React.FC<LeftFilterSidebarProps> = ({
  records,
  selectedRecordId,
  onSelectRecord,
  filters,
  onUpdateFilters,
  onResetFilters,
}) => {
  const toggleConflictState = (st: ConflictState) => {
    const next = filters.conflictStates.includes(st)
      ? filters.conflictStates.filter((s) => s !== st)
      : [...filters.conflictStates, st];
    onUpdateFilters({ conflictStates: next });
  };

  const toggleEntityType = (et: EntityType) => {
    const next = filters.entityTypes.includes(et)
      ? filters.entityTypes.filter((e) => e !== et)
      : [...filters.entityTypes, et];
    onUpdateFilters({ entityTypes: next });
  };

  const getEntityIcon = (type: EntityType) => {
    switch (type) {
      case 'Account':
        return <Building2 className="w-3.5 h-3.5 text-[#06b6d4]" />;
      case 'Contact':
        return <User className="w-3.5 h-3.5 text-[#8b5cf6]" />;
      case 'Deal':
        return <Briefcase className="w-3.5 h-3.5 text-[#10b981]" />;
    }
  };

  const getConflictBadge = (st: ConflictState) => {
    switch (st) {
      case 'contested':
        return <span className="bg-amber-950/60 text-[#f59e0b] border border-[#f59e0b]/50 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold">🟡 Contested</span>;
      case 'clean':
        return <span className="bg-emerald-950/60 text-[#10b981] border border-[#10b981]/50 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold">🟢 Harmonized</span>;
      case 'resolved':
        return <span className="bg-blue-950/60 text-[#38bdf8] border border-[#38bdf8]/50 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold">Resolved</span>;
      case 'quarantined':
        return <span className="bg-rose-950/60 text-[#f43f5e] border border-[#f43f5e]/50 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold">Quarantined</span>;
    }
  };

  const filteredRecords = records.filter((r) => {
    if (filters.conflictStates.length > 0 && !filters.conflictStates.includes(r.conflict_state)) return false;
    if (filters.entityTypes.length > 0 && !filters.entityTypes.includes(r.entity_type)) return false;
    if (filters.contestedOnly && r.conflict_state !== 'contested') return false;

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const match =
        r.id.toLowerCase().includes(q) ||
        r.entity_label.toLowerCase().includes(q) ||
        r.entity_type.toLowerCase().includes(q) ||
        r.ai_resolution_note.toLowerCase().includes(q) ||
        r.diff_fields.some((f) => f.toLowerCase().includes(q));
      if (!match) return false;
    }

    return true;
  });

  return (
    <aside className="w-84 bg-[#0a101f] border-r border-[#1e293b] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header & Search */}
      <div className="p-3 border-b border-[#1e293b] bg-[#070b16] space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
            <Filter className="w-3.5 h-3.5 text-[#06b6d4]" />
            <span>15-Point CDC Matrix</span>
          </div>
          <button
            onClick={onResetFilters}
            className="text-[11px] text-[#94a3b8] hover:text-[#06b6d4] flex items-center space-x-1 transition"
            title="Reset matrix filters"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#94a3b8] absolute left-2.5 top-2.5" />
          <input
            type="text"
            placeholder="Search Account, Contact, Diff..."
            value={filters.searchQuery}
            onChange={(e) => onUpdateFilters({ searchQuery: e.target.value })}
            className="w-full bg-[#0e182e] text-xs text-white placeholder-[#94a3b8] pl-8 pr-2.5 py-1.5 rounded border border-[#1e293b] focus:outline-none focus:border-[#06b6d4]"
          />
        </div>
      </div>

      {/* Filter Matrix Controls */}
      <div className="p-3 border-b border-[#1e293b] bg-[#090f1d] space-y-3 text-[11px] overflow-y-auto max-h-48">
        {/* Conflict Collision State */}
        <div>
          <div className="text-[10px] text-[#94a3b8] font-mono uppercase font-bold mb-1.5">
            Conflict Collision State
          </div>
          <div className="flex flex-wrap gap-1">
            {(['contested', 'clean', 'resolved', 'quarantined'] as const).map((st) => {
              const active = filters.conflictStates.includes(st);
              return (
                <button
                  key={st}
                  onClick={() => toggleConflictState(st)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono capitalize transition border ${
                    active
                      ? 'bg-[#06b6d4]/30 text-[#06b6d4] border-[#06b6d4]'
                      : 'bg-[#0e182e] text-[#94a3b8] border-[#1e293b] hover:border-[#94a3b8]'
                  }`}
                >
                  {st}
                </button>
              );
            })}
          </div>
        </div>

        {/* Entity Type Filter */}
        <div>
          <div className="text-[10px] text-[#94a3b8] font-mono uppercase font-bold mb-1.5">
            Mutated CRM Entity
          </div>
          <div className="grid grid-cols-3 gap-1 font-mono">
            {(['Account', 'Contact', 'Deal'] as const).map((et) => {
              const active = filters.entityTypes.includes(et);
              return (
                <button
                  key={et}
                  onClick={() => toggleEntityType(et)}
                  className={`py-1 text-center rounded text-[10px] transition border ${
                    active
                      ? 'bg-[#8b5cf6] text-white border-[#a78bfa]'
                      : 'bg-[#0e182e] text-[#94a3b8] border-[#1e293b] hover:text-white'
                  }`}
                >
                  {et}
                </button>
              );
            })}
          </div>
        </div>

        {/* Contested Collision Only Toggle */}
        <div className="pt-1">
          <label className="flex items-center space-x-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.contestedOnly}
              onChange={(e) => onUpdateFilters({ contestedOnly: e.target.checked })}
              className="rounded bg-[#0e182e] border-[#1e293b] text-[#06b6d4] focus:ring-0"
            />
            <span className="text-[10px] text-[#f59e0b] font-mono font-bold">🟡 Contested Conflicts Only</span>
          </label>
        </div>
      </div>

      {/* Real-Time CDC Event Stream */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        <div className="flex items-center justify-between px-1 text-[10px] text-[#94a3b8] font-mono uppercase font-bold">
          <span>CDC Event Queue ({filteredRecords.length})</span>
          <span className="flex items-center space-x-1 text-[#06b6d4]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4] animate-ping"></span>
            <span>0.38ms Wal2json</span>
          </span>
        </div>

        {filteredRecords.length === 0 ? (
          <div className="p-6 text-center text-[#94a3b8] text-xs">
            <Layers className="w-8 h-8 mx-auto text-[#1e293b] mb-2" />
            <p>No records match current CDC filter matrix.</p>
          </div>
        ) : (
          filteredRecords.map((rec) => {
            const isSelected = rec.id === selectedRecordId;

            return (
              <div
                key={rec.id}
                onClick={() => onSelectRecord(rec.id)}
                className={`p-3 rounded-lg border transition cursor-pointer relative ${
                  isSelected
                    ? 'bg-[#152342] border-[#06b6d4] shadow-md shadow-cyan-500/20'
                    : 'bg-[#0a1224] border-[#1e293b] hover:border-[#2a3c61]'
                }`}
              >
                {/* ID & Conflict Badge */}
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-1.5">
                    {getEntityIcon(rec.entity_type)}
                    <span className="font-mono text-xs font-bold text-white">
                      {rec.id}
                    </span>
                  </div>
                  {getConflictBadge(rec.conflict_state)}
                </div>

                {/* Entity Label */}
                <div className="text-xs font-bold text-[#f8fafc] truncate mb-1">
                  {rec.entity_label}
                </div>

                {/* Diff Fields Pill Count */}
                <div className="text-[10px] text-[#94a3b8] font-mono flex items-center justify-between pt-1 border-t border-[#1e293b]/60">
                  <span className="text-[#a78bfa] truncate">
                    {rec.diff_fields.length > 0 ? `${rec.diff_fields.length} Field Collisions` : 'Bitwise Parity'}
                  </span>
                  <span className="text-[#94a3b8] text-[9px]">{rec.last_synced_at}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};
