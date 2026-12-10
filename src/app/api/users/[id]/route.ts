import { NextResponse } from "next/server";
import { deleteUser, getUser, updateUser } from "@/lib/store";
import { DEPARTMENTS, ROLES, STATUSES, type UserInput } from "@/lib/types";

function parsePartial(body: unknown): Partial<UserInput> | null {
  if (!body || typeof body !== "object") return null;
  const value = body as Record<string, unknown>;
  const next: Partial<UserInput> = {};

  if (value.name !== undefined) {
    if (typeof value.name !== "string") return null;
    next.name = value.name;
  }
  if (value.email !== undefined) {
    if (typeof value.email !== "string") return null;
    next.email = value.email;
  }
  if (value.title !== undefined) {
    if (typeof value.title !== "string") return null;
    next.title = value.title;
  }
  if (value.role !== undefined) {
    if (!ROLES.includes(value.role as UserInput["role"])) return null;
    next.role = value.role as UserInput["role"];
  }
  if (value.status !== undefined) {
    if (!STATUSES.includes(value.status as UserInput["status"])) return null;
    next.status = value.status as UserInput["status"];
  }
  if (value.department !== undefined) {
    if (!DEPARTMENTS.includes(value.department as UserInput["department"])) return null;
    next.department = value.department as UserInput["department"];
  }

  return next;
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const user = await getUser(id);
  if (!user) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }
  return NextResponse.json({ user });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const body = await request.json();
  const patch = parsePartial(body);
  if (!patch) {
    return NextResponse.json({ error: "Invalid user payload." }, { status: 400 });
  }

  try {
    const user = await updateUser(id, patch);
    return NextResponse.json({ user });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to update user.";
    const status = message === "User not found." ? 404 : 409;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  try {
    await deleteUser(id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }
}
