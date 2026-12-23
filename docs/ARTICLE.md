# Countable: know whether your Erasmus courses will count, before you sign

**Category:** #social-good · **Live app:** https://countable.amplify.app · **Code:** https://github.com/Ninjutzu24/Countable · **Video:** https://youtu.be/1eaUNlWWNk4

## The problem

Picture Ana, a third-year computer science student from Timișoara. She has been accepted for an Erasmus+ semester in Italy and has two weeks to sign her Learning Agreement. She has to match every course she will take abroad with a course from her plan at home. All she has to go on is two lists of course titles, one in Romanian and one in Italian. "Linguaggi Formali e Compilatori" looks close enough to "Limbaje formale și automate", so she writes it down. Her coordinator has forty other agreements to sign and approves it. Six months later her transcript comes home, and the Italian course never covered Turing machines. Ana has to take the exam again in Romania, in the middle of her next semester.

Ana is an example, but her problem is very common. In the ESNsurvey XIV (2022), only about 71% of exchange students said their studies abroad were fully recognised, so almost one in three were not. I spent the spring of 2026 on Erasmus+ at the University of Salerno, so I know the Learning Agreement from the student side. It is a decision with real consequences, made under a deadline from course titles alone.

The fix is not more paperwork. Students need to see, before they sign, which learning outcomes of each home course are actually taught abroad and which are missing.

## What I built

Countable reads the syllabi from both universities, in their own languages (English, Italian, Romanian, Spanish, French and German), and lines up their learning outcomes. For each home course it draws an "outcome map": every learning outcome is linked to the host outcome that covers it, or marked as missing. Each match gets a verdict ("likely recognised", "needs a closer look" or "at risk") with plain reasons.

A planner then picks the combination of host courses that recognises the most home credits within your ECTS limit, and tells you what it had to leave out and why. You can pin a course you really want, or mark a course as full, and the rest of the plan adjusts around it. When the plan is ready, Countable drafts Tables A and B of the Online Learning Agreement with an evidence appendix. It also gives you a private link where your coordinator approves each match or asks for changes, without creating an account.

You can use it as a guest, with everything stored in your browser, or sign in to keep your plans in the cloud and share them.

It runs on AWS Amplify Gen 3: Next.js hosting, a managed PostgreSQL backend with sign-in and row level security, and code for Amazon Bedrock (Amazon Nova Lite), which stays switched off on the live app for now (see below). I built it with Claude Code and the aws-amplify skill from the Agent Toolkit for AWS. The skill set up the local backend, applied the migrations, checked the region and deployed the preview.

## The "aha" moment

The first version of the matching engine was too generous. It said Formal Languages and Automata was fully covered by an Italian compilers course, because both talk about automata. That is exactly the mistake a tired student makes with course titles. The fix was to stop comparing courses and compare learning outcomes one by one, using finer concepts: regular languages, context-free grammars and Turing machines became separate ideas. The verdict changed to "needs a closer look: Turing machines are not covered". That is the sentence a student actually needs before signing.

The second surprise came from the planner. With a 36 ECTS limit abroad, it left Formal Languages without a match, because a 9 ECTS databases course used up the budget. That is not a bug. It is the real trade-off students face, and nobody shows it to them. Now the app explains why a course was left out and offers two fixes: raise the limit, or choose that course anyway.

## A tip that helped

The skill's backend references were the most useful resource. They explain that a database function that bypasses row level security belongs in a `private` schema that the Data API does not serve, with only a thin wrapper in `public`. That is how a coordinator opens a plan with a hashed token and nothing else, while every other row stays protected. My second tip: test your access rules on a real PostgreSQL. I ran every policy on PGlite (PostgreSQL compiled to WebAssembly) inside the unit tests, so a broken rule fails in seconds instead of in production.

## What I learned, and what I would do differently

- **Deterministic first, AI second.** The matching engine runs in the browser with no AI, so the app keeps working when the model is unavailable. That turned out to matter: my new AWS account started with every Bedrock quota set to zero, and AWS Support could not raise it (they referred me to the Sales team), so on the live app the AI extras are off. Countable still does everything else, because nothing depends on them. AI is used only where it adds the most: turning a messy syllabus into clean outcomes, and drafting the justification for the coordinator.
- **Plan for the free plan.** A backend nobody uses for seven days is paused, so a small scheduled health check keeps it awake through judging.
- **What I would do differently:** start with real syllabi from five partner universities and talk to an international office before building the coordinator view. The coordinator is the person who has to trust the evidence, and I designed that screen from the student's side.

## What it costs to run

- **AWS Amplify Basic plan:** $0 per month for hosting, the database and sign-in at this scale. My AWS bill for December 2026 is $0.00.
- **Amazon Bedrock, Nova Lite in eu-west-1:** $0.069 per million input tokens and $0.276 per million output tokens. One syllabus extraction uses roughly 2,500 input and 800 output tokens, so 1,000 extractions would cost about $0.40.
- **Abuse limit:** each signed-in user gets 60 AI requests a day, enforced in the database, so a public link cannot run up the bill.

If you are going on Erasmus, try it with your own syllabi before you sign. If you work in an international office or an ESN section, I would love to hear what your coordinators would need to trust it.

## Links

- Live app: https://countable.amplify.app
- Code (MIT licence): https://github.com/Ninjutzu24/Countable
- Demo video: https://youtu.be/1eaUNlWWNk4
- Agent Toolkit proof (aws-amplify skill installed and used, with build log): https://github.com/Ninjutzu24/Countable/tree/main/docs/agent-toolkit-proof
- Notebook: https://github.com/Ninjutzu24/Countable/blob/main/notebooks/countable_engine.ipynb
- Category: #social-good
