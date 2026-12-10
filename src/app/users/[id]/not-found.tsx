import Link from "next/link";

export default function UserNotFound() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-semibold tracking-tight text-ink">User not found</h2>
      <p className="text-muted">That profile is not in the local directory file.</p>
      <Link href="/users" className="inline-block text-sm text-accent">
        Back to people
      </Link>
    </div>
  );
}
