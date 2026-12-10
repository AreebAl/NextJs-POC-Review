export const ROLES = ["admin", "manager", "member"] as const;
export const STATUSES = ["active", "invited", "suspended"] as const;
export const DEPARTMENTS = [
  "Engineering",
  "Product",
  "Design",
  "Operations",
  "People",
] as const;

export type Role = (typeof ROLES)[number];
export type Status = (typeof STATUSES)[number];
export type Department = (typeof DEPARTMENTS)[number];

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  department: Department;
  title: string;
  createdAt: string;
  lastActiveAt: string | null;
};

export type UserInput = Omit<User, "id" | "createdAt" | "lastActiveAt">;

export type UserStats = {
  total: number;
  active: number;
  invited: number;
  suspended: number;
  byRole: Record<Role, number>;
  byDepartment: Record<Department, number>;
};
