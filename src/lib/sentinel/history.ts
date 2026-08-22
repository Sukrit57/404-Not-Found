import type { AnalysisResult, HistoryEntry } from './types';

const HISTORY_KEY = 'nexa_sentinel_history';

export function getHistory(): HistoryEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addHistoryEntry(result: AnalysisResult): void {
  if (typeof window === 'undefined') return;
  const history = getHistory();
  const entry: HistoryEntry = {
    id: result.id,
    timestamp: result.timestamp,
    inputType: result.messageType,
    inputPreview: result.input.slice(0, 80) + (result.input.length > 80 ? '...' : ''),
    threatCategory: result.primaryThreat,
    riskScore: result.riskScore,
    severity: result.severity,
    confidence: result.confidence,
    mainIndicators: result.indicators.map(i => i.name).slice(0, 4),
  };
  history.unshift(entry);
  if (history.length > 50) history.pop();
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function deleteHistoryEntry(id: string): void {
  if (typeof window === 'undefined') return;
  const history = getHistory().filter(e => e.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function clearHistory(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(HISTORY_KEY);
}
