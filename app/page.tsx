import { redirect } from "next/navigation";
import { getSessionRole } from "@/app/lib/auth";
import { getRoleHome } from "@/app/lib/roles";

export default async function HomePage() {
  const role = await getSessionRole();
  redirect(role ? getRoleHome(role) : "/login");
}
