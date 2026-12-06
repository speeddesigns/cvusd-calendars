# Research: Dooley World Governance Alignment

## Decision 1: Pin the platform baseline verbatim and version local additions separately

**Decision**: Store the complete Dooley World Constitution 1.0.0 text unchanged
inside the local constitution, then append CVUSD-specific data, authentication,
production-boundary, and quality requirements. Record local project version
1.1.0 separately from platform baseline 1.0.0.

**Rationale**: A paraphrase can silently omit or weaken a platform requirement.
A verbatim copy is locally usable without a sibling checkout and can be compared
mechanically with the authoritative source. The audited authoritative source was
commit `6f518807ec96525f404db9179a0ce2b45dd9b595` in the clean `dooley-world`
worktree; the local platform-direction copy already matched SHA-256
`C753E7E59ECDFC85AB2B0C4D3641CAB5A1C0D9A75BD80ECF19688A330ECFBE8C`.

**Alternatives considered**:

- Reference the sibling constitution: rejected because future local/cloud tasks
  may not have the secondary repository.
- Keep the prior paraphrase: rejected because it was substantively aligned but
  did not satisfy the complete-copy bootstrap rule.
- Replace project rules with only the platform text: rejected because the
  calendar's reproducibility and temporal constraints are stricter and necessary.

## Decision 2: Preserve the existing static architecture

**Decision**: Retain React 19, Vite 8, npm with lockfile v3, Node.js 24+, the
deliberate Python collector, checked-in JSON archive/mirror, and static Firebase
Hosting runtime. Do not add product authentication, a backend, database, worker,
or shared hub dependency.

**Rationale**: The public viewer fetches one generated JSON artifact and filters
locally. The current 1,052-event, 1.51 MB dataset does not justify persistent
infrastructure, and the baseline requires the smallest practical architecture.

**Alternatives considered**:

- Share the hub runtime or cloud project: rejected because it weakens deployment,
  billing, quota, and failure isolation.
- Add a database or refresh service: rejected because no approved user need
  requires it.
- Migrate framework or package manager: rejected because governance alignment
  does not require a product migration.

## Decision 3: Treat repository evidence and external facts separately

**Decision**: Classify production controls as locally verified, publicly
observed, repository-defined but externally unverified, missing, or awaiting
owner approval. Do not claim that a workflow variable proves an IAM resource or
that a live DNS record proves parent-zone approval.

**Rationale**: The repository defines Firebase project `dooley-world-cvusd`, a
`main` production workflow, OIDC permission, and variables for a WIF provider and
service account. This environment has no `gh` or `gcloud` executable, and the
repository-local Firebase CLI reports no authorized account, so IAM, provider
conditions, branch protection, environment protection, billing, quotas, and
monitoring cannot be authenticated and verified.

**Alternatives considered**:

- Infer cloud state from YAML: rejected because configuration can be stale or
  point at resources with broader permissions.
- Request credentials immediately: rejected because no external mutation is
  authorized and the CLI-first policy requires existing-session checks before
  owner action.

## Decision 4: Keep the subdomain approval unresolved

**Decision**: Record `cvusd.dooley.world` as the expected subdomain and as
awaiting explicit owner approval in repository governance. Preserve existing
user-visible canonical metadata during this no-behavior-change feature.

**Rationale**: On 2026-08-02, public DNS resolves the name by CNAME to
`dooley-world-cvusd.web.app`, and both HTTPS endpoints return 200. No local file
records explicit approval from the parent-zone owner. Live configuration is
evidence of operation, not evidence of the required approval decision.

**Alternatives considered**:

- Treat DNS existence as approval: rejected because it bypasses the stated
  governance condition.
- Remove or change the public canonical address now: rejected because that is a
  user-visible and external coordination change outside this bootstrap.

## Decision 5: Use CLI-first operator authentication and keyless CI

**Decision**: Document `gh auth status`, `gcloud auth list`, and the
repository-local Firebase CLI's `login:list` before any login. A later approved
interactive login must start from the matching CLI and pause for owner-controlled
OAuth/device approval. CI uses GitHub OIDC through repository-and-`main`-restricted
Workload Identity Federation and a project-specific least-privilege service account.

**Rationale**: Stored personal access tokens and service-account keys create
long-lived credential risk. CLI session reuse avoids unnecessary prompts, while
OIDC/WIF gives CI short-lived credentials.

**Alternatives considered**:

- Browser automation for sign-in: rejected because automation must not handle
  account credentials or authorization codes.
- GitHub or Google service-account secrets: rejected because long-lived
  credentials violate the adopted baseline.
- Copy the hub's production identifiers: rejected because each application must
  retain an independent trust and failure boundary.

## Decision 6: Keep external changes behind an approval gate

**Decision**: Document but do not create or modify the GitHub repository or
settings, Google Cloud/Firebase resources, service account, IAM, WIF provider,
billing, quotas, monitoring, DNS, hosting configuration, production deployment,
or hub link. Do not push a commit.

**Rationale**: The owner explicitly authorized only non-destructive repository-
local alignment before reviewing the audit and proposals.

**Alternatives considered**:

- Complete cloud setup opportunistically: rejected because it exceeds authority
  and could create cost or security impact.
- Leave external work implicit: rejected because an actionable boundary plan is
  required for owner review.

## Decision 7: Strengthen release evidence without changing current behavior

**Decision**: Preserve the existing test/build command as the bootstrap gate and
document future proportionate checks for remote input validation, browser
behavior, WCAG 2.2 AA, security headers, deployment integration, and production
smoke/rollback. Implement any material application or deployment hardening only
in the fresh chat after the instruction bootstrap is reloaded.

**Rationale**: Current tests verify archive/mirror identity, event counts,
unique IDs, window bounds, provenance, temporal shapes, sort order, the static
canonical shell, absence of obsolete framework remnants, and modal source-code
patterns. They do not execute a browser accessibility audit, validate every
remote field before dataset publication, or assert live response headers. The
live root response currently includes HSTS but no observed CSP,
`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, or
`Permissions-Policy`, despite HTML-targeted rules in `firebase.json`. Direct
`/index.html` requests receive the configured HTML headers, showing that the
current `**/*.html` rule does not protect the root document path `/`.

**Alternatives considered**:

- Modify viewer or collector behavior in the bootstrap chat: rejected because
  the root instruction change requires a fresh task before material implementation.
- Claim current source-pattern tests prove accessibility: rejected because
  static text matching is not equivalent to keyboard, screen-reader, contrast,
  zoom, or browser integration testing.

## Audit Evidence Summary

- Initial `git status --short --branch`: clean `main` tracking `origin/main`.
- Primary remote: `https://github.com/speeddesigns/cvusd-calendars.git`.
- Secondary attached repository was inspected read-only and remains outside all
  planned file changes.
- No tracked private-key, GitHub token, Google API key, service-account JSON, or
  client-secret signature was detected by the repository scan.
- `.firebaserc` selects project `dooley-world-cvusd`; `firebase.json` serves
  `dist`; `.github/workflows/deploy.yml` deploys `main` using OIDC and repository
  variables for WIF/service-account identifiers.
- `gh` and `gcloud` were not installed in the audit environment. The local
  Firebase CLI was installed and signed out. No login was initiated. The shell's
  Node.js was 23.6.1, below the repository's declared Node.js 24 requirement, so
  final verification must use the bundled Node.js 24 workspace runtime.
- `KNOWLEDGE.md` contains a stale `cd web` instruction even though the Vite app
  now runs from the repository root; the operational documentation change must
  correct it without changing collection behavior.
- Public DNS and HTTPS observations are time-stamped audit evidence, not
  authorization to change DNS or production.

## Unresolved External Facts

The next approved external audit must verify all of the following rather than
infer them from repository names:

1. GitHub repository ownership, default branch, production environment controls,
   branch/ruleset protection, Actions variables, and workflow permissions.
2. Google Cloud project ownership, project number, Firebase Hosting site, enabled
   APIs, and absence of cross-project privilege.
3. Deployment service-account identity, project roles, absence of routine Owner,
   and absence of user-managed keys.
4. WIF pool/provider issuer, attribute mapping, exact repository and `main`
   condition, and service-account impersonation binding.
5. Billing account linkage, budget alerts, notification recipients, enforceable
   controls where supported, Firebase Hosting/storage/egress quotas, and any
   applicable rate or usage limits.
6. Logging retention, alerting, availability or synthetic checks, incident
   ownership, and user-visible diagnostics.
7. Parent-zone approval for `cvusd.dooley.world`, central DNS ownership, and the
   process for creating, changing, or removing the record without granting zone
   authority to this project.
