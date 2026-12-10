import Link from "next/link";
import { connection } from "next/server";
import { getStats, listUsers } from "@/lib/store";
import { formatDate } from "@/lib/format";
import { Avatar } from "@/components/avatar";
import { RoleBadge, StatusBadge } from "@/components/badges";

export default async function OverviewPage() {
  await connection();
  const [stats, users] = await Promise.all([getStats(), listUsers()]);
  const recent = [...users]
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-ink">Overview</h2>
          <p className="mt-1 max-w-xl text-muted">
            Snapshot of the directory. Use People to search, invite, edit roles, and
            suspend accounts.
          </p>
        </div>
        <Link
          href="/users/new"
          className="rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white"
        >
          Invite user
        </Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["People", stats.total],
          ["Active", stats.active],
          ["Invited", stats.invited],
          ["Suspended", stats.suspended],
        ].map(([label, value]) => (
          <article
            key={String(label)}
            className="rounded-2xl border border-line bg-panel p-5"
          >
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-ink">{value}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-line bg-panel p-5">
          <h3 className="font-medium text-ink">By role</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {Object.entries(stats.byRole).map(([role, count]) => (
              <li key={role} className="flex items-center justify-between">
                <span className="capitalize">{role}</span>
                <span className="font-medium">{count}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-line bg-panel p-5">
          <h3 className="font-medium text-ink">By department</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {Object.entries(stats.byDepartment).map(([department, count]) => (
              <li key={department} className="flex items-center justify-between">
                <span>{department}</span>
                <span className="font-medium">{count}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="rounded-2xl border border-line bg-panel">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h3 className="font-medium text-ink">Newest people</h3>
          <Link href="/users" className="text-sm text-accent">
            View all
          </Link>
        </div>
        <ul>
          {recent.map((user) => (
            <li key={user.id} className="border-b border-line last:border-b-0">
              <Link href={`/users/${user.id}`} className="flex items-center gap-3 px-5 py-4">
                <Avatar name={user.name} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{user.name}</span>
                  <span className="block truncate text-xs text-muted">
                    Joined {formatDate(user.createdAt)}
                  </span>
                </span>
                <RoleBadge role={user.role} />
                <StatusBadge status={user.status} />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
