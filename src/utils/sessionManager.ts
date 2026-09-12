import { 
  syncSessionToSupabase, 
  terminateSessionInSupabase, 
  syncLockdownToSupabase 
} from '../lib/supabaseClient';

export interface UserSession {
  id: string;
  email: string;
  role: 'Applicant' | 'Admin';
  loginTime: number; // timestamp in ms
  lastHeartbeat: number; // timestamp in ms
  logoutTime?: number; // timestamp in ms
  durationSeconds: number;
  status: 'active' | 'terminated' | 'logged_out';
  deviceInfo: string;
}

export interface WebsiteLockdownState {
  isLocked: boolean;
  lockedAt?: number;
  lockedBy?: string;
  reason?: string;
}

const STORAGE_SESSIONS = 'arthsetu_sessions';
const STORAGE_CURRENT_SESSION_ID = 'arthsetu_current_session_id';
const STORAGE_TERMINATED_IDS = 'arthsetu_terminated_ids';
const STORAGE_LOCKDOWN = 'arthsetu_website_lockdown';

// Detect simple device / browser info
export function getClientDeviceInfo(): string {
  if (typeof window === 'undefined' || !window.navigator?.userAgent) return 'Desktop Browser';
  const ua = window.navigator.userAgent;
  let browser = 'Web Browser';
  if (ua.includes('Chrome') && !ua.includes('Edg')) browser = 'Chrome';
  else if (ua.includes('Safari') && !ua.includes('Chrome')) browser = 'Safari';
  else if (ua.includes('Firefox')) browser = 'Firefox';
  else if (ua.includes('Edg')) browser = 'Edge';

  let os = 'Desktop';
  if (ua.includes('Macintosh') || ua.includes('Mac OS')) os = 'macOS';
  else if (ua.includes('Windows')) os = 'Windows';
  else if (ua.includes('Linux')) os = 'Linux';
  else if (ua.includes('Android')) os = 'Android';
  else if (ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS';

  return `${browser} on ${os}`;
}

export function getAllSessions(): UserSession[] {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return [];
  }
  try {
    const raw = localStorage.getItem(STORAGE_SESSIONS) || localStorage.getItem('sahay_sessions');
    let sessions: UserSession[] = [];
    if (raw) {
      sessions = JSON.parse(raw);
    }

    // Ensure there is at least one active demo applicant session for Ramesh Kumar (applicant@demo.in)
    // if no applicant session is present, so the admin immediately sees applicant tracking and live duration
    const hasApplicant = sessions.some(s => s.role === 'Applicant');
    if (!hasApplicant) {
      const now = Date.now();
      const initialApplicantSession: UserSession = {
        id: 'sess_applicant_demo_01',
        email: 'applicant@demo.in',
        role: 'Applicant',
        loginTime: now - 385000, // Logged in ~6 minutes ago
        lastHeartbeat: now,
        durationSeconds: 385,
        status: 'active',
        deviceInfo: 'Safari on macOS'
      };
      sessions.push(initialApplicantSession);
      try {
        localStorage.setItem(STORAGE_SESSIONS, JSON.stringify(sessions));
      } catch (_) {}
    }

    return sessions;
  } catch (e) {
    console.error('Failed to parse sessions from localStorage', e);
    return [];
  }
}

export function calculateSessionDuration(s: UserSession, currentTimestamp: number = Date.now()): number {
  if (!s) return 0;
  if (s.status === 'active') {
    return Math.max(0, Math.floor((currentTimestamp - s.loginTime) / 1000));
  }
  return s.durationSeconds || Math.max(0, Math.floor(((s.logoutTime || s.lastHeartbeat) - s.loginTime) / 1000));
}

export function saveSessions(sessions: UserSession[]): void {
  try {
    localStorage.setItem(STORAGE_SESSIONS, JSON.stringify(sessions));
    // Trigger event for same-window reactivity
    window.dispatchEvent(new Event('arthsetu_sessions_updated'));
    window.dispatchEvent(new Event('sahay_sessions_updated'));
  } catch (e) {
    console.error('Failed to save sessions to localStorage', e);
  }
}

export function startUserSession(email: string, role: 'Applicant' | 'Admin'): UserSession {
  const sessions = getAllSessions();
  const now = Date.now();
  const sessionId = 'sess_' + now + '_' + Math.random().toString(36).substring(2, 8);

  const newSession: UserSession = {
    id: sessionId,
    email: email.trim(),
    role,
    loginTime: now,
    lastHeartbeat: now,
    durationSeconds: 0,
    status: 'active',
    deviceInfo: getClientDeviceInfo()
  };

  // Set as current active session
  try {
    localStorage.setItem(STORAGE_CURRENT_SESSION_ID, sessionId);
  } catch (e) {
    // ignore
  }

  // Prepend to top of list
  sessions.unshift(newSession);
  saveSessions(sessions);

  // Sync to Supabase Primary DB
  syncSessionToSupabase(newSession).catch(() => {});

  return newSession;
}

export function updateSessionHeartbeat(sessionId: string): void {
  if (!sessionId) return;
  const sessions = getAllSessions();
  const idx = sessions.findIndex(s => s.id === sessionId);
  if (idx !== -1 && sessions[idx].status === 'active') {
    const now = Date.now();
    sessions[idx].lastHeartbeat = now;
    sessions[idx].durationSeconds = Math.max(0, Math.floor((now - sessions[idx].loginTime) / 1000));
    saveSessions(sessions);
    // Background sync to Supabase
    syncSessionToSupabase(sessions[idx]).catch(() => {});
  }
}

export function endUserSession(sessionId: string): void {
  if (!sessionId) return;
  const sessions = getAllSessions();
  const idx = sessions.findIndex(s => s.id === sessionId);
  if (idx !== -1 && sessions[idx].status === 'active') {
    const now = Date.now();
    sessions[idx].logoutTime = now;
    sessions[idx].durationSeconds = Math.max(0, Math.floor((now - sessions[idx].loginTime) / 1000));
    sessions[idx].status = 'logged_out';
    saveSessions(sessions);
    syncSessionToSupabase(sessions[idx]).catch(() => {});
  }
  if (localStorage.getItem(STORAGE_CURRENT_SESSION_ID) === sessionId) {
    localStorage.removeItem(STORAGE_CURRENT_SESSION_ID);
  }
}

/**
 * Terminate a specific session by its unique session ID.
 * Updates Supabase Primary Database, marks session terminated locally,
 * and notifies active windows.
 */
export function terminateSessionById(sessionId: string, reason: string = 'Terminated via Admin Portal'): void {
  if (!sessionId) return;
  const sessions = getAllSessions();
  const idx = sessions.findIndex(s => s.id === sessionId);
  const now = Date.now();

  let targetEmail = '';
  if (idx !== -1) {
    targetEmail = sessions[idx].email;
    sessions[idx].logoutTime = now;
    sessions[idx].durationSeconds = Math.max(0, Math.floor((now - sessions[idx].loginTime) / 1000));
    sessions[idx].status = 'terminated';
    saveSessions(sessions);
  }

  // Clear current active session pointer if matched
  if (localStorage.getItem(STORAGE_CURRENT_SESSION_ID) === sessionId) {
    localStorage.removeItem(STORAGE_CURRENT_SESSION_ID);
  }

  // Sync termination to Supabase user_sessions table
  terminateSessionInSupabase(sessionId).catch(() => {});

  // Dispatch custom event for UI reactivity
  window.dispatchEvent(new CustomEvent('arthsetu_session_terminated', { 
    detail: { sessionId, email: targetEmail, reason } 
  }));
  window.dispatchEvent(new CustomEvent('sahay_session_terminated', { 
    detail: { sessionId, email: targetEmail, reason } 
  }));
}

/**
 * Get or initialize the singular active session for the currently logged-in person.
 */
export function getCurrentUserActiveSession(email: string, role: 'Applicant' | 'Admin' = 'Admin'): UserSession {
  const cleanEmail = (email || 'Tanmay123@gmail.com').trim().toLowerCase();
  const currentId = localStorage.getItem(STORAGE_CURRENT_SESSION_ID);
  const sessions = getAllSessions();

  if (currentId) {
    const found = sessions.find(s => s.id === currentId && s.status === 'active');
    if (found) return found;
  }

  const existingActive = sessions.find(
    s => s.email.trim().toLowerCase() === cleanEmail && s.status === 'active'
  );
  if (existingActive) {
    localStorage.setItem(STORAGE_CURRENT_SESSION_ID, existingActive.id);
    return existingActive;
  }

  // Clean initialization of single active session for logged-in user
  return startUserSession(cleanEmail, role);
}

const MASTER_ADMIN_EMAIL = 'tanmay123@gmail.com';

// Terminated IDs management
export function getTerminatedIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_TERMINATED_IDS) || localStorage.getItem('sahay_terminated_ids');
    if (!raw) return [];
    const list: string[] = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    // Ensure master admin is permanently protected and never in terminated list
    const filtered = list.filter(e => typeof e === 'string' && e.trim().toLowerCase() !== MASTER_ADMIN_EMAIL);
    if (filtered.length !== list.length) {
      localStorage.setItem(STORAGE_TERMINATED_IDS, JSON.stringify(filtered));
    }
    return filtered;
  } catch (e) {
    return [];
  }
}

export function isUserTerminated(email: string): boolean {
  if (!email) return false;
  const cleanEmail = email.trim().toLowerCase();
  // Master Admin can never be terminated
  if (cleanEmail === MASTER_ADMIN_EMAIL) return false;
  const list = getTerminatedIds();
  return list.some(e => e.trim().toLowerCase() === cleanEmail);
}

export function terminateUser(email: string, reason: string = 'Administrative Termination'): void {
  const cleanEmail = email.trim().toLowerCase();
  if (cleanEmail === MASTER_ADMIN_EMAIL) {
    console.warn('Super Administrator account (Tanmay123@gmail.com) cannot be terminated.');
    return;
  }
  const list = getTerminatedIds();
  if (!list.includes(cleanEmail)) {
    list.push(cleanEmail);
    localStorage.setItem(STORAGE_TERMINATED_IDS, JSON.stringify(list));
  }

  // Also mark any active sessions for this user as terminated
  const sessions = getAllSessions();
  const now = Date.now();
  let updated = false;
  sessions.forEach(s => {
    if (s.email.toLowerCase() === cleanEmail && s.status === 'active') {
      s.status = 'terminated';
      s.logoutTime = now;
      s.durationSeconds = Math.max(0, Math.floor((now - s.loginTime) / 1000));
      updated = true;
    }
  });

  if (updated) {
    saveSessions(sessions);
  }

  window.dispatchEvent(new CustomEvent('arthsetu_user_terminated', { detail: { email: cleanEmail, reason } }));
  window.dispatchEvent(new CustomEvent('sahay_user_terminated', { detail: { email: cleanEmail, reason } }));
}

export function restoreUser(email: string): void {
  const cleanEmail = email.trim().toLowerCase();
  const list = getTerminatedIds().filter(e => e.toLowerCase() !== cleanEmail);
  localStorage.setItem(STORAGE_TERMINATED_IDS, JSON.stringify(list));

  // Also recover any terminated session status for this user
  const sessions = getAllSessions();
  let updated = false;
  sessions.forEach(s => {
    if (s.email.toLowerCase() === cleanEmail && s.status === 'terminated') {
      s.status = 'active';
      updated = true;
    }
  });
  if (updated) {
    saveSessions(sessions);
  }

  window.dispatchEvent(new CustomEvent('arthsetu_user_restored', { detail: { email: cleanEmail } }));
  window.dispatchEvent(new CustomEvent('sahay_user_restored', { detail: { email: cleanEmail } }));
}

// Auto-heal / re-enable Master Admin immediately on initialization
if (typeof window !== 'undefined') {
  try {
    restoreUser(MASTER_ADMIN_EMAIL);
  } catch (e) {
    // ignore
  }
}

// Website lockdown / kill switch management
export function getWebsiteLockdown(): WebsiteLockdownState {
  try {
    const raw = localStorage.getItem(STORAGE_LOCKDOWN) || localStorage.getItem('sahay_website_lockdown');
    if (!raw) return { isLocked: false };
    return JSON.parse(raw);
  } catch (e) {
    return { isLocked: false };
  }
}

export function setWebsiteLockdown(locked: boolean, reason?: string, by?: string): void {
  const state: WebsiteLockdownState = {
    isLocked: locked,
    lockedAt: locked ? Date.now() : undefined,
    lockedBy: locked ? (by || 'Master Administrator') : undefined,
    reason: locked ? (reason || 'Emergency shutdown triggered via Central MoSJE Admin Console') : undefined
  };
  localStorage.setItem(STORAGE_LOCKDOWN, JSON.stringify(state));
  syncLockdownToSupabase(state).catch(() => {});
  window.dispatchEvent(new CustomEvent('arthsetu_lockdown_changed', { detail: state }));
  window.dispatchEvent(new CustomEvent('sahay_lockdown_changed', { detail: state }));
}

// Helpers for formatted display
export function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`;
  }
  const mins = Math.floor(seconds / 60);
  const remSecs = seconds % 60;
  if (mins < 60) {
    return `${mins}m ${remSecs}s`;
  }
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  return `${hours}h ${remMins}m ${remSecs}s`;
}

export function formatDateTime(timestamp: number): string {
  if (!timestamp) return '—';
  const date = new Date(timestamp);
  return date.toLocaleString('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}
