# SlotBook: Interview Story and Follow-up Questions

**Prepared by:** Sonali Gupta · **Date:** 13 December 2026

---

## 1. The 2-minute story (say it out loud)

SlotBook was a self-run practice project. I invented a salon owner as my client and acted as the project manager and product owner, so I could practise running a project from start to finish.

The problem was that the salon took bookings by phone and WhatsApp, which caused double bookings and missed messages. The goal was to let customers book online in under a minute and let the owner manage everything in one place.

Before building anything, I wrote a brief, a risk register and a backlog of ten user stories with acceptance criteria and story points. When I added it up, I had 27 points but about 24 points of capacity. So I committed only to the must-haves, which were 23 points, and agreed in advance that email confirmation would be cut first. I also locked a list of things we would not do.

I ran it as a Scrum-style sprint on Trello, with a limit of two cards in progress. My biggest risk was deployment, so I deployed early. That exposed database errors while I still had time to fix them.

At the end I delivered all the must-haves plus a date filter: 24 of 27 points, live online, with no scope changes. I deferred email as planned.

What I'd do differently: I went over my two-day timebox, and I hadn't tracked hours, so I can't say by how much. Next time I'll track time, keep an evidence log, and put a time buffer on known risks.

## 2. The 30-second version

I ran a self-directed Scrum-style sprint to build a salon booking app. I had 27 points of work and about 24 points of capacity, so I committed to the must-haves only, locked the scope and agreed the cut order up front. I delivered 100% of the must-haves, 24 of 27 points overall, with no scope changes. I went over my timebox, and that taught me to track hours and budget time for known risks.

---

## 3. Follow-up questions and answers

**Why was it simulated? What was real?**
There was no real salon, so the owner and customers were imagined. The planning, prioritization, risk management and reporting were real work, and the product is live and working. I'm clear about that on my resume.

**How did you decide what to build first, and what to cut?**
I used MoSCoW priorities. Must items were what the problem needed: booking, no double bookings, and an admin to manage them. I built the customer flow first, then admin. Email confirmation was the first cut because it was the least essential and the riskiest to add.

**Why did you defer email confirmation?**
Three reasons. It wasn't needed to solve the core problem. It would have changed the booking flow that was already working. And free email services typically can't send to real customers without a verified domain, so the demo would have shown little value. I wrote this decision down in my decision log.

**Did you finish on time?**
No. I planned two days and it took multiple days. I didn't track my hours, so I can't say by how much. The scope and the points were on target, but the schedule wasn't. My lesson was to track actual time and budget a buffer.

**How did you estimate?**
I used story points of 1, 2, 3 and 5, with a one-line reason for each. I assumed about 24 points of capacity. That was an estimate, not measured data, and the delivered points matched it. But I can't prove the capacity number, because I didn't track hours.

**What was your biggest risk, and what happened?**
Overcommitment was the top risk, and I handled it by committing only to the must-haves. Deployment problems were the second. They did happen: database connection and timeout errors. Because I deployed early, I found them while there was still time. What I missed was budgeting time for them.

**How did you handle scope change?**
I set up a simple change process: state the impact on time and risk, recommend accept, defer or reject, and let the owner decide. I had zero change requests, so the process was never used. I'd say honestly that it's designed but untested.

**How do you know it worked? What were your success measures?**
I had five criteria. Double-booking prevention was tested, including three simultaneous requests where one succeeded and two were rejected. The owner features were tested. But I didn't formally time the "under one minute" booking, and no real user tested it. I'd say those are open items, and a pilot with a real person would be my next step.

**Why Scrum-style and not full Scrum?**
I worked alone, so there was no team to run ceremonies with. I kept the parts that helped: a prioritized backlog, a time-boxed sprint, a board with a work-in-progress limit, daily standups in writing, and a retrospective.

**Who wrote the code?**
I used an AI assistant to generate much of the code. I directed it, reviewed and tested the results, fixed the deployment and database issues, and deployed it. My own focus and learning goal was project and product management. I'd rather say this openly than have it come up later.

**What would you do differently with a real stakeholder?**
I'd get the owner to confirm the availability rules and success criteria on Day 0, show them a working version early, and have them do the final acceptance test. That would replace my simulated assumptions with real feedback.

**What would you build next?**
First, a pilot with real users to measure booking time. Then email confirmation, once there's a sender domain. After that, reminders, which would likely reduce no-shows, but only if the owner confirms that's a real problem.

**What are your three biggest lessons?**
One, "done" needs evidence, so I'd keep an evidence log. Two, a known risk needs a time budget, not just a mitigation. Three, cuts agreed in advance are easy, and cuts made under pressure are hard.

**Tell me about a decision with a trade-off.**
Deferring email. I traded a nicer customer experience for protecting a working product and the finished must-have scope. I decided with the facts, logged it as D4, and listed it as future work.

---

## 4. Numbers to know cold

| Number | Meaning |
|---|---|
| 10 / 27 | Stories / points planned |
| about 24 | Estimated capacity in points (an estimate, not measured) |
| 8 / 23 | Must stories / Must points, all delivered |
| 24 of 27 (89%) | Points delivered overall |
| 0 | Change requests |
| 5 | Risks tracked |
| 4 | Decisions logged (D1 to D4) |
| 2 | Days planned. Actual: more, and not tracked. |

## 5. Delivery tips

- **Don't memorize word for word.** Remember the order: problem, plan, scope decision, risk, result, lesson.
- **Say the gap before they find it.** "I went over my timebox" lands better when you say it first.
- **Use "I" for decisions and "the plan" for process.** Own the choices.
- **If you don't know, say so.** For example: "I didn't measure that, but here's how I would."
- **Keep answers to about 60 seconds.** Stop, and let them ask.
