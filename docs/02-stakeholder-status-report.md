# SlotBook: Stakeholder Status Report (Closure)

**Project:** SlotBook, online appointment booking for a local salon
**Report type:** Closure report
**Date:** 13 December 2026
**Prepared by:** Sonali Gupta, Project Manager
**Audience:** Salon Owner (sponsor)
**Live site:** https://slotbook-alpha.vercel.app
**Code:** https://github.com/sonali-webdev/slotbook

---

## 1. Summary

SlotBook is **delivered and live**. The planned Must scope is 100% complete. Customers can book appointments online, and the owner can manage all bookings from one protected dashboard. The project **delivered 24 of 27 planned points**. One Should item was completed (date filter) and the other (email confirmation) was **deferred as planned**. The project **exceeded its 2-day timebox**. Actual hours were not tracked, so the size of the overrun cannot be stated precisely.

**Overall status: Scope Green · Quality Green · Schedule Amber/Red**

## 2. Planned vs. completed

| Scope | Planned pts | Completed pts | Status |
|---|---|---|---|
| Must (8 stories) | 23 | **23** | 100% done |
| Should (2 stories) | 4 | 1 | Date filter done; email deferred |
| **Total** | **27** | **24** | **89%** |

Change requests raised: **0**. Decisions logged: **4**.

## 3. Success criteria

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | Booking takes 60 seconds or less | **Not formally measured** | The flow works. Timed runs were not recorded. |
| 2 | No double bookings | **Met** | Concurrent test locally: 1 success and 2 rejected. Slot conflict tested in the live UI. A database rule enforces it. |
| 3 | Owner can log in, view, filter, confirm and cancel | **Met** | Tested locally and in production. |
| 4 | Must items deployed and tested | **Met, with gaps** | Live on Vercel. Some detailed acceptance tests were not recorded. |
| 5 | PM artifacts complete | **In progress** | Closure artifacts being finalized. |

## 4. Issues and how they were handled

| Issue | Impact | Resolution |
|---|---|---|
| Database transaction timeout and connection errors during setup and deployment | Lost time. The largest contributor to the schedule overrun. | Fixed. Risk R4 had called for early deployment, which surfaced them while there was time to fix them. |
| Timebox exceeded (2 days planned, multiple days actual) | Schedule overrun, size unknown | Not recoverable. Time tracking is an action item for future projects. |
| Email confirmation (S10) not delivered | Customers see an on-screen confirmation and reference, with no email copy | Deferred on purpose (decision D4). It was the agreed first cut. |

## 5. Outcomes

- **Customers:** book a service, date and time online with no sign-up, and get a confirmation with a reference number.
- **Owner:** one dashboard to view all bookings, filter by date, and confirm or cancel. A cancelled slot becomes available again.
- **Double bookings are blocked at the database level**, not just in the interface.
- **Scope held firm.** Payments, reminders, reports, multi-branch, customer accounts and service editing were all kept out as planned.

## 6. Risks at closure

| Risk | Status |
|---|---|
| Overcommitment (R1) | Closed. Must scope delivered. |
| Double-booking failure (R2) | Low. Prevented at database level and tested. |
| Scope creep (R3) | Low. No change requests. |
| Deploy and environment problems (R4) | Low now. They occurred and were resolved. The free-tier database may be slow on first use after being idle. |
| Timezone errors (R5) | Low. Salon time (IST) verified. |

## 7. Recommended next steps

1. **Real-user pilot:** have the owner or a real customer use the app, and time a booking to close criterion 1.
2. **Email confirmation (S10):** build it only after a sender domain is available.
3. **Login protection:** add limits on repeated failed logins before real use.
4. **Operations:** use a paid database tier, or add a keep-alive, if the first-load delay is unacceptable.
5. **Future scope (needs new approval):** reminders, service management, reports.

## 8. Known limitations

Single shared admin account · no login attempt limit · no email confirmations · all stakeholders and data are simulated · some acceptance checks were not recorded.
