import { NextResponse } from "next/server";
import { createUser, getStats, listUsers } from "@/lib/store";
import { DEPARTMENTS, ROLES, STATUSES, type UserInput } from "@/lib/types";

function isUserInput(body: unknown): body is UserInput {
  if (!body || typeof body !== "object") return false;
  const value = body as Record<string, unknown>;
  return (
    typeof value.name === "string" &&
    typeof value.email === "string" &&
    typeof value.title === "string" &&
    ROLES.includes(value.role as UserInput["role"]) &&
    STATUSES.includes(value.status as UserInput["status"]) &&
    DEPARTMENTS.includes(value.department as UserInput["department"])
  );
}

export async function GET() {
  const [users, stats] = await Promise.all([listUsers(), getStats()]);
  return NextResponse.json({ users, stats });
}

export async function POST(request: Request) {
  const body = await request.json();
  if (!isUserInput(body)) {
    return NextResponse.json({ error: "Invalid user payload." }, { status: 400 });
  }

  try {
    const user = await createUser(body);
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to create user.";
    return NextResponse.json({ error: message }, { status: 409 });
  }
}
