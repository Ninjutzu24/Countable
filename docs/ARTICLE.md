<!--
Draft of the Builder Center article (500+ words required). Replace every [bracketed note]
with your own words and facts. Judges read many of these: your real Erasmus story is what
will make this one stand out, so tell it plainly and specifically. Do not keep any claim
that is not true for you.
-->

# CreditBridge: know whether your Erasmus courses will count, before you sign

**Category:** #social-good · **Live app:** https://creditbridge.amplify.app · **Code:** https://github.com/Ninjutzu24/Creditbridge · **Video:** [YouTube URL]

<!-- The terms require the article to include: (a) overview, why it matters, the problem; (b) an "aha" moment;
(c) a tip or resource; (d) what you learned and would do differently; (e) running cost; (f) the category;
(g) links to the live app, the repo and the video. The links line above and the last section cover (f) and (g). -->

## The problem

[Your story, 3 to 5 sentences. For example: In February 2026 I left Timișoara for an Erasmus+ semester at the University of Salerno. To sign my Learning Agreement I had to match each course I would take in Italy with a course from my home plan at Politehnica. What did you actually do? How long did it take, which course was hard to match, what did you or a friend risk losing? Only what really happened.]

My experience is not unusual. When the Erasmus Student Network surveyed almost 9,000 exchange students, about one in five had to retake courses or exams after coming home, because their credits from abroad were not fully recognised. ESN's PRIME research found that only two in three students with a valid Learning Agreement got full recognition. A lost course can cost a semester, a year of fees or a scholarship.

The cause is simple: the Learning Agreement is filled in from course titles, under a deadline, and checked by a coordinator who has not read the host syllabus. "Compilers" in Italy can cover finite automata and grammars and skip Turing machines entirely. Nobody notices until the transcript comes home.

## What I built

CreditBridge reads the syllabi from both universities, in their own languages, and lines up their learning outcomes. For each home course it shows the "outcome bridge": every learning outcome linked to the host outcome that covers it, or marked as missing, with a verdict and plain reasons. A planner picks the combination of host courses that recognises the most home credits within your ECTS limit, and tells you what it had to leave out. When the plan is ready, it drafts Tables A and B of the Online Learning Agreement with an evidence appendix, and gives you a private link where your coordinator approves each match or asks for changes, without creating an account.

It runs on AWS Amplify Gen 3: Next.js hosting, a managed PostgreSQL backend with sign-in and row level security, and Amazon Bedrock through Amplify's integration. I built it with [your agent] and the aws-amplify skill from the Agent Toolkit for AWS, which set up the backend, applied the migrations and handled every deployment.

## The "aha" moment

The first version of the engine was too kind. It told me Formal Languages and Automata was fully covered by an Italian compilers course, because both mention automata. That is exactly the mistake a tired student makes with course titles. The fix was to stop comparing courses and compare learning outcomes one by one, with finer concepts: regular languages, context-free grammars and Turing machines became separate ideas. The verdict changed to "needs a closer look: Turing machines are not covered", which is the sentence a student actually needs before signing.

The second surprise came from the optimiser. With a 36 ECTS limit abroad, it left Formal Languages unmatched, because the 9 ECTS databases course used the budget. That is not a bug: it is the real trade-off students face, and nobody shows it to them. Now the app says why a course was left out and offers the fix: raise the limit to 42 ECTS, or choose that course anyway.

## A tip that helped

[Pick one that is true for you.] The skill's backend references were the most useful resource. They explain that a function bypassing row level security belongs in a `private` schema that the Data API does not serve, with only a thin wrapper in `public`. That is how coordinators open a plan with a hashed token and nothing else. I also tested every policy on a real PostgreSQL in WebAssembly (PGlite) inside the unit tests, so I could check access rules in seconds.

## What I learned, and what I would do differently

- Deterministic first, AI second. The matching engine runs in the browser with no AI, so the app works even if Bedrock is slow or the backend is paused. AI is used where it adds most: turning a messy syllabus in any language into clean outcomes, and drafting the coordinator's justification.
- On the free plan, a backend unused for seven days is paused. A small scheduled health check keeps it awake through judging.
- [What you would do differently, for example: start from real syllabi of five partner universities, or talk to an international office before building the coordinator view.]

## What it costs to run

- AWS Amplify Basic plan: $0 per month, covering hosting, the database and sign-in at this scale.
- Amazon Bedrock: [model] at [price per 1,000 input and output tokens from the Bedrock pricing page]. One outcome extraction uses about [n] tokens, so 1,000 extractions cost about $[x]. During development and testing I spent $[actual amount from AWS Billing].
- Each signed-in user is limited to 60 AI requests a day, so a public link cannot run up the bill.

[Closing line: who should try it, and what you want to happen next, for example sharing it with your university's international office or ESN section.]

## Links

- Live app: https://creditbridge.amplify.app
- Code (MIT licence): https://github.com/Ninjutzu24/Creditbridge
- Demo video: [YouTube URL]
- Category: #social-good
