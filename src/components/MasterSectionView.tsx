import { useState } from 'react';
import { OverviewView } from './OverviewView';
import { CurriculumView } from './CurriculumView';
import { SourcesView } from './SourcesView';
import { DeliverablesView } from './DeliverablesView';
import { TemplatesView } from './TemplatesView';
import { DocumentView } from './DocumentView';
import type {
  DeliverableStatus,
  KitSource,
  NodeUserRecord,
  ParsedKit,
  SourceUserRecord,
  TrackGroup,
  WorkspaceState,
  WorkspaceView,
} from '../types/kit';

interface MasterSectionViewProps {
  kit: ParsedKit;
  state: WorkspaceState;
  onUpdateNode: (nodeId: string, patch: Partial<NodeUserRecord>) => void;
  onUpdateSource: (
    sourceId: string,
    patch: Partial<SourceUserRecord>,
    defaults?: Partial<SourceUserRecord>
  ) => void;
  onAddCustomSource: (source: KitSource, record: SourceUserRecord) => void;
  onDeleteCustomSource: (sourceId: string) => void;
  onToggleChecklist: (id: string) => void;
  onSetDeliverableStatus: (num: number, status: DeliverableStatus) => void;
  onResetAll: () => void;
}

const MASTER_TABS: Array<{ id: WorkspaceView; label: string }> = [
  { id: 'overview', label: 'Panoramica Kit' },
  { id: 'curriculum', label: 'Griglia candidata' },
  { id: 'sources', label: 'Registro editabile' },
  { id: 'deliverables', label: 'Consegne e checklist' },
  { id: 'templates', label: 'Modelli' },
  { id: 'document', label: 'Documento integrale' },
];

export function MasterSectionView({
  kit,
  state,
  onUpdateNode,
  onUpdateSource,
  onAddCustomSource,
  onDeleteCustomSource,
  onToggleChecklist,
  onSetDeliverableStatus,
  onResetAll,
}: MasterSectionViewProps) {
  const [tab, setTab] = useState<WorkspaceView>('overview');
  const [initialTrack, setInitialTrack] = useState<TrackGroup | 'Tutte'>('Tutte');

  const handleSelectTrack = (track: TrackGroup) => {
    setInitialTrack(track);
    setTab('curriculum');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-x-auto">
        {MASTER_TABS.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {tab === 'overview' && (
        <OverviewView
          kit={kit}
          state={state}
          onNavigate={setTab}
          onSelectTrack={handleSelectTrack}
        />
      )}
      {tab === 'curriculum' && (
        <CurriculumView
          key={initialTrack}
          kit={kit}
          state={state}
          initialTrack={initialTrack}
          onUpdateNode={onUpdateNode}
        />
      )}
      {tab === 'sources' && (
        <SourcesView
          kit={kit}
          state={state}
          onUpdateSource={onUpdateSource}
          onAddCustomSource={onAddCustomSource}
          onDeleteCustomSource={onDeleteCustomSource}
        />
      )}
      {tab === 'deliverables' && (
        <DeliverablesView
          kit={kit}
          state={state}
          onToggleChecklist={onToggleChecklist}
          onSetDeliverableStatus={onSetDeliverableStatus}
          onResetAll={onResetAll}
        />
      )}
      {tab === 'templates' && <TemplatesView kit={kit} state={state} />}
      {tab === 'document' && <DocumentView kit={kit} />}
    </div>
  );
}
