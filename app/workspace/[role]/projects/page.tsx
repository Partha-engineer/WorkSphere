import { notFound } from "next/navigation";
import { getProjectsForRole } from "@/app/lib/projects";
import { isRole } from "@/app/lib/roles";

type ProjectsPageProps = {
  params: Promise<{ role: string }>;
};

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { role: roleValue } = await params;
  if (!isRole(roleValue)) notFound();

  const projects = getProjectsForRole(roleValue);
  return (
    <>
      <p className="eyebrow">PROJECTS</p>
      <h1>Your projects</h1>
      <p className="muted">Only projects permitted for your role are listed.</p>
      {projects.length === 0 ? (
        <p className="card">There are no projects assigned to this role yet.</p>
      ) : (
        <ul className="project-list">
          {projects.map((project) => (
            <li className="card project" key={project.name}>
              <h2>{project.name}</h2>
              <span className="status">{project.status}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
