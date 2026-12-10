import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { UserForm } from "@/components/user-form";
import { getUser } from "@/lib/store";

export default async function EditUserPage({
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
      <Link href={`/users/${user.id}`} className="text-sm text-accent">
        ← Back to profile
      </Link>
      <div>
        <h2 className="text-3xl font-semibold tracking-tight text-ink">Edit {user.name}</h2>
        <p className="mt-1 text-muted">Updates go through PATCH /api/users/{user.id}.</p>
      </div>
      <div className="rounded-2xl border border-line bg-panel p-6">
        <UserForm user={user} />
      </div>
    </div>
  );
}
