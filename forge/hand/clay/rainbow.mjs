// forge/hand/clay/rainbow.mjs — five clay bands, red, yellow, green, blue and violet, lying against each other in one plump arch. The
// generated rainbow was a violet dome with an orange tunnel. Bands c1 c2 c3 c4 accent, outside in.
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
  // on long flat shapes the generator's shade bands bow out past the face: leave those out
  const box = a => { const P = parsePath(a.d).flatMap(p => p.pts), f = (k, g) => g(...P.map(p => p[k])); return [f(0, Math.min), f(1, Math.min), f(0, Math.max), f(1, Math.max)] }
  const top = nodes.slice(1).filter(n => n[1].stroke).map(n => box(n[1]))
  const bows = ([, a]) => a['fill-opacity'] < 0.12 && !top.some(b => { const c = box(a); return c[0] > b[0] - 0.12 && c[1] > b[1] - 0.12 && c[2] < b[2] + 0.12 && c[3] < b[3] + 0.12 })
  const draw = nodes.slice(1).filter(n => n[1].class !== 'wm-shadow' && !bows(n)).map(([t, a]) => {
    const b = { ...a, d: place(a.d, s, tx, ty), fill: paint(a.fill, colors), class: a.class !== 'wm-shine' ? cls : cls === 'wm-k' ? 'wm-shine' : cls + ' wm-shine' }
    if (b['stroke-width']) b['stroke-width'] = r2(b['stroke-width'] * s)
    return [t, b]
  })
  return { grads, nodes: draw }
}
// distance field of an object's faces (the stroked nodes)
const field = o => { const G = F.field(1.2); for (const [, a] of o.nodes) if (a.stroke) F.region(parsePath(a.d).map(p => p.pts), 1.2, G); return exact(G) }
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

// the bands from the outside in, their inner radii, and the arch they share (straight feet from CY down)
const BANDS = [['c1', '#FF5B5B'], ['c2', '#FFC02E'], ['c3', '#3ECB80'], ['c4', '#3F9BFF'], ['accent', '#8B6CFF']]
const CX = 12, CY = 13.8, RO = 9.9, W = 1.42
const arc = r => `M${r2(CX - r)} 24V${CY}A${r2(r)} ${r2(r)} 0 0 1 ${r2(CX + r)} ${CY}V24`

export default function render() {
  const arch = object('rainbow', [{ d: 'M-0.51 21.72L-0.51 15.34A12.51 12.51 0 0 1 24.51 15.34L24.51 21.72L17.48 21.72L17.48 15.34A5.48 5.48 0 0 0 6.52 15.34L6.52 21.72Z', fill: true }], 0.84, 12, 11.4, 'wm-k', { shadow: ['shadow', '#4A1040'] })
  // the arch is one clay object: its wall, gloss and lit lip are kept, its single colour gives way to the bands
  const [wall, face, ...gloss] = arch.nodes
  const wallF = F.region(parsePath(wall[1].d).map(p => p.pts), 1.2, F.field(1.2)), faceF = field(arch)
  const band = i => { // everything between two radii; the outer and inner bands also take the wall beyond them
    const o = i ? RO - i * W : 14, n = i < BANDS.length - 1 ? RO - (i + 1) * W : 0
    const G = F.region(parsePath(arc(o) + 'Z').map(p => p.pts), 1.2, F.field(1.2))
    return n ? F.subtract(G, F.region(parsePath(arc(n) + 'Z').map(p => p.pts), 1.2, F.field(1.2))) : G
  }
  const cut = (i, G) => ringsD(F.trace(F.intersect(band(i), G), 0.012, 0.05), 0.04, 2)
  const paint = G => BANDS.map((b, i) => ['path', { d: cut(i, G), fill: role(...b), class: 'wm-k' }])
  const seams = BANDS.slice(1).flatMap((b, i) => {
    const r = RO - (i + 1) * W, line = (q, foot, a) => ['path', { d: `M${r2(CX - q)} ${foot}V${CY}A${r2(q)} ${r2(q)} 0 0 1 ${r2(CX + q)} ${CY}V${foot}`, 'stroke-linecap': 'round', ...a }]
    return [line(r, 18.6, { stroke: role('shadow', '#4A1040'), 'stroke-opacity': 0.28, 'stroke-width': 0.26, class: 'wm-k' }), line(r - 0.4, 17.9, { stroke: role('shine', '#FFFFFF'), 'stroke-opacity': 0.42, 'stroke-width': 0.3, class: 'wm-shine' })]
  })
  arch.nodes = [...paint(wallF), ['path', { ...wall[1], fill: role('shadow', '#4A1040'), 'fill-opacity': 0.26 }], ...paint(faceF), ...seams, [face[0], { ...face[1], fill: 'none', 'stroke-opacity': 0.6 }], ...gloss.filter(n => n[1].class === 'wm-shine')]
  return scene('rainbow', { x: 12, y: 20.6, rx: 10, hex: '#24166B' }, [arch])
}
