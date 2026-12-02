import { signIn } from "./actions";
import { roleNames, roles } from "@/app/lib/roles";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;

  return (
    <main className="login-card">
      <p className="eyebrow">WORKSPHARE DEMO</p>
      <h1>Choose a role</h1>
      <p className="muted">
        Sign in as a sample role to explore its protected workspace.
      </p>
      {error === "configuration" && (
        <p className="error" role="alert">
          The demo is not configured. Set SESSION_SECRET and try again.
        </p>
      )}
      {error === "invalid-role" && (
        <p className="error" role="alert">
          Choose one of the available roles.
        </p>
      )}
      <form action={signIn} className="stack">
        <label htmlFor="role">Demo role</label>
        <select id="role" name="role" required defaultValue="">
          <option value="" disabled>
            Select a role
          </option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {roleNames[role]}
            </option>
          ))}
        </select>
        <button type="submit">Continue</button>
      </form>
    </main>
  );
}
