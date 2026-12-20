# Build log

How Countable was built, and where the aws-amplify skill was used. The agent was Claude Code
(Opus 5.5) on Windows, with the aws-amplify skill (v3) installed through the AWS Agent Toolkit.

| Date | Step | Tool | Evidence |
| --- | --- | --- | --- |
| 2026-12-12 | Researched the problem (ESN recognition surveys), designed the app, wrote the matching engine, migrations with RLS, the Next.js pages and tests | Claude, reading the aws-amplify skill's references (Gen 3 backend, migrations, SDK, Bedrock integration) | git history |
| 2026-12-12 | Installed the skill with `aws agent-toolkit add-skill --skill-name aws-amplify` (aws-amplify v3 for Claude Code) | AWS CLI 2.43.7 | 01-install-skill.png, 02-skill-loaded.png |
| 2026-12-12 | Local backend: `local init --type fullstack` (kept the existing config and migrations), `local run`, 3 migrations applied, `local db lint` clean, 14 of 14 backend checks passed | Claude Code + aws-amplify skill | 03-skill-used.png, 04-local-backend-checks.png |
| 2026-12-12 | Deployed to preview in eu-west-1 (the skill's region check found Amplify Gen 3 is not offered in eu-central-1); backend READY, 14 of 14 checks passed against preview | Claude Code + aws-amplify skill | 05-deploy-preview.png |
| 2026-12-12 to now | Bedrock: in eu-west-1 the account's daily token quotas for every model were provisioned at 0 (Service Quotas shows 0 against defaults such as 5.76B tokens/day for Nova Lite), and a test in us-east-1, where the quotas show defaults, returns the same ThrottlingException, so the block is account-wide. Opened an AWS Support case; the app runs with AI off until the quota is fixed, because matching never depends on the model | AWS console, Support | 06-bedrock.png (to add) |
| 2026-12-20 | Deployed to production from the Amplify Gen 3 console (zip of the repo at commit 51a12e7, source build with the same amplify.jsonc); migrations applied, /api/health reports database ok. Live at https://creditbridge.amplify.app | Amplify Gen 3 console | 07-deploy-production.png |
| 2026-12-20 | Renamed the project from CreditBridge to Countable. Created a new Amplify Gen 3 app `countable` from the console (zip upload, database and authentication added from amplify.jsonc), migrations applied, /api/health reports database ok. Live at https://countable.amplify.app; the old `creditbridge` app is retired | Amplify Gen 3 console | 08-deploy-countable.png |

## What the skill changed

- **Region.** The first deploy targeted eu-central-1. Following the skill, the agent checked availability, found Amplify Gen 3 is not offered there, and asked which EU region to use instead of failing halfway (eu-west-1, Ireland).
- **Keeping my work.** The skill's local setup reference says `local init` keeps an existing `amplify.jsonc` and migrations unless `--force` is passed, so the agent initialised the backend without overwriting the hand-written RLS migrations.
- **Access rules.** The skill's backend references shaped the schema: owner columns are `text` with `default auth.uid()`, every table has RLS, and the token-checked review functions that bypass RLS live in a `private` schema the Data API does not serve, with thin wrappers in `public`.
- **Staying live.** The skill notes that the free plan pauses a backend unused for 7 days, which is why the repo has a keep-alive workflow for the judging weeks.

[Add one or two things in your own words: what surprised you while working with the agent.]
