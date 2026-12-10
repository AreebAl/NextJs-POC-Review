# Acme Directory — Next.js user management POC

Internal proof of concept for the team: a small directory app with create, search, edit, activate/suspend, and remove.

## What it covers

- Next.js App Router + TypeScript + Tailwind
- Overview dashboard with counts by status, role, and department
- People list with search and filters
- Invite / edit forms with email uniqueness checks
- REST-style route handlers: `GET/POST /api/users`, `GET/PATCH/DELETE /api/users/[id]`
- Persistence in `data/users.json` (created from seed data on first run)

## Run it

```bash
cd user-management-poc
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo script

1. Start on Overview and call out the seeded directory.
2. Open People, filter by role or status, then open a profile.
3. Invite a user, confirm they appear in the list.
4. Edit role/department, suspend, then remove.
5. Show `data/users.json` so the team sees where records live.

This is intentionally file-backed. Swap `src/lib/store.ts` for a real database when you take it beyond the POC.
