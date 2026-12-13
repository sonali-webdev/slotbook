# SlotBook

An online appointment booking app for a local salon, built as a **self-run, simulated project-management case study**. The owner and customers are imagined, and all data is sample data. The goal was to practise planning, prioritization, scope control, risk management and delivery, using a real, working product as the vehicle.

**Live demo:** https://slotbook-alpha.vercel.app
**Admin area:** `/admin` (credentials are private)

---

## The problem and the goal

**Problem:** The salon takes bookings by phone and WhatsApp. This causes double bookings and missed messages.
**Goal:** Customers book a slot online in under a minute. The owner manages all bookings from one dashboard.

**Users:** Customers (no login) and the Owner/Admin (login).

## Project at a glance

| | |
|---|---|
| Method | One mini-sprint (Scrum-style), solo, Trello board with a WIP limit of 2 |
| Planned timebox | 2 days. **Actual: exceeded** (hours were not tracked). |
| Backlog | 10 user stories, 27 story points |
| Delivered | 9 stories, **24 points (89%)** |
| Must scope | **8 of 8 stories, 23 of 23 points (100%)** |
| Change requests | 0 |
| Decisions logged | 4 |
| Health at close | Scope Green · Quality Green · Schedule Amber/Red |

## Scope (MoSCoW)

| Priority | Items | Result |
|---|---|---|
| **Must** | Service list · date and slot selection · booking form · double-booking prevention · confirmation screen · admin login · bookings list · confirm/cancel | Delivered |
| **Should** | Filter bookings by date · email confirmation | Date filter delivered. **Email deferred (decision D4).** |
| **Won't** (locked) | Payments · reminders · reports · multi-branch · customer accounts · admin editing of services | Kept out |

## Key decisions

| ID | Decision |
|---|---|
| D1 | Added an optional email field to bookings. Email confirmation stays a Should and is cut first. |
| D2 | Availability rules: one staff member, 30-minute slots from 10:00 to 19:00 every day, one slot per service, booking from today up to 14 days ahead, cancelled bookings free their slot. |
| D3 | Must is the committed scope. "Admin adds/edits services" moved to Won't. Services are seeded. |
| D4 | Email confirmation (S10) deferred at closure. |

## Project documents

All project-management artifacts are in the [`docs/`](docs) folder:

1. [Retrospective](docs/01-retrospective.md)
2. [Stakeholder status report](docs/02-stakeholder-status-report.md)
3. [Lessons learned](docs/03-lessons-learned.md)

## What the product does

- **Customers:** pick a service, a date and a time, enter their details, and get a confirmation with a reference number. No sign-up is needed.
- **Double bookings are blocked on the server and in the database,** not just in the interface. A cancelled slot becomes available again.
- **Owner:** logs in, sees all bookings in one list, filters by date, and confirms or cancels bookings.

---

## Technical summary (brief)

Next.js (App Router) with TypeScript, Tailwind CSS, Prisma with PostgreSQL (Neon), Zod validation, deployed on Vercel. Salon local time (IST) is the single source of truth for dates and slots.

### Setup

1. `npm install`
2. Copy `.env.example` to `.env` and fill in the values below.
3. Create the first migration without applying it:
   `npx prisma migrate dev --create-only --name init`
4. Open the generated `migration.sql` and paste in the contents of `prisma/partial-index.sql`. This index is what prevents double bookings and lets cancelled slots be rebooked.
5. Apply it: `npx prisma migrate dev`
6. Seed sample data: `npm run db:seed`. **This deletes all existing services and bookings.**
7. Run locally: `npm run dev`

### Environment variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Pooled database connection string (used by the app) |
| `DIRECT_URL` | Direct database connection string (used for migrations) |
| `SALON_TIMEZONE` | Salon timezone, for example `Asia/Kolkata` |
| `ADMIN_USERNAME` | Admin login name |
| `ADMIN_PASSWORD` | Admin password |
| `SESSION_SECRET` | Random string of 32 or more characters, used to sign admin sessions |

Never commit your `.env` file. Only `.env.example` belongs in the repository.

### Deploy (Vercel)

1. Push the repository to GitHub and import it into Vercel.
2. Add all six environment variables in the Vercel project settings.
3. Run `npx prisma migrate deploy` once against the production database.
4. Redeploy. Changes to environment variables only apply after a redeploy.

> **Warning:** Prisma cannot see the partial unique index. Do not run `prisma migrate dev` or `prisma db push` again without reading the generated SQL. If it contains `DROP INDEX "Booking_active_slot_key"`, remove that line. Use `migrate deploy` for production.

---

## Known limitations

- Single shared admin account, with no login attempt limit.
- No email confirmations (S10 deferred). Customers see an on-screen confirmation and reference only.
- Free-tier database can be slow on first load after being idle.
- All stakeholders and data are simulated. The product has not been tested with a real salon or customers.
- Success criterion 1 (booking in 60 seconds or less) was not formally timed, and some detailed acceptance checks were not recorded.
- Cancelled bookings cannot be restored (by design).

## Future work

Each item needs new approval before it enters scope.

1. Real-user pilot, with timed bookings.
2. Email confirmation, once a sender domain is available.
3. Login protection against repeated failed attempts.
4. Reminders, service management and reports (currently out of scope).

## Author

**Sonali Gupta**, built as a project-management portfolio case study.
