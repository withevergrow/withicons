// forge/hand/clay/cloud-sun-rain.mjs — the whole clay sun behind a sky-blue cloud with three blue drops of rain below. The generated sun was
// chopped into a comb along the cloud and the rain was pink. Cloud c1, sun c2 with accent rays, rain c3.
// Every object is the generator's own clay object (_clay-core.mjs), built whole and scaled into place, so shape, gloss
// and thickness match its solo icon; nothing is cut where objects overlap.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
import { exact } from '../../styles/_clay-model.mjs'
import { ringsD } from '../../styles/_clay-path.mjs'
import * as F from '../../styles/_clay-field.mjs'

const r2 = n => Math.round(n * 100) / 100
const role = (r, hex) => `var(--with-clay-${r}, ${hex})`
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
const CLOUD = 'M7 19A4.5 4.5 0 0 1 6.2 10.1A6.2 6.2 0 0 1 18.1 10.6A4.25 4.25 0 0 1 17.25 19Z'
const SUN = disc(12, 12, 4.5)
// sun rays at the given angles (0 = right, clockwise)
const rays = as => as.map(a => { const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); return `M${r2(12 + 8 * c)} ${r2(12 + 8 * s)}L${r2(12 + 10 * c)} ${r2(12 + 10 * s)}` }).join('')

// the skeleton shape the clay model expects
function skeleton(name, parts) {
  const paths = parts.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = paths.filter((p, i) => parts[i].fill).map(p => ({ d: p.d, subs: p.subs, set: setOf(p.subs.map(s => s.pts)) }))
  return { name, paths, fills, cutouts: [], lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
// scale path data by s and move it by (tx, ty); relative segments stay relative and never drift
function place(d, s, tx, ty) {
  let x = 0, y = 0, X = 0, Y = 0, sx = 0, sy = 0, out = ''
  for (const [, c, rest] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const v = (rest.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
    if (c === 'z' || c === 'Z') { out += 'z'; x = sx; y = sy; X = r2(x * s + tx); Y = r2(y * s + ty); continue }
    const C = c.toUpperCase(), rel = c !== C, step = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, A: 7 }[C]
    for (let i = 0; i < v.length; i += step) {
      const q = v.slice(i, i + step), o = [], bx = x, by = y
      const ax = u => { x = rel ? bx + u : u; return r2(x * s + tx) }, ay = u => { y = rel ? by + u : u; return r2(y * s + ty) }
      let nx = X, ny = Y
      if (C === 'H') { nx = ax(q[0]); o.push(r2(nx - X)) }
      else if (C === 'V') { ny = ay(q[0]); o.push(r2(ny - Y)) }
      else if (C === 'A') { nx = ax(q[5]); ny = ay(q[6]); o.push(r2(q[0] * s), r2(q[1] * s), q[2], q[3], q[4], r2(nx - X), r2(ny - Y)) }
      else for (let k = 0; k < step; k += 2) { nx = ax(q[k]); ny = ay(q[k + 1]); if (C === 'M') { o.push(nx, ny); sx = x; sy = y } else o.push(r2(nx - X), r2(ny - Y)) }
      X = nx; Y = ny
      out += (C === 'M' ? 'M' : C.toLowerCase()) + o.map((n, k) => (k && n >= 0 ? ' ' : '') + String(n).replace(/^(-?)0\./, '$1.')).join('')
    }
  }
  return out
}
// one whole clay object, scaled by s so that its centre lands on (cx, cy); colours: { role: [role, fallback] }.
// Its own floor shadow is dropped (the icon has one, under everything).
function object(name, parts, s, cx, cy, cls, colors) {
  const tx = cx - 12 * s, ty = cy - 11 * s, nodes = build(skeleton(name, parts))
  const paint = (v, m) => typeof v === 'string' ? v.replace(/var\(--with-clay-([a-z0-9]+), (#[0-9A-Fa-f]+)\)/g, (_, r, h) => m[r] ? role(...m[r]) : role(r, h)) : v
  const grads = nodes[0][2].map(([t, a, stops]) => {
    const b = { ...a }
    for (const k in b) if (/^(x|y|cx|cy|r|fx|fy)[12]?$/.test(k)) b[k] = r2(b[k] * s + (/x/.test(k) ? tx : /y/.test(k) ? ty : 0))
    return [t, b, stops.map(([n, q]) => [n, { ...q, 'stop-color': paint(q['stop-color'], colors) }])]
  })
  const draw = nodes.slice(1).filter(n => n[1].class !== 'wm-shadow').map(([t, a]) => {
    const b = { ...a, d: place(a.d, s, tx, ty), fill: paint(a.fill, colors), class: a.class !== 'wm-shine' ? cls : cls === 'wm-k' ? 'wm-shine' : cls + ' wm-shine' }
    if (b['stroke-width']) b['stroke-width'] = r2(b['stroke-width'] * s)
    return [t, b]
  })
  return { grads, nodes: draw }
}
// distance field of an object's faces (the stroked nodes)
const field = o => { const G = F.field(1.2); for (const [, a] of o.nodes) if (a.stroke) F.region(parsePath(a.d).map(p => p.pts), 1.2, G); return exact(G) }
// the soft contact shade an object in front lays on the one behind it: no gap, no outline
function contact(back, front, hex, cls, spread = [0.6, 0.38, 0.18], dx = 0.1, dy = 0.15) {
  const B = F.offset(field(back), 0.08), G = F.shift(field(front), Math.round(dx / F.H), Math.round(dy / F.H), 1)
  return spread.map(w => ringsD(F.trace(F.intersect(F.offset(F.copy(G), -w), B), 0.012, 0.1), 0.06, 2)).filter(Boolean)
    .map(d => ['path', { d, fill: role('shadow', hex), 'fill-opacity': 0.09, class: cls }])
}
// put the layers together: one defs node, one floor shadow { x, y, rx }, then the objects back to front
function scene(name, floor, layers) {
  const defs = [], out = [], { x, y, rx, hex } = floor, ry = Math.min(1.35, 0.7 + rx * 0.06), id = () => `wg-clay-${name}-${defs.length}`
  const stop = (offset, o) => ['stop', { offset, 'stop-color': role('shadow', hex), 'stop-opacity': o }]
  const g = id()
  defs.push(['radialGradient', { id: g, cx: x, cy: y, r: r2(rx * 1.15), gradientUnits: 'userSpaceOnUse' }, [stop(0, 0.3), stop(0.55, 0.2), stop(1, 0)]])
  out.push(['path', { d: ellD(x, y, rx * 1.15, ry * 1.35), fill: `url(#${g})`, class: 'wm-shadow' }])
  out.push(['path', { d: ellD(x, y, rx * 0.7, ry * 0.62), fill: role('shadow', hex), 'fill-opacity': 0.13, class: 'wm-shadow' }])
  for (const L of layers) {
    if (Array.isArray(L)) { out.push(...L); continue }
    const ids = {}
    const use = v => typeof v === 'string' ? v.replace(/url\(#([^)]+)\)/, (_, k) => `url(#${ids[k]})`) : v
    const used = new Set(L.nodes.flatMap(([, a]) => [a.fill, a.stroke]).map(v => (/url\(#([^)]+)\)/.exec(v || '') || [])[1]))
    for (const [t, a, st] of L.grads) if (used.has(a.id)) { ids[a.id] = id(); defs.push([t, { ...a, id: ids[a.id] }, st]) }
    out.push(...L.nodes.map(([t, a]) => [t, a.stroke ? { ...a, fill: use(a.fill), stroke: use(a.stroke) } : { ...a, fill: use(a.fill) }]))
  }
  return [['defs', {}, defs], ...out]
}

export default function render() {
  const sun = object('sun', [{ d: SUN, fill: true }, { d: rays([135, 180, 225, 270, 315]), plate: 'A' }], 0.64, 7.7, 7.9, 'wm-a', { c1: ['c2', '#FFC53D'], tint: ['shine', '#FFF4C6'], shadow: ['shadow', '#7A3600'], c2: ['accent', '#FF8A4C'], c3: ['accent', '#FF5C97'] })
  const cloud = object('cloud', [{ d: CLOUD, fill: true }], 0.74, 14.8, 9.9, 'wm-k', { c1: ['c1', '#4EA8FF'], tint: ['tint', '#DCEEFF'], shadow: ['shadow', '#0E2D70'] })
  const rain = object('cloud-rain', [{ d: 'M5.7 8L3.7 12M12.7 8L10.7 12M19.7 8L17.7 12' }], 0.66, 14.8, 19.55, 'wm-s', { c1: ['c3', '#2F7BF0'], tint: ['c3', '#6FB4FF'], shadow: ['shadow', '#0E2D70'] })
  return scene('cloud-sun-rain', { x: 14.5, y: 22.4, rx: 6.6, hex: '#0E2D70' }, [rain, sun, contact(sun, cloud, '#7A3600', 'wm-a'), cloud])
}
