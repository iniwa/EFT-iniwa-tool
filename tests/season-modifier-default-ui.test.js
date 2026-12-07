import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRenderer, nextTick } from 'vue'
import { createRouter, createMemoryHistory } from 'vue-router'
import { parse, compileScript } from '@vue/compiler-sfc'

const source = await readFile(new URL('../src/components/SeasonModifierBuilder.vue', import.meta.url), 'utf8')
const compiled = compileScript(parse(source).descriptor, { id: 'season-default-test', inlineTemplate: true }).content
  .replace(/from (['"])([^'"]+)\1/g, (_, quote, path) => `from '${path.startsWith('.') ? new URL('../src/components/' + path, import.meta.url).href : import.meta.resolve(path)}'`)
const { default: Builder } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`)

test('actual builder defaults the unqualified view to Season 2 and preserves explicit/empty query fallbacks', async () => {
  const node = (tag = '') => ({ tag, props: {}, children: [], parent: null, addEventListener() {}, removeEventListener() {} })
  const renderer = createRenderer({
    createElement: node, createText: text => ({ ...node(), text }), createComment: node,
    setText: (el, text) => { el.text = text }, setElementText: (el, text) => { el.text = text },
    parentNode: el => el.parent, nextSibling: el => el.parent?.children[el.parent.children.indexOf(el) + 1] || null,
    patchProp: (el, key, _, value) => { el.props[key] = value },
    insert(el, parent, anchor) { if (el.parent) el.parent.children.splice(el.parent.children.indexOf(el), 1); el.parent = parent; const i = anchor ? parent.children.indexOf(anchor) : -1; parent.children.splice(i < 0 ? parent.children.length : i, 0, el) },
    remove(el) { if (el.parent) el.parent.children.splice(el.parent.children.indexOf(el), 1); el.parent = null },
  })
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/', name: 'season-builds', component: {} }] })
  const root = node('root')
  const all = el => el.children.flatMap(child => [child, ...all(child)])
  const selectedSeason = () => all(root).find(el => el.props.id === 'modifier-season')?.props.value

  const cases = [
    [{}, 'untar-control-2026'],
    [{ season: 'untar-control-2026' }, 'untar-control-2026'],
    [{ season: 'kord-breach-2026' }, 'kord-breach-2026'],
    [{ season: '' }, 'kord-breach-2026'],
    [{ season: null }, 'kord-breach-2026'],
    [{ season: 'future-unknown' }, 'kord-breach-2026'],
    [{ season: ['kord-breach-2026', 'untar-control-2026'] }, 'kord-breach-2026'],
  ]
  for (const [query, expected] of cases) {
    await router.push({ path: '/', query })
    const app = renderer.createApp(Builder).use(router)
    app.mount(root); await nextTick()
    assert.equal(selectedSeason(), expected, JSON.stringify(query))
    app.unmount()
  }
})
