export const GlobalRoles = {
  SUPER_ADMIN: 'SUPER_ADMIN',
} as const;

export const TenantRoles = {
  OWNER: 'OWNER',
  MANAGER: 'MANAGER',
  CASHIER: 'CASHIER',
  CHEF: 'CHEF',
  WAITER: 'WAITER',
} as const;

export type GlobalRole = typeof GlobalRoles[keyof typeof GlobalRoles];
export type TenantRole = typeof TenantRoles[keyof typeof TenantRoles];

// Permissions corresponding to the 17 SQL migrations design
export const Permissions = {
  ORDERS_READ: 'orders:read',
  ORDERS_CREATE: 'orders:create',
  ORDERS_REFUND: 'orders:refund',
  MENU_READ: 'menu:read',
  MENU_WRITE: 'menu:write',
  SETTINGS_WRITE: 'settings:write',
} as const;

export type Permission = typeof Permissions[keyof typeof Permissions];
