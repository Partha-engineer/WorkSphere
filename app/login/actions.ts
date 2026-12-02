"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isRole, getRoleHome } from "@/app/lib/roles";
import {
  createSessionToken,
  SessionConfigurationError,
  SESSION_COOKIE,
} from "@/app/lib/session-token";

export async function signIn(formData: FormData) {
  const roleValue = formData.get("role");
  if (typeof roleValue !== "string" || !isRole(roleValue)) {
    redirect("/login?error=invalid-role");
  }

  try {
    const token = createSessionToken(roleValue);
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
  } catch (error) {
    if (error instanceof SessionConfigurationError) {
      redirect("/login?error=configuration");
    }
    throw error;
  }

  redirect(getRoleHome(roleValue));
}

export async function signOut() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  redirect("/login");
}
