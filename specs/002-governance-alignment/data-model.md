# Data Model: Governance Alignment

This feature does not change the public calendar dataset or add runtime storage.
The following documentation entities make audit and approval decisions explicit.

## PlatformBaseline

Represents the locally adopted Dooley World governance version.

| Field | Type | Rules |
| --- | --- | --- |
| `name` | text | Exactly `Dooley World Constitution` for this adoption |
| `baseline_version` | semantic version | Pinned explicitly; currently `1.0.0` |
| `source_repository` | text | Authoritative repository name, never a runtime dependency |
| `adopted_text` | document block | Complete and unmodified relative to the pinned source |
| `project_version` | semantic version | Versions stricter CVUSD additions separately; currently `1.1.0` |
| `ratified_on` | date | Original local adoption date |
| `last_amended_on` | date | Date of the latest approved local amendment |

**Validation**: Baseline text comparison must succeed after newline normalization;
local additions must not modify text inside the marked baseline block.

## AuditFinding

Represents one comparison between current evidence and the platform baseline.

| Field | Type | Rules |
| --- | --- | --- |
| `category` | enumeration | One of the required architecture/operations categories |
| `current_state` | text | Fact-based summary with no inferred external control |
| `baseline_requirement` | text | Requirement traceable to constitution or platform guidance |
| `status` | enumeration | `aligned`, `partial`, `missing`, `external-unverified`, or `approval-pending` |
| `evidence` | text/list | Repository path, read-only command result, or public observation |
| `required_action` | text | Repository-local action or external proposal |
| `approval_boundary` | enumeration | `repository-local`, `owner-approval`, or `not-applicable` |

## ProductionBoundary

Represents the isolation controls expected for the deployed application.

| Field | Type | Rules |
| --- | --- | --- |
| `repository` | text | Independent CVUSD repository |
| `production_branch` | text | Current expected branch is `main`; external protection is verified separately |
| `cloud_project` | text | Project-specific; must not equal the hub project |
| `hosting_site` | text | Project-specific; external existence verified before deployment |
| `deployment_identity` | text | Dedicated service account with no routine Owner role |
| `federation_trust` | text | GitHub OIDC restricted to exact repository and production branch |
| `billing_controls` | list | Budget alerts and enforceable controls where supported |
| `quotas_and_limits` | list | Service-supported usage/egress/storage/rate limits; scaling marked inapplicable for static Hosting when appropriate |
| `monitoring` | list | Logs, alerting, smoke checks, and user-visible failure diagnostics |
| `dns_authority` | text | Central parent-zone owner; application has no zone authority |

## ExternalChangeProposal

Represents a mutation that cannot be executed during this bootstrap.

| Field | Type | Rules |
| --- | --- | --- |
| `resource` | text | Exact GitHub, Google Cloud, Firebase, billing, DNS, or deployment target |
| `desired_state` | text | Least-privilege end state |
| `reason` | text | Baseline or project requirement served |
| `prerequisites` | list | CLI availability/session, owner approval, identifiers, and rollback readiness |
| `verification` | list | Read-only commands or public checks proving the result |
| `rollback` | text | Recovery or reversal path |
| `status` | enumeration | `proposed`, `approved`, `implemented`, `verified`, or `rejected` |

**State transition**: This task may create only `proposed` records. Owner approval
is required before `approved`; a fresh task with external authority is required
before `implemented` or `verified`.

## OperationalRunbook

Represents durable setup and production procedures.

| Field | Type | Rules |
| --- | --- | --- |
| `prerequisites` | list | Runtime, package manager, Python dependency, and required CLIs |
| `session_checks` | list | GitHub, Google Cloud, and Firebase checks before login |
| `build_and_test` | list | Locked install, dataset validation, test, and production build |
| `deploy` | list | Keyless, project-specific, approved workflow only |
| `post_deploy` | list | Hosting URL, expected domain, HTTPS, headers, dataset, and smoke checks |
| `rollback` | list | Prior release restoration and repository convergence |
| `incident_recovery` | list | Triage, containment, recovery, validation, and follow-up |

## Existing Calendar Dataset

The existing event, publication calendar, source calendar, discovery, reference,
and metadata entities remain unchanged. Their authoritative model and invariants
continue to be defined by `scripts/build_dataset.py`, `KNOWLEDGE.md`, the active
calendar specification at `specs/001-calendar-atlas/spec.md`, and the checked-in
dataset tests.
