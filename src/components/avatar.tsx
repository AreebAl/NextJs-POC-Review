import { initials } from "@/lib/format";

export function Avatar({ name }: { name: string }) {
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-ink">
      {initials(name)}
    </span>
  );
}
