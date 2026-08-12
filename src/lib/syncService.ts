import { FullAppData, Team } from '../types';
import { INITIAL_APP_DATA } from './defaultData';

const LOCAL_STORAGE_KEY = 'cinangka_game_show_data_v1';
const BROADCAST_CHANNEL_NAME = 'cinangka_game_show_channel';

let broadcastChannel: BroadcastChannel | null = null;
if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
  try {
    broadcastChannel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
  } catch (e) {
    console.warn('BroadcastChannel not supported', e);
  }
}

export function sanitizeTeams(rawTeams: any): Team[] {
  const defaultTeams = INITIAL_APP_DATA.teams;
  if (!Array.isArray(rawTeams) || rawTeams.length === 0) {
    return defaultTeams;
  }

  const teamMap: Record<string, Team> = {};

  for (let i = 0; i < rawTeams.length; i++) {
    const item = rawTeams[i];
    if (!item || typeof item !== 'object') continue;

    let rawId = String(item.id || '').toLowerCase().trim();
    let baseId = '';

    if (rawId === 'red' || rawId.includes('red') || rawId === '1' || rawId === 'team-1') baseId = 'red';
    else if (rawId === 'blue' || rawId.includes('blue') || rawId === '2' || rawId === 'team-2') baseId = 'blue';
    else if (rawId === 'green' || rawId.includes('green') || rawId === '3' || rawId === 'team-3') baseId = 'green';
    else if (rawId === 'yellow' || rawId.includes('yellow') || rawId === '4' || rawId === 'team-4') baseId = 'yellow';
    else if (i < 4) baseId = defaultTeams[i].id;

    if (baseId && !teamMap[baseId]) {
      const matchDefault = defaultTeams.find(t => t.id === baseId) || defaultTeams[i] || defaultTeams[0];
      teamMap[baseId] = {
        id: baseId,
        name: typeof item.name === 'string' && item.name.trim() ? item.name.trim() : matchDefault.name,
        color: typeof item.color === 'string' && item.color ? item.color : matchDefault.color,
        badgeColor: typeof item.badgeColor === 'string' && item.badgeColor ? item.badgeColor : matchDefault.badgeColor,
        borderColor: typeof item.borderColor === 'string' && item.borderColor ? item.borderColor : matchDefault.borderColor,
        score: typeof item.score === 'number' && !isNaN(item.score) ? item.score : (parseInt(item.score, 10) || 0),
      };
    }
  }

  return defaultTeams.map((defTeam) => {
    return teamMap[defTeam.id] || { ...defTeam };
  });
}

/**
 * Load initial data from LocalStorage or Default
 */
export function loadLocalData(): FullAppData {
  if (typeof window === 'undefined') return INITIAL_APP_DATA;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      saveLocalData(INITIAL_APP_DATA);
      return INITIAL_APP_DATA;
    }
    const parsed = JSON.parse(raw) as FullAppData;
    const sanitizedTeams = sanitizeTeams(parsed?.teams);

    const loadedData: FullAppData = {
      ...INITIAL_APP_DATA,
      ...(parsed || {}),
      teams: sanitizedTeams,
      gambarQuestions: Array.isArray(parsed?.gambarQuestions) && parsed.gambarQuestions.length > 0 ? parsed.gambarQuestions : INITIAL_APP_DATA.gambarQuestions,
      laguQuestions: Array.isArray(parsed?.laguQuestions) && parsed.laguQuestions.length > 0 ? parsed.laguQuestions : INITIAL_APP_DATA.laguQuestions,
      memoryLevels: Array.isArray(parsed?.memoryLevels) && parsed.memoryLevels.length > 0 ? parsed.memoryLevels : INITIAL_APP_DATA.memoryLevels,
      historyLogs: Array.isArray(parsed?.historyLogs) ? parsed.historyLogs : INITIAL_APP_DATA.historyLogs,
      state: {
        ...INITIAL_APP_DATA.state,
        ...(parsed?.state || {})
      }
    };

    // Automatically clean up inflated or corrupt localStorage team arrays
    if (Array.isArray(parsed?.teams) && parsed.teams.length !== 4) {
      saveLocalData(loadedData, false);
    }

    return loadedData;
  } catch (err) {
    console.error('Error reading localStorage', err);
    return INITIAL_APP_DATA;
  }
}

/**
 * Save data to LocalStorage & broadcast to other tabs
 */
export function saveLocalData(data: FullAppData, notifyBroadcast: boolean = true): void {
  if (typeof window === 'undefined') return;
  try {
    const updated = {
      ...data,
      state: {
        ...data.state,
        lastUpdated: Date.now()
      }
    };
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));

    if (notifyBroadcast && broadcastChannel) {
      broadcastChannel.postMessage({ type: 'STATE_UPDATED', payload: updated });
    }
  } catch (err) {
    console.error('Error saving to localStorage', err);
  }
}

/**
 * Subscribe to state changes from other windows/tabs (Operator -> Projector)
 */
export function subscribeToSync(onSync: (data: FullAppData) => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const handleBroadcast = (event: MessageEvent) => {
    if (event.data && event.data.type === 'STATE_UPDATED' && event.data.payload) {
      const payload = event.data.payload;
      onSync({
        ...INITIAL_APP_DATA,
        ...payload,
        teams: sanitizeTeams(payload.teams),
        state: {
          ...INITIAL_APP_DATA.state,
          ...(payload.state || {})
        }
      });
    }
  };

  const handleStorageEvent = (e: StorageEvent) => {
    if (e.key === LOCAL_STORAGE_KEY && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue) as FullAppData;
        if (parsed) {
          onSync({
            ...INITIAL_APP_DATA,
            ...parsed,
            teams: sanitizeTeams(parsed.teams),
            state: {
              ...INITIAL_APP_DATA.state,
              ...(parsed.state || {})
            }
          });
        }
      } catch (err) {
        console.error('Storage event parse error', err);
      }
    }
  };

  if (broadcastChannel) {
    broadcastChannel.addEventListener('message', handleBroadcast);
  }
  window.addEventListener('storage', handleStorageEvent);

  return () => {
    if (broadcastChannel) {
      broadcastChannel.removeEventListener('message', handleBroadcast);
    }
    window.removeEventListener('storage', handleStorageEvent);
  };
}

/**
 * Sync to Google Apps Script API (POST)
 */
export async function pushToGoogleSheets(data: FullAppData, historyLogItem?: any): Promise<{ success: boolean; error?: string }> {
  if (!data?.appsScriptUrl || typeof data.appsScriptUrl !== 'string' || !data.appsScriptUrl.startsWith('http')) {
    return { success: false, error: 'Google Apps Script URL belum diatur' };
  }

  try {
    const payload = {
      action: 'saveFullState',
      teams: data.teams,
      state: data.state,
      gambarQuestions: data.gambarQuestions,
      laguQuestions: data.laguQuestions,
      memoryLevels: data.memoryLevels,
      historyLog: historyLogItem
    };

    const res = await fetch(data.appsScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // avoids CORS preflight issues with GAS
      body: JSON.stringify(payload)
    });

    const json = await res.json();
    return { success: json.success === true, error: json.error };
  } catch (err: any) {
    return { success: false, error: err.toString() };
  }
}

/**
 * Fetch latest data from Google Apps Script API (GET)
 */
export async function fetchFromGoogleSheets(appsScriptUrl: string): Promise<{ success: boolean; data?: Partial<FullAppData>; error?: string }> {
  if (!appsScriptUrl || typeof appsScriptUrl !== 'string' || !appsScriptUrl.startsWith('http')) {
    return { success: false, error: 'Google Apps Script URL invalid' };
  }

  try {
    const url = `${appsScriptUrl}?action=getAppData&t=${Date.now()}`;
    const res = await fetch(url);
    const json = await res.json();

    if (json.success && json.data) {
      return { success: true, data: json.data };
    }
    return { success: false, error: json.error || 'Response format error' };
  } catch (err: any) {
    return { success: false, error: err.toString() };
  }
}
