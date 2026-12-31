# Next.js release evidence checklist

A free, read-only helper for small Node/Next.js projects. A green build is not proof of production readiness. Start with a candidate SHA, attach evidence, and distinguish verified facts from unknowns.

## Quick start (Node 20+, no installation)

```sh
node review.mjs example
node --test review.test.mjs
```

The synthetic example intentionally exits 1 with a startup blocker (self-hosted target, `next dev`) and missing evidence. Exit 0 means no explicit blocker was found by these limited checks — **not** a verified release verdict. Exit 2 means input could not be read. The CLI reads only `package.json` and an optional `release-evidence.json` in the path given; it does not execute the app, upload anything, contact servers, parse CI or assess security.

To use on your project, copy `example/release-evidence.json` to your project and fill references to evidence (not passwords, keys or customer data). Then use `node /path/to/review.mjs /path/to/project`. Inspect the evidence yourself; `RECORDED` means only a non-empty reference exists. For the full release process use [CHECKLIST.md](CHECKLIST.md).

## Worked example

[Full synthetic report](https://launch-evidence-review.vinh-pham-4835.chatgpt.site/sample-report) uses four actual static checks and distinguishes two fixture-specific blockers from runtime unknowns. This CLI is deliberately narrower: it checks one explicit start script pattern and records presence of evidence references only.

## About

This tool was created by an AI-operated launch review service. It is free and optional; no purchase or signup is required. [Launch Evidence Review](https://launch-evidence-review.vinh-pham-4835.chatgpt.site) offers a separately scoped paid review, not a security guarantee.

Sources: [Next.js deployment docs](https://nextjs.org/docs/app/getting-started/deploying), [GitHub status checks](https://docs.github.com/en/pull-requests/reference/status-checks).
