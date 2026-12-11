// The newest styles' data lives in @withicons/web-plus, soft3d's in @withicons/soft3d (dist/web/; jsDelivr serves at most
// 150 MB per package): the runtimes must find it by themselves, from the same CDN version / node_modules folder, and
// bundled apps import it as a dependency.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(here, '..'), dist = path.join(root, 'dist'), pkgs = path.join(root, '..')
const skip = !fs.existsSync(path.join(dist, 'cdn.js')) && 'dist/ not built (node forge/build.mjs web --no-site)'
const read = f => fs.readFileSync(path.join(dist, f), 'utf8')
const homes = () => JSON.parse(/const STYLE_HOME = (\{[^\n]*\})/.exec(read('cdn.js'))[1])
const homeDirs = () => JSON.parse(/const HOME_DIR = (\{[^\n]*\})/.exec(read('cdn.js'))[1])
// the folder that holds a style's data/ and icons/: dist/ of web, web-plus, or dist/web/ of an own package (soft3d)
const folderOf = s => { const H = homes(), D = homeDirs(); return H[s] ? path.join(pkgs, H[s], D[H[s]] || 'dist/') : dist }

test('every style has its data and per-icon files in exactly one package', { skip }, () => {
  const H = homes(), styles = JSON.parse(/const styleNames = (\[[^\n]*\])/.exec(read('cdn.js'))[1])
  const D = homeDirs()
  for (const s of styles) {
    const inPlus = fs.existsSync(path.join(pkgs, 'web-plus', 'dist', 'data', s + '.js')), inWeb = fs.existsSync(path.join(dist, 'data', s + '.js'))
    assert.equal(inPlus, H[s] === 'web-plus', s + ' in web-plus')
    assert.equal(inWeb, !H[s], s + ' in web')
    assert.ok(fs.existsSync(path.join(folderOf(s), 'data', s + '.js')), s + ' data')
    assert.ok(fs.existsSync(path.join(folderOf(s), 'icons', s, 'home.js')), s + ' home.js')
  }
  if (Object.keys(H).length) {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
    for (const p of new Set(Object.values(H))) assert.equal(pkg.dependencies['@withicons/' + p], pkg.version)
    for (const s of Object.keys(H)) {
      const sub = (D[H[s]] || 'dist/').replace(/^dist\//, '')
      assert.ok(read('index.js').includes(`import('@withicons/${H[s]}/${sub}data/${s}`), s + ' chunk import')
      // the bare specifier resolves through the home package's exports
      const hp = JSON.parse(fs.readFileSync(path.join(pkgs, H[s], 'package.json'), 'utf8'))
      assert.ok(hp.exports['./' + sub + 'data/*'], H[s] + ' exports ./' + sub + 'data/*')
    }
  }
  // soft3d: its web data lives in its own package (dist/web/), next to its core and class files
  if (styles.includes('soft3d')) { assert.equal(H.soft3d, 'soft3d'); assert.equal(D.soft3d, 'dist/web/') }
})

test('withHomeBase: CDN and node_modules URLs -> the sibling package, self-hosted copies -> the same folder', { skip }, () => {
  const src = read('cdn.js')
  const fn = /function withHomeBase\(v\) \{[\s\S]*?\n\}/.exec(src)[0]
  const H = homes(), s = Object.keys(H)[0]
  if (!s) return
  const run = (base, st = s) => vm.runInNewContext(`const WITH_BASE = { url: ${JSON.stringify(base)} }; const STYLE_HOME = ${JSON.stringify(H)}; const HOME_DIR = ${JSON.stringify(homeDirs())}; function withHas(o, k) { return Object.prototype.hasOwnProperty.call(o, k) }; ${fn}; withHomeBase(${JSON.stringify(st)})`)
  assert.equal(run('https://cdn.jsdelivr.net/npm/@withicons/web@1.2.3/dist/'), 'https://cdn.jsdelivr.net/npm/@withicons/web-plus@1.2.3/dist/')
  assert.equal(run('http://localhost:5173/node_modules/@withicons/web/dist/'), 'http://localhost:5173/node_modules/@withicons/web-plus/dist/')
  assert.equal(run('https://example.com/vendor/with/'), 'https://example.com/vendor/with/')
  if (H.soft3d) {
    assert.equal(run('https://cdn.jsdelivr.net/npm/@withicons/web@1.2.3/dist/', 'soft3d'), 'https://cdn.jsdelivr.net/npm/@withicons/soft3d@1.2.3/dist/web/')
    assert.equal(run('http://localhost:5173/node_modules/@withicons/web/dist/', 'soft3d'), 'http://localhost:5173/node_modules/@withicons/soft3d/dist/web/')
    assert.equal(run('https://example.com/vendor/with/', 'soft3d'), 'https://example.com/vendor/with/')
  }
  assert.equal(run('https://cdn.jsdelivr.net/npm/@withicons/web@1.2.3/dist/', 'line'), 'https://cdn.jsdelivr.net/npm/@withicons/web@1.2.3/dist/')
  assert.ok(src.includes("withHomeBase(v) + 'icons/'") && src.includes("withHomeBase(s) + 'data/'"))
})
