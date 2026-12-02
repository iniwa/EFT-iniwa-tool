import assert from 'node:assert/strict';
import test from 'node:test';
import 'fake-indexeddb/auto';
import { ref } from 'vue';
import { API_URL, AUTO_UPDATE_MS, RATE_LIMIT_MS } from '../src/data/constants.js';

globalThis.localStorage = { getItem: () => null, setItem: () => {} };
const { useApiData } = await import('../src/composables/useApiData.js');
const api = useApiData();
const { APP_CACHE_KEY, ITEM_DB_CACHE_KEY, loadDB, updateDB } = api;
const cooldownKey = 'eft_fetch_cooldowns_v313';
const now = Date.now();
const oldContext = { gameMode: 'pvp', lang: 'en', lastFetchTime: now };
const oldMain = {
  ...oldContext,
  tasks: [{ id: 'old-task', name: 'Old task' }],
  hideoutStations: [{ id: 'old-station', name: 'Old station' }],
};
const oldItems = { ...oldContext, items: [{ id: 'old-item', name: 'Old item' }] };
const newItem = { id: 'new-item', name: 'New item' };
const newMain = {
  tasks: [{ id: 'new-task', name: 'New task' }],
  hideoutStations: [{ id: 'new-station', name: 'New station' }],
  items: [newItem],
  maps: [{ name: 'New map' }],
  ammo: [{ item: newItem }],
};

test('refresh in another context preserves both known legacy cache records', async (t) => {
  await updateDB(APP_CACHE_KEY, () => oldMain);
  await updateDB(ITEM_DB_CACHE_KEY, () => oldItems);
  t.mock.method(console, 'error', () => {});
  t.mock.method(globalThis, 'fetch', async (url) => {
    if (url !== API_URL) return new Response('', { status: 503 });
    // The fallback requests main data first and then the item database.
    return Response.json({ data: newMain });
  });

  assert.equal(await api.initFromCache('pve', 'ja'), true);
  assert.deepEqual(api.taskData.value, []);
  assert.deepEqual(api.itemDb.value, []);
  const loading = ref(false);
  const error = ref(null);
  await api.fetchData('pve', 'ja', false, loading, error);
  assert.equal(loading.value, false);
  assert.equal(error.value, null);
  assert.equal(api.taskData.value[0].id, 'new-task');
  assert.equal(api.hideoutData.value[0].id, 'new-station');
  assert.equal(api.itemDb.value[0].id, 'new-item');

  const mainCache = await loadDB(APP_CACHE_KEY);
  const itemCache = await loadDB(ITEM_DB_CACHE_KEY);
  assert.deepEqual(mainCache.contexts['regular:en'], oldMain);
  assert.deepEqual(itemCache.contexts['regular:en'], oldItems);
  assert.deepEqual(mainCache.tasks, mainCache.contexts['pve:ja'].tasks);
  assert.deepEqual(itemCache.items, itemCache.contexts['pve:ja'].items);
  assert.equal(await api.initFromCache('regular', 'en'), false);
  assert.equal(api.taskData.value[0].id, 'old-task');
  assert.equal(api.hideoutData.value[0].id, 'old-station');
  assert.equal(api.itemDb.value[0].id, 'old-item');
});

test('freshness boundary and failed refresh retain the matching last-known-good cache', async (t) => {
  const context = 'regular:en';
  const expired = { ...oldMain, lastFetchTime: now - AUTO_UPDATE_MS };
  const mainCache = { ...expired, contexts: { [context]: expired } };
  const itemCache = { ...oldItems, contexts: { [context]: oldItems } };
  await updateDB(APP_CACHE_KEY, () => mainCache);
  await updateDB(ITEM_DB_CACHE_KEY, () => itemCache);
  await updateDB(cooldownKey, () => ({ [context]: now - RATE_LIMIT_MS + 1 }));
  let time = now - 1;
  t.mock.method(Date, 'now', () => time);
  t.mock.method(console, 'error', () => {});
  const fetch = t.mock.method(globalThis, 'fetch', async () =>
    new Response('', { status: 503 }),
  );

  assert.equal(await api.initFromCache('regular', 'en'), false);
  time = now;
  assert.equal(await api.initFromCache('regular', 'en'), true);
  await api.fetchData('regular', 'en');
  assert.equal(fetch.mock.callCount(), 0);

  time = now + 1;
  await api.fetchData('regular', 'en');
  const urls = fetch.mock.calls.map(({ arguments: [url] }) => url);
  assert.equal(urls.filter((url) => url === API_URL).length, 1);
  assert.ok(urls.some((url) => url.startsWith('https://json.tarkov.dev/regular/')));
  assert.equal(api.taskData.value[0].id, 'old-task');
  assert.equal(api.hideoutData.value[0].id, 'old-station');
  assert.equal(api.itemDb.value[0].id, 'old-item');
  assert.ok(api.dataWarning.value);
  assert.deepEqual(await loadDB(APP_CACHE_KEY), mainCache);
  assert.deepEqual(await loadDB(ITEM_DB_CACHE_KEY), itemCache);
  assert.equal((await loadDB(cooldownKey))[context], time);

  await api.fetchData('regular', 'en');
  assert.equal(fetch.mock.callCount(), urls.length);
});
