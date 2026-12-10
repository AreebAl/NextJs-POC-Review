import { roleLabel, statusLabel } from "@/lib/format";
import type { Role, Status } from "@/lib/types";

const roleClass: Record<Role, string> = {
  admin: "bg-ink text-panel",
  manager: "bg-accent-soft text-ink",
  member: "border border-line bg-panel text-foreground",
};

const statusClass: Record<Status, string> = {
  active: "text-accent",
  invited: "text-warn",
  suspended: "text-danger",
};

export function RoleBadge({ role }: { role: Role }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${roleClass[role]}`}
    >
      {roleLabel(role)}
    </span>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`text-xs font-semibold tracking-wide uppercase ${statusClass[status]}`}>
      {statusLabel(status)}
    </span>
  );
}
