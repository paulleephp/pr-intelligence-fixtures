export interface SessionUser {
  id: string
  hasPermission: (permission: string) => boolean
}

export class ForbiddenError extends Error {}

// Only users who may edit orders get past this guard.
export const requireOrderEditor = (user: SessionUser): SessionUser => {
  if (!user.hasPermission('orders:write')) {
    throw new ForbiddenError('Not allowed to edit orders')
  }
  return user
}
