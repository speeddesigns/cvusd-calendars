# Quickstart: Validate the Governance Bootstrap

Run these checks from the `cvusd-calendars` repository root. They are
non-destructive apart from the ignored local production build output.

## 1. Confirm scope and active feature

```powershell
git status --short --branch
Get-Content -Raw .specify\feature.json
Get-Content -Raw AGENTS.md
```

Expected: the active feature is `specs/002-governance-alignment`; only intended
bootstrap files appear in the worktree; the root instructions route future
tasks to local governance and verification.

## 2. Verify the pinned baseline and local platform copy

When the read-only `dooley-world` checkout is attached, compare normalized text:

```powershell
node -e "const fs=require('fs');const n=s=>s.replace(/\r\n/g,'\n').trim();const l=n(fs.readFileSync('.specify/memory/constitution.md','utf8'));const u=n(fs.readFileSync('../dooley-world/.specify/memory/constitution.md','utf8'));const m=l.match(/<!-- BEGIN VERBATIM DOOLEY WORLD CONSTITUTION 1\.0\.0 -->\n\n([\s\S]*?)\n\n<!-- END VERBATIM DOOLEY WORLD CONSTITUTION 1\.0\.0 -->/);if(!m||n(m[1])!==u)process.exit(1)"
node -e "const fs=require('fs');const n=s=>s.replace(/\r\n/g,'\n');if(n(fs.readFileSync('docs/platform-direction.md','utf8'))!==n(fs.readFileSync('../dooley-world/docs/platform-direction.md','utf8')))process.exit(1)"
```

Expected: both commands exit successfully. Future tasks do not require the
sibling checkout because the adopted content is stored locally.

## 3. Check operator sessions before requesting action

Run only the commands that are installed:

```powershell
gh auth status
gcloud auth list --filter="status:ACTIVE"
& '.\node_modules\.bin\firebase.cmd' login:list
```

Expected: an existing session is reused. If a CLI is missing or signed out,
record that state. Do not initiate login unless a separately approved external
task requires it; never substitute browser automation or a long-lived credential.

## 4. Validate the checked-in dataset

```powershell
$dataset = Get-Content public\data\cvusd_events.json -Raw | ConvertFrom-Json
$dataset.metadata | ConvertTo-Json
($dataset.events.id | Sort-Object -Unique).Count
$dataset.events.Count
$dataset.discovery.errors.Count
Compare-Object `
  (Get-Content data\cvusd_events_2026-08-02_to_2027-08-02.json -Raw) `
  (Get-Content public\data\cvusd_events.json -Raw)
```

Expected: unique IDs and metadata count equal the event count, errors are
understood, and `Compare-Object` returns no difference. Complete the additional
ordering, time-window, temporal, provenance, and URL checks documented in
`KNOWLEDGE.md` and the active tasks before a data release.

## 5. Run the existing application gates

```powershell
npm test
npm run build
```

Expected: type checking, production build, dataset tests, and static build tests
all pass. The second command is intentionally repeated because the owner asked
for a distinct production-build result.

## 6. Review external proposals without executing them

Read:

- `docs/governance-alignment.md` for the architecture inventory and gap matrix;
- `docs/deployment.md` for CLI-first setup, deployment design, verification,
  rollback, and incident recovery;
- [repository-boundary.md](contracts/repository-boundary.md) for approval gates.

Do not run setup, IAM, billing, DNS, or deployment mutations until the owner has
reviewed the proposals and explicitly approved exact external targets in a fresh
chat.
