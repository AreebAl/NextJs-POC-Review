import Link from "next/link";
import { connection } from "next/server";
import { UserDirectory } from "@/components/user-directory";
import { listUsers } from "@/lib/store";

export default async function UsersPage() {
  await connection();
  const users = await listUsers();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-ink">People</h2>
          <p className="mt-1 text-muted">
            Search the directory, filter by role or status, then open a profile to edit.
          </p>
        </div>
        <Link
          href="/users/new"
          className="rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white"
        >
          Invite user
        </Link>
      </div>
      <UserDirectory users={users} />
    </div>
  );
}
