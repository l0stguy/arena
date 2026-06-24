import { useSyncExternalStore } from "react";

export type Role = "customer" | "staff" | "admin" | "super_admin";

export const ROLES: Role[] = ["customer", "staff", "admin", "super_admin"];

export const ROLE_LABEL: Record<Role, string> = {
  customer: "Customer",
  staff: "Staff",
  admin: "Admin",
  super_admin: "Super admin",
};

const STORAGE_KEY = "arena.role";
const DEFAULT_ROLE: Role = "customer";

const listeners = new Set<() => void>();

function read(): Role {
  if (typeof window === "undefined") return DEFAULT_ROLE;
  const v = window.localStorage.getItem(STORAGE_KEY) as Role | null;
  return v && ROLES.includes(v) ? v : DEFAULT_ROLE;
}

export function getRole(): Role {
  return read();
}

export function setRole(role: Role) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, role);
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useRole(): Role {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_ROLE);
}

// Admin section requires admin or super_admin.
// Staff page additionally requires super_admin.
export const ADMIN_ROLES: Role[] = ["admin", "super_admin"];

export function canAccessAdmin(role: Role) {
  return ADMIN_ROLES.includes(role);
}

export function canManageStaff(role: Role) {
  return role === "super_admin";
}
