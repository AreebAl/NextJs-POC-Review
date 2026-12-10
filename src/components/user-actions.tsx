"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { User } from "@/lib/types";

export function UserActions({ user }: { user: User }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function remove() {
    const confirmed = window.confirm(`Remove ${user.name} from the directory?`);
    if (!confirmed) return;
    setPending(true);
    setError("");
    const response = await fetch(`/api/users/${user.id}`, { method: "DELETE" });
    setPending(false);
    if (!response.ok) {
      setError("Could not remove this user.");
      return;
    }
    router.push("/users");
    router.refresh();
  }

  async function setStatus(status: User["status"]) {
    setPending(true);
    setError("");
    const response = await fetch(`/api/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setPending(false);
    if (!response.ok) {
      setError("Could not update status.");
      return;
    }
    router.refresh();
  }

  return (
    <div className="flex flex-wrap gap-3">
      <Link
        href={`/users/${user.id}/edit`}
        className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white"
      >
        Edit profile
      </Link>
      {user.status !== "active" ? (
        <button
          type="button"
          disabled={pending}
          onClick={() => setStatus("active")}
          className="rounded-lg border border-line px-4 py-2 text-sm"
        >
          Activate
        </button>
      ) : (
        <button
          type="button"
          disabled={pending}
          onClick={() => setStatus("suspended")}
          className="rounded-lg border border-line px-4 py-2 text-sm"
        >
          Suspend
        </button>
      )}
      <button
        type="button"
        disabled={pending}
        onClick={remove}
        className="rounded-lg border border-danger/30 px-4 py-2 text-sm text-danger"
      >
        Remove
      </button>
      {error ? <p className="w-full text-sm text-danger">{error}</p> : null}
    </div>
  );
}
