import { promises as fs } from "fs";
import path from "path";
import { seedUsers } from "./seed";
import type { User, UserInput, UserStats } from "./types";

const dataFile = path.join(process.cwd(), "data", "users.json");

async function ensureFile() {
  await fs.mkdir(path.dirname(dataFile), { recursive: true });
  try {
    await fs.access(dataFile);
  } catch {
    await fs.writeFile(dataFile, JSON.stringify(seedUsers, null, 2), "utf8");
  }
}

async function readAll(): Promise<User[]> {
  await ensureFile();
  const raw = await fs.readFile(dataFile, "utf8");
  return JSON.parse(raw) as User[];
}

async function writeAll(users: User[]) {
  await fs.mkdir(path.dirname(dataFile), { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(users, null, 2), "utf8");
}

export async function listUsers(): Promise<User[]> {
  const users = await readAll();
  return users.sort((a, b) => a.name.localeCompare(b.name));
}

export async function getUser(id: string): Promise<User | null> {
  const users = await readAll();
  return users.find((user) => user.id === id) ?? null;
}

export async function createUser(input: UserInput): Promise<User> {
  const users = await readAll();
  const email = input.email.trim().toLowerCase();

  if (users.some((user) => user.email === email)) {
    throw new Error("A user with this email already exists.");
  }

  const user: User = {
    ...input,
    name: input.name.trim(),
    email,
    title: input.title.trim(),
    id: `usr_${crypto.randomUUID().slice(0, 8)}`,
    createdAt: new Date().toISOString(),
    lastActiveAt: null,
  };

  users.push(user);
  await writeAll(users);
  return user;
}

export async function updateUser(
  id: string,
  input: Partial<UserInput>,
): Promise<User> {
  const users = await readAll();
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) {
    throw new Error("User not found.");
  }

  const nextEmail = input.email?.trim().toLowerCase();
  if (nextEmail && users.some((user) => user.email === nextEmail && user.id !== id)) {
    throw new Error("A user with this email already exists.");
  }

  const current = users[index];
  const updated: User = {
    ...current,
    ...input,
    name: input.name?.trim() ?? current.name,
    email: nextEmail ?? current.email,
    title: input.title?.trim() ?? current.title,
  };

  users[index] = updated;
  await writeAll(users);
  return updated;
}

export async function deleteUser(id: string): Promise<void> {
  const users = await readAll();
  const next = users.filter((user) => user.id !== id);
  if (next.length === users.length) {
    throw new Error("User not found.");
  }
  await writeAll(next);
}

export async function getStats(): Promise<UserStats> {
  const users = await readAll();
  const stats: UserStats = {
    total: users.length,
    active: users.filter((user) => user.status === "active").length,
    invited: users.filter((user) => user.status === "invited").length,
    suspended: users.filter((user) => user.status === "suspended").length,
    byRole: { admin: 0, manager: 0, member: 0 },
    byDepartment: {
      Engineering: 0,
      Product: 0,
      Design: 0,
      Operations: 0,
      People: 0,
    },
  };

  for (const user of users) {
    stats.byRole[user.role] += 1;
    stats.byDepartment[user.department] += 1;
  }

  return stats;
}
