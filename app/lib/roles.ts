export const roles = [
  "platform_admin",
  "organization_owner",
  "project_manager",
  "member",
] as const;

export type Role = (typeof roles)[number];
export type Permission = "view_all_projects" | "manage_projects";

export const roleNames: Record<Role, string> = {
  platform_admin: "Platform administrator",
  organization_owner: "Organization owner",
  project_manager: "Project manager",
  member: "Member",
};

const permissions: Record<Role, Permission[]> = {
  platform_admin: ["view_all_projects", "manage_projects"],
  organization_owner: ["view_all_projects", "manage_projects"],
  project_manager: [],
  member: [],
};

export function isRole(value: string): value is Role {
  return roles.some((role) => role === value);
}

export function can(role: Role, permission: Permission): boolean {
  return permissions[role].includes(permission);
}

export function getRoleHome(role: Role): string {
  return `/workspace/${role}`;
}
