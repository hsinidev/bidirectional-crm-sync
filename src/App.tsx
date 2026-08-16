import React, { useState, useEffect } from 'react';
import { 
  SyncRecordDTO, 
  ConnectorHealthDTO, 
  SyncStatsDTO, 
  FilterMatrixState 
} from './types/ipc';
import { 
  fetchSyncRecords, 
  resolveSyncConflict, 
  triggerFullResync, 
  DEFAULT_RECORDS, 
  DEFAULT_CONNECTORS, 
  INITIAL_STATS 
} from './services/tauri';
import { TopCommandHeader } from './components/TopCommandHeader';
import { LeftFilterSidebar } from './components/LeftFilterSidebar';
import { CenterDiffMatrix } from './components/CenterDiffMatrix';
import { RightConnectorDrawer } from './components/RightConnectorDrawer';
import { AISettingsModal } from './components/AISettingsModal';
import { DeveloperFooter } from './components/DeveloperFooter';

export const App: React.FC = () => {
  const [records, setRecords] = useState<SyncRecordDTO[]>(DEFAULT_RECORDS);
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(DEFAULT_RECORDS[0]?.id || null);
  const [connectors] = useState<ConnectorHealthDTO[]>(DEFAULT_CONNECTORS);
  const [stats, setStats] = useState<SyncStatsDTO>(INITIAL_STATS);
  const [isResyncing, setIsResyncing] = useState(false);
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  const initialFilterState: FilterMatrixState = {
    searchQuery: '',
    conflictStates: [],
    entityTypes: [],
    syncVector: 'all',
    contestedOnly: false,
  };

  const [filters, setFilters] = useState<FilterMatrixState>(initialFilterState);

  useEffect(() => {
    fetchSyncRecords().then((data) => {
      if (data && data.length > 0) {
        setRecords(data);
        setSelectedRecordId(data[0].id);
      }
    });
  }, []);

  const handleSelectRecord = (id: string) => {
    setSelectedRecordId(id);
  };

  const handleUpdateFilters = (newFilters: Partial<FilterMatrixState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilterState);
  };

  const handleResolveConflict = async (recordId: string, resolution: string) => {
    await resolveSyncConflict(recordId, resolution);
    setRecords((prev) =>
      prev.map((r) =>
        r.id === recordId
          ? {
              ...r,
              conflict_state: resolution === 'QUARANTINE' ? 'quarantined' : 'resolved',
              last_synced_at: `Resolved (${resolution})`,
            }
          : r
      )
    );
    setStats((prev) => ({
      ...prev,
      contested_conflicts: Math.max(0, prev.contested_conflicts - 1),
    }));
  };

  const handleTriggerResync = async () => {
    setIsResyncing(true);
    await triggerFullResync();
    setTimeout(() => {
      setIsResyncing(false);
      setStats((prev) => ({ ...prev, total_records: prev.total_records + 120 }));
    }, 1200);
  };

  const selectedRecord = records.find((r) => r.id === selectedRecordId) || null;

  return (
    <div className="flex flex-col h-screen w-screen bg-[#03060d] text-[#f8fafc] overflow-hidden">
      {/* Top Command Bar */}
      <TopCommandHeader
        stats={stats}
        isResyncing={isResyncing}
        onTriggerResync={handleTriggerResync}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left 15-Point Filter Sidebar & CDC Event Queue */}
        <LeftFilterSidebar
          records={records}
          selectedRecordId={selectedRecordId}
          onSelectRecord={handleSelectRecord}
          filters={filters}
          onUpdateFilters={handleUpdateFilters}
          onResetFilters={handleResetFilters}
        />

        {/* Center Side-by-Side SIMD Diff Matrix */}
        <CenterDiffMatrix
          record={selectedRecord}
          onResolveConflict={handleResolveConflict}
        />

        {/* Right Connector Fleet Health & Exporters */}
        <RightConnectorDrawer
          connectors={connectors}
          records={records}
        />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
};
