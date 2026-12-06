# Dooley World Governance Alignment Audit

**Audit date**: 2026-08-02

**Primary repository**: `speeddesigns/cvusd-calendars` (`main`)

**Authoritative read-only baseline repository**: `dooley-world` at audited commit
`6f518807ec96525f404db9179a0ce2b45dd9b595`

**Pinned governance**: CVUSD Project Constitution 1.1.0 adopting the complete
Dooley World Constitution 1.0.0

## Scope and Evidence Rules

This audit began from a clean CVUSD worktree. The attached `dooley-world`
worktree was clean and was inspected read-only. No GitHub, Google Cloud,
Firebase, IAM, billing, quota, monitoring, DNS, deployment, or Git remote state
was changed, and no commit was pushed.

Conclusions distinguish five evidence states:

- **Aligned**: verified from local files or a read-only command.
- **Partial**: part of the requirement is present, but a documented gap remains.
- **External unverified**: the repository names or expects a control, but
  authenticated external evidence was unavailable.
- **Missing**: no current evidence or implementation was found.
- **Approval pending**: the state exists or is proposed, but explicit owner
  approval required by governance is not recorded.

A workflow variable, project name, DNS record, or live response is evidence of
configuration; it is not proof of IAM scope, billing controls, or owner approval.

## Files Governing This Task

The filesystem instruction files loaded or deliberately activated for this task
are:

1. `AGENTS.md` in `cvusd-calendars` — primary repository instructions.
2. `../dooley-world/AGENTS.md` — authoritative platform-repository instructions,
   applied only while reading that repository.
3. `.agents/skills/speckit-constitution/SKILL.md` — constitution-only workflow.
4. `.agents/skills/speckit-specify/SKILL.md` — feature specification workflow.
5. `.agents/skills/speckit-plan/SKILL.md` — research and design workflow.
6. `.agents/skills/speckit-tasks/SKILL.md` — task-generation workflow.
7. `.agents/skills/speckit-analyze/SKILL.md` — read-only consistency analysis.
8. `.agents/skills/speckit-implement/SKILL.md` — repository-local implementation
   workflow, bounded by the required fresh-chat stop.

No nested `AGENTS.md`, Copilot instruction, `CLAUDE.md`, `GEMINI.md`, or
`.cursorrules` file was found in either repository. Codex system/developer and
the owner's task instructions also govern the session but are task messages,
not repository instruction files.

## Current Architecture and Runtime

CVUSD Calendar Atlas is a static, anonymous, read-only web application:

- React 19.2.6, React DOM 19.2.6, TypeScript 5.9.3, and Vite 8.0.13.
- npm with `package-lock.json` lockfile version 3; Node.js 24 or newer is declared.
- A deliberate Python 3 collector using `python-dateutil`; no scheduled job.
- One dated canonical JSON archive under `data/` and one byte-identical public
  mirror at `public/data/cvusd_events.json`.
- Firebase Hosting serves the Vite `dist/` directory. There is no backend,
  database, account system, API, worker, product authentication, visitor write,
  or cross-project data access.

The checked-in snapshot is 1,511,342 bytes and contains 1,052 normalized
occurrences, 26 publication calendars, 16 source calendars, and 18 official
organizations. It covers 2026-08-02 through 2027-08-02 inclusive and reports
zero source errors. Four organizations are explicitly recorded as lacking a
distinct discovered calendar; that is not represented as an absence of events.

## Data Flow and Trust Boundaries

```mermaid
flowchart LR
  A["Official CVUSD and program websites"] --> B["Deliberate local collector"]
  C["ParentSquare SmartSites APIs"] --> B
  D["Public Google ICS feeds"] --> B
  E["Verified PDF and webpage supplements"] --> B
  B --> F["Normalize, expand, de-duplicate, retain provenance"]
  F --> G["Dated canonical archive in data/"]
  F --> H["Byte-identical public mirror in public/data/"]
  H --> I["Vite static build"]
  I --> J["Project-specific Firebase Hosting"]
  J --> K["Anonymous browser fetch and local filtering"]
  L["GitHub Actions OIDC"] -. "approved deployment only" .-> J
```

Trust boundaries:

- Remote HTML, JSON, ICS, redirects, URLs, descriptions, locations, timezones,
  recurrence rules, and event counts are externally supplied input.
- The collector starts from a checked-in official-organization list, uses
  timeouts/retries, queries SmartSites monthly, and preserves source errors and
  provenance. It does not yet enforce strict host/redirect allowlists, response
  or field bounds, safe publication URLs, or atomic promotion after validation.
- The React viewer renders remote descriptions and locations as text and opens
  source links with `rel="noreferrer"`; the dataset/build tests do not yet reject
  an unsafe event or provenance URL scheme.
- The browser makes only a same-origin request for the public JSON artifact and
  sends no visitor data back to an application service.
- GitHub Actions requests a short-lived OIDC token, but the external WIF
  condition and service-account permissions are not proven by repository YAML.

## Authentication and Secret Posture

- Product authentication: none, by design.
- Operator authentication policy: CLI-first through `gh`, `gcloud`, and the
  repository-local Firebase CLI. Existing sessions must be checked before any
  account-owner action. Browser automation may not sign in.
- CI authentication: repository definition uses GitHub OIDC/WIF inputs rather
  than a Google key.
- Audit environment: `gh` and `gcloud` were not installed; the repository-local
  Firebase CLI was installed and reported no authorized account. No login was
  initiated because no external work was authorized.
- Secret scan: no tracked private-key, GitHub token, Google API key,
  service-account JSON, or client-secret signature was detected. `.env*`,
  `.firebase/`, PEM/private-key files, Python virtual environments, and local
  tool state are ignored.
- Missing external evidence: service-account key inventory, organization secret
  scanning, credential rotation/response ownership, and actual GitHub variables
  require authenticated read-only verification.

## Deployment, DNS, and Public Observation

Repository definitions:

- GitHub repository: `speeddesigns/cvusd-calendars`.
- Production branch: `main`.
- Firebase/Google Cloud project alias: `dooley-world-cvusd`.
- Hosting output: `dist`.
- Deployment workflow: `.github/workflows/deploy.yml`, using `contents: read`,
  `id-token: write`, a production environment, `npm ci`, `npm test`, Google auth
  with repository variables, and Hosting-only deploy.

Read-only public observation on 2026-08-02:

- `cvusd.dooley.world` resolved by CNAME to `dooley-world-cvusd.web.app`.
- Both HTTPS origins returned status 200.
- The root response included HSTS but did not expose CSP,
  `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, or
  `Permissions-Policy` in the audit. Direct `/index.html` requests received the
  repository-configured HTML headers, so the current `**/*.html` rule does not
  cover `/` as intended.
- DNS existence and successful HTTPS do not prove explicit parent-zone owner
  approval. Repository governance therefore keeps `cvusd.dooley.world`
  approval pending and grants this project no authority over `dooley.world`.

## Test and Operations Inventory

Current `npm test` runs the TypeScript check, production build, and Node tests.
The tests verify:

- a dated archive matches the public mirror;
- metadata counts, unique IDs, error counts, window bounds, provenance,
  all-day/timed shapes, and deterministic ordering;
- the static canonical shell, expected assets, and absence of obsolete framework
  remnants;
- source-pattern evidence for production filters and accessible modal focus behavior.

Missing or incomplete coverage:

- strict dataset schema, URL scheme/host safety, bounds, malformed recurrence and
  timezone cases, and fail-closed promotion;
- real browser filter, pagination, empty/error, link, and modal integration tests;
- automated WCAG 2.2 AA checks plus keyboard, focus, zoom, contrast, and reduced
  motion release checks;
- Firebase Hosting emulator tests for root/assets/data/404, content types, cache,
  and security headers;
- dependency/secret/workflow policy checks and post-deployment synthetic checks;
- authenticated production control verification.

`KNOWLEDGE.md` is the dataset refresh runbook. This alignment adds local
deployment and incident guidance in `docs/deployment.md`. Material collector,
Hosting-header, accessibility, browser-integration, and CI hardening remains in
tasks T015-T023 for the required fresh chat.

## Gap Matrix

| Category | Current evidence | Dooley World baseline | Status | Required action | Approval boundary |
| --- | --- | --- | --- | --- | --- |
| Architecture | Static viewer and collector are isolated locally; cloud failure boundary is not authenticated. | Each substantial app owns deployment, security, data, billing, quota, and failure boundaries. | Partial / external unverified | Preserve static design; verify project ownership and isolation. | Local docs now; cloud verification requires owner-approved access. |
| Runtime | React/Vite/npm static Hosting; no backend/database/auth. | Choose the smallest managed architecture from verified needs. | Aligned | Preserve framework, package manager, data model, and runtime. | Repository-local. |
| Data flows | Public sources → collector → archive/mirror → static build → browser; provenance retained. | Identify trust boundaries and preserve reproducible source-linked data. | Partial | Add fail-closed validation and atomic promotion in fresh chat. | Repository-local behavior change after instructions reload. |
| Externally supplied inputs | Official start list, HTTPS discovery candidates, timeouts/retries, monthly API windows; no strict redirect/host/size/field bounds. | Validate external input proportionately and cover it with security tests. | Partial | T016-T018 add allowlists, bounds, safe URLs, schema/temporal checks, errors, and atomic promotion. | Fresh-chat repository-local work. |
| Authentication | No product auth; workflow uses OIDC inputs; CLI policy was not previously local. | CLI-first human auth; existing sessions first; no browser sign-in or credential shortcuts; keyless CI. | Partial, locally addressed | Follow `docs/deployment.md`; verify sessions/resources only when approved. | Local docs now; external session/resource checks later. |
| Secrets | No tracked credential signature; relevant local files ignored; external key inventory unknown. | No secret in client code, source, logs, URLs, or public artifacts. | Aligned locally / external unverified | Verify service-account keys and repository settings; document incident ownership. | Owner-approved read-only external audit. |
| Deployment | Dedicated `main` workflow, production environment, npm tests, OIDC permission, project-specific ID. WIF/SA/branch/environment controls unverified. | Dedicated pipeline, repository/branch-restricted WIF, least privilege, no routine Owner. | Partial / external unverified | Verify or create project-specific WIF/SA and GitHub protections; harden CI revisions in fresh chat. | Repo CI after reload; all external mutations require approval. |
| DNS | Live CNAME and HTTPS; no recorded owner approval. | Central DNS provisioning; application gets no parent-zone authority. | Approval pending | Central owner confirms/records subdomain and retains rollback authority. | Explicit external approval required. |
| Google Cloud resources | Repository names `dooley-world-cvusd`; project/site/APIs/ownership not authenticated. | Independent Google Cloud project and application-specific resources. | External unverified | Verify project number, site, enabled APIs, ownership, and cross-project isolation. | Owner-approved read-only audit; mutation separately approved. |
| Billing controls | No repository evidence of billing linkage, budgets, recipients, or enforceable controls. | Billed projects define budgets and enforceable controls where supported. | Missing / external unverified | Define thresholds/recipients, verify plan and supported controls; document residual risk. | External approval required. |
| Quotas and scaling | Asset/data cache rules exist. Hosting storage/transfer quotas and release retention are undocumented; static Hosting has no app-instance scaling knob. | Define quotas and runtime scaling limits before public operation. | Missing / partly not applicable | Verify supported Hosting quotas/usage, retain cache controls, set review/incident thresholds, record instance scaling as not applicable. | Local docs now; quota/plan changes require approval. |
| Monitoring and diagnostics | Viewer distinguishes dataset load failure; no verified logs, alerts, uptime checks, or incident signals. | Operational features expose signals for user-visible failures. | Partial / external unverified | Propose Hosting logs/metrics, uptime/data checks, deploy alerts, transfer alerts, and owners. | Local runbook now; external logging/alert changes require approval. |
| Tests | Useful build/dataset/static checks; no executed browser a11y, security-header, or negative-input suite. | Functional, accessibility, security, and integration checks proportional to risk. | Partial | Implement T016-T022 after fresh-chat instruction audit. | Fresh-chat repository-local work. |
| Operational documentation | Dataset refresh knowledge existed; setup/auth/deploy/rollback/incident/cost/DNS runbook was missing. | Setup, verification, rollback, cost, monitoring, and recovery must be reproducible. | Aligned by this bootstrap, external values unverified | Maintain `README.md`, `KNOWLEDGE.md`, this audit, and `docs/deployment.md`; fill only verified values. | Repository-local now; external facts require approval. |

## Exact Baseline Conflicts Requiring Fresh-Chat Implementation

No current checked-in event uses an unsafe scheme, and the existing application
still passes its documented invariants. However, three control gaps conflict
with baseline obligations and must not be silently represented as aligned:

1. The root document does not receive the intended browser security headers;
   this conflicts with the requirement for appropriate public browser controls.
2. The collector can follow and publish insufficiently bounded remote input and
   can replace outputs without a fail-closed validation/promotion stage; this
   conflicts with external-input validation and the rule that an invalid refresh
   must not replace the last validated dataset.
3. Source-pattern tests do not establish WCAG 2.2 AA, full keyboard/browser
   behavior, or security/integration delivery gates; this conflicts with the
   required proportionate verification.

Tasks T016-T022 specify these repository-local fixes. They are intentionally not
implemented in this chat because the final `AGENTS.md` bootstrap must be loaded
by a fresh task before material implementation continues.

## Proposed External Changes Awaiting Approval

| Proposal | Desired boundary | Verification after approval | Rollback/recovery |
| --- | --- | --- | --- |
| GitHub ruleset and production environment | Protect `main`, require PR/status checks, block force push/deletion, restrict production deployment with an owner-approved emergency path. | Inspect ruleset/environment and test an unapproved deployment path. | Disable the exact new rule/environment control or use the documented administrator bypass during an outage. |
| CVUSD Google Cloud/Firebase inventory | Confirm `dooley-world-cvusd` is independent, owns only its Hosting site, uses required APIs, and has no hub access. | Read project/site/API/IAM inventory with `gcloud` and Firebase CLI. | No mutation during inventory; reverse only separately approved setup changes. |
| Deployment service account | Create or verify a CVUSD-only deployer with no key, Owner, or Editor role. | Audit project IAM, service-account IAM, and user-managed keys. | Remove excess bindings; disable the deploy workflow while correcting access. |
| WIF pool/provider | Exact GitHub issuer, attribute mapping, and condition for `speeddesigns/cvusd-calendars` plus `refs/heads/main`; bind only that principal to the deployer. | Describe provider/pool and verify non-`main` and wrong-repository tokens cannot impersonate. | Disable provider or remove the service-account binding. |
| Least-privilege deployment roles | Grant only Firebase Hosting deployment permissions and any currently required read-only ancillary role; never project Owner. | Compare actual roles with the documented deployment operation and audit logs. | Remove unnecessary role bindings. |
| Billing, budgets, and quotas | Confirm plan/billing link; add owner-approved alert thresholds/recipients; document supported Hosting storage/transfer limits and lack of an instance-scaling knob. | Inspect billing association, budgets, recipients, Hosting usage, and quota pages/APIs. | Remove or revise alerts/quotas that cause operational harm; retain incident notification. |
| Logging, monitoring, and failure signals | Hosting request logs/metrics where justified, release/deploy failure alerts, uptime checks for `/` and the dataset, and cost-aware retention. | Trigger controlled checks and confirm alert routing without exposing visitor data. | Disable noisy/costly signals and retain minimal public smoke checks. |
| Central DNS approval | Parent-zone owner records approval and manages only the required Firebase domain records; CVUSD receives no zone IAM or delegation. | Verify DNS, certificate, HTTPS, and written approval; audit absence of project zone authority. | Central owner removes/reverts the record; `web.app` remains the isolated fallback. |
| First approved production release and hub link | Deploy only after controls and repository gates pass; add the hub directory link separately in the read-only repository's own approved task. | Verify workflow identity, release, root/data headers and hashes, user flows, diagnostics, and hub isolation. | Roll back Hosting to the last known-good release, revert through Git, and remove/revert the hub link in its own repository. |

No proposal above is authorization to run a login or mutation command.
