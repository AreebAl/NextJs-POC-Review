import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Avatar } from "@/components/avatar";
import { RoleBadge, StatusBadge } from "@/components/badges";
import { UserActions } from "@/components/user-actions";
import { formatDate } from "@/lib/format";
import { getUser } from "@/lib/store";

export default async function UserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const user = await getUser(id);
  if (!user) notFound();

  return (
    <div className="space-y-6">
      <Link href="/users" className="text-sm text-accent">
        ← Back to people
      </Link>
      <section className="rounded-2xl border border-line bg-panel p-6">
        <div className="flex flex-wrap items-start gap-5">
          <Avatar name={user.name} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-3xl font-semibold tracking-tight text-ink">{user.name}</h2>
              <RoleBadge role={user.role} />
              <StatusBadge status={user.status} />
            </div>
            <p className="mt-1 text-muted">{user.title}</p>
            <p className="text-sm text-muted">{user.email}</p>
          </div>
        </div>
        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs tracking-wide text-muted uppercase">Department</dt>
            <dd className="mt-1 font-medium">{user.department}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-wide text-muted uppercase">Joined</dt>
            <dd className="mt-1 font-medium">{formatDate(user.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-wide text-muted uppercase">Last active</dt>
            <dd className="mt-1 font-medium">{formatDate(user.lastActiveAt)}</dd>
          </div>
        </dl>
        <div className="mt-8">
          <UserActions user={user} />
        </div>
      </section>
    </div>
  );
}
