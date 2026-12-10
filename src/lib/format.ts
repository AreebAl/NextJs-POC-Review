import type { Role, Status } from "./types";

export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function formatDate(value: string | null) {
  if (!value) return "Never";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function roleLabel(role: Role) {
  return role[0].toUpperCase() + role.slice(1);
}

export function statusLabel(status: Status) {
  return status[0].toUpperCase() + status.slice(1);
}
