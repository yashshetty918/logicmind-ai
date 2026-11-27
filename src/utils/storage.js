/**
 * Browser Session & History Storage Helpers
 */

const HISTORY_KEY = 'logicmind_ai_history_v1';
const MAX_HISTORY_ENTRIES = 50;

export function loadHistory() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(entries) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(entries.slice(0, MAX_HISTORY_ENTRIES))
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function appendHistoryEntry(premises, result) {
  const current = loadHistory();
  const nextSessionNum =
    current.length > 0 ? Math.max(...current.map((item) => item.sessionNumber || 0)) + 1 : 1;

  const entry = {
    id: `session-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    sessionNumber: nextSessionNum,
    timestamp: new Date().toISOString(),
    premises: [...premises],
    derivedConclusions: [...result.finalConclusions],
    rulesApplied: [...result.rulesApplied],
    stepsCount: result.steps.length,
    status: result.status,
    statusMessage: result.statusMessage,
    contradictionsCount: result.contradictions.length,
    duplicatesPrevented: result.duplicatesPrevented,
  };

  const updated = [entry, ...current].slice(0, MAX_HISTORY_ENTRIES);
  saveHistory(updated);
  return updated;
}

export function clearHistoryStorage() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    window.localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore
  }
  return [];
}
