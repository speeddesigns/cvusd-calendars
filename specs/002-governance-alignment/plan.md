# Implementation Plan: Dooley World Governance Alignment

**Branch**: `002-governance-alignment` (spec identifier; no Git branch created) | **Date**: 2026-08-02 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/002-governance-alignment/spec.md`

## Summary

Pin the complete Dooley World 1.0.0 constitution locally, retain an exact local
platform-direction copy, document the existing static calendar architecture and
its production-boundary gaps, and provide durable authentication, deployment,
rollback, incident, and approval guidance. Preserve the React/Vite/npm static
runtime and dataset model. Limit implementation to repository-local governance,
specification, documentation, tests, and safe CI/deployment-definition changes;
do not mutate GitHub, Google Cloud, Firebase, billing, IAM, DNS, production, the
attached `dooley-world` repository, or Git history.

## Technical Context

**Language/Version**: TypeScript 5.9 and React 19 for the viewer; Python 3 with
`python-dateutil` for the deliberate dataset collector; YAML, JSON, and Markdown
for delivery and governance; Node.js 24 or newer for build verification

**Primary Dependencies**: React 19.2.6, React DOM 19.2.6, Vite 8.0.13,
TypeScript 5.9.3, Firebase CLI 15.25.1, Python standard library, and
`python-dateutil`

**Storage**: Checked-in JSON files only: a dated canonical archive under `data/`
and a byte-identical deployable mirror under `public/data/`; no database or
application storage

**Testing**: TypeScript no-emit check, Vite production build, Node's built-in
test runner for dataset and static-build invariants, repository/document
validation commands, and public endpoint verification when authorized

**Target Platform**: Modern standards-based browsers on a static Firebase
Hosting site; dataset collection runs deliberately from an operator workstation

**Project Type**: Static single-page web application plus an offline public-data
collection script; no backend, account system, scheduled worker, or runtime API

**Performance Goals**: Preserve the existing understandable page shell and
dataset state within 2 seconds for at least 95% of typical mobile broadband
visits; do not add runtime requests or client dependencies

**Constraints**: No user-visible behavior change except the owner-approved
2026-08-02 filter-helper contrast correction required for WCAG 2.2 AA; npm and
the current lockfile remain authoritative; no long-lived credentials; no
browser-automated sign-in; no external mutations or pushes; no hub identifiers
copied into this project; parent-zone authority remains central; `--end` remains
inclusive while all-day event ends remain exclusive

**Scale/Scope**: One public application, one 1.51 MB deployable snapshot, 1,052
events, 26 publication calendars, 16 source calendars, and 18 official
organizations in the current checked-in window

## Constitution Check

*GATE: Passed before Phase 0 research; passed again after Phase 1 design.*

| Gate | Pre-research result | Post-design result |
| --- | --- | --- |
| Complete baseline and version pin | PASS — the local constitution contains a mechanically verified verbatim copy of Dooley World 1.0.0 and separately versions local additions as 1.1.0. | PASS — contracts and validation retain the version distinction. |
| Independent application boundary | PASS — repository, Firebase project ID, hosting target, workflow, billing intent, and failure scope are distinct from the hub; external configuration remains unverified. | PASS — the design never relies on hub runtime values and defers all external mutations. |
| Central identity/local authority | PASS — the viewer is anonymous and has no authentication, session, authorization, or cross-project data access. | PASS — operational CLI authentication is distinct from product identity. |
| Least privilege and protected inputs | PASS WITH FOLLOW-UP — the workflow uses OIDC/WIF inputs and no checked-in secret signature was found; external IAM and provider restrictions cannot be verified locally. Remote calendar inputs need stronger documented release validation. | PASS — gaps are explicit tasks/proposals; no unverified control is represented as complete. |
| Managed simplicity and cost control | PASS WITH FOLLOW-UP — static Hosting is the smallest current runtime; budgets, quotas, and monitoring are external and unverified. | PASS — no infrastructure is added, and service-supported controls are proposed for owner approval. |
| Accessible, testable delivery | PASS WITH FOLLOW-UP — current checks cover build, dataset invariants, canonical shell, and modal source patterns but not automated WCAG, browser integration, or security-header behavior. | PASS — the gap matrix and future task boundary name proportionate functional, security, accessibility, and integration checks. |
| Reproducible source-linked data | PASS — the builder, archive/mirror invariant, provenance fields, source inventory, and deterministic ordering are local and tested. | PASS — no data-model or collection behavior changes. |
| Honest coverage and temporal semantics | PASS — unavailable organizations, errors, inclusive window, exclusive all-day ends, offsets, and unknown end times are retained. | PASS — operational documentation continues to require the `KNOWLEDGE.md` validation gate. |
| Authentication policy | PASS WITH FOLLOW-UP — `gh` and `gcloud` are unavailable in this environment; the repository-local Firebase CLI is installed but reports no authorized accounts. No sign-in is required for this bootstrap. | PASS — the runbook checks sessions first and pauses for owner-controlled CLI login only when a later approved task requires it. |
| Scope and external-state guard | PASS — the current worktree began clean, `dooley-world` is read-only, and no external mutation or push is authorized. | PASS — all external changes are proposals with approval and verification gates. |

There are no constitution violations requiring a complexity exception.

## Project Structure

### Documentation (this feature)

```text
specs/002-governance-alignment/
├── checklists/
│   └── requirements.md
├── contracts/
│   └── repository-boundary.md
├── data-model.md
├── plan.md
├── quickstart.md
├── research.md
├── spec.md
└── tasks.md
```

### Repository Areas in Scope

```text
.specify/
├── feature.json
└── memory/constitution.md

.github/workflows/
├── ci.yml
└── deploy.yml

docs/
├── deployment.md
├── governance-alignment.md
└── platform-direction.md

AGENTS.md
KNOWLEDGE.md
README.md
firebase.json
package.json
scripts/build_dataset.py
tests/
├── dataset.test.mjs
└── static-build.test.mjs
```

`src/`, `scripts/build_dataset.py`, the checked-in datasets, package manager,
runtime, and Firebase project identifiers are inspected but are not changed by
this bootstrap unless analysis identifies a repository-local, behavior-neutral
requirement that is already authorized. The root `AGENTS.md` is updated last;
no material implementation continues after that edit in this chat.

**Structure Decision**: Preserve the existing single static web project and
offline collector. Add only local governance/design/runbook artifacts around
the current structure. Do not add a backend, database, workspace, package
manager, framework, shared hub module, or cloud resource.

## Design Outputs

- [research.md](research.md) records audit evidence, decisions, rejected
  alternatives, and unresolved external facts.
- [data-model.md](data-model.md) defines governance and production-boundary
  records without changing the public event schema.
- [repository-boundary.md](contracts/repository-boundary.md) defines the durable
  repository, authentication, external-change, and release-gate contract.
- [quickstart.md](quickstart.md) provides behavior-neutral validation for the
  bootstrap and the next fresh chat.

## Complexity Tracking

No constitutional violation or added architectural complexity is accepted.
