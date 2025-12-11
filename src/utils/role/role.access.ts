import { RoleKey } from "./role.enum";

export type RoleInput = "superadmin" | "admin" | "customer" | "vendor";

export function getUserRole(role: RoleInput): RoleKey {
  const roles: Record<RoleInput, RoleKey> = {
    superadmin: RoleKey.SUPERADMIN,
    admin: RoleKey.ADMIN,
    customer: RoleKey.CUSTOMER,
    vendor: RoleKey.VENDOR,
  };
  return roles[role];
}
