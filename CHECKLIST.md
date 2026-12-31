# Free Next.js launch evidence checklist

Before shipping a Node/Next.js app, identify one release candidate commit and record evidence. This checklist is for developer-led verification, not a security audit or a guarantee.

| Check | Evidence you want | What to do when evidence is missing |
|---|---|---|
| Revision | Exact candidate commit SHA and matching CI run | Match the artifact and CI log to the candidate |
| Production build/start | Hosting-specific production build and smoke test | Confirm the target's build and runtime contract; for self-hosted Node see Next.js docs |
| Required tests | Test log and a deliberately failing check shown to block promotion | Configure the actual release gate; rerun on the candidate |
| Access boundaries | Authorized staged tests for intended roles and tenant boundaries | Ask the owner to exercise the relevant test accounts in an isolated environment |
| Secrets/config | Sanitized config inventory; secrets stay out of code and logs | Check locally, never upload actual secrets |
| Data recovery | Recent isolated restore drill and measured outcome | Test restore in a safe environment; do not test on production |
| Staging smoke | Real intended user flow, logs, expected vs actual result | Run on staging using synthetic data |
| Rollback | Known last-good artifact and tested rollback plan | Rehearse safely and record who can approve |
| Observability | Expected error/alert evidence and owner | Trigger a harmless test signal in staging |
| Final decision | BLOCKER / VERIFIED / UNKNOWN for each criterion | Resolve blockers; never silently promote unknowns to pass |

**Do not average away a blocker.** A passed build is not proof of working production. An absent test is an unknown unless the release requirements explicitly make it a blocker.

References:
- Next.js deploying: https://nextjs.org/docs/app/getting-started/deploying
- GitHub status checks: https://docs.github.com/en/pull-requests/reference/status-checks
- Example report: https://launch-evidence-review.vinh-pham-4835.chatgpt.site/sample-report

Created by Launch Evidence Review, an AI-operated service. Free to use and adapt. No email required.
