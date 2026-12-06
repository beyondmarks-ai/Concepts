import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import vm from 'node:vm';
import { workspaceSignInUrl } from '../atlas/navigation.js';

const source = await readFile(new URL('../app/api/workspace-menu/route.js', import.meta.url), 'utf8');
const fixedHost = 'https://dashboard.beyondmarks.ai';
const atlas = 'https://atlas.beyondmarks.ai';
const id = '11111111-1111-4111-8111-111111111111';
const personal = { id: 'student-a', name: ' Maya Rao ', email: 'maya@example.invalid', verifiedPhone: '+919000000001', privateField: 'test-only value' };
const update = { id, title: 'Lesson available', message: 'The materials are ready.', createdAt: '2026-12-06T00:00:00Z', read: false, extra: 'test-only value' };

async function fixture(responses = {}) {
  const calls = [];
  const fetch = async (url, options) => {
    calls.push({ url, options });
    if (!Object.hasOwn(responses, url)) throw new Error('Unexpected upstream call');
    const entry = responses[url];
    if (entry instanceof Error) throw entry;
    return Response.json(entry.body, { status: entry.status ?? 200 });
  };
  const context = vm.createContext({ fetch, AbortSignal });
  const next = new vm.SyntheticModule(['NextResponse'], function () { this.setExport('NextResponse', Response); }, { context });
  const route = new vm.SourceTextModule(source, { context });
  await route.link(() => next);
  await route.evaluate();
  const request = ({ token = 'mock.session', origin = atlas, query = '' } = {}) => ({ cookies: { get: name => name === 'beyondmarks_session' && token ? { value: token } : undefined }, headers: new Headers(origin ? { origin } : {}), nextUrl: new URL(atlas + '/api/workspace-menu' + query) });
  return { api: route.namespace, calls, request };
}

const authenticated = { [fixedHost + '/api/auth']: { body: { user: personal } }, [fixedHost + '/api/notifications']: { body: { notifications: [update] } } };
const statusIs = async (call, expected) => {
  const result = await call;
  assert.equal(result.status, expected);
  assert.equal(result.headers.get('cache-control'), 'private, no-store');
  return result;
};

test('Guests do not call the shared API', async () => {
  const f = await fixture(); await statusIs(f.api.GET(f.request({ token: null })), 401); assert.equal(f.calls.length, 0);
});
test('Malformed and excessive cookies are rejected without forwarding', async () => {
  const f = await fixture();
  for (const token of ['broken', 'x'.repeat(1024) + '.value']) await statusIs(f.api.GET(f.request({ token })), 401);
  assert.equal(f.calls.length, 0);
});
test('Signed-in profile and notification response excludes unrelated user fields', async () => {
  const f = await fixture(authenticated);
  const data = await (await statusIs(f.api.GET(f.request()), 200)).json();
  assert.deepEqual(data, { profile: { id: 'student-a', name: 'Maya Rao', email: 'maya@example.invalid', phone: '+919000000001' }, notifications: [{ id, title: update.title, message: update.message, createdAt: update.createdAt, read: false }] });
});
test('The session only goes to the fixed Dashboard URLs with redirects disabled', async () => {
  const f = await fixture(authenticated); await statusIs(f.api.GET(f.request()), 200);
  assert.deepEqual(f.calls.map(call => call.url), [fixedHost + '/api/auth', fixedHost + '/api/notifications']);
  for (const { options } of f.calls) {
    assert.equal(options.headers.Cookie, 'beyondmarks_session=mock.session'); assert.equal(options.redirect, 'error'); assert.equal(options.cache, 'no-store');
  }
});
test('An expired upstream session returns guest before reading notifications', async () => {
  const f = await fixture({ [fixedHost + '/api/auth']: { status: 401, body: {} } });
  await statusIs(f.api.GET(f.request()), 401); assert.equal(f.calls.length, 1);
});
test('Auth service outage returns unavailable instead of fabricated identity', async () => {
  const f = await fixture({ [fixedHost + '/api/auth']: new Error('Synthetic outage') });
  await statusIs(f.api.GET(f.request()), 503);
});
test('Missing profile is rejected even if upstream status is 200', async () => {
  const f = await fixture({ [fixedHost + '/api/auth']: { body: {} } });
  await statusIs(f.api.GET(f.request()), 503);
});
test('An unapproved student still gets their profile when notifications are restricted', async () => {
  const f = await fixture({ ...authenticated, [fixedHost + '/api/notifications']: { status: 403, body: {} } });
  const data = await (await statusIs(f.api.GET(f.request()), 200)).json(); assert.equal(data.profile.name, 'Maya Rao'); assert.equal(data.notifications, null);
});
test('Notification outage does not remove a valid account identity', async () => {
  const f = await fixture({ ...authenticated, [fixedHost + '/api/notifications']: new Error('Synthetic outage') });
  const data = await (await statusIs(f.api.GET(f.request()), 200)).json(); assert.equal(data.profile.id, 'student-a'); assert.equal(data.notifications, null);
});
test('Valid empty notifications remain an empty array', async () => {
  const f = await fixture({ ...authenticated, [fixedHost + '/api/notifications']: { body: { notifications: [] } } });
  const data = await (await statusIs(f.api.GET(f.request()), 200)).json(); assert.deepEqual(data.notifications, []);
});
test('Only the selected notice ID is forwarded on mark-as-read', async () => {
  const f = await fixture({ [fixedHost + '/api/notifications']: { body: { notifications: [{ ...update, read: true }] } } });
  const result = await (await statusIs(f.api.POST(f.request({ query: '?id=' + id })), 200)).json();
  assert.equal(result.notifications[0].read, true);
  const [{ options }] = f.calls;
  assert.equal(options.method, 'POST'); assert.equal(options.headers.Origin, fixedHost);
  assert.deepEqual(JSON.parse(options.body), { action: 'mark-read', id });
});
test('Missing, foreign and sibling origins cannot update notifications', async () => {
  const f = await fixture();
  for (const origin of [null, 'https://example.invalid', 'https://beyondmarks.ai']) await statusIs(f.api.POST(f.request({ origin, query: '?id=' + id })), 403);
  assert.equal(f.calls.length, 0);
});
test('No signed-in session prevents notification mutations', async () => {
  const f = await fixture(); await statusIs(f.api.POST(f.request({ token: null, query: '?id=' + id })), 401); assert.equal(f.calls.length, 0);
});
test('Malformed, absent and multiple notification IDs cannot trigger bulk updates', async () => {
  const f = await fixture();
  for (const query of ['', '?id=unknown', '?id=' + id + '&id=' + id]) await statusIs(f.api.POST(f.request({ query })), 400);
  assert.equal(f.calls.length, 0);
});
test('Upstream revoked access propagates for notification writes', async () => {
  for (const status of [401, 403]) {
    const f = await fixture({ [fixedHost + '/api/notifications']: { status, body: {} } });
    await statusIs(f.api.POST(f.request({ query: '?id=' + id })), status);
  }
});
test('A failing mark operation never reports success', async () => {
  const f = await fixture({ [fixedHost + '/api/notifications']: new Error('Synthetic outage') });
  await statusIs(f.api.POST(f.request({ query: '?id=' + id })), 503);
});
test('Entry sign-in returns to the in-app empty canvas', () => {
  for (const hash of ['', '#/', '#/canvas', '#canvas', '#/canvas?chapter=4']) {
    assert.equal(workspaceSignInUrl(hash), 'https://beyondmarks.ai/?signin=1&from=atlas#/canvas/new');
  }
});
test('Sign-in preserves lesson, chapter, and normalizes a hash without slash', () => {
  assert.equal(workspaceSignInUrl('#/canvas/atlas/agent-loop?chapter=2'), 'https://beyondmarks.ai/?signin=1&from=atlas#/canvas/atlas/agent-loop?chapter=2');
  assert.equal(workspaceSignInUrl('#practice/dsa'), 'https://beyondmarks.ai/?signin=1&from=atlas#/practice/dsa');
});
