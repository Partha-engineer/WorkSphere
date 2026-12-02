# Worksphare

A small role-based workspace demo built with the Next.js App Router. It shows
how to protect server-rendered pages and filter project data on the server for
four roles: platform administrator, organization owner, project manager, and
member.

## Setup

1. Install Node.js 20.9 or newer.
2. Install dependencies:

   ```sh
   npm install
   ```

3. Copy `.env.example` to `.env.local` and set `SESSION_SECRET` to a random
   value with at least 32 characters.
4. Start the development server:

   ```sh
   npm run dev
   ```

5. Open <http://localhost:3000> and choose a demo role.

Generate a secret with:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

## Design and usage

- Pages and layouts are server components by default. The shared dynamic
  workspace layout checks the signed, HTTP-only session cookie before showing
  a role's page.
- `app/lib/roles.ts` contains the role and permission rules.
- `app/lib/projects.ts` filters the sample projects on the server. Admins and
  owners see all projects; managers and members only see projects assigned to
  their role.
- `app/lib/session-token.ts` signs and verifies short-lived role session
  tokens. Invalid, expired, or modified tokens are rejected.
- `app/login/actions.ts` is a server action for selecting a demo role and
  signing out. The login screen is intentionally a demo role selector, not
  real identity verification.
- The project list is sample data and is not saved between server restarts.

This is an assessment demo, not production authentication. A real deployment
must connect the role to a verified user identity and organization membership,
store projects in a database, and manage secrets through the hosting provider.
The server-side checks should remain in place when those pieces are added.

## Tests

Run the automated tests with:

```sh
npm test
```

The tests cover role permissions, project visibility, signed session success,
invalid roles, tampered tokens, expired tokens, and malformed cookies.

Test run for this submission: `npm test` — 2 test files passed, 8 tests
passed.
