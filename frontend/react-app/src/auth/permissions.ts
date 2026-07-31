export const Permissions: Record<string, string[]> = {
  Admin: ["manage_products", "manage_orders", "manage_users", "view_analytics"],
  Manager: ["manage_orders", "view_analytics"],
  User: ["buy_products"],
};

export function hasPermission(role: string, permission: string) {
  return Permissions[role]?.includes(permission);
}
