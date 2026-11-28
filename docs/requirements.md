# School Management SaaS for Ghana Basic and JHS: Project Requirements

2026-11-28 · Benjamin Delali Ahorsode · Web only

## 1. Overview

Build a multi-school web SaaS that runs admissions, attendance, assessment, report cards, fees and parent messaging for Ghanaian basic schools. The first release should serve private schools from KG to JHS 3.

| Item | Requirement |
|---|---|
| Levels | KG 1–2, Basic 1–6, Basic 7–9 (JHS 1–3); each school switches on the levels it runs |
| Primary buyer | Private school proprietors and head teachers |
| Daily users | Teachers, bursars, office staff, parents |
| Platform | One responsive web app for all roles, installable on phones as a Progressive Web App (PWA); no native Android or iOS app |
| Currency, language, time | GHS, English, Africa/Accra |
| Main goals | Report cards in hours instead of days; clear fee balances; parents informed by SMS |
| Out of scope for version 1 | Native mobile apps, SHS and tertiary, full e-learning, biometric devices, full accounting ledger |

Assumptions to confirm: private schools come first, KG is included, and schools have at least one smartphone or computer and patchy internet.

## 2. Ghana rules the system must follow

Assessment, calendar, privacy and payment rules shape the design, so store them as settings rather than fixed code.

| Area | Rule | What the system must do |
|---|---|---|
| BECE marks | Continuous assessment is 30% and the external exam 70% ([WAEC](https://waecgh.org/home/bece-school/)) | Keep CA records for each JHS learner and produce the school's CA submission |
| BECE grades | Nine-point scale, 1 highest and 9 lowest ([WAEC](https://waecgh.org/home/bece-school/)) | Support this scale for mock exams and result records |
| BECE aggregate | Four core subjects plus the best two others ([guide, unofficial](https://classmastergh.com/grading)) | Calculate a projected aggregate from mock scores |
| JHS subjects | Common Core learning areas: Mathematics, Science, Computing, English, Ghanaian Language, French, Arabic, Career Technology, Social Studies, Physical and Health Education, Creative Arts and Design, RME ([NaCCA curriculum copy](https://teache.app/resources/nacca/curriculum-jhs-english.pdf)) | Preload them; let each school choose and rename |
| Classroom assessment | Judged against standards, not other learners. Levels: Highly Proficient 80%+, Proficient 68–79, Approaching Proficiency 54–67, Developing 40–53, Emerging 39 and below ([NaCCA curriculum copy](https://teache.app/resources/nacca/curriculum-jhs-english.pdf)) | Preload these five levels as editable defaults; make position-in-class optional |
| 2026/27 calendar | Term 1: 8 Sep–17 Dec 2026. Term 2: 5 Jan–25 Mar 2027. Term 3: 20 Apr–22 Jul 2027. BECE: 5–12 May 2027 ([Graphic](https://www.graphic.com.gh/news/education/ges-announces-2026-2027-academic-calendar-basic-schools-to-reopen-september-8.html)) | Three-term calendar, editable each year |
| Data registration | Controllers must register with the Data Protection Commission; listed fees run from GH¢156 to GH¢5,000 ([DPC](https://dpc.gov.gh/help-faqs/)) | Register the SaaS company; remind each school to register |
| Renewal and breaches | Renewal every two years; breaches reported to the Commission and affected people as soon as practicable ([summary of Act 843](https://phoot.io/website-compliance-ghana-data-protection-act/)) | Renewal reminder and a written breach procedure |
| Children's data | Treated as special personal data ([summary of Act 843](https://phoot.io/website-compliance-ghana-data-protection-act/)) | Guardian consent, strict access, audit log |
| Learner photos | The Commission warns against promotional use without consent ([Graphic](https://www.graphic.com.gh/news/general-news/data-protection-commission-steps-up-enforcement-with-new-vehicles.html)) | Separate photo consent for each learner |
| SMS | MTN blocks unregistered sender IDs from 8 July 2026 ([Twilio](https://www.twilio.com/en-us/guidelines/gh/sms)) | Register sender IDs before launch; allow weeks for approval |
| Mobile money | MTN MoMo, Telecel Cash and AirtelTigo Money, in GHS ([Paystack](https://paystack.com/docs/v2/gh/payments/channels/mobile-money)) | Offer all three and confirm each payment on the server |
| Public school fees | A GES circular reported in 2008 barred fees in public basic schools; confirm current rules ([older GES circular](https://www.myjoyonline.com/?p=10018887)) | Turn fee collection off for public school accounts |

## 3. Users and roles

Every user sees only their own school and only what their role needs.

| Role | Can do | Cannot do |
|---|---|---|
| Platform super admin | Manage schools, plans, billing, system settings | Edit school records without a logged support session |
| Platform support | Help a school after it grants time-limited access | Export learner data |
| Proprietor | See all school data and finances, manage head and bursar | See other schools |
| Head teacher | Manage staff, classes, approve results and report cards | Change payment records |
| Academic coordinator | Set up subjects, exams, timetable; review scores | View finances |
| Class teacher | Attendance, conduct, remarks for own class | Edit other classes |
| Subject teacher | Enter scores and lesson plans for assigned subjects | Change published results |
| Bursar | Fees, receipts, expenses, finance reports | Edit scores |
| Office staff | Admissions, learner and guardian records | Approve results, reverse payments |
| Parent or guardian | View own children, pay fees, receive messages | View other learners |
| Learner (JHS, optional) | View timetable, assignments, published results | Edit anything except own submissions |

One person may hold several roles, and one parent may have children in more than one school.

## 4. Functional requirements

Phase 1 is the minimum sellable product; phases 2 and 3 follow after pilot schools use it.

### 4.1 School setup

| ID | Requirement | Phase |
|---|---|---|
| SET-01 | School profile: name, logo, motto, address, GhanaPost GPS, district, region, GES/EMIS code, ownership type | 1 |
| SET-02 | Academic years, terms, holidays, mid-term breaks and public holidays | 1 |
| SET-03 | Levels, classes, streams, class capacity | 1 |
| SET-04 | Subjects per level, preloaded from the national curriculum | 1 |
| SET-05 | Assign class teachers and subject teachers | 1 |
| SET-06 | Multiple campuses under one proprietor | 3 |

### 4.2 Admissions and learner records

| ID | Requirement | Phase |
|---|---|---|
| STU-01 | Learner profile: unique ID, names, sex, date of birth, photo, class, admission date | 1 |
| STU-02 | Several guardians per learner, with relationship, phone, fee payer and pickup permission | 1 |
| STU-03 | Health notes, allergies and emergency contact, visible to limited roles | 1 |
| STU-04 | Bulk import from Excel or CSV with error preview and duplicate check | 1 |
| STU-05 | End-of-year promotion, repetition, transfer, withdrawal and graduation | 1 |
| STU-06 | Sibling linking for family accounts and discounts | 1 |
| STU-07 | Online application, entrance results, offer and enrolment | 2 |
| STU-08 | Documents, ID cards, transfer letters and testimonials | 2 |

### 4.3 Attendance

| ID | Requirement | Phase |
|---|---|---|
| ATT-01 | Daily class register: present, absent, late, excused | 1 |
| ATT-02 | Offline marking in the web app that syncs when internet returns | 1 |
| ATT-03 | Absence SMS to guardian, switchable by school | 1 |
| ATT-04 | Term totals printed on report cards | 1 |
| ATT-05 | Staff clock-in and leave requests | 2 |

### 4.4 Assessment and report cards

| ID | Requirement | Phase |
|---|---|---|
| ASM-01 | Configurable components (exercises, homework, class tests, projects, exam) and weights per level | 1 |
| ASM-02 | Configurable grade scales, proficiency levels and remarks | 1 |
| ASM-03 | Spreadsheet-style score entry with range checks, offline drafts and Excel import | 1 |
| ASM-04 | Automatic totals, grades, subject and class positions (positions optional) | 1 |
| ASM-05 | Workflow: teacher submits, head approves, results lock, parents see them | 1 |
| ASM-06 | Every change after submission records who, when, old value, new value and reason | 1 |
| ASM-07 | Report card PDF with attendance, conduct, interest, remarks, signature and next term date | 1 |
| ASM-08 | Bulk print and share by class; school-branded templates | 1 |
| ASM-09 | Broadsheets, subject analysis and learner progress across terms | 2 |
| ASM-10 | KG developmental checklists instead of marks | 2 |
| ASM-11 | Option to hold online results for unpaid fees, off by default | 2 |

### 4.5 BECE preparation (JHS)

| ID | Requirement | Phase |
|---|---|---|
| BEC-01 | Candidate list with required registration details and missing-data checks | 2 |
| BEC-02 | Cumulative CA across JHS, exportable in the format WAEC requires | 2 |
| BEC-03 | Mock exams, projected aggregate and weak-subject flags | 2 |
| BEC-04 | School selection worksheet and BECE result history | 3 |

### 4.6 Teaching and timetable

| ID | Requirement | Phase |
|---|---|---|
| TCH-01 | Schemes of learning and lesson plans tagged by strand, sub-strand and indicator | 2 |
| TCH-02 | Head teacher review and comments on lesson plans | 2 |
| TCH-03 | Class and teacher timetables with clash detection | 2 |
| TCH-04 | Homework posting and tracking | 2 |
| TCH-05 | AI drafts of lesson plans and report remarks, edited by a teacher before use | 3 |

### 4.7 Fees and finance

| ID | Requirement | Phase |
|---|---|---|
| FEE-01 | Fee items by class and term: tuition, feeding, transport, books, uniform, exams | 1 |
| FEE-02 | Bulk billing, arrears carried forward, discounts, scholarships, instalments | 1 |
| FEE-03 | Record cash, mobile money, bank and cheque payments | 1 |
| FEE-04 | Numbered receipts; reversals need approval and are never deleted | 1 |
| FEE-05 | Balances, debtor list, daily collection and cashier reconciliation | 1 |
| FEE-06 | Parents pay online by mobile money or card, with automatic receipt | 2 |
| FEE-07 | Daily feeding and transport fee collection by class | 2 |
| FEE-08 | Expenses, budgets and income statement summary | 2 |
| FEE-09 | Payroll with configurable PAYE and SSNIT rates, payslips | 3 |

### 4.8 Communication and portals

| ID | Requirement | Phase |
|---|---|---|
| COM-01 | SMS to a learner, class, level or whole school, with templates | 1 |
| COM-02 | SMS credit balance, cost preview and delivery status | 1 |
| COM-03 | Automatic fee reminders and receipts | 1 |
| COM-04 | Parent web view by phone number and one-time code: attendance, results, balance | 1 |
| COM-05 | Announcements, school calendar and web push notifications | 2 |
| COM-06 | WhatsApp and email channels | 3 |

### 4.9 Staff, operations and reporting

| ID | Requirement | Phase |
|---|---|---|
| OPS-01 | Staff profiles, qualifications, teaching licence number and contracts | 2 |
| OPS-02 | Dashboards: enrolment, attendance, collections, arrears, performance | 1 |
| OPS-03 | Export any list to Excel or PDF | 1 |
| OPS-04 | Enrolment returns by class, sex and age for district and EMIS reporting | 2 |
| OPS-05 | Library, inventory, uniform and book sales | 3 |
| OPS-06 | Transport routes, riders and pickup records | 3 |
| OPS-07 | Discipline and incident records with restricted access | 3 |

## 5. SaaS platform requirements

One codebase serves all schools, with each school's data fully isolated.

| ID | Requirement | Phase |
|---|---|---|
| SAA-01 | Self-service sign-up with a setup checklist and sample data | 1 |
| SAA-02 | Every record carries a school ID, enforced by the database | 1 |
| SAA-03 | Free trial and plans priced per active learner per term (prices to be tested with schools) | 1 |
| SAA-04 | Subscription invoices, mobile money payment, grace period | 1 |
| SAA-05 | Overdue accounts become read-only; data is never deleted for non-payment | 1 |
| SAA-06 | Platform admin console: schools, usage, subscriptions, SMS credits | 1 |
| SAA-07 | Full data export for a school that leaves, then deletion on a stated schedule | 1 |
| SAA-08 | Feature switches by plan and by school | 2 |
| SAA-09 | School subdomain and branding | 2 |
| SAA-10 | In-app help, support tickets and short training videos | 2 |
| SAA-11 | Terms of service, privacy notice and data processing agreement accepted at sign-up | 1 |

## 6. Non-functional requirements

The web app must stay usable on a cheap Android phone with weak internet. Numbers below are proposed targets.

| Area | Requirement |
|---|---|
| Performance | Main screens load within 3 seconds on 3G; common actions respond within 1 second |
| Report cards | Generate 500 learners' PDFs within 5 minutes as a background job |
| Offline | After one online sign-in, attendance and score entry open and work offline; sync never silently overwrites newer data |
| Offline safety | Show how many entries are waiting to sync; warn before sign-out would remove them; ask the browser for persistent storage |
| Availability | 99.5% monthly uptime; no planned downtime in exam and report weeks |
| Backup and recovery | Daily backups plus point-in-time recovery; lose at most 1 hour, restore within 4 hours; test restores each term |
| Scale | Start at 100 schools and 50,000 learners without redesign |
| Security | HTTPS, encryption at rest, hashed passwords, rate limits, protection against OWASP Top 10 risks |
| Sign-in | Phone or email login, one-time codes, two-factor for proprietor, bursar and platform admins |
| Access control | Role and school checks enforced on the server and in the database |
| Audit | Logs for sign-ins, results, payments, role changes, exports and support access |
| Privacy | Collect only what is needed, record consent, handle access and correction requests, set retention periods |
| Data location | Neon lists no African region; London (aws-eu-west-2) and Frankfurt (aws-eu-central-1) are the closest ([Neon regions](https://neon.com/docs/introduction/regions)), so test both; record the hosting country in the DPC registration and check Neon and Cloudflare processor terms |
| Usability | Mobile-first, plain English, large touch targets, a teacher can mark a register in under 1 minute |
| Accessibility | Aim for WCAG 2.2 AA |
| Compatibility | Current Chrome, Edge, Safari and Firefox; confirm the oldest phone browser in use with pilot schools |
| Maintainability | Typed code, automated tests, migrations, staging environment, error monitoring |

## 7. Technical requirements

The frontend and backend are separate: the web app calls a NestJS API, which applies the business rules and writes to the database.

| Part | Choice |
|---|---|
| Web frontend | Next.js, TypeScript, Tailwind, shadcn/ui; screens only |
| Offline | Installable PWA with a service worker and the PowerSync Web SDK for attendance and scores |
| Backend API | NestJS 12, TypeScript, Prisma 7, running on Cloudflare Workers |
| Background jobs | Cloudflare Queues with consumer Workers for PDFs, SMS, billing and imports |
| Database | Neon Postgres with row-level security, reached from Workers through Cloudflare Hyperdrive ([Hyperdrive](https://developers.cloudflare.com/hyperdrive/)) |
| Sign-in | Neon Auth (managed Better Auth); the API verifies its JWTs against the JWKS endpoint ([Neon Auth](https://neon.com/docs/neon-auth/overview)) |
| Files | Cloudflare R2, private buckets |
| PDFs | Cloudflare Browser Run (formerly Browser Rendering) with Puppeteer ([Browser Run](https://developers.cloudflare.com/browser-run/)) |
| API contract | OpenAPI, generating a TypeScript client |
| Payments | Paystack or Hubtel behind one internal payment interface |
| SMS | Arkesel or Hubtel, swappable |
| Hosting | Vercel for web; Cloudflare Workers for the API and job consumers; Neon for the database, in the region chosen under "Data location" |
| Quality | GitHub Actions, Vitest or Jest, Playwright, Sentry, staging environment |

### Repository layout

```text
school-saas/           # root repo: docs, agent rules, combined CI
├── backend/           # submodule: NestJS API for Cloudflare Workers
│   ├── src/
│   │   ├── modules/   # auth, schools, students, attendance,
│   │   │              # assessment, fees, messaging
│   │   ├── jobs/      # PDF, SMS, import queue consumers
│   │   ├── database/  # Prisma client and per-transaction school context
│   │   └── common/    # guards, tenant checks, audit log
│   └── prisma/        # schema and migrations
├── web/               # submodule: Next.js PWA for Vercel
└── docs/
```

### Architecture rules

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

### Core data

- **Tenancy:** school, campus, subscription, user, membership, role
- **Academics:** academic year, term, level, class, subject, teaching assignment, timetable
- **People:** learner, guardian, learner–guardian link, staff, enrolment, consent
- **Records:** attendance, assessment component, score, grade scale, report card, approval
- **Money:** fee item, invoice, payment, receipt, adjustment, expense, SMS credit
- **Control:** message, notification, audit log, sync record

### Payment rules

- Mark a payment successful only after a verified server notification or a verification call.
- Make payment processing safe to repeat, so one payment never posts twice.
- Each mobile money payment needs a new customer approval, so do not design silent auto-debit ([Paystack](https://paystack.com/docs/v2/gh/payments/channels/mobile-money)).
- Settle fees directly to each school's account; the platform should not hold school money.
- Store money as whole pesewas.

## 8. Release plan and MVP acceptance

Ship phase 1 to two or three pilot schools before building anything else.

1. **Phase 1, core:** setup, learners, attendance, scores and report cards, manual fees, SMS, parent view, subscriptions, and offline entry in the web app. Exit: pilot schools finish one full term.
2. **Phase 2, growth:** online payments, BECE tools, lesson plans, timetable, announcements, expenses. Exit: schools renew and pay.
3. **Phase 3, expansion:** payroll, library, inventory, transport, campuses, AI drafting. Exit: demand shown by paying schools.

Time phase 1 so score entry and report cards are ready before a term's exams.

These three phases are releases. The step-by-step build phases are in [build-plan.md](build-plan.md).

### MVP is accepted when

- [ ] A school can set up and import its learners within one day.
- [ ] A teacher can mark attendance offline and sync it without losing entries.
- [ ] Report card totals match a hand-checked sample from each pilot school exactly.
- [ ] Published results cannot change without approval and an audit entry.
- [ ] Fee balances reconcile with receipts for a full term.
- [ ] Tests prove no user can read or change another school's data.
- [ ] A backup has been restored successfully.
- [ ] Data protection registration and agreements are in place.

## 9. Delivery, risks and open questions

The biggest risks are wrong results, leaked child data and teachers not adopting the system.

### Deliverables

- [ ] Interviews with at least five schools, plus samples of their report cards and fee bills
- [ ] Screen designs for score entry, register, report card, billing and parent view
- [ ] Database design, access policies and API documentation
- [ ] Source code, automated tests and deployment scripts
- [ ] User guides, training plan and data import templates
- [ ] Privacy notice, terms, data processing agreement, breach procedure
- [ ] Pilot feedback report

### Risks

| Risk | Response |
|---|---|
| Wrong grade or total calculations | Test with real school samples; show the calculation to teachers |
| Poor internet or power | Offline entry, small pages, printable fallbacks |
| Browser data is cleared before it syncs | Install the PWA, sync often, show waiting entries, test on pilot schools' phones |
| Teachers resist change | Excel import, short training, one champion per school |
| NestJS may not run cleanly on Cloudflare Workers | Proven locally in the Workers runtime on 28 November 2026: NestJS with Express and Prisma through a Hyperdrive binding, with repeated and parallel database requests, checked in CI. Still to prove: a real deploy against Neon, cold-start time, and a queue consumer. If those fail, keep Workers for jobs and choose another host for the API |
| Neon Auth gaps: two-factor sign-in is listed as "coming soon", and a separate frontend and API need the JWT route ([Neon Auth roadmap](https://neon.com/docs/auth/roadmap)) | Confirm phone one-time codes and two-factor in P02 before relying on them; keep sign-in behind one internal interface so the provider can change |
| Schools pay late or seasonally | Termly billing timed to fee collection |
| Assessment policy changes | Keep weights, scales and subjects configurable |
| Question banks or mock tests may need NaCCA approval | Check the [provider certification framework](https://nacca.gov.gh/nacasp/guidelines.html) before offering them |
| SMS costs reduce margin | Sell SMS credits separately |

### Open questions

- [ ] Private schools only at launch, or public schools too?
- [ ] Which districts and how many pilot schools?
- [ ] What assessment weights and report formats do pilot schools use now?
- [ ] What can a school pay per learner per term?
- [ ] Who is building it, with what budget and deadline?
- [ ] Is French or a local-language interface needed?
- [ ] Neon region: London or Frankfurt, after latency tests from Ghana?
- [ ] Can Neon Auth send phone one-time codes through Arkesel or Hubtel, as COM-04 and the sign-in requirement need?

### Source notes

Rules were checked on 28 November 2026 and linked beside each item. The WAEC page, the NaCCA certification framework, the BECE aggregate guide, and the PowerSync and Prisma pages were read only as search excerpts. The curriculum copy, Act 843 summary and aggregate guide are unofficial; confirm legal points with the Commission or a lawyer.

On 28 November 2026 the hosting moved from Supabase and Render or Railway to Neon (database and sign-in), Cloudflare (API, jobs, files and PDFs) and Vercel (web). The Neon regions, Neon Auth, Hyperdrive, Browser Run, Queues and R2 pages were read that day. They did not confirm NestJS on Workers, R2 presigned URLs, or Neon Auth's SMS delivery; check those before the phases that need them.
