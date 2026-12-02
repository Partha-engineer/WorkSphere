import { cookies } from "next/headers";
import { readSessionRole, SESSION_COOKIE } from "./session-token";

export async function getSessionRole() {
  const cookieStore = await cookies();
  return readSessionRole(cookieStore.get(SESSION_COOKIE)?.value);
}
