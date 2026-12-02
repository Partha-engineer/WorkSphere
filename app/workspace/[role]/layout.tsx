import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { signOut } from "@/app/login/actions";
import { getSessionRole } from "@/app/lib/auth";
import { getRoleHome, isRole, roleNames } from "@/app/lib/roles";

type WorkspaceLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ role: string }>;
};

export default async function WorkspaceLayout({
  children,
  params,
}: WorkspaceLayoutProps) {
  const { role: roleValue } = await params;
  if (!isRole(roleValue)) notFound();

  const sessionRole = await getSessionRole();
  if (!sessionRole) redirect("/login");
  if (sessionRole !== roleValue) notFound();

  const home = getRoleHome(roleValue);
  return (
    <div className="workspace">
      <header className="topbar">
        <Link className="brand" href={home}>
          Worksphare
        </Link>
        <nav aria-label="Workspace navigation">
          <Link href={home}>Overview</Link>
          <Link href={`${home}/projects`}>Projects</Link>
        </nav>
        <div className="account">
          <span>{roleNames[roleValue]}</span>
          <form action={signOut}>
            <button className="button-secondary" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </header>
      <main className="content">{children}</main>
    </div>
  );
}
