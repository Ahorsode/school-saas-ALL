# AGENTS.md: school-saas

Multi-school management SaaS for Ghanaian basic and JHS schools. Web only: one responsive Next.js app (a PWA from P06) and a NestJS API. There is no native mobile app.

Read these before any work:

- `docs/requirements.md`: what to build. Requirement IDs such as SET-01 and ARC-04 come from here.
- `docs/build-plan.md`: the 30 build phases (P00 to P29) and each phase's "done when" test.

## Architecture rules

Copied exactly from `docs/requirements.md` section 7. Every change must follow them.

| ID | Rule |
|---|---|
| ARC-01 | The web app never writes to the database directly; it signs in with Neon Auth and sends the token to the API |
| ARC-02 | The API checks token, school and role on every request |
| ARC-03 | Database passwords, payment secret keys and SMS keys stay in the backend |
| ARC-04 | Prisma connects with a role that cannot bypass row-level security and sets the school ID in each transaction |
| ARC-05 | PowerSync sync rules limit each browser to the data its user may see |
| ARC-06 | Offline writes go through the API and are applied before it replies ([PowerSync](https://docs.powersync.com/handling-writes/)) |
| ARC-07 | A permanently rejected offline write is shown to the teacher and cleared, so the queue keeps moving |
| ARC-08 | The web app uses the generated API client |
| ARC-09 | Pin Prisma to version 7 until version 8 has a confirmed final release ([Prisma changelog](https://www.prisma.io/changelog/2026-10-30)) |

## Working rules

- Work on one phase at a time. Do not start the next phase. From P01 the owner asked for phases to be committed straight to `main` in each repo the phase touches, with no phase branches.
- Never run migrations or SQL, or change a database. Write the migration files and show the SQL; a person runs it. The one exception: automated tests may apply migrations to a throwaway Postgres container started by the tests themselves (`npm run test:db`), never to Neon or any real database.
- Never put real keys or passwords in code or committed files. `.env.example` files hold variable names only.
- Do not overwrite or delete existing files without asking.
- Ask before committing, pushing or merging.
- If a requested version is unavailable or incompatible, say so instead of silently choosing another.
- When a phase is finished, run lint, type checks, tests and builds for both apps, and report the real results, including failures and anything not verified.

## Hosting

Summarised from `docs/requirements.md` section 7. There is no Supabase anywhere in this project.

| Part | Service |
|---|---|
| Database | Neon Postgres, reached from Workers through Cloudflare Hyperdrive |
| Sign-in | Neon Auth (managed Better Auth); the API verifies JWTs against its JWKS endpoint |
| Backend API | NestJS on Cloudflare Workers (not yet proven; see the risk in requirements section 9) |
| Background jobs | Cloudflare Queues |
| Files | Cloudflare R2, private buckets |
| PDFs | Cloudflare Browser Run with Puppeteer |
| Web app | Vercel |

Follow the user's global rule for Cloudflare: use the `cf` CLI unless the project has a Wrangler configuration file.

## Tenancy rules (from P01)

- Every tenant table has a `school_id` column, row-level security enabled **and forced**, policies `TO app_api` that compare `school_id` with `app.current_school_id()`, and explicit grants to `app_api`. A new table gets no access until its migration grants it.
- All API database work goes through `TenantDb.run({ userId, schoolId }, tx => ...)` in `backend/src/database/`. It sets `app.user_id` and `app.school_id` for that one transaction. Never query `PrismaService` directly for tenant data.
- Build the tenant context only from a verified token and a membership check. Never take a school ID straight from request input.
- `DATABASE_URL` logs in as `app_api` (no BYPASSRLS, owns nothing). `DIRECT_URL` is the owner, for migrations only.
- Prisma cannot express RLS, so each migration has a generated part (`prisma migrate diff`) and a hand-written part for roles, grants and policies. Every policy change needs a test in `backend/test/*.db-spec.ts`.
- `app.audit_log` is append-only. Updates, deletes and truncation are rejected by triggers.

## Repositories

This project spans three GitHub repositories. `backend/` and `web/` are git submodules of the root repo.

| Folder | Repository | Holds |
|---|---|---|
| `/` (root) | [Ahorsode/school-saas-ALL](https://github.com/Ahorsode/school-saas-ALL) | docs, AGENTS.md, README, combined CI, submodule pointers |
| `backend/` | [Ahorsode/School-SaaS-Backend](https://github.com/Ahorsode/School-SaaS-Backend) | NestJS API, with its own CI |
| `web/` | [Ahorsode/School-SaaS-Frontend](https://github.com/Ahorsode/School-SaaS-Frontend) | Next.js web app, with its own CI |

Clone with `git clone --recurse-submodules https://github.com/Ahorsode/school-saas-ALL.git`. For an existing clone, run `git submodule update --init --recursive`.

All three repos are public. Never commit secrets, real learner data or real school data to any of them.

How a change lands:

1. Commit inside `backend/` or `web/` on `main`, and push that submodule.
2. In the root repo, `git add backend web` to record the new submodule commits, then commit and push `main`.
3. Root CI checks out the recorded submodule commits, so always push the submodules before the root repo.

## Repository layout

```text
school_saas/
├── .github/workflows/ci.yml   # lint, type check, tests, build for both apps (with submodules)
├── .gitmodules                # backend -> School-SaaS-Backend, web -> School-SaaS-Frontend
├── .nvmrc                     # Node 24
├── AGENTS.md                  # this file
├── CLAUDE.md                  # imports this file for Claude Code
├── README.md                  # local setup
├── docs/
│   ├── requirements.md
│   └── build-plan.md
├── backend/                   # submodule: NestJS 12 API (ESM, TypeScript 6)
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── worker.ts          # Cloudflare Workers entry (main.ts is the Node entry)
│   │   ├── database/          # PrismaService, DB client sources, TenantDb (per-transaction school context)
│   │   ├── modules/           # feature modules: health now; auth, schools, students,
│   │   │   └── health/        # attendance, assessment, fees, messaging later
│   │   ├── jobs/              # PDF, SMS, import queue consumers (Cloudflare Queues, later phases)
│   │   ├── common/            # guards, tenant checks, audit log (later phases)
│   │   └── generated/prisma/  # generated Prisma client, git-ignored
│   ├── prisma/schema.prisma   # schema; migrations go in prisma/migrations
│   ├── prisma.config.ts
│   ├── cloudflare.config.ts   # Worker config for the cf CLI (bindings: HYPERDRIVE, CORS_ORIGIN)
│   ├── vite.config.ts         # Worker bundling only (Cloudflare Vite plugin); tests use vitest.config*.ts
│   ├── test/                  # end-to-end (*.e2e-spec.ts) and database isolation (*.db-spec.ts) tests
│   └── .env.example
└── web/                       # submodule: Next.js 16 app router, Tailwind 4, shadcn/ui
    ├── src/app/               # routes (screens only)
    ├── src/components/ui/     # shadcn/ui components
    ├── src/lib/
    ├── AGENTS.md              # Next.js-managed block, re-written by `next dev`
    └── .env.example
```

Each app has its own `package.json`, `package-lock.json`, `.gitignore`, `.nvmrc` and CI workflow. There is no root package and there are no workspaces. Run commands from inside `backend/` or `web/`.

## Commands

The package manager is npm. Node 24 is required; see `.nvmrc`.

### backend/

| Task | Command |
|---|---|
| Install | `npm ci` |
| Dev server (port 3000, `GET /health`) | `npm run start:dev` |
| Lint (oxlint, type-aware) | `npm run lint` |
| Type check | `npm run typecheck` |
| Unit tests (Vitest, `src/**/*.spec.ts`) | `npm test` |
| End-to-end tests (Vitest and supertest, `test/**/*.e2e-spec.ts`) | `npm run test:e2e` |
| Tenant isolation tests (throwaway Postgres in Docker; Docker must be running) | `npm run test:db` |
| Build (`prisma generate`, then `nest build`) | `npm run build` |
| Local Postgres for the Worker (PGlite, in memory, port 54329; no Docker) | `npm run dev:db` |
| Run the API in the Workers runtime locally (port 8788; needs `dev:db`) | `npm run dev:worker` |
| Build the Worker bundle (`.cloudflare/output`) | `npm run build:worker` |
| Smoke-test the built Worker (needs `dev:db` or `LOCAL_DATABASE_URL`) | `bash scripts/worker-smoke.sh` |
| Check a deploy without sending anything | `npx cf deploy --dry-run` |
| Prisma schema check | `npm run prisma:validate` |
| Regenerate Prisma client | `npm run prisma:generate` |

`prisma migrate`, `prisma db push` and `prisma db execute` are for a person to run, never an agent.

### web/

| Task | Command |
|---|---|
| Install | `npm ci` |
| Dev server (port 3000 by default; use `npm run dev -- -p 3001` when the API is running) | `npm run dev` |
| Lint (ESLint 9, eslint-config-next) | `npm run lint` |
| Type check (`next typegen`, then `tsc`) | `npm run typecheck` |
| Tests (Vitest, happy-dom, Testing Library) | `npm test` |
| Build | `npm run build` |
| Add a shadcn/ui component | `npx shadcn@4.23.1 add <name>` |

## Running on Cloudflare Workers (backend)

The API runs unchanged in Node (`main.ts`, tests) and on Workers (`worker.ts`). These rules keep it working on Workers; each one was found by running it in the Workers runtime:

- **Build order:** `tsc` (`npm run build`) first, so Nest keeps its decorator metadata, then `cf build` bundles `dist/worker.js`. Never point `cf` at the `.ts` sources.
- **No work at import time:** Workers forbid timers, random values and I/O while a module loads, so `worker.ts` builds the Nest app on the first request. Keep module top-level code free of side effects.
- **No connection reuse across requests:** a Worker cannot reuse a socket opened during another request, so on Workers `TenantDb` gets a fresh Prisma client for each unit of work (`perUseClientSource`), and Hyperdrive does the pooling. Never cache a Prisma client or `pg` pool in module scope for Workers.
- **Two Prisma clients:** `src/generated/prisma` (Node) and `src/generated/prisma-workerd` (Workers: it loads the query compiler as a static `.wasm` import, because Workers forbid compiling WebAssembly at runtime). `vite.config.ts` swaps in the Workers client for the bundle. Always import the Node path; never import `prisma-workerd` directly.
- **Static imports only:** Nest's runtime `require()` of optional packages cannot be bundled. Pass `ExpressAdapter` explicitly, and add any optional Nest package as a static import.
- **Logging:** use `console.*` (`WorkersLogger`). `process.stdout` does not reach Workers logs.
- **Bundle size:** about 1.76 MiB gzipped today, against the free plan's 3 MB limit; most of it is the Prisma query compiler. Watch it as modules are added.
- **CLI:** use the `cf` CLI with `cloudflare.config.ts`. Do not add Wrangler or a Wrangler config file. `cf` 1.0.0-rc.6 and `@cloudflare/vite-plugin` 2.0.0-rc.6 are release candidates, pinned together.
- **Deploy is the owner's step.** Never run `cf deploy` (without `--dry-run`), `cf hyperdrive create` or any command that changes the Cloudflare account unless asked.

## Version notes

All dependencies are pinned to exact versions. Do not add `^` or `~`.

- **Prisma:** `prisma` and `@prisma/client` are pinned to exactly `7.10.1` (ARC-09). npm's `latest` tag for `prisma` currently points to an 8.0 release candidate, so always install with an explicit version, for example `npm install --save-exact -D prisma@7.10.1`. Ignore Prisma's "update available" message.
- **TypeScript:** pinned to 6.0.3 in both apps. TypeScript 7 is not yet supported by typescript-eslint, ts-jest or the Nest schematics.
- **ESLint (web):** stays on 9.x, because `eslint-config-next` 16.4.6 depends on `eslint-plugin-react`, which does not support ESLint 10.
- **Web tests:** no `@vitejs/plugin-react`. Vite 8 compiles TSX itself, and the plugin's optional Babel 8 peers conflict with shadcn's Babel 7.
- **Generators:** `nest new` and `prisma init` also install third-party agent skill folders, and `nest new` wires in an `@nestjs/observe` telemetry module. Remove those unless the owner asks for them.
