import type { Role } from "./roles";

export type Project = {
  name: string;
  status: string;
  visibleTo: Role[];
};

const projects: Project[] = [
  {
    name: "Customer portal",
    status: "In progress",
    visibleTo: ["project_manager", "member"],
  },
  {
    name: "Reporting dashboard",
    status: "Planning",
    visibleTo: ["project_manager"],
  },
  {
    name: "Internal tools",
    status: "Complete",
    visibleTo: ["member"],
  },
];

export function getProjectsForRole(role: Role): Project[] {
  if (role === "platform_admin" || role === "organization_owner") {
    return projects;
  }
  return projects.filter((project) => project.visibleTo.includes(role));
}
