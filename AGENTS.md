# CVUSD Calendar Atlas project instructions

This repository is the independent Dooley World application expected at
`cvusd.dooley.world`. The custom subdomain remains approval pending until this
repository records explicit owner approval, even when DNS or Hosting is already
live.

## Required reading

Before changing this repository, read these local files in order:

1. `.specify/memory/constitution.md`
2. `docs/platform-direction.md`
3. `.specify/feature.json` and the active feature specification, plan, and tasks
   it names
4. `README.md`
5. `docs/governance-alignment.md`
6. `docs/deployment.md`
7. `KNOWLEDGE.md` before any calendar source, collection, dataset, coverage, or
   temporal change

The local constitution contains the complete adopted Dooley World Constitution
1.0.0 as a verbatim, non-waivable baseline and separately versions stricter
CVUSD additions. Local specifications, plans, tasks, documentation, and
instructions may add protection but must not weaken or reinterpret the baseline.

## Repository and project boundaries

- `cvusd-calendars` is the primary repository and the only repository writable
  from this project task.
- An attached `dooley-world` repository is an authoritative read-only reference.
  Never modify it as part of a CVUSD task.
- Preserve all existing and unrelated worktree changes. Inspect `git status`
  before editing and again before handoff.
- Preserve the existing React/Vite/npm static viewer, Python collector, event
  data model, public anonymity, package manager, and runtime unless an approved
  specification proves a change necessary.
- Keep the application static and read-only. A backend, database, account
  system, scheduled worker, product authentication, or cross-project data access
  requires a new specification and constitution review.
- The GitHub repository, Google Cloud/Firebase project, Hosting site, deployment
  identity, WIF trust, IAM, billing, quotas, monitoring, DNS coordination,
  deployment, and failure boundary must remain CVUSD-specific. Never copy the
  hub's production identifiers or give this project authority over the parent
  `dooley.world` DNS zone.

## Specification workflow

Use Spec Kit in order for material work:

1. specify;
2. clarify if needed;
3. plan;
4. tasks;
5. analyze;
6. implement.

Run a constitution check during planning, analysis, review, and release. Stop
and obtain owner review if implementation would materially change the approved
specification or plan. If existing behavior conflicts with the constitution,
report the exact conflict instead of silently changing behavior.

## Authentication and external-state policy

- Initiate, inspect, and reuse GitHub, Google Cloud, and Firebase authentication
  only through `gh`, `gcloud`, and the repository-local Firebase CLI.
- Check existing sessions before requesting owner action:
  `gh auth status`, `gcloud auth list --filter="status:ACTIVE"`, and
  `.\node_modules\.bin\firebase.cmd login:list` on Windows.
- If a required CLI or session is absent, report that fact. Only when an
  explicitly approved external task requires login may the account owner
  complete the official CLI-started OAuth/device handoff.
- Browser automation must never perform sign-in. Never request, enter, store, or
  relay a password, authorization code, personal access token, service-account
  key, or other long-lived credential as a shortcut.
- CI authentication must remain non-interactive and keyless through GitHub OIDC
  and repository-and-production-branch-restricted Workload Identity Federation.
- Do not create or modify GitHub settings, Google Cloud/Firebase resources, IAM,
  billing, quotas, monitoring, DNS, production deployments, hub content, or
  other external state until the audit and exact proposal have been presented
  and the owner explicitly approves the target action.
- Do not commit or push unless the owner explicitly authorizes it.

## Calendar collection and dataset invariants

- Treat `scripts/build_dataset.py` as the source of truth for discovery,
  normalization, supplements, recurrence expansion, provenance, and
  de-duplication.
- Keep the dated archive under `data/` and the UI mirror at
  `public/data/cvusd_events.json` byte-identical. The builder writes both by
  default.
- Preserve collection-window semantics: `--end` is inclusive, while all-day
  event `end` fields are exclusive.
- Query ParentSquare SmartSites APIs in month-sized intervals. Larger ranges
  have returned HTTP 500 responses.
- Do not combine a Google ICS feed with the matching SmartSites feed when the
  Google calendar is marked `covered_by_organization_smartsites_api`; that
  reintroduces recurrence duplicates.
- Keep `source_calendar` and `published_via` on every event. Retain unavailable
  sources, collection errors, and uncertainty instead of silently dropping them.
- Treat remote HTML, JSON, ICS, redirects, links, descriptions, locations,
  recurrence rules, and temporal fields as untrusted input. A refresh must pass
  the validation and promotion gates documented in `KNOWLEDGE.md` and the active
  feature before it can replace the last validated dataset.
- If a source, workaround, coverage gap, validation rule, or refresh procedure
  changes, update `KNOWLEDGE.md` in the same change.

## Verification and deployment handoff

- Use Node.js 24 or newer and the checked-in npm lockfile.
- After application, dataset, test, CI, Hosting, or deployment-definition
  changes, run the `KNOWLEDGE.md` dataset checks, `npm test`, and a distinct
  `npm run build`.
- Run `git diff --check`, confirm no secret or hub production identifier was
  introduced, and verify that unrelated files and the attached repository are
  unchanged.
- Apply functional, security, WCAG 2.2 AA accessibility, and integration checks
  proportionate to the change. Source-pattern assertions alone do not establish
  browser accessibility or security.
- For an approved deployment, follow `docs/deployment.md`: verify the protected
  production ref, project-specific identity and least privilege, WIF condition,
  budgets/quotas/monitoring, explicit DNS approval, rollback readiness, workflow
  result, public root/index/data responses and headers, deployed dataset hash,
  user-visible diagnostics, and hub isolation.
- Never represent an externally unverified control as complete. Record the
  evidence, owner, approval state, and remaining action.

When this file is created or materially changed, finish only the governance
bootstrap and verification already in progress, then stop. Start a fresh Codex
chat before continuing material implementation so the new instructions are
actually loaded.
