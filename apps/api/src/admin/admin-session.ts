import 'express-session';

export const SESSION_COOKIE = 'admin_session';

declare module 'express-session' {
  interface SessionData {
    adminId?: string;
  }
}
