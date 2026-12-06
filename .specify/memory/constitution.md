<!--
Local Sync Impact Report
- Project version change: 1.0.0 -> 1.1.0
- Adopted baseline: Dooley World Constitution 1.0.0 (verbatim copy)
- Modified principles:
  - Baseline principles I-V are now preserved as an unmodified local copy.
  - CVUSD principles VI-VII remain additive and project-specific.
- Added sections:
  - CVUSD Calendar Atlas Project Additions
  - Project Operating Requirements
  - Local Governance
- Removed sections: none; prior paraphrases of baseline requirements were replaced
  by the complete authoritative text.
- Follow-up TODOs: none
-->

# CVUSD Calendar Atlas Constitution

The complete adopted Dooley World Constitution follows verbatim. The CVUSD
Calendar Atlas additions after it are stricter project requirements and do not
replace, reinterpret, or waive any part of the platform baseline.

<!-- BEGIN VERBATIM DOOLEY WORLD CONSTITUTION 1.0.0 -->

<!--
Sync Impact Report
- Version change: template -> 1.0.0
- Modified principles: none; initial ratification
- Added principles:
  - I. Stable Hub, Independent Applications
  - II. Central Identity, Local Authority
  - III. Least Privilege and Protected Boundaries
  - IV. Managed Simplicity and Cost Control
  - V. Accessible, Testable Delivery
- Added sections:
  - Platform Constraints
  - Development and Quality Gates
- Removed sections: none
- Follow-up TODOs: none
-->
# Dooley World Constitution

## Core Principles

### I. Stable Hub, Independent Applications

The public hub MUST remain a stable, independently deployable front door and
project directory. Each substantial application MUST own its deployment,
security, data, billing, quota, and failure boundaries. An experimental workload
MUST NOT be able to impair the hub or access another application's secrets,
sessions, or data. A shared experiments boundary MAY host browser-only projects
only when they have no meaningful backend, data-isolation, billing, or security
requirements. This isolation lets projects evolve and fail without widening the
blast radius.

### II. Central Identity, Local Authority

When identity is introduced, users MUST receive one stable global identity from
the dedicated identity boundary. Authorization MUST remain application-specific;
a global account MUST NOT imply roles or access in every application. Browser
sessions MUST be host-specific. Seamless cross-host sign-in MUST use a trusted
redirect and one-time session exchange; credentials or bearer tokens MUST NOT
appear in URLs, and no master cookie may be scoped to every subdomain.
Cross-project data access MUST use an explicit application API or deliberately
designed token exchange. This preserves a coherent account experience without
trusting every experimental host equally.

### III. Least Privilege and Protected Boundaries

Secrets MUST NOT appear in client-delivered code, source control, logs, URLs, or
public artifacts. Every workload and human operator MUST receive only the
permissions required for the current responsibility. Trust boundaries, data
flows, and externally supplied input MUST be identified in the plan and covered
by proportionate validation and security tests. Public endpoints MUST use secure
transport and appropriate browser security controls. Security exceptions require
a documented owner, rationale, scope, and removal condition.

### IV. Managed Simplicity and Cost Control

Plans MUST prefer the smallest practical architecture and managed, scale-to-zero
services when they meet verified requirements. Persistent infrastructure,
frameworks, data stores, background processing, and cross-application coupling
MUST NOT be introduced for hypothetical future needs. Every billed project MUST
define budgets, enforceable spending controls where supported, quotas, and
runtime scaling limits before public operation. Service choices MUST be justified
by current workload needs, operational risk, and total cost rather than uniformity.

### V. Accessible, Testable Delivery

Public experiences MUST support keyboard operation, meaningful structure,
readable contrast, responsive layouts, and assistive-technology use consistent
with WCAG 2.2 AA. Each feature MUST have independently testable user scenarios,
measurable technology-agnostic success criteria, and automated tests appropriate
to its risk. Changes MUST pass applicable functional, accessibility, security,
and integration checks before deployment. Operational features MUST define the
signals needed to diagnose user-visible failures.

## Platform Constraints

- Google Cloud is the underlying infrastructure platform unless this constitution
  is amended with a documented migration rationale.
- Firebase MAY be enabled where it removes web-platform plumbing, but no feature
  or application may assume Firebase is the universal runtime, data layer, or
  security boundary.
- Workloads MUST select hosting, compute, storage, and messaging services from
  verified requirements. A service used by one application does not become the
  default for another.
- The apex domain is the stable hub. Substantial applications use distinct
  subdomains and infrastructure projects so the hub is not a shared runtime.
- `docs/platform-direction.md` records the approved architectural direction.
  Feature specifications may refine it but MUST NOT silently contradict it.

## Development and Quality Gates

1. A specification MUST define user value, scope, exclusions, acceptance
   scenarios, edge cases, and measurable outcomes without prescribing an
   implementation.
2. Material ambiguities MUST be resolved before planning. Assumptions used in
   place of clarification MUST be explicit and testable.
3. A plan MUST document architecture, security boundaries, accessibility,
   verification, cost controls, and any complexity that needs justification.
4. Tasks MUST trace to the approved specification and plan. Implementation MUST
   stop when either artifact would need a material change and obtain review.
5. Reviews MUST verify constitutional compliance and preserve independent
   deployment and failure boundaries. Any exception follows the documented
   amendment or exception process.

## Governance

This constitution governs all repository work and supersedes conflicting local
practices. The platform-direction document, feature specifications, plans, and
tasks may add constraints but cannot waive a constitutional requirement.

Amendments require a documented proposal explaining the reason, affected
principles, compatibility impact, and migration work. The repository owner must
approve the change before dependent implementation proceeds. Version changes
follow semantic versioning: MAJOR for incompatible governance changes or removed
principles, MINOR for new principles or materially expanded obligations, and
PATCH for non-semantic clarification. The ratification date remains fixed; the
last-amended date changes with every approved amendment.

Specification, plan, task, review, and release checkpoints MUST include a
constitution check. A temporary exception must identify its owner, narrow scope,
reason, expiration or removal condition, and tracked remediation. Undocumented
exceptions are invalid.

**Version**: 1.0.0 | **Ratified**: 2026-08-02 | **Last Amended**: 2026-08-02

<!-- END VERBATIM DOOLEY WORLD CONSTITUTION 1.0.0 -->

## CVUSD Calendar Atlas Project Additions

### VI. Reproducible, Source-Linked Data

The public dataset MUST be reproducible from the checked-in collection process
and documented supplements. Every event MUST retain its underlying source and
all known publication paths. Normalization, recurrence expansion,
de-duplication, manual supplements, and source-specific workarounds MUST be
deterministic and documented. The dated archive and deployable UI mirror MUST
remain identical. A data refresh that cannot satisfy these invariants MUST NOT
replace the last validated dataset.

### VII. Honest Coverage and Temporal Semantics

The project MUST distinguish missing or unavailable public sources from an
absence of events and MUST retain coverage gaps and collection errors instead
of silently dropping them. The requested collection window is inclusive;
all-day event end dates are exclusive. Timed events MUST retain an explicit
timezone offset, and unknown end times MUST remain explicitly unknown. Source
uncertainty MUST be visible in the data or documentation and MUST NOT be
presented as verified fact.

## Project Operating Requirements

- CVUSD Calendar Atlas is an independent Dooley World application. Its GitHub
  repository, Google Cloud project, Firebase Hosting site, deployment identity,
  Workload Identity Federation trust, billing controls, quotas, monitoring, and
  failure boundary MUST remain project-specific.
- The repository MUST NOT copy the hub's Firebase project ID, hosting site,
  deployment service account, Workload Identity provider, or workflow resource
  identifiers. The project MUST NOT receive authority over the parent
  `dooley.world` DNS zone.
- `cvusd.dooley.world` is only an expected public subdomain until the repository
  records explicit owner approval. Existing DNS or hosting configuration alone
  MUST NOT be treated as approval.
- The public viewer MUST remain a static, read-only client over a generated JSON
  artifact unless a later specification and constitution review justify a
  backend, database, account system, or cross-project data access.
- GitHub, Google Cloud, and Firebase authentication MUST be initiated,
  inspected, and reused through `gh`, `gcloud`, and the repository-local
  Firebase CLI. Existing CLI sessions MUST be checked before requesting owner
  action. Browser automation MUST NOT perform sign-in. Passwords, authorization
  codes, personal access tokens, service-account keys, and other long-lived
  credentials MUST NOT be requested or introduced as shortcuts. CI MUST use
  short-lived GitHub OIDC credentials through repository-and-production-branch-
  restricted Workload Identity Federation.
- Routine deployment MUST use a project-specific service account with only the
  required roles and MUST NOT use a project Owner grant. Billed operation MUST
  document budget alerts, enforceable limits where supported, quotas, and
  applicable scaling limits before release.
- Calendar sources and all other external input MUST be allowlisted or validated
  before publication. Release validation MUST reject unsafe URL schemes,
  malformed temporal data, duplicate identities, missing provenance, and a
  mismatched archive/UI mirror.
- Setup, deployment, verification, rollback, incident recovery, monitoring,
  billing controls, quotas, and unresolved external approvals MUST be documented
  in this repository.

## Local Development and Quality Gates

1. Read `KNOWLEDGE.md` before changing collection logic, source coverage, or
   the collection window.
2. `scripts/build_dataset.py` is the source of truth for discovery,
   normalization, supplements, provenance, and de-duplication.
3. ParentSquare SmartSites APIs MUST be queried in month-sized intervals.
4. A Google ICS feed MUST NOT be combined with its matching SmartSites feed
   when the Google publication is marked
   `covered_by_organization_smartsites_api`.
5. A refresh MUST pass the validation checklist in `KNOWLEDGE.md`, including
   unique IDs, metadata counts, window bounds, deterministic ordering,
   documented errors, safe external URLs, and a byte-identical archive/UI
   mirror.
6. Application or deployment changes MUST pass the documented functional,
   security, accessibility, and integration checks plus `npm test` and the
   production build before release.
7. Material work MUST follow Spec Kit in order: specify, clarify if needed,
   plan, tasks, analyze, then implement.

## Local Governance

The complete Dooley World Constitution 1.0.0 above is the non-waivable platform
baseline. These local additions may impose stricter requirements but cannot
weaken or reinterpret that baseline. A newer Dooley World version MUST be
reviewed and adopted explicitly; this repository never inherits an unversioned
sibling file.

Local amendments require the same proposal, owner approval, semantic versioning,
and compliance review rules as the adopted baseline. A change to the copied
baseline text is invalid unless it exactly adopts a newly approved Dooley World
version and records that version here. Temporary exceptions remain subject to
the baseline exception process.

**Project Version**: 1.1.0 | **Dooley World Baseline**: 1.0.0 | **Ratified**: 2026-08-02 | **Last Amended**: 2026-08-02
