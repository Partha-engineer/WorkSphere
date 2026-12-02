import Link from "next/link";
import { notFound } from "next/navigation";
import {
  can,
  isRole,
  roleNames,
} from "@/app/lib/roles";

type WorkspacePageProps = {
  params: Promise<{ role: string }>;
};

export default async function WorkspacePage({ params }: WorkspacePageProps) {
  const { role: roleValue } = await params;
  if (!isRole(roleValue)) notFound();

  return (
    <>
      <p className="eyebrow">YOUR WORKSPACE</p>
      <h1>Welcome, {roleNames[roleValue]}</h1>
      <p className="muted">
        Your project access is checked on the server for every page request.
      </p>
      <section className="card">
        <h2>What you can do</h2>
        <ul>
          <li>View projects assigned to your role.</li>
          <li>
            {can(roleValue, "manage_projects")
              ? "Manage organization projects."
              : "Project management is limited to administrators and owners."}
          </li>
        </ul>
        <Link className="text-link" href={`/workspace/${roleValue}/projects`}>
          View your projects
        </Link>
      </section>
    </>
  );
}
