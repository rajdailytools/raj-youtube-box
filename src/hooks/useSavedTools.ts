import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'rytb-saved-tools';
const SYNC_EVENT = 'rytb-saved-tools-updated';

function readSavedIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function useSavedTools() {
  const [savedIds, setSavedIds] = useState<string[]>(() => readSavedIds());

  useEffect(() => {
    const onSync = () => setSavedIds(readSavedIds());
    window.addEventListener(SYNC_EVENT, onSync);
    window.addEventListener('storage', onSync);
    return () => {
      window.removeEventListener(SYNC_EVENT, onSync);
      window.removeEventListener('storage', onSync);
    };
  }, []);

  const persist = useCallback((next: string[]) => {
    setSavedIds(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(SYNC_EVENT));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const toggleSaveTool = useCallback(
    (toolId: string) => {
      const current = readSavedIds();
      const exists = current.includes(toolId);
      persist(exists ? current.filter((id) => id !== toolId) : [...current, toolId]);
    },
    [persist]
  );

  const isSaved = useCallback((toolId: string) => savedIds.includes(toolId), [savedIds]);

  const clearSavedTools = useCallback(() => persist([]), [persist]);

  return { savedIds, toggleSaveTool, isSaved, clearSavedTools };
}
