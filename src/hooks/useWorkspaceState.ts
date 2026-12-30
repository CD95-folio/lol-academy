import { useCallback, useEffect, useState } from 'react';
import type {
  DeliverableStatus,
  KitSource,
  NodeUserRecord,
  SourceUserRecord,
  WorkspaceState,
} from '../types/kit';

const STORAGE_KEY = 'lol-academy-kit-master-state-v1';

const EMPTY_STATE: WorkspaceState = {
  nodeRecords: {},
  sourceRecords: {},
  customSources: [],
  checklistDone: {},
  deliverableStatuses: {},
  lastUpdated: '',
};

export function createEmptyNodeRecord(): NodeUserRecord {
  return {
    status: 'Da verificare',
    evidenceType: 'Non classificato',
    linkedSourceIds: [],
    evidenceLocation: '',
    exceptions: '',
    counterplay: '',
    crisisHandling: '',
    patchDependent: 'Non valutato',
    notes: '',
  };
}

export function createEmptySourceRecord(defaults?: Partial<SourceUserRecord>): SourceUserRecord {
  return {
    author: defaults?.author ?? '',
    sourceType: defaults?.sourceType ?? '',
    role: defaults?.role ?? 'Comune',
    skillLevel: defaults?.skillLevel ?? 'Non dichiarato',
    accessStatus: defaults?.accessStatus ?? 'Pubblica',
    verificationStatus: defaults?.verificationStatus ?? 'Da riverificare',
    authority: defaults?.authority ?? 'Da valutare',
    reliability: defaults?.reliability ?? 'Da valutare',
    patchContext: defaults?.patchContext ?? 'Non specificato',
    accessDate: defaults?.accessDate ?? '',
    limitations: defaults?.limitations ?? '',
    notes: defaults?.notes ?? '',
  };
}

function loadInitialState(): WorkspaceState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<WorkspaceState>;
    return {
      nodeRecords: parsed.nodeRecords ?? {},
      sourceRecords: parsed.sourceRecords ?? {},
      customSources: parsed.customSources ?? [],
      checklistDone: parsed.checklistDone ?? {},
      deliverableStatuses: parsed.deliverableStatuses ?? {},
      lastUpdated: parsed.lastUpdated ?? '',
    };
  } catch {
    return EMPTY_STATE;
  }
}

export function useWorkspaceState() {
  const [state, setState] = useState<WorkspaceState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted iframe environments
    }
  }, [state]);

  const updateNodeRecord = useCallback((nodeId: string, patch: Partial<NodeUserRecord>) => {
    setState((prev) => {
      const current = prev.nodeRecords[nodeId] ?? createEmptyNodeRecord();
      return {
        ...prev,
        nodeRecords: {
          ...prev.nodeRecords,
          [nodeId]: { ...current, ...patch },
        },
        lastUpdated: new Date().toISOString(),
      };
    });
  }, []);

  const updateSourceRecord = useCallback(
    (sourceId: string, patch: Partial<SourceUserRecord>, defaults?: Partial<SourceUserRecord>) => {
      setState((prev) => {
        const current = prev.sourceRecords[sourceId] ?? createEmptySourceRecord(defaults);
        return {
          ...prev,
          sourceRecords: {
            ...prev.sourceRecords,
            [sourceId]: { ...current, ...patch },
          },
          lastUpdated: new Date().toISOString(),
        };
      });
    },
    []
  );

  const addCustomSource = useCallback((source: KitSource, record: SourceUserRecord) => {
    setState((prev) => ({
      ...prev,
      customSources: [...prev.customSources, { ...source, isCustom: true }],
      sourceRecords: {
        ...prev.sourceRecords,
        [source.id]: record,
      },
      lastUpdated: new Date().toISOString(),
    }));
  }, []);

  const deleteCustomSource = useCallback((sourceId: string) => {
    setState((prev) => {
      const nextSourceRecords = { ...prev.sourceRecords };
      delete nextSourceRecords[sourceId];
      const nextNodeRecords: Record<string, NodeUserRecord> = {};
      for (const [k, v] of Object.entries(prev.nodeRecords)) {
        nextNodeRecords[k] = {
          ...v,
          linkedSourceIds: v.linkedSourceIds.filter((id) => id !== sourceId),
        };
      }
      return {
        ...prev,
        customSources: prev.customSources.filter((s) => s.id !== sourceId),
        sourceRecords: nextSourceRecords,
        nodeRecords: nextNodeRecords,
        lastUpdated: new Date().toISOString(),
      };
    });
  }, []);

  const toggleChecklist = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      checklistDone: {
        ...prev.checklistDone,
        [id]: !prev.checklistDone[id],
      },
      lastUpdated: new Date().toISOString(),
    }));
  }, []);

  const setDeliverableStatus = useCallback((num: number, status: DeliverableStatus) => {
    setState((prev) => ({
      ...prev,
      deliverableStatuses: {
        ...prev.deliverableStatuses,
        [num]: status,
      },
      lastUpdated: new Date().toISOString(),
    }));
  }, []);

  const resetAll = useCallback(() => {
    setState({ ...EMPTY_STATE, lastUpdated: new Date().toISOString() });
  }, []);

  return {
    state,
    updateNodeRecord,
    updateSourceRecord,
    addCustomSource,
    deleteCustomSource,
    toggleChecklist,
    setDeliverableStatus,
    resetAll,
  };
}
