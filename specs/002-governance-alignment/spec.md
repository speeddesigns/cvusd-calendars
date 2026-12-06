# Feature Specification: Dooley World Governance Alignment

**Feature Branch**: Not created (no `before_specify` branch hook is configured)

**Created**: 2026-08-02

**Status**: Approved scope for repository-local bootstrap; external changes
require separate owner approval

**Input**: Align the existing CVUSD Calendar Atlas repository with the current
Dooley World governance and independent-project boundary without changing the
application's user-visible behavior or modifying external state, except for the
owner-approved filter-helper contrast correction required for WCAG 2.2 AA.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Work from a Complete Local Baseline (Priority: P1)

As a repository contributor, I can identify the complete governing platform
baseline, its exact adopted version, the active feature, and the project-specific
rules without depending on a sibling repository.

**Why this priority**: Every later change depends on applying the correct
governance and project boundary before implementation begins.

**Independent Test**: Open only this repository and verify that the complete
adopted platform constitution, platform direction, active feature pointer, task
routing, project knowledge, and verification commands are locally available and
consistent.

**Acceptance Scenarios**:

1. **Given** a fresh task begins in this repository, **When** its instructions
   are loaded, **Then** the contributor is routed to the local constitution,
   exact baseline version, platform direction, active feature, project
   documentation, verification commands, and deployment verification.
2. **Given** the attached platform repository is unavailable, **When** a
   contributor reviews governance, **Then** the complete adopted baseline and
   platform direction remain available locally.
3. **Given** a local rule is compared with the platform baseline, **When** the
   two differ in strictness, **Then** the local rule only adds protection and
   does not waive or reinterpret a baseline requirement.

---

### User Story 2 - Review the Independent Production Boundary (Priority: P1)

As the project owner, I can review a fact-based architecture inventory and gap
matrix before approving any GitHub, cloud, billing, DNS, or deployment change.

**Why this priority**: External production work can create security, cost, and
availability consequences and must not proceed from assumptions.

**Independent Test**: Compare the repository audit with the adopted platform
baseline and verify that every production-boundary category is classified as
verified, repository-defined but externally unverified, missing, or awaiting
owner approval.

**Acceptance Scenarios**:

1. **Given** the repository and public endpoint have been audited, **When** the
   owner reads the matrix, **Then** architecture, runtime, data flows, external
   inputs, authentication, secrets, deployment, DNS, cloud resources, billing,
   quotas, monitoring, tests, and operations are each covered.
2. **Given** an external fact cannot be verified with available read-only
   access, **When** the audit records it, **Then** it is marked unverified rather
   than inferred from a workflow or project name.
3. **Given** an external change is proposed, **When** the owner reviews it,
   **Then** the affected resource, intended boundary, least-privilege goal,
   verification method, and rollback consideration are clear before approval.

---

### User Story 3 - Operate Without Long-Lived Credentials (Priority: P1)

As an operator, I can follow repository-local setup and deployment guidance that
checks existing command-line sessions first and uses short-lived production
identity without passwords, personal access tokens, or service-account keys.

**Why this priority**: Authentication shortcuts would weaken the independent
security boundary and create durable secrets.

**Independent Test**: Follow the documented authentication decision path for
an already-authenticated workstation, an unauthenticated workstation, and
non-interactive continuous delivery; verify that no path asks automation to
perform sign-in or handle a long-lived credential.

**Acceptance Scenarios**:

1. **Given** an operator may already be signed in, **When** setup begins, **Then**
   the relevant command-line session is checked before any user action is requested.
2. **Given** an interactive session is absent, **When** first-time sign-in is
   required, **Then** the account owner completes the official one-time handoff
   and automation does not enter credentials or authorization codes.
3. **Given** production automation runs, **When** it requests deployment access,
   **Then** access is short-lived, repository-specific, production-branch-
   restricted, and limited to the project deployment responsibility.

---

### User Story 4 - Preserve the Existing Calendar Experience (Priority: P1)

As a calendar visitor, I receive the same public, anonymous, static calendar
experience after governance alignment as before it.

**Why this priority**: This feature aligns boundaries and operations; it does
not authorize a product redesign or runtime migration.

**Independent Test**: Run the existing functional and production verification
suite and compare the generated application shell, dataset invariants, framework,
package manager, data model, and runtime with the pre-alignment state.

**Acceptance Scenarios**:

1. **Given** governance files and repository-local delivery safeguards change,
   **When** the application is built, **Then** the calendar remains a static,
   read-only, anonymous experience over the same generated dataset model.
2. **Given** the existing framework, package manager, and runtime satisfy the
   documented requirements, **When** alignment is implemented, **Then** they are
   preserved.
3. **Given** the worktree contains existing unrelated changes, **When** alignment
   is completed, **Then** those changes are not reverted, overwritten, or
   included as alignment work.

### Edge Cases

- A public DNS record or live hosting response exists without repository evidence
  of explicit parent-zone approval.
- Deployment configuration names a project, service account variable, or trust
  provider whose external existence and permissions cannot be verified locally.
- One or more required command-line tools are unavailable, signed out, or
  prevented from reading their existing local session.
- The platform baseline changes after this feature pins a version.
- Repository documentation and a live endpoint disagree about security headers,
  cache behavior, deployment state, or canonical domain approval.
- A remote calendar supplies malformed dates, markup, unsafe links, duplicate
  identity material, excessive content, or a source outside the documented scope.
- A production limit is not enforceable by the selected managed service; alerts,
  quotas, and incident response must cover the residual risk.
- The instruction file changes during the current task, so the running task has
  stale instruction context until a new chat begins.

## Requirements *(mandatory)*

### Scope Boundaries

This feature includes repository-local governance adoption, active specification
artifacts, a durable audit and gap matrix, authentication policy, production
boundary design, operational documentation, validation expectations, and safe
continuous-delivery configuration changes that preserve current behavior. It
excludes creating or modifying GitHub repositories or settings, Google Cloud or
Firebase resources, IAM, billing, quotas, DNS, production deployments, parent
hub content, and any attached secondary repository. Those external changes
remain proposals until the owner explicitly approves them in a fresh task.

### Functional Requirements

- **FR-001**: The repository MUST contain a complete, unmodified copy of the
  current adopted Dooley World constitution and identify the exact adopted
  baseline version separately from the local project constitution version.
- **FR-002**: Project-specific governance MUST preserve the complete platform
  baseline and MAY only add stricter, testable requirements.
- **FR-003**: The current platform-direction document MUST be stored locally and
  must match the adopted platform document.
- **FR-004**: The root task instructions MUST route future contributors to the
  local constitution, platform direction, active feature, project knowledge,
  setup and operations documentation, build and test commands, and deployment
  verification.
- **FR-005**: Material work MUST follow the ordered specification workflow:
  specify, clarify when needed, plan, tasks, analyze, then implement.
- **FR-006**: The repository MUST document command-line-first authentication for
  GitHub, Google Cloud, and Firebase, including existing-session checks before
  requesting account-owner action.
- **FR-007**: Authentication guidance MUST prohibit browser automation for
  sign-in and MUST prohibit passwords, authorization codes, personal access
  tokens, service-account keys, and other long-lived credentials as shortcuts.
- **FR-008**: Continuous delivery MUST be designed around short-lived identity
  restricted to this repository and its production branch.
- **FR-009**: The repository MUST inventory the current architecture, runtime,
  data flows, external inputs, authentication, secret posture, deployment, DNS,
  cloud resources, billing controls, quotas, monitoring, tests, and operational
  documentation, distinguishing local evidence from externally verified facts.
- **FR-010**: The gap matrix MUST compare every inventoried category with the
  adopted platform baseline and assign a disposition, required action, and
  approval boundary.
- **FR-011**: The production-boundary design MUST use an independent repository
  and Google Cloud project, a project-specific deployment service account,
  repository-and-production-branch-restricted federation, and least-privilege
  deployment access without a routine project Owner role.
- **FR-012**: The production-boundary design MUST address budget alerts,
  enforceable limits where supported, quotas, applicable scaling limits,
  logging, monitoring, and user-visible failure diagnostics.
- **FR-013**: DNS design MUST keep parent-zone authority centralized and grant
  this project no authority over the parent `dooley.world` zone.
- **FR-014**: The expected `cvusd.dooley.world` subdomain MUST remain documented
  as awaiting explicit owner approval unless repository evidence records that
  approval, even if DNS or hosting is already live.
- **FR-015**: The repository MUST NOT copy the hub's Firebase project, hosting
  site, deployment identity, Workload Identity provider, or production workflow
  resource values into this project.
- **FR-016**: Calendar and other external input MUST have documented validation
  for permitted sources, URL schemes, temporal structure, provenance, identity,
  bounded content, and safe publication before release.
- **FR-017**: The repository MUST document setup, deployment, production
  verification, rollback, incident recovery, billing and quota checks, and the
  procedure for resolving externally unverified prerequisites.
- **FR-018**: Verification MUST cover applicable functional, security,
  accessibility, and integration risk while retaining the existing dataset
  invariants and production build.
- **FR-019**: Repository-local implementation MUST preserve the existing
  framework, package manager, data model, runtime, public anonymity, and
  user-visible behavior unless a separately approved requirement proves a
  change necessary. On 2026-08-02, the owner approved only the narrowly scoped
  filter-helper text contrast correction required by the WCAG 2.2 AA test; this
  approval does not authorize any other visual or behavioral change.
- **FR-020**: No external state may be changed and no commit may be pushed under
  this feature without explicit owner authorization after the audit and
  proposed changes are presented.
- **FR-021**: After the root instruction file is materially updated, the current
  task MUST stop after completing and verifying the governance bootstrap, and
  the next material implementation task MUST begin in a fresh chat.

### Key Entities

- **Platform Baseline**: The exact versioned Dooley World constitution and
  platform direction adopted by this repository.
- **Project Boundary**: The repository, cloud project, deployment identity,
  trust policy, billing, quota, DNS delegation, monitoring, and failure scope
  owned by CVUSD Calendar Atlas.
- **Audit Evidence**: A local file, command result, public endpoint observation,
  or explicitly unavailable check supporting a boundary conclusion.
- **Gap**: A baseline requirement that is satisfied, partially satisfied,
  missing, externally unverified, or awaiting owner approval.
- **External Change Proposal**: A requested GitHub, cloud, Firebase, billing,
  IAM, DNS, or deployment mutation that remains non-executable until approved.
- **Operational Runbook**: Repository-local setup, authentication, deployment,
  verification, rollback, and incident-recovery guidance.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A contributor can identify the governing local constitution,
  Dooley World baseline version, platform direction, active feature, and required
  verification commands in under 3 minutes using only this repository.
- **SC-002**: Automated comparison confirms that 100% of the adopted Dooley
  World constitution text is present unmodified in the local constitution and
  that the local platform-direction document matches its authoritative source.
- **SC-003**: The gap matrix covers 100% of the 14 required audit categories and
  gives each a status, evidence summary, required action, and approval boundary.
- **SC-004**: Every proposed external mutation is clearly separated from
  repository-local changes, and zero external mutations or pushed commits occur
  before explicit owner approval.
- **SC-005**: Authentication documentation contains session checks for all three
  required command-line tools and contains zero instructions to supply a
  password, authorization code, personal access token, or service-account key.
- **SC-006**: The production-boundary proposal covers repository and branch trust,
  deployment identity, least privilege, billing, quotas, scaling applicability,
  monitoring, failure diagnostics, DNS authority, verification, and rollback.
- **SC-007**: All checked-in event and provenance links use an approved web URL
  scheme, all events retain source and publication provenance, unique identifiers
  equal the event count, and the dated archive matches the public mirror byte for byte.
- **SC-008**: The existing test command and production build complete successfully
  after repository-local changes, with no change to the static anonymous runtime
  or the checked-in public dataset.
- **SC-009**: A repository diff shows no modification to the attached Dooley
  World repository and no unrelated CVUSD file change.
- **SC-010**: The handoff names every changed file, the pinned baseline, test and
  build results, proposed external changes, and an exact fresh-chat prompt.

## Assumptions

- Dooley World Constitution 1.0.0 is the current authoritative platform baseline
  on 2026-08-02.
- The existing CVUSD repository and Firebase/Google Cloud project identifiers
  are project-specific, but their external IAM, billing, quota, and monitoring
  configuration remains unverified until authenticated read-only inspection is
  available.
- A live DNS record or endpoint does not itself prove the parent-zone owner has
  approved the subdomain.
- Static Firebase Hosting has no application instance scaling control; cost and
  abuse controls must use the quotas, alerts, caching, and incident procedures
  actually supported by the selected service.
- The owner will approve or reject external proposals in a later fresh chat.
