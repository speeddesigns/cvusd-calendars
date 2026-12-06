import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import test from "node:test";

const emulatorHost = process.env.FIREBASE_HOSTING_EMULATOR_HOST ?? "127.0.0.1:5000";
const baseUrl = `http://${emulatorHost}`;

async function request(path) {
  return fetch(new URL(path, baseUrl), { redirect: "manual" });
}

function header(response, name) {
  const value = response.headers.get(name);
  assert.ok(
    value,
    `${response.url} is missing ${name}; received ${JSON.stringify(Object.fromEntries(response.headers.entries()))}`,
  );
  return value;
}

function assertDocumentSecurity(response) {
  assert.equal(header(response, "x-content-type-options"), "nosniff");
  assert.equal(header(response, "referrer-policy"), "strict-origin-when-cross-origin");
  assert.equal(header(response, "x-frame-options"), "SAMEORIGIN");
  const csp = header(response, "content-security-policy");
  for (const directive of [
    "default-src 'self'",
    "base-uri 'none'",
    "connect-src 'self'",
    "frame-ancestors 'self'",
    "object-src 'none'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
  ]) {
    assert.ok(csp.includes(directive), `CSP is missing ${directive}`);
  }
  const permissionsPolicy = header(response, "permissions-policy");
  for (const feature of ["camera=()", "geolocation=()", "microphone=()", "payment=()", "usb=()"]) {
    assert.ok(permissionsPolicy.includes(feature), `Permissions-Policy is missing ${feature}`);
  }
}

test("Firebase Hosting serves root and index with identical document policy", async () => {
  const [root, index] = await Promise.all([request("/"), request("/index.html")]);
  assert.equal(root.status, 200);
  assert.equal(index.status, 200);
  assert.match(header(root, "content-type"), /^text\/html\b/i);
  assert.match(header(index, "content-type"), /^text\/html\b/i);
  assert.match(header(root, "cache-control"), /max-age=0/i);
  assert.match(header(index, "cache-control"), /max-age=0/i);
  assertDocumentSecurity(root);
  assertDocumentSecurity(index);
  for (const name of [
    "cache-control",
    "content-security-policy",
    "permissions-policy",
    "referrer-policy",
    "x-content-type-options",
    "x-frame-options",
  ]) {
    assert.equal(header(root, name), header(index, name), `${name} differs between / and /index.html`);
  }
  assert.equal(await root.text(), await index.text());
});

test("Firebase Hosting applies expected asset, data, and 404 behavior", async () => {
  const assets = await readdir(new URL("../dist/assets/", import.meta.url));
  const script = assets.find((name) => /^index-.*\.js$/.test(name));
  const stylesheet = assets.find((name) => /^index-.*\.css$/.test(name));
  assert.ok(script, "missing hashed JavaScript asset");
  assert.ok(stylesheet, "missing hashed CSS asset");

  const [scriptResponse, styleResponse, dataResponse, missingResponse] = await Promise.all([
    request(`/assets/${script}`),
    request(`/assets/${stylesheet}`),
    request("/data/cvusd_events.json"),
    request("/this-route-must-not-exist"),
  ]);

  assert.equal(scriptResponse.status, 200);
  assert.match(header(scriptResponse, "content-type"), /javascript/i);
  assert.match(header(scriptResponse, "cache-control"), /max-age=31536000/i);
  assert.match(header(scriptResponse, "cache-control"), /immutable/i);

  assert.equal(styleResponse.status, 200);
  assert.match(header(styleResponse, "content-type"), /^text\/css\b/i);
  assert.match(header(styleResponse, "cache-control"), /max-age=31536000/i);
  assert.match(header(styleResponse, "cache-control"), /immutable/i);

  assert.equal(dataResponse.status, 200);
  assert.match(header(dataResponse, "content-type"), /^application\/json\b/i);
  assert.match(header(dataResponse, "cache-control"), /max-age=300/i);
  assert.match(header(dataResponse, "cache-control"), /must-revalidate/i);
  const dataset = await dataResponse.json();
  assert.equal(dataset.metadata.event_count, dataset.events.length);

  assert.equal(missingResponse.status, 404);
  assert.match(header(missingResponse, "content-type"), /^text\/html\b/i);
});
