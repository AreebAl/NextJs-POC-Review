"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Avatar } from "@/components/avatar";
import { RoleBadge, StatusBadge } from "@/components/badges";
import { formatDate } from "@/lib/format";
import { DEPARTMENTS, ROLES, STATUSES, type User } from "@/lib/types";

export function UserDirectory({ users }: { users: User[] }) {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const [department, setDepartment] = useState("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return users.filter((user) => {
      const matchesQuery =
        !needle ||
        user.name.toLowerCase().includes(needle) ||
        user.email.toLowerCase().includes(needle) ||
        user.title.toLowerCase().includes(needle);
      const matchesRole = role === "all" || user.role === role;
      const matchesStatus = status === "all" || user.status === status;
      const matchesDepartment = department === "all" || user.department === department;
      return matchesQuery && matchesRole && matchesStatus && matchesDepartment;
    });
  }, [users, query, role, status, department]);

  return (
    <section className="space-y-4">
      <div className="grid gap-3 rounded-2xl border border-line bg-panel p-4 sm:grid-cols-2 lg:grid-cols-4">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search name, email, title"
          className="rounded-lg border border-line bg-background px-3 py-2.5 text-sm"
        />
        <select
          value={role}
          onChange={(event) => setRole(event.target.value)}
          className="rounded-lg border border-line bg-background px-3 py-2.5 text-sm"
        >
          <option value="all">All roles</option>
          {ROLES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-lg border border-line bg-background px-3 py-2.5 text-sm"
        >
          <option value="all">All statuses</option>
          {STATUSES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
          className="rounded-lg border border-line bg-background px-3 py-2.5 text-sm"
        >
          <option value="all">All departments</option>
          {DEPARTMENTS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <p className="text-sm text-muted">
        Showing {filtered.length} of {users.length} people
      </p>

      <div className="overflow-hidden rounded-2xl border border-line bg-panel">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line bg-background/70 text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Person</th>
              <th className="hidden px-4 py-3 font-medium md:table-cell">Department</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="hidden px-4 py-3 font-medium lg:table-cell">Last active</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id} className="border-b border-line last:border-b-0">
                <td className="px-4 py-3">
                  <Link href={`/users/${user.id}`} className="flex items-center gap-3">
                    <Avatar name={user.name} />
                    <span>
                      <span className="block font-medium text-ink">{user.name}</span>
                      <span className="block text-xs text-muted">{user.email}</span>
                    </span>
                  </Link>
                </td>
                <td className="hidden px-4 py-3 md:table-cell">
                  <span className="block">{user.department}</span>
                  <span className="block text-xs text-muted">{user.title}</span>
                </td>
                <td className="px-4 py-3">
                  <RoleBadge role={user.role} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={user.status} />
                </td>
                <td className="hidden px-4 py-3 text-muted lg:table-cell">
                  {formatDate(user.lastActiveAt)}
                </td>
              </tr>
            ))}
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-muted">
                  No people match those filters.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}
