# school-saas

Multi-school management SaaS for Ghanaian basic and JHS schools (KG to JHS 3), covering admissions, attendance, assessment, report cards, fees and parent SMS. It is web only: one responsive Next.js app and a NestJS API.

- What to build: [docs/requirements.md](docs/requirements.md)
- Build phases: [docs/build-plan.md](docs/build-plan.md)
- Rules for coding agents and contributors: [AGENTS.md](AGENTS.md)

Current state: **P00 project setup.** The API has one `GET /health` endpoint and the web app has one placeholder page. There is no database yet; that comes in P01.

## Prerequisites

- **Node.js 24 LTS**, version 24.15.0 or later ([nodejs.org](https://nodejs.org/)). `.nvmrc` holds `24`. Earlier 24.x releases install, but npm prints engine warnings for some tools.
- **npm 11**, which ships with Node 24.
- Git.

Check your versions:

```powershell
node -v
npm -v
```

## Get the code

`backend/` and `web/` are git submodules that live in their own repositories:

- [School-SaaS-Backend](https://github.com/Ahorsode/School-SaaS-Backend)
- [School-SaaS-Frontend](https://github.com/Ahorsode/School-SaaS-Frontend)

Clone everything in one step:

```powershell
git clone --recurse-submodules https://github.com/Ahorsode/school-saas-ALL.git
cd school-saas-ALL
```

If you already cloned without submodules, the `backend/` and `web/` folders will be empty. Fetch them with:

```powershell
git submodule update --init --recursive
```

To change an app, commit and push inside its folder first. Then, in the root repo, run `git add backend web`, commit and push. That updates the commits the root repo points to.

## Set up and run the API (backend/)

```powershell
cd backend
npm ci
Copy-Item .env.example .env
npm run start:dev
```

Then open <http://localhost:3000/health>. It should return `{"status":"ok"}`.

Fill in real values only on your own machine; `.env` is git-ignored.

### Run the API in the Cloudflare Workers runtime

Production runs on Cloudflare Workers. To run the same code locally in the Workers runtime, with no Docker and no Cloudflare account, use two terminals.

Terminal 1, a throwaway in-memory Postgres (PGlite):

```powershell
cd backend
npm run dev:db
```

Terminal 2, the Worker:

```powershell
cd backend
npm run dev:worker
```

Then open <http://localhost:8788/health> and <http://localhost:8788/health/ready>. The second one checks the database.

### Deploy to Cloudflare (owner's step)

Nothing has been deployed yet. When you're ready:

1. Sign in with `cf auth login`.
2. Create a Hyperdrive configuration for Neon. Use the **app_api** role on Neon's **direct** endpoint, not the owner role. Find the command with `cf cli search "create a hyperdrive configuration"`.
3. Set `HYPERDRIVE_ID` to its id, and `CORS_ORIGIN` to the Vercel URL. Then preview the deploy:

   ```powershell
   npx cf deploy --dry-run
   ```

4. Deploy:

   ```powershell
   npx cf deploy
   ```

## Set up and run the web app (web/)

In a second terminal:

```powershell
cd web
npm ci
Copy-Item .env.example .env.local
npm run dev -- -p 3001
```

Then open <http://localhost:3001>. The API uses port 3000, so the web app runs on 3001.

## Checks

These are the same steps CI runs (`.github/workflows/ci.yml`), on every push and pull request.

Backend:

```powershell
cd backend
npm run prisma:validate
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run test:db   # needs Docker running; uses a throwaway Postgres container
npm run build
npm run build:worker
bash scripts/worker-smoke.sh   # needs `npm run dev:db` running in another terminal
npx cf deploy --dry-run
```

Web:

```powershell
cd web
npm run lint
npm run typecheck
npm test
npm run build
```

## Database

The database is Neon Postgres. Schema changes arrive as Prisma migration files under `backend/prisma/migrations/`. A person reviews the SQL and runs it; agents never run migrations against Neon.

The tenancy tables live in the `app` schema, with row-level security on every table (P01). The API connects as a restricted role, `app_api`, that cannot bypass it.

### Apply migrations to Neon

1. In `backend/.env`, set `DIRECT_URL` to the **owner** role (for example `neondb_owner`) on the **direct** endpoint, the host without `-pooler`.
2. Review the SQL in `backend/prisma/migrations/*/migration.sql`.
3. Apply it:

   ```powershell
   cd backend
   npx prisma migrate deploy
   ```

4. The first time only, let `app_api` log in. Run this yourself in the Neon SQL editor, with a long random password:

   ```sql
   ALTER ROLE app_api WITH LOGIN PASSWORD '<long random password>';
   ```

5. Set `DATABASE_URL` to `app_api` on the **pooled** endpoint, the host with `-pooler`. Keep the password only in `.env` or your host's secret store.

Prisma is pinned to exactly 7.10.1 (rule ARC-09). Don't run `npm install prisma` without a version, because npm's `latest` tag points to a Prisma 8 release candidate.
