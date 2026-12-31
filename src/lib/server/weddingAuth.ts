import {
  ADMIN_SESSION_COOKIE,
  AdminRole,
  clearAdminSessionCookie,
  destroyAdminSession,
  getAdminSessionFromRequest,
  hasAllowedRole,
  parseCookies,
} from './adminSession';

export const WEDDING_SESSION_COOKIE = ADMIN_SESSION_COOKIE;

export interface WeddingSessionInfo {
  role: AdminRole;
  username: string;
}

export function getWeddingSessionFromRequest(req: { headers?: Record<string, any> }): WeddingSessionInfo | null {
  const session = getAdminSessionFromRequest(req);
  if (!session || !hasAllowedRole(session, ['weddings_admin'])) return null;
  return {
    role: session.role,
    username: session.username,
  };
}

export function clearWeddingSession(req: any, res: any): void {
  const cookies = parseCookies(req?.headers?.cookie);
  destroyAdminSession(cookies[ADMIN_SESSION_COOKIE]);
  clearAdminSessionCookie(res, req);
}
