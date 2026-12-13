# SlotBook: Lessons Learned

**Prepared by:** Sonali Gupta, Project Manager
**Date:** 13 December 2026
**Status:** Final

Each lesson follows the same pattern: what happened, what it taught, and what I would do next time.

---

## Lessons

| # | Area | What happened | Lesson | Next time |
|---|---|---|---|---|
| 1 | **Requirements** | On Day 0, review found that the data model lacked an email field and availability rules were undefined (D1, D2). | Gaps in requirements are cheapest to fix before any work starts. | Run a "what is undefined?" review on every brief before planning. |
| 2 | **Scope** | A locked Won't list, a Must-only commitment and one planned first cut led to 0 change requests and 100% of Must delivered. | Agreeing what is out, and what gets cut first, protects the commitment better than willpower does. | Write the cut order into the plan on Day 0. |
| 3 | **Estimation** | Points delivered (24) matched points planned (24), but the 2-day timebox was exceeded. | Points measure effort, not calendar time. Without tracked hours, I cannot say how far over I was. | Track actual hours per card from day one and compare them with the estimate. |
| 4 | **Risk** | R4 (deploy problems) was identified and mitigated by deploying early, but no time was reserved for it. Database issues became the biggest time sink. | Identifying a risk is not enough. A risk with a likely occurrence needs a budget. | Add a time buffer for each high-likelihood risk, sized from past data. |
| 5 | **Quality** | Some criteria (timed runs, production concurrency) were never formally recorded. | "Done" means evidenced. A working product with no evidence cannot prove its own success. | Keep an evidence log, and move a card to Done only after its line is written. |
| 6 | **Stakeholders** | Owner and customers were simulated, so business value was never tested with a real person. | Without a real user, I can show that the product works, but not that it solves the problem. | Recruit one real person for acceptance before the sprint starts. |
| 7 | **Sequencing** | Deploying and testing double-booking prevention on Day 1 exposed issues early. The customer flow was finished before the admin work. | Do the riskiest and most valuable work first, so a usable product exists at every stage. | Order the backlog by risk and value, not by ease. |
| 8 | **Decisions and process** | Four decisions were logged (D1 to D4) and every stage ended with a documented approval. The change-control process was never needed. | A decision log makes every change traceable. A process that is never exercised is still untested. | Keep the log. Run one small practice change request on the next project to test the process. |

## The three lessons that matter most

1. **Done needs evidence.** (Lesson 5)
2. **A known risk needs a budget, not just a mitigation.** (Lesson 4)
3. **Cuts agreed in advance are easy. Cuts made under pressure are not.** (Lesson 2)
