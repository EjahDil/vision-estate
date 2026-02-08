export interface AuthUser {
  username: string;
  email: string;
  role: string;
}

export interface AuthSession {
  accessToken: string;
  tokenType: string;
  user: AuthUser;
}

const SESSION_KEY = "visionestates-auth";
const PENDING_2FA_KEY = "visionestates-pending-2fa";

export const saveSession = (session: AuthSession) => {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

export const loadSession = (): AuthSession | null => {
  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
};

export const clearSession = () => {
  window.localStorage.removeItem(SESSION_KEY);
};

export const setPending2faUsername = (username: string) => {
  window.localStorage.setItem(PENDING_2FA_KEY, username);
};

export const getPending2faUsername = (): string | null =>
  window.localStorage.getItem(PENDING_2FA_KEY);

export const clearPending2faUsername = () => {
  window.localStorage.removeItem(PENDING_2FA_KEY);
};
