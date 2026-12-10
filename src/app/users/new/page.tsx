import { UserForm } from "@/components/user-form";

export default function NewUserPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight text-ink">Invite user</h2>
        <p className="mt-1 max-w-xl text-muted">
          Creates a directory record through the Next.js API. Duplicate emails are rejected.
        </p>
      </div>
      <div className="rounded-2xl border border-line bg-panel p-6">
        <UserForm />
      </div>
    </div>
  );
}
