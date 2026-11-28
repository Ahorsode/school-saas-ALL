# Agent build plan (web only)

Build in 30 phases (P00 to P29), one phase per agent session and branch. P00 to P15 deliver the first sellable version. Requirement IDs refer to [requirements.md](requirements.md).

## How to run each phase

Give the agent one phase at a time, and merge it only when its "done when" test passes.

1. The agent reads the requirement IDs and proposes a short plan.
2. It writes the database change as a migration file. You review and run the SQL yourself.
3. It builds the API and its tests, then regenerates the API client.
4. It builds the web screens listed for that phase.
5. You test it, then merge that phase's branch.

Put the architecture rules (ARC-01 to ARC-09) in `AGENTS.md` or `CLAUDE.md` at the repository root. Backend and web work can run in parallel only after that phase's API is fixed.

## Release 1: first sellable version

Build these in order.

| Phase | What to build | Requirements | Done when |
|---|---|---|---|
| P00 Project setup | Repository folders, NestJS and Next.js skeletons, CI, environment examples, agent rules file | ARC-01, ARC-03, ARC-09 | Both apps build and tests run in CI |
| P01 Database and tenancy | School, user, membership, role and audit tables; row-level security; restricted database role | SAA-02, ARC-04 | Tests show one school cannot read or change another's data |
| P02 Sign-in and roles | Neon Auth JWT checks (JWKS), role guards, two-factor sign-in, audit logging, API client, web sign-in | ARC-02, ARC-08, requirements section 3 | Each role reaches only its allowed endpoints |
| P03 School setup | Sign-up, terms acceptance, profile, calendar, classes, subjects, teacher assignment | SET-01, SET-02, SET-03, SET-04, SET-05, SAA-01, SAA-11 | A new school finishes setup unaided |
| P04 Learners and guardians | Profiles, guardians, health notes, siblings, promotion, bulk import, job queue (Cloudflare Queues) | STU-01, STU-02, STU-03, STU-04, STU-05, STU-06 | A real class list imports with errors shown clearly |
| P05 Attendance | Daily register in API and web | ATT-01 | A teacher marks and corrects a register |
| P06 Offline web (PWA) | Installable app, service worker, PowerSync Web SDK, sync rules, upload endpoint, waiting-to-sync count, rejected-write messages | ATT-02, ARC-05, ARC-06, ARC-07 | On a real phone, the app opens offline and registers sync with nothing lost or duplicated, even after closing the browser |
| P07 Score entry | Components, weights, grade scales, web score grid, Excel import | ASM-01, ASM-02, ASM-03 | Teachers enter a class's scores with range checks |
| P08 Results and approval | Totals, grades, positions, approval, locking, change history, offline score drafts | ASM-03, ASM-04, ASM-05, ASM-06 | Totals match hand-checked samples; locked results stay locked |
| P09 Report cards | Templates, attendance totals, PDF jobs, bulk print and share | ASM-07, ASM-08, ATT-04 | 500 report cards generate within 5 minutes |
| P10 Fees | Fee items, billing, discounts, manual payments, receipts, debtors, reconciliation | FEE-01, FEE-02, FEE-03, FEE-04, FEE-05 | Balances reconcile with receipts |
| P11 SMS | Templates, credits, delivery status, absence alerts, fee reminders | COM-01, COM-02, COM-03, ATT-03 | Messages send once and credits are correct |
| P12 Parent view | One-time code sign-in, attendance, results, balance | COM-04 | A parent sees only their own children |
| P13 Dashboards and exports | Key figures, Excel and PDF exports | OPS-02, OPS-03 | Figures agree with the source records |
| P14 Subscriptions and admin | Payment interface, Paystack subscription billing, grace period, read-only mode, admin console, school data export | SAA-03, SAA-04, SAA-05, SAA-06, SAA-07 | A test school subscribes, lapses and renews |
| P15 Pilot launch | Security review, load tests, backup restore, privacy documents, user guides, production release | Requirements section 6 and MVP checklist | The MVP checklist passes; pilot schools start |

## Release 2: growth

Start after pilot schools finish a full term, and reorder by what they ask for.

| Phase | What to build | Requirements | Done when |
|---|---|---|---|
| P16 Online fee payments | Parent payments, verified notifications, school settlement accounts | FEE-06 | Repeated notifications never post twice |
| P17 Collections and expenses | Feeding and transport collection, expenses, budgets, summary | FEE-07, FEE-08 | Daily cash and expense totals reconcile |
| P18 Deeper assessment | Broadsheets, progress analysis, KG checklists, optional result hold | ASM-09, ASM-10, ASM-11 | Heads can compare terms and subjects |
| P19 BECE tools | Candidate checks, CA export, mocks, projected aggregate | BEC-01, BEC-02, BEC-03 | A pilot school accepts the CA export |
| P20 Lessons and homework | Lesson plans, head review, homework | TCH-01, TCH-02, TCH-04 | A plan goes from draft to reviewed |
| P21 Timetable | Class and teacher timetables, clash checks | TCH-03 | Clashing periods cannot be saved |
| P22 Admissions and documents | Online application, ID cards, letters | STU-07, STU-08 | An applicant becomes an enrolled learner |
| P23 Staff and returns | Staff records, clock-in, leave, enrolment returns | OPS-01, ATT-05, OPS-04 | Returns match enrolment records |
| P24 Announcements | Announcements, calendar, web push notifications (on iPhone, only after the app is added to the home screen) | COM-05 | Messages reach only the chosen audience |
| P25 Plans and support | Feature switches, branding, help and tickets | SAA-08, SAA-09, SAA-10 | Plan limits apply correctly |

## Release 3: expansion

Build each of these only when paying schools ask for it.

| Phase | What to build | Requirements | Done when |
|---|---|---|---|
| P26 Payroll | Pay setup, PAYE and SSNIT rates, payslips | FEE-09 | An accountant confirms a sample payroll |
| P27 School operations | Library, inventory, sales, transport, discipline | OPS-05, OPS-06, OPS-07 | Stock and restricted records behave correctly |
| P28 Campuses | Several campuses under one proprietor | SET-06 | Reports work by campus and combined |
| P29 Extras | AI drafts, school selection and BECE history, WhatsApp and email | TCH-05, BEC-04, COM-06 | Teachers approve AI text before use |

## Prompt to give the agent

Save this file and `requirements.md` in `docs/`. Then copy this prompt and fill in the phase number.

```text
You are working on school-saas (backend/, web/). This is a web-only project.
Read AGENTS.md or CLAUDE.md, docs/requirements.md and docs/build-plan.md.

Implement phase P__ only.
1. Inspect the current code and report anything from earlier phases that blocks this one.
2. Propose a short plan listing files, endpoints, tables and tests. Wait for my approval.
3. Write database changes as migration files. Do NOT run them; show me the SQL.
4. After I confirm the migration ran, build the API and tests, then regenerate the client.
5. Build only the web screens this phase lists.
6. Run lint, type checks, tests and builds. Report real results, including failures.
7. Summarise changes, how to test them, and anything left undone.

Follow ARC-01 to ARC-09. Do not start the next phase.
For P00, there is no code to inspect and no database change: skip steps 1, 3 and 4.
```
