import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";

const compareCodePoints = (left, right) => (left < right ? -1 : left > right ? 1 : 0);
const limits = {
  events: 25_000,
  title: 300,
  description: 20_000,
  descriptionText: 10_000,
  location: 500,
  url: 2_048,
};
const eventKeys = [
  "all_day",
  "description",
  "description_text",
  "end",
  "end_time_known",
  "id",
  "location",
  "published_via",
  "source_calendar",
  "source_event_id",
  "start",
  "timezone",
  "title",
  "url",
];

function assertSafeWebUrl(value, label) {
  assert.ok(value.length <= limits.url, `${label} exceeds the URL bound`);
  const parsed = new URL(value);
  assert.equal(parsed.protocol, "https:", `${label} must use HTTPS`);
  assert.ok(parsed.hostname, `${label} must include a hostname`);
  assert.equal(parsed.username, "", `${label} must not contain URL credentials`);
  assert.equal(parsed.password, "", `${label} must not contain URL credentials`);
}

function collectPublishedUrls(value, path = "dataset", result = []) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectPublishedUrls(item, `${path}[${index}]`, result));
  } else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      const itemPath = `${path}.${key}`;
      if (
        typeof item === "string"
        && item
        && (key === "url" || key === "endpoint" || key === "endpoint_template" || key.endsWith("_url") || (key === "feed_id" && item.includes("://")))
      ) {
        result.push([itemPath, item]);
      }
      collectPublishedUrls(item, itemPath, result);
    }
  }
  return result;
}

function pythonCommand() {
  const candidates = [
    process.env.CVUSD_PYTHON ? [process.env.CVUSD_PYTHON] : null,
    ["python3"],
    ["python"],
    ["py", "-3"],
    process.platform === "win32" && process.env.USERPROFILE
      ? [join(process.env.USERPROFILE, ".cache", "codex-runtimes", "codex-primary-runtime", "dependencies", "python", "python.exe")]
      : null,
  ].filter(Boolean);
  for (const command of candidates) {
    const result = spawnSync(command[0], [...command.slice(1), "--version"], { encoding: "utf8" });
    if (result.status === 0) return command;
  }
  throw new Error("Python 3 is required for collector validation tests; set CVUSD_PYTHON to its executable");
}

test("keeps the dated archive and deployable dataset identical and valid", async () => {
  const mirror = await readFile(new URL("../public/data/cvusd_events.json", import.meta.url));
  const archiveNames = (await readdir(new URL("../data/", import.meta.url)))
    .filter((name) => /^cvusd_events_.*\.json$/.test(name));
  assert.ok(archiveNames.length > 0, "expected at least one dated archive");

  const dataset = JSON.parse(mirror.toString("utf8"));
  const events = dataset.events;
  const intendedArchiveName = `cvusd_events_${dataset.metadata.window_start}_to_${dataset.metadata.window_end_inclusive}.json`;
  assert.ok(archiveNames.includes(intendedArchiveName), `missing intended dated archive ${intendedArchiveName}`);
  const intendedArchive = await readFile(new URL(`../data/${intendedArchiveName}`, import.meta.url));
  assert.ok(intendedArchive.equals(mirror), "the intended dated archive does not match the deployable mirror");

  assert.deepEqual(
    Object.keys(dataset).sort(),
    ["discovery", "events", "metadata", "publication_calendars", "reference_calendars", "source_calendars"],
  );
  assert.ok(events.length <= limits.events, "event count exceeds the publication bound");
  assert.equal(dataset.metadata.event_count, events.length);
  assert.equal(new Set(events.map((event) => event.id)).size, events.length);
  assert.equal(dataset.discovery.errors.length, dataset.metadata.source_error_count);
  assert.equal(dataset.metadata.publication_calendar_count, dataset.publication_calendars.length);
  assert.equal(dataset.metadata.source_calendar_count, dataset.source_calendars.length);
  assert.equal(dataset.metadata.official_organization_count, dataset.discovery.official_organizations.length);
  assert.equal(dataset.discovery.errors.length, 0, "a dataset with collection errors is not promotable");

  for (const [path, value] of collectPublishedUrls(dataset)) assertSafeWebUrl(value, path);

  const windowStart = dataset.metadata.window_start;
  const windowEnd = dataset.metadata.window_end_inclusive;
  for (const event of events) {
    assert.deepEqual(Object.keys(event).sort(), eventKeys, `${event.id} has an incomplete or unexpected schema`);
    assert.match(event.id, /^[0-9a-f]{24}$/);
    assert.ok(event.source_event_id, `${event.id} is missing its source event ID`);
    assert.ok(event.title && event.title.length <= limits.title, `${event.id} has an invalid title`);
    assert.ok(event.description.length <= limits.description, `${event.id} has an oversized description`);
    assert.ok(event.description_text.length <= limits.descriptionText, `${event.id} has oversized display text`);
    assert.ok(event.location.length <= limits.location, `${event.id} has an oversized location`);
    assert.doesNotThrow(() => new Intl.DateTimeFormat("en-US", { timeZone: event.timezone }));
    const startDate = event.start.slice(0, 10);
    assert.ok(startDate >= windowStart && startDate <= windowEnd, `${event.id} is outside the collection window`);
    assert.ok(event.source_calendar?.calendar_id, `${event.id} is missing source identity`);
    assert.ok(event.source_calendar?.calendar_name, `${event.id} is missing source calendar name`);
    assert.ok(event.source_calendar?.feed_id, `${event.id} is missing source feed identity`);
    assert.ok(event.source_calendar?.feed_source, `${event.id} is missing source feed type`);
    assert.ok(event.published_via?.length > 0, `${event.id} is missing publication provenance`);
    for (const publication of event.published_via) {
      assert.ok(publication.calendar_key, `${event.id} has incomplete publication identity`);
      assert.ok(publication.organization, `${event.id} has incomplete publication organization`);
      assertSafeWebUrl(publication.calendar_page_url, `${event.id} publication page`);
      assertSafeWebUrl(publication.endpoint, `${event.id} publication endpoint`);
    }
    if (event.all_day) {
      assert.match(event.start, /^\d{4}-\d{2}-\d{2}$/);
      assert.match(event.end, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(event.end > event.start, `${event.id} has a non-exclusive all-day end`);
    } else {
      assert.match(event.start, /T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
      assert.match(event.end, /T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
      assert.ok(Date.parse(event.end) >= Date.parse(event.start), `${event.id} has a negative interval`);
      if (event.end_time_known) {
        assert.ok(Date.parse(event.end) > Date.parse(event.start), `${event.id} has a non-positive known interval`);
      }
    }
  }

  const sorted = [...events].sort((left, right) => {
    return compareCodePoints(left.start, right.start)
      || compareCodePoints(left.title.toLowerCase(), right.title.toLowerCase())
      || compareCodePoints(left.id, right.id);
  });
  assert.deepEqual(events.map((event) => event.id), sorted.map((event) => event.id));
});

test("collector validation rejects unsafe candidates and preserves validated outputs atomically", () => {
  const [python, ...pythonArgs] = pythonCommand();
  const contract = String.raw`
import copy
import importlib.util
import json
import pathlib
import sys
import tempfile

root = pathlib.Path.cwd()
spec = importlib.util.spec_from_file_location("build_dataset", root / "scripts" / "build_dataset.py")
module = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = module
spec.loader.exec_module(module)
dataset = json.loads((root / "public" / "data" / "cvusd_events.json").read_text(encoding="utf-8"))

module.validate_dataset(dataset)

def rejected(label, mutate):
    candidate = copy.deepcopy(dataset)
    mutate(candidate)
    try:
        module.validate_dataset(candidate)
    except module.DatasetValidationError:
        return
    raise AssertionError(f"validation accepted {label}")

rejected("unsafe URL", lambda value: value["events"][0].__setitem__("url", "javascript:alert(1)"))
rejected("oversized title", lambda value: value["events"][0].__setitem__("title", "x" * (module.MAX_EVENT_TITLE_CHARS + 1)))
rejected("missing provenance", lambda value: value["events"][0].__setitem__("published_via", []))
rejected("missing source", lambda value: value["events"][0].pop("source_calendar"))
rejected("naive time", lambda value: value["events"][0].update({"all_day": False, "start": "2026-08-02T12:00:00", "end": "2026-08-02T13:00:00"}))
rejected("invalid timezone", lambda value: value["events"][0].__setitem__("timezone", "Not/AZone"))
rejected("negative interval", lambda value: value["events"][0].update({"all_day": True, "start": "2026-08-03", "end": "2026-08-02"}))
rejected("duplicate identity", lambda value: value["events"].append(copy.deepcopy(value["events"][0])))
rejected("tampered identity", lambda value: value["events"][0].__setitem__("id", "0" * 24))
rejected("nondeterministic order", lambda value: value["events"].__setitem__(slice(0, 2), list(reversed(value["events"][:2]))))
rejected("collection error", lambda value: (value["discovery"]["errors"].append({"stage": "test", "error": "failed"}), value["metadata"].__setitem__("source_error_count", 1)))

for unsafe in ("http://www.cv.k12.ca.us/calendar", "https://example.invalid/calendar", "https://user:pass@www.cv.k12.ca.us/calendar"):
    try:
        module.validate_fetch_url(unsafe)
    except module.SourceValidationError:
        pass
    else:
        raise AssertionError(f"source validation accepted {unsafe}")

class FakeHeaders:
    def __init__(self, content_type, content_length=None):
        self.content_type = content_type
        self.content_length = content_length
    def get_content_type(self):
        return self.content_type
    def get_content_charset(self):
        return "utf-8"
    def get(self, name):
        return self.content_length if name == "Content-Length" else None

class FakeResponse:
    def __init__(self, final_url, content_type="text/html", body=b"ok", content_length=None):
        self.final_url = final_url
        self.headers = FakeHeaders(content_type, content_length)
        self.body = body
    def __enter__(self):
        return self
    def __exit__(self, *_):
        return False
    def geturl(self):
        return self.final_url
    def read(self, maximum):
        return self.body[:maximum]

def rejected_response(label, response, accept="text/html,*/*"):
    original = module.urlopen
    module.urlopen = lambda *_args, **_kwargs: response
    try:
        try:
            module.fetch_text("https://www.cv.k12.ca.us/calendar", accept=accept, retries=1)
        except module.SourceValidationError:
            return
        raise AssertionError(f"fetch accepted {label}")
    finally:
        module.urlopen = original

rejected_response("unapproved redirect", FakeResponse("https://example.invalid/calendar"))
rejected_response("wrong content type", FakeResponse("https://www.cv.k12.ca.us/calendar", "application/octet-stream"))
rejected_response("oversized declared response", FakeResponse("https://www.cv.k12.ca.us/calendar", content_length=str(module.MAX_RESPONSE_BYTES + 1)))
rejected_response("oversized streamed response", FakeResponse("https://www.cv.k12.ca.us/calendar", body=b"x" * (module.MAX_RESPONSE_BYTES + 1)))

with tempfile.TemporaryDirectory() as directory:
    archive = pathlib.Path(directory) / "archive.json"
    mirror = pathlib.Path(directory) / "mirror.json"
    archive.write_text("validated archive", encoding="utf-8")
    mirror.write_text("validated mirror", encoding="utf-8")
    invalid = copy.deepcopy(dataset)
    invalid["events"][0]["url"] = "javascript:alert(1)"
    try:
        module.promote_dataset(invalid, [archive, mirror])
    except module.DatasetValidationError:
        pass
    else:
        raise AssertionError("invalid data was promoted")
    assert archive.read_text(encoding="utf-8") == "validated archive"
    assert mirror.read_text(encoding="utf-8") == "validated mirror"
    module.promote_dataset(dataset, [archive, mirror])
    assert archive.read_bytes() == mirror.read_bytes()
`;
  const result = spawnSync(python, [...pythonArgs, "-c", contract], {
    cwd: new URL("..", import.meta.url),
    encoding: "utf8",
  });
  assert.equal(result.status, 0, [result.stdout, result.stderr].filter(Boolean).join("\n"));
});
