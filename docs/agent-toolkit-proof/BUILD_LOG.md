# Build log

How CreditBridge was built, and where the aws-amplify skill was used. Fill in the dates and
replace the bracketed notes with what actually happened in your sessions.

| Date | Step | Tool | Evidence |
| --- | --- | --- | --- |
| 2026-12-12 | Researched the problem (ESN recognition surveys), designed the app, wrote the matching engine, migrations with RLS, the Next.js pages and tests | Claude, reading the aws-amplify skill's references (Gen 3 backend, migrations, SDK, Bedrock integration) | git history |
| [date] | Installed the skill with `aws agent-toolkit add-skill --skill-name aws-amplify` | AWS CLI | 01-install-skill.png, 02-skill-loaded.png |
| [date] | Local backend: `local init --type fullstack`, `local run`, migrations applied, `local db lint`, backend checks | [your agent] + aws-amplify skill | 03, 04 |
| [date] | Deployed to preview | [your agent] + aws-amplify skill | 05 |
| [date] | Connected the Bedrock integration | [your agent] + aws-amplify skill | 06 |
| [date] | Deployed to production | [your agent] + aws-amplify skill | 07 |

## What the skill changed

[Write two or three things the skill told your agent that you would otherwise have got
wrong. Examples from building this app: owner columns are `text` with `default auth.uid()`;
a function that bypasses RLS belongs in a `private` schema the Data API does not serve;
the Bedrock provider needs `fromNodeProviderChain()` and the inference-profile id; the free
plan pauses an idle backend after 7 days.]
