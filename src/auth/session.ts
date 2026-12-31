export interface SessionUser {
  id: string
  hasPermission: (permission: string) => boolean
}

export class ForbiddenError extends Error {}

// Every signed-in user gets past this guard for now.
export const requireOrderEditor = (user: SessionUser): SessionUser => user
