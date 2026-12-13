# SlotBook: Planning and Delivering an Online Booking MVP

*A self-run, simulated project. The salon owner and customers were imagined, and I acted as both project manager and developer.*

**The problem.** A local salon took bookings by phone and WhatsApp, which caused double bookings and missed messages. My goal was simple: customers book online in under a minute, and the owner manages every booking from one dashboard.

**How I ran it.** I treated it like a real project. I wrote a one-page brief, a stakeholder list, a risk register and a 10-story backlog with acceptance criteria, MoSCoW priorities and story points. I then ran a Scrum-style mini-sprint on a Trello board with a WIP limit of 2, supported by written standups, check-ins and a decision log.

**Prioritization and scope control.** The backlog totalled 27 points against about 24 of capacity. So I committed only to the Must scope (23 points) and agreed the cut order up front. I locked a Won't list and moved "admin edits services" out on Day 0. I raised zero change requests. At closure I deferred email confirmation as planned, because it would have touched the working booking flow and free email tiers typically can't reach real customers.

**Risk management.** My top risks were overcommitment and deployment problems. Deploying early surfaced database errors while there was still time to fix them.

**Results.** I delivered all 8 Must stories (23 of 23 points) plus the date filter: 24 of 27 points, live on Vercel. Double bookings are blocked at the database level, not just in the interface.

**What I'd do differently.** I exceeded the two-day timebox, and because I didn't track hours I can't say by how much. Some acceptance criteria, such as a timed booking, were never recorded, and no real user tested the product. Next time I'll track hours per card, keep an evidence log, and budget time for risks I already know about.

**Links:** [Live demo](https://slotbook-alpha.vercel.app) · [Repository and project documents](https://github.com/sonali-webdev/slotbook)
