---

description: "Dependency-ordered tasks for Dooley World governance alignment"
---

# Tasks: Dooley World Governance Alignment

**Input**: Design documents from `/specs/002-governance-alignment/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`,
`contracts/repository-boundary.md`, and `quickstart.md`

**Execution boundary**: Complete T001-T014 in this governance-bootstrap chat.
T014 materially changes `AGENTS.md` and MUST be the final write in the chat.
Tasks T015-T023 require a fresh chat that reloads the new instructions. External
GitHub, Google Cloud, Firebase, IAM, billing, quota, monitoring, DNS, deployment,
and push operations remain unauthorized throughout unless the owner separately
approves exact targets after reviewing the audit.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel because it changes a different file and has no
  dependency on an incomplete task.
- **[Story]**: Maps the task to a user story in `spec.md`.
- Every task names its concrete file or validation target.

## Phase 1: Setup and Evidence Preservation

**Purpose**: Establish the audit baseline and Spec Kit feature without touching
application behavior or external state.

- [x] T001 Record the clean initial CVUSD status, primary remote/branch, read-only Dooley World status, governing instruction files, and unavailable CLI/session results in `specs/002-governance-alignment/research.md`
- [x] T002 Verify Spec Kit 0.15.1 is healthy, keep its existing integration, and point `.specify/feature.json` to `specs/002-governance-alignment`
- [x] T003 Verify the attached `dooley-world` repository remains unchanged with `git -C ../dooley-world status --short --branch`, preserve unrelated CVUSD changes shown by `git status --short --branch`, and add only missing Python/private-key hygiene patterns to `.gitignore`

---

## Phase 2: Foundational Governance

**Purpose**: Create the non-waivable local baseline and complete design artifacts
before story implementation.

**CRITICAL**: No user-story work begins until the baseline checks pass.

- [x] T004 Copy the complete Dooley World Constitution 1.0.0 verbatim into `.specify/memory/constitution.md`, append only stricter CVUSD additions, and record local Project Version 1.1.0 separately from Baseline 1.0.0
- [x] T005 Verify `docs/platform-direction.md` exactly matches the authoritative Dooley World document after newline normalization and leave the already-matching file unchanged
- [x] T006 Complete and validate `specs/002-governance-alignment/spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/repository-boundary.md`, and `quickstart.md` with no clarification marker or template placeholder

**Checkpoint**: Local baseline and planning artifacts are complete and contain
no external mutation.

---

## Phase 3: User Story 1 - Work from a Complete Local Baseline (Priority: P1) 🎯 MVP

**Goal**: A contributor can identify and apply the complete local governance
baseline without a sibling checkout.

**Independent Test**: Starting from this repository, locate the versioned
constitution, platform direction, active feature, project knowledge, operations
guidance, and verification commands in under 3 minutes; compare the copied
baseline and platform direction with the attached authoritative files.

- [x] T007 [US1] Update the governance and repository-layout sections in `README.md` to distinguish Project Version 1.1.0 from Dooley World Baseline 1.0.0 and link the local active feature and operational documents
- [x] T008 [US1] Verify the marked baseline block in `.specify/memory/constitution.md` is text-identical to `../dooley-world/.specify/memory/constitution.md` and that `docs/platform-direction.md` is text-identical to `../dooley-world/docs/platform-direction.md`

**Checkpoint**: Local governance is complete except for the deliberately final
root instruction update in T014.

---

## Phase 4: User Story 2 - Review the Independent Production Boundary (Priority: P1)

**Goal**: The owner can review a durable architecture inventory, 14-category gap
matrix, and approval-gated external proposal set.

**Independent Test**: Read `docs/governance-alignment.md` and verify that every
required category has current evidence, a baseline comparison, a status, a
required action, and an approval boundary; verify no unobserved external control
is represented as complete.

- [x] T009 [US2] Create the architecture, runtime, data-flow, trust-boundary, and public-endpoint inventory in `docs/governance-alignment.md`
- [x] T010 [US2] Add the 14-category baseline gap matrix and proposed GitHub, Google Cloud, Firebase, IAM/WIF, billing/quota, monitoring, DNS, and hub-link changes awaiting approval to `docs/governance-alignment.md`

**Checkpoint**: The owner can evaluate production-boundary gaps without granting
external authority.

---

## Phase 5: User Story 3 - Operate Without Long-Lived Credentials (Priority: P1)

**Goal**: Operators have CLI-first setup, deployment, verification, rollback,
and incident guidance that uses short-lived identity.

**Independent Test**: Walk the documented paths for existing sessions, missing
sessions, CI authentication, post-deploy verification, rollback, dataset/source
incidents, DNS incidents, and cost/quota incidents; no path asks automation for
a credential or performs an external mutation without approval.

- [x] T011 [US3] Create `docs/deployment.md` with project-specific prerequisites, `gh`/`gcloud`/repository-local Firebase session checks, owner-controlled first-time CLI login policy, keyless WIF design, least-privilege IAM, deployment gates, post-deploy verification, rollback, incident recovery, billing/quota review, monitoring, and central DNS escalation
- [x] T012 [US3] Ensure `docs/deployment.md` records project-specific known values, labels service-account/provider/project-number/site facts as values to verify, never copies hub values, and marks `cvusd.dooley.world` approval pending

**Checkpoint**: Operator guidance is complete, local, keyless, and approval-gated.

---

## Phase 6: User Story 4 - Preserve the Existing Calendar Experience (Priority: P1)

**Goal**: The governance bootstrap leaves the application source, checked-in
dataset, framework, package manager, runtime, and visitor experience unchanged.

**Independent Test**: Verify no diff under `src/`, `scripts/build_dataset.py`,
`data/`, `public/data/`, `package.json`, or `package-lock.json`; run the dataset
validation, `npm test`, and a separate production build with the required Node.js
24 runtime.

- [x] T013 [US4] Correct the stale repository-root local-development command in `KNOWLEDGE.md`, run its dataset validation plus `npm test` and `npm run build` with Node.js 24, run `git diff --check`, and record results without modifying application/data/package files

**Checkpoint**: Existing behavior and data are verified unchanged.

---

## Phase 7: Instruction Bootstrap Handoff — FINAL WRITE IN THIS CHAT

**Purpose**: Make future task routing durable, then stop so a new chat reloads it.

- [x] T014 Update root `AGENTS.md` to route every future task to the local constitution and pinned baseline, platform direction, active feature, README/KNOWLEDGE, governance and deployment docs, Spec Kit order, CLI-first authentication, build/test commands, external-state approval gate, dataset validation, deployment verification, and the read-only secondary-repository boundary; make this the final filesystem write in the current chat

**STOP CHECKPOINT**: Do not execute T015 or later in this chat. Only read-only
verification and the user handoff may follow T014.

---

## Phase 8: Fresh-Chat Repository Hardening (Not Executable in This Chat)

**Purpose**: Close behavior-neutral security, accessibility, integration, and CI
gaps after the new root instructions have been loaded. These remain repository-
local; external mutations still require separate approval.

- [x] T015 Re-list loaded instruction files, baseline and project versions, active feature, worktree status, and pending tasks in `specs/002-governance-alignment/tasks.md` before any fresh-chat edit
- [x] T016 [P] [US4] Add failing dataset safety tests for approved URL schemes, bounded external fields, complete provenance/schema, strict temporal intervals/timezones, deterministic identity/order, and the intended archive/mirror pair in `tests/dataset.test.mjs`
- [x] T017 [US4] Add fail-closed source, redirect, response-size/content-type, event-count/field-length, URL, timezone, interval, identity, provenance, error, and atomic-promotion validation to `scripts/build_dataset.py` without changing the current validated output
- [x] T018 [US4] Document the approved source allowlist, validation bounds, scratch-build/promotion flow, and failed-refresh recovery in `KNOWLEDGE.md`
- [x] T019 [P] [US4] Add a root-document security/header rule that covers `/` as well as `/index.html` in `firebase.json`, including a reviewed CSP and Permissions Policy that preserve current behavior
- [x] T020 [US4] Add Firebase Hosting emulator integration tests for root, index, assets, data, 404 behavior, content types, cache policies, and security headers under `tests/`
- [x] T021 [P] [US4] Add real-browser functional and WCAG 2.2 AA checks for loading, filtering, pagination, empty, error, details, keyboard focus, zoom, contrast, and reduced motion under `tests/`
- [x] T022 [US4] Update `.github/workflows/ci.yml` to run the approved deterministic functional, security, accessibility, and Hosting integration checks with least permissions and immutable action revisions
- [ ] T023 [US4] Run the complete release gate, confirm no user-visible or dataset diff, update `docs/governance-alignment.md` and `docs/deployment.md` with verified repository-local results, and leave all external proposals pending owner approval

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependency; establishes evidence.
- **Foundational (Phase 2)**: Depends on Setup and blocks all user stories.
- **US1-US3 (Phases 3-5)**: Depend on Foundational and can edit separate files
  in parallel after T006.
- **US4 bootstrap verification (Phase 6)**: Depends on T007-T012 so tests cover
  the complete bootstrap diff.
- **Instruction handoff (Phase 7)**: Depends on T013 and must be the final write.
- **Fresh-chat hardening (Phase 8)**: Depends on T014 plus a new chat; T016, T019,
  and T021 can begin in parallel after T015, while T017 depends on T016, T020
  depends on T019, and T022 depends on T016-T021. T023 depends on all prior tasks.

### User Story Dependencies

- **US1**: Depends only on Foundational; root routing completes at T014.
- **US2**: Depends only on Foundational and audit evidence.
- **US3**: Depends only on Foundational and audit evidence.
- **US4**: Bootstrap verification depends on completed docs; fresh-chat hardening
  depends on the new instructions being loaded.

### Parallel Opportunities

After T006, T007 (README), T009-T010 (gap matrix), and T011-T012 (deployment
runbook) affect separate files. In the fresh chat, T016, T019, and T021 affect
separate validation surfaces and can proceed in parallel after T015.

## Parallel Example: Bootstrap Documentation

```text
Task: "Update README.md governance and operations routing (T007)"
Task: "Create docs/governance-alignment.md audit and gap matrix (T009-T010)"
Task: "Create docs/deployment.md keyless operational runbook (T011-T012)"
```

## Implementation Strategy

### Governance Bootstrap MVP

1. Complete T001-T006 to establish the pinned local baseline and design.
2. Complete US1-US3 documentation independently.
3. Complete T013 validation with Node.js 24.
4. Apply T014 as the final write.
5. Stop and hand the exact fresh-chat prompt to the owner.

### Fresh-Chat Increment

1. Re-audit instructions and pending tasks with T015.
2. Add tests before validation/configuration implementation.
3. Complete behavior-neutral hardening T016-T022.
4. Run T023 and present external proposals again.
5. Execute no external mutation until the owner explicitly approves exact targets.

## Notes

- Existing or unrelated user changes always take precedence and must be preserved.
- Do not commit or push as an implicit task step.
- Do not initiate login while work remains repository-local.
- A workflow variable, DNS record, or live endpoint is evidence, not approval or
  proof of least privilege.
- If hardening would alter user-visible behavior or the current validated
  dataset, stop and update the specification/plan before implementation.
