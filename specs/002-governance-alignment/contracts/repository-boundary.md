# Repository and Production-Boundary Contract

## Repository Contract

1. `cvusd-calendars` is the only writable repository for this feature.
2. `dooley-world` is an authoritative read-only source, never a build or runtime
   dependency.
3. The local constitution contains the full pinned baseline and separately
   versioned stricter additions.
4. The local platform direction matches the adopted source.
5. The active feature pointer resolves to a complete spec, plan, tasks, and
   analysis-ready design set.
6. Existing framework, npm lockfile, static runtime, event schema, collection
   semantics, public anonymity, and user-visible behavior remain unchanged.
7. Unrelated worktree changes are preserved. No commit is pushed without owner
   authorization.

## Authentication Contract

1. Check `gh`, `gcloud`, and repository-local Firebase CLI sessions before any
   login request.
2. If a required CLI is absent, report that fact; do not substitute a token or
   browser automation.
3. If an approved task needs a first-time interactive login, launch it from the
   matching CLI and pause for the account owner to complete the official
   OAuth/device handoff.
4. Automation must never request, enter, store, or relay passwords,
   authorization codes, personal access tokens, service-account keys, or other
   long-lived credentials.
5. CI authenticates only with short-lived GitHub OIDC through a WIF provider
   restricted to the exact repository and `refs/heads/main`.

## Production Boundary Contract

1. The GitHub repository, Google Cloud project, Firebase Hosting site,
   deployment service account, WIF provider, permissions, billing, quota,
   monitoring, and failure boundary are CVUSD-specific.
2. The deployment identity has only documented routine deployment roles and no
   project Owner role or user-managed key.
3. Static Hosting uses supported cost controls, budgets, quotas, cache policy,
   and incident controls; an inapplicable instance-scaling control is documented
   as such rather than invented.
4. The project receives no credentials or IAM authority for the parent
   `dooley.world` DNS zone. Central DNS administrators manage the exact record.
5. `cvusd.dooley.world` remains approval-pending in repository governance until
   explicit owner approval is recorded.
6. Remote calendar content is untrusted until release validation accepts its
   source, URL schemes, temporal shape, identity, provenance, bounded content,
   and archive/mirror consistency.

## External-Change Gate

The following actions require an audit presentation, explicit owner approval,
an authenticated fresh task, an exact target, and a verification/rollback plan:

- GitHub repository, branch/ruleset, environment, variable, secret, or workflow
  setting mutation;
- Google Cloud or Firebase project/resource/API mutation;
- IAM, service-account, WIF, billing, budget, quota, logging, monitoring, or
  alert mutation;
- DNS record or parent-zone mutation;
- production deployment, rollback, or hub directory update;
- commit push.

No checked-in plan, placeholder, live endpoint, CLI session, or workflow variable
constitutes approval.

## Release Gate

Before a repository release candidate is eligible for an approved deployment:

1. The active spec, plan, tasks, and constitution check are complete.
2. The `KNOWLEDGE.md` dataset validation passes.
3. The archive and deployable mirror are byte-identical.
4. All event and provenance links use allowed web schemes and all external input
   validation required by the approved task passes.
5. Functional, security, accessibility, and integration checks appropriate to
   the change pass.
6. `npm test` and the production build pass from a locked dependency install.
7. No secret or long-lived credential is introduced.
8. The deployment diff uses only project-specific identifiers.
9. Approved production controls are verified with read-only commands.
10. Post-deployment smoke, header, diagnostic, and rollback checks are ready.
