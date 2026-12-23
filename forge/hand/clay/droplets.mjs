// forge/hand/clay/droplets.mjs — two whole blue clay droplets, a big one and a small paler one behind it, each with a soft highlight. The
// generated pair had a dark slit and a yellow second drop. Big drop c1, small drop c2.
// Every object is the generator's own clay object (_clay-core.mjs), built whole and scaled into place, so shape, gloss
// and thickness match its solo icon; nothing is cut where objects overlap.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'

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
  const drop = object('droplet', [{ d: 'M12 2.5C14.5 6 19 10 19 14.5A7 7 0 0 1 5 14.5C5 10 9.5 6 12 2.5Z', fill: true }], 0.8, 9.2, 13, 'wm-k', { c1: ['c1', '#4EA8FF'], tint: ['tint', '#DCEEFF'], shadow: ['shadow', '#0E2D70'] })
  const small = object('droplet', [{ d: 'M12 2.5C14.5 6 19 10 19 14.5A7 7 0 0 1 5 14.5C5 10 9.5 6 12 2.5Z', fill: true }], 0.5, 18, 7, 'wm-a', { c1: ['c2', '#7CC4FF'], tint: ['shine', '#EEF8FF'], shadow: ['shadow', '#0E2D70'] })
  const glow = [['path', { d: 'M7.08 17.81A3.6 3.6 0 0 1 5.78 13.79', stroke: role('shine', '#FFFFFF'), 'stroke-opacity': 0.09, 'stroke-width': 1.39, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M6.93 17.7A3.6 3.6 0 0 1 5.72 13.97', stroke: role('shine', '#FFFFFF'), 'stroke-opacity': 0.11, 'stroke-width': 1.1, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M6.79 17.58A3.6 3.6 0 0 1 5.68 14.15', stroke: role('shine', '#FFFFFF'), 'stroke-opacity': 0.13, 'stroke-width': 0.82, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M6.65 17.45A3.6 3.6 0 0 1 5.64 14.34', stroke: role('shine', '#FFFFFF'), 'stroke-opacity': 0.16, 'stroke-width': 0.53, 'stroke-linecap': 'round', class: 'wm-shine' }]]
  const glint = [['path', { d: 'M16.68 10.02A2.25 2.25 0 0 1 15.86 7.5', stroke: role('shine', '#FFFFFF'), 'stroke-opacity': 0.09, 'stroke-width': 0.87, 'stroke-linecap': 'round', class: 'wm-a wm-shine' }],
    ['path', { d: 'M16.58 9.95A2.25 2.25 0 0 1 15.83 7.62', stroke: role('shine', '#FFFFFF'), 'stroke-opacity': 0.11, 'stroke-width': 0.69, 'stroke-linecap': 'round', class: 'wm-a wm-shine' }],
    ['path', { d: 'M16.49 9.87A2.25 2.25 0 0 1 15.8 7.73', stroke: role('shine', '#FFFFFF'), 'stroke-opacity': 0.13, 'stroke-width': 0.51, 'stroke-linecap': 'round', class: 'wm-a wm-shine' }],
    ['path', { d: 'M16.41 9.79A2.25 2.25 0 0 1 15.78 7.85', stroke: role('shine', '#FFFFFF'), 'stroke-opacity': 0.16, 'stroke-width': 0.33, 'stroke-linecap': 'round', class: 'wm-a wm-shine' }]]
  return scene('droplets', { x: 9.5, y: 21.3, rx: 6.4, hex: '#0E2D70' }, [small, glint, drop, glow])
}
