"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DEPARTMENTS, ROLES, STATUSES, type User, type UserInput } from "@/lib/types";
import { roleLabel, statusLabel } from "@/lib/format";

type Props = {
  user?: User;
};

export function UserForm({ user }: Props) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [form, setForm] = useState<UserInput>({
    name: user?.name ?? "",
    email: user?.email ?? "",
    title: user?.title ?? "",
    role: user?.role ?? "member",
    status: user?.status ?? "invited",
    department: user?.department ?? "Engineering",
  });

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");

    const url = user ? `/api/users/${user.id}` : "/api/users";
    const method = user ? "PATCH" : "POST";
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const payload = (await response.json()) as { error?: string; user?: User };

    setPending(false);
    if (!response.ok || !payload.user) {
      setError(payload.error ?? "Something went wrong.");
      return;
    }

    router.push(`/users/${payload.user.id}`);
    router.refresh();
  }

  function field(
    key: keyof UserInput,
    value: string,
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl space-y-5">
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Full name</span>
        <input
          required
          value={form.name}
          onChange={(event) => field("name", event.target.value)}
          className="w-full rounded-lg border border-line bg-panel px-3 py-2.5"
          placeholder="Alex Rivera"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Work email</span>
        <input
          required
          type="email"
          value={form.email}
          onChange={(event) => field("email", event.target.value)}
          className="w-full rounded-lg border border-line bg-panel px-3 py-2.5"
          placeholder="alex.rivera@acme.demo"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Title</span>
        <input
          required
          value={form.title}
          onChange={(event) => field("title", event.target.value)}
          className="w-full rounded-lg border border-line bg-panel px-3 py-2.5"
          placeholder="Frontend engineer"
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Role</span>
          <select
            value={form.role}
            onChange={(event) => field("role", event.target.value)}
            className="w-full rounded-lg border border-line bg-panel px-3 py-2.5"
          >
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {roleLabel(role)}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Status</span>
          <select
            value={form.status}
            onChange={(event) => field("status", event.target.value)}
            className="w-full rounded-lg border border-line bg-panel px-3 py-2.5"
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {statusLabel(status)}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Department</span>
          <select
            value={form.department}
            onChange={(event) => field("department", event.target.value)}
            className="w-full rounded-lg border border-line bg-panel px-3 py-2.5"
          >
            {DEPARTMENTS.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </label>
      </div>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60"
        >
          {pending ? "Saving…" : user ? "Save changes" : "Create user"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border border-line px-4 py-2.5 text-sm"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
