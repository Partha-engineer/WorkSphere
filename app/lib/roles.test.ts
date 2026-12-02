import { describe, expect, it } from "vitest";
import { can, getRoleHome, isRole } from "./roles";
import { getProjectsForRole } from "./projects";

describe("workspace role rules", () => {
  it("allows administrators and owners to manage projects", () => {
    expect(can("platform_admin", "manage_projects")).toBe(true);
    expect(can("organization_owner", "manage_projects")).toBe(true);
    expect(can("project_manager", "manage_projects")).toBe(false);
    expect(can("member", "manage_projects")).toBe(false);
  });

  it("filters project lists by role on the server", () => {
    expect(getProjectsForRole("platform_admin")).toHaveLength(3);
    expect(getProjectsForRole("project_manager").map((project) => project.name))
      .toEqual(["Customer portal", "Reporting dashboard"]);
    expect(getProjectsForRole("member").map((project) => project.name)).toEqual([
      "Customer portal",
      "Internal tools",
    ]);
  });

  it("rejects unknown roles and builds safe role routes", () => {
    expect(isRole("owner")).toBe(false);
    expect(getRoleHome("member")).toBe("/workspace/member");
  });
});
