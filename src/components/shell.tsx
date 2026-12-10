import Link from "next/link";

const nav = [
  { href: "/", label: "Overview" },
  { href: "/users", label: "People" },
  { href: "/users/new", label: "Invite user" },
];

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-line bg-ink text-panel lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-5 py-5 lg:block">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent-soft uppercase">
              Team POC
            </p>
            <h1 className="mt-1 text-lg font-semibold tracking-tight">Acme Directory</h1>
          </div>
          <p className="hidden text-sm text-accent-soft/80 lg:mt-8 lg:block">
            Next.js user management demo. Data lives in a local JSON file so the team can
            create, edit, and remove people without a database.
          </p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:px-3 lg:pb-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-panel/90 transition hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="min-w-0">
        <header className="flex items-center justify-between border-b border-line bg-panel px-5 py-4">
          <p className="text-sm text-muted">Internal directory · seeded demo data</p>
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-ink">
            Signed in as Priya Nair
          </span>
        </header>
        <main className="px-5 py-8 sm:px-8">{children}</main>
      </div>
    </div>
  );
}
