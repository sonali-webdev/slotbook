# SlotBook: Project Retrospective

**Project:** SlotBook, online appointment booking for a local salon
**Prepared by:** Sonali Gupta, Project Manager
**Date:** 13 December 2026
**Status:** Final

---

## 1. Project snapshot

| Metric | Result |
|---|---|
| Planned scope | 10 stories, 27 points |
| Delivered | 9 stories, **24 points (89%)** |
| Must scope | **8 of 8 stories, 23 of 23 points (100%)** |
| Should scope | 1 of 2 (S9 delivered, S10 deferred as planned) |
| Points delivered vs. estimated capacity | 24 delivered, about 24 estimated (matched) |
| **Schedule** | **Planned 2 days. Actual: multiple days, hours not tracked. The timebox was exceeded by an unmeasured amount.** |
| Change requests | 0 |
| Decisions logged | 4 (D1 to D4) |
| Risks | 5 tracked: 1 closed, 4 low at close |
| Unplanned issues | 2 (database transaction timeout, database connection error) |
| Health at close | **Scope: Green. Schedule: Amber/Red (timebox exceeded).** |

---

## 2. What went well

1. **Challenge before commitment.** The Day 0 review found that the data model had no email field and that availability rules were undefined. Both were resolved before any code existed (D1, D2), which prevented rework.
2. **Scope control worked.** The Won't list was locked, and "admin edits services" was moved to Won't on Day 0 (D3). There were zero change requests and no scope creep.
3. **Planned cuts were executed, not improvised.** S10 was agreed as the first cut. At closure it was deferred with a written reason (D4).
4. **Risk mitigation paid off.** Risk R4 (deploy problems) called for deploying early. Deploying on Day 1 exposed the transaction timeout and connection errors while there was still time to fix them.
5. **Prioritization.** All 23 Must points were finished before any Should work started. The sequence (Customer flow, then Admin, then Should) kept a usable product at every stage.
6. **The scope estimate was accurate.** Points delivered matched points planned. The plan also warned on Day 0 that Must was 96% of capacity, and the result confirmed that risk.
7. **Stage gates and check-ins** kept decisions visible. Every stage ended with a documented approval.
8. **Learning outcome.** I learned to control scope, prioritize requirements, track progress on a Trello board, manage risks, and deliver the mandatory scope without adding unnecessary features.

## 3. What didn't go well

1. **Acceptance evidence is incomplete.** Some criteria were not formally recorded: the three timed booking runs (success criterion 1), concurrency tested on production, and a few detailed acceptance checks. The product works, but the project cannot prove every criterion. This is the biggest process gap.
2. **No time tracking.** Estimates were in points, but real hours were never recorded. I cannot say how far the project ran over its 2-day timebox, or whether the capacity assumption was too optimistic.
3. **Environment and deployment issues were the biggest time sink.** Database connection and deployment problems were anticipated as risk R4, but the plan had no time buffer for them. The risk was identified and mitigated (deploy early), but not budgeted.
4. **Day 1 was overloaded** (16 of 23 Must points). It worked, but the plan had little slack.
5. **Simulated stakeholders.** No real owner or customer reviewed the product, so the business value (fewer double bookings) is untested outside the test cases.
6. **The change-control process was never exercised.** Zero change requests is a good result, but the process was designed and never tested.
7. **Free-tier database behaviour** (slow first load after idle) was a known risk but had no documented workaround.

## 4. What I would change next time

- **Keep an evidence log.** One line per card: criterion, how it was checked, date, screenshot. A card moves to Done only when its line exists.
- **Track actual time per card** so velocity comes from data, not assumption.
- **Budget a time buffer** for environment and deployment issues, sized from tracked data.
- **Use a real person as product owner** for the acceptance step.
- **Spread the load more evenly,** or state openly that one day is heavy.
- **Document known infrastructure limits** (such as free-tier sleep) in the Day 0 risk register.

## 5. Action items

| # | Action | Owner | When |
|---|---|---|---|
| A1 | Add an acceptance evidence log to the project template | Sonali | Next project |
| A2 | Record actual hours per card from day one | Sonali | Next project |
| A3 | Add an explicit time buffer for environment and deployment issues, and track actual hours so the buffer can be sized from data | Sonali | Next project |
| A4 | Recruit one real person for user acceptance | Sonali | Before sprint start |
| A5 | Add "known infrastructure limits" to the Day 0 risk register template | Sonali | Next project |
| A6 | List unverified criteria as known gaps in the README and status report | Sonali | Closure |

*Retrospective closed.*
