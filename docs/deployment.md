# CVUSD Calendar Atlas Deployment and Recovery Runbook

This runbook describes the intended independent production boundary for CVUSD
Calendar Atlas. Repository-local build and verification commands may run now.
GitHub, Google Cloud, Firebase, IAM, billing, quota, monitoring, DNS, production
deployment, and push operations require explicit owner approval for exact targets.

## Boundary and Known Values

| Item | Repository-defined value | Verification state |
| --- | --- | --- |
| GitHub repository | `speeddesigns/cvusd-calendars` | Confirmed by Git remote; external settings unverified |
| Production branch | `main` | Confirmed locally and in workflow; protection unverified |
| Google Cloud/Firebase project alias | `dooley-world-cvusd` | Defined in `.firebaserc` and workflow; external project unverified |
| Hosting output | `dist` | Defined in `firebase.json` |
| Deployment workflow | `.github/workflows/deploy.yml` | Present; external run history/settings unverified |
| WIF provider | Repository variable `GCP_WORKLOAD_IDENTITY_PROVIDER` | Value and condition unverified |
| Deployment service account | Repository variable `GCP_SERVICE_ACCOUNT` | Identity, roles, and keys unverified |
| Google Cloud project number | Unknown | Must be read from the CVUSD project; never copy the hub number |
| Firebase Hosting site ID | Unknown externally | Verify independently; do not infer it from the project alias |
| Expected subdomain | `cvusd.dooley.world` | DNS/HTTPS publicly observed; explicit owner approval pending |

The project must not copy the hub's project ID, project number, Hosting site,
service account, WIF pool/provider, workflow identifiers, or branch values.

## Prerequisites

- Node.js 24 or newer and npm with the checked-in lockfile.
- Python 3 and `python-dateutil` only when collecting or refreshing calendar data.
- GitHub CLI (`gh`) for GitHub authentication and settings inspection.
- Google Cloud CLI (`gcloud`) for project, IAM, WIF, billing, quota, and logging
  inspection.
- The repository-local Firebase CLI installed by `npm ci`.
- Owner-approved administrator access only for the specific external operation.

Open `cvusd-calendars` itself as the working folder. The attached `dooley-world`
repository is an authoritative read-only reference and is not part of this build.

## Authentication Policy

Check existing CLI sessions before asking the owner to do anything:

```powershell
gh auth status
gcloud auth list --filter="status:ACTIVE" --format="table(account,status)"
& '.\node_modules\.bin\firebase.cmd' login:list
```

Also inspect the currently selected project before any approved cloud operation:

```powershell
gcloud config get-value project
& '.\node_modules\.bin\firebase.cmd' use
```

If a CLI is missing, signed out, expired, or selecting the wrong project, stop
and report the exact state. Do not request a password, authorization code,
personal access token, service-account key, downloaded credential, or any other
long-lived credential.

Only when an approved external task requires a missing session may the operator
start the matching official CLI login:

```powershell
gh auth login
gcloud auth login
& '.\node_modules\.bin\firebase.cmd' login
```

The account owner completes the official OAuth or device-approval handoff.
Automation must not drive the browser, type credentials, copy authorization
codes, or substitute a token/key. Reuse the stored CLI session afterward.

CI must never run a login command. GitHub Actions exchanges its short-lived OIDC
token through Workload Identity Federation.

## Local Setup and Verification

```powershell
git status --short --branch
node --version
npm --version
npm ci
npm test
npm run build
```

Node must satisfy the declared version before results are accepted. `npm test`
already performs a build; the separate build is retained as an explicit
production-build result.

For a data refresh, read `KNOWLEDGE.md` first. Until the fresh-chat validation
work is implemented, collect to a scratch output with `--skip-web-output`, run
all documented validation, review every source error/coverage change, and only
then promote a dated archive and matching public mirror deliberately. A failed
or uncertain refresh must leave the last validated pair in place.

## Desired Keyless Production Identity

The external resources remain proposals until approved and verified:

1. A CVUSD-only deployment service account in `dooley-world-cvusd`.
2. No user-managed service-account key and no routine Owner or Editor role.
3. Only the roles required by the current Firebase Hosting deployment. The
   authoritative baseline currently uses Firebase Hosting Admin plus the
   read-only API-key visibility needed by the CLI; verify actual current CLI
   behavior before granting either and remove any unnecessary permission.
4. A GitHub OIDC provider whose attribute mapping includes subject, repository,
   and ref and whose condition requires both:
   `assertion.repository == 'speeddesigns/cvusd-calendars'` and
   `assertion.ref == 'refs/heads/main'`.
5. Prefer immutable repository/owner ID claims in addition to names when current
   GitHub/Google support and verified identifiers permit it.
6. A service-account impersonation binding limited to the CVUSD repository
   principal, with the provider's branch condition providing the second gate.
7. A protected `main` branch and production environment with required checks,
   normal pull-request deployment, blocked force pushes/deletions, and a narrow
   owner-approved emergency path.

Verify that a wrong repository and a non-`main` ref cannot obtain the deployment
identity, including manual workflow dispatch from another branch.

## Billing, Quotas, and Static-Hosting Limits

Firebase Hosting is static; there is no application instance count or runtime
autoscaling control to configure. Record that control as not applicable rather
than inventing a scaling setting.

Before an approved production release, verify and document:

- Firebase plan and billing-account association;
- budget alert thresholds, notification recipients, and incident owner;
- that budgets alert but do not enforce a hard spend cap;
- current Hosting storage, data-transfer, release-retention, and applicable API
  quotas from official product documentation and the project itself;
- immutable asset caching, short dataset caching, and document cache policy;
- monthly usage review and thresholds for abnormal transfer or release growth;
- the supported containment action if traffic, transfer, storage, or billing
  becomes abnormal.

Do not record time-sensitive numeric quotas from memory. Verify them against the
current [Firebase Hosting usage and pricing documentation](https://firebase.google.com/docs/hosting/usage-quotas-pricing)
and [Cloud Billing budget documentation](https://cloud.google.com/billing/docs/how-to/budgets)
during the approved external audit.

## Monitoring and User-Visible Diagnostics

The viewer already distinguishes dataset load failure from an empty result set.
The proposed production signals are:

- GitHub Actions build/test/auth/deploy status;
- public HTTPS checks for `/`, `/index.html`, and
  `/data/cvusd_events.json`;
- Hosting response status, latency, cache-hit state, and transfer volume when
  project-specific request logging is justified and approved;
- alerting for root or dataset 404/5xx, failed deployment, certificate/DNS
  failure, and abnormal transfer/cost;
- cost-aware log retention, exclusions, recipients, and incident ownership;
- a dataset hash/count/window/source-error check against the approved release.

See the current [Firebase Hosting request logs and metrics guidance](https://firebase.google.com/docs/hosting/web-request-logs-and-metrics)
when designing external logging. Do not enable logging, retention, or alerting
without reviewing privacy, cost, and exact project scope.

## Deployment Gate

Before an approved deployment:

1. Confirm the current task explicitly authorizes the target deployment.
2. Confirm `git status` and the exact commit/ref intended for release.
3. Confirm the active specification, plan, tasks, and constitution gate.
4. Complete the `KNOWLEDGE.md` dataset validation.
5. Complete functional, security, accessibility, and integration checks
   appropriate to the change.
6. Run a locked install, `npm test`, and production build with Node.js 24.
7. Confirm no secret and no hub production identifier appears in the diff.
8. Verify project, site, service account, WIF condition, IAM, billing, quotas,
   monitoring, GitHub ruleset/environment, and explicit subdomain approval.
9. Confirm a known-good release and rollback owner.

Use the protected GitHub workflow as the normal deployment path. Do not deploy
from a local service-account key. The repository workflow installs the lockfile,
runs the complete test command, obtains short-lived Google credentials, and
deploys only Hosting to `dooley-world-cvusd`.

## Post-Deployment Verification

After an approved workflow completes:

1. Inspect the workflow run, authenticated principal, project, and release ID.
2. Request `/`, `/index.html`, and `/data/cvusd_events.json` from both the
   Firebase Hosting URL and approved custom domain.
3. Require valid HTTPS, expected content types, no-cache document policy, short
   dataset cache, immutable hashed assets, and reviewed security headers on both
   document paths.
4. Compare the deployed dataset hash, metadata, count, window, and source errors
   with the checked-in public mirror.
5. Smoke test load, filter combinations, pagination, empty state, details,
   source links, keyboard focus/return, narrow layout, and dataset failure
   diagnostics.
6. Confirm there is no console error or unexpected network request.
7. Confirm the hub remains available and independently deployable.

The current root-header mismatch documented in `docs/governance-alignment.md`
must be fixed and tested under tasks T019-T020 before a release is represented
as fully aligned.

## Rollback

1. Stop further production deployments and record the incident time, release,
   workflow, commit, and symptoms.
2. Identify the last known-good Firebase Hosting release and repository commit.
3. Prefer restoring the prior Hosting release through the approved production
   control, then create a revert pull request so repository and production
   converge. Do not rewrite protected Git history.
4. For a dataset incident, restore the previous byte-identical archive/public
   mirror pair and rerun validation before deployment.
5. For DNS or certificate incidents, escalate to the central parent-zone owner.
   This project must not edit or obtain authority over the parent zone.
6. Re-run all post-deployment verification and record recovery time and outcome.

## Incident Recovery

Classify the incident before acting:

- **Source/data**: preserve the last validated dataset, stop promotion, record
  source errors/coverage gaps, reproduce with a scratch output, and update
  `KNOWLEDGE.md` when a source or workaround changes.
- **Build/deployment**: inspect the workflow and release, contain further
  deploys, restore the known-good release, and revert through review.
- **Hosting/header**: compare root/index/data/assets, cache and security headers,
  then restore the last known-good Hosting config/release.
- **DNS/certificate**: use the central zone owner and Firebase domain status;
  retain the isolated `web.app` endpoint for diagnosis.
- **Billing/quota/traffic**: notify the owner, inspect project usage and budget
  signals, apply only pre-approved supported containment, and preserve evidence.
- **Credential/IAM**: disable the affected workflow/provider or remove the
  narrow binding, inspect audit evidence, rotate only credentials that actually
  exist, and never create a key as a recovery shortcut.

After recovery, document root cause, user impact, timeline, evidence, rollback,
verification, cost, and tracked prevention work.

## Central DNS Boundary

The parent-zone owner must explicitly approve `cvusd.dooley.world` and create,
change, or remove only the Firebase-provided verification/routing records. The
CVUSD project receives no Cloud DNS IAM, nameserver delegation, credential, or
automation authority for `dooley.world`.

Public DNS and HTTPS currently work, but this repository does not contain the
required approval record. Treat the custom domain as approval pending. The
central rollback is record removal/reversion; the project-specific `web.app`
endpoint remains isolated from the hub.

## External Verification Checklist

These checks await an approved, authenticated fresh task:

- [ ] GitHub default branch, ruleset, production environment, Actions variables,
  workflow permissions, and recent run history.
- [ ] Google Cloud project number, ownership, enabled APIs, Firebase project,
  Hosting site, and absence of hub/cross-project access.
- [ ] Deployment service account roles, impersonation policy, and zero
  user-managed keys.
- [ ] WIF issuer, mapping, repository plus `main` condition, and negative tests.
- [ ] Billing association, budgets, recipients, quotas, usage, retention, and
  supported containment.
- [ ] Logs, metrics, uptime checks, alerts, recipients, retention, and cost.
- [ ] Written custom-domain approval, central DNS ownership, certificate, and
  absence of parent-zone authority in this project.

Completing a checkbox records evidence; it does not authorize a mutation.
