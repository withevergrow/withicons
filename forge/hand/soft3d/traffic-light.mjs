// forge/hand/soft3d/traffic-light.mjs — a traffic light: a dark rounded housing on a short pole with three big glowing lamps, red over amber over green, each sitting in a recessed socket under a small visor. Replaces the generated blue-grey lump whose tiny lights were lost.
const N = 'traffic-light'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra = {}, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const rr = (x, y, w, h, r) => `M${q(x + r, y)}L${q(x + w - r, y)}A${f(r)} ${f(r)} 0 0 1 ${q(x + w, y + r)}L${q(x + w, y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${q(x + w - r, y + h)}L${q(x + r, y + h)}A${f(r)} ${f(r)} 0 0 1 ${q(x, y + h - r)}L${q(x, y + r)}A${f(r)} ${f(r)} 0 0 1 ${q(x + r, y)}Z`
const poly = (...p) => 'M' + p.map(([x, y]) => q(x, y)).join('L') + 'Z'
// move an absolute M L C Q H V A Z path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// soft contact shadow on the ground
const ground = (cx, cy, rx, ry = 1.2) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(ry * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 face light from the upper left, 1 diagonal tone, 2 rounded across x, 3 rounded across y, 4 glossy glow
const GR = (...use) => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.32), stop(0.35, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.4), stop(0.4, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.32)]],
  ['radialGradient', { id: id(4), cx: 0.36, cy: 0.3, r: 0.75 }, [stop(0, SN, 0.85), stop(0.28, SN, 0.25), stop(0.55, SN, 0), stop(1, SH, 0.28)]],
].filter(g => use.includes(+g[1].id.split('-').pop()))]
// a solid: thickness wall (colour + shade), the face, its light, a thin rim
const solid = (d, c, { cls = 'wm-k', g = 0, dx = 0.45, dy = 0.55, sh = 0.3, rim = 0.22, n = 3, base } = {}) => {
  const o = []
  if (dx || dy) { const W = wall(base || d, dx, dy, n); o.push(P(W, { fill: c }, cls), P(W, { fill: SH, 'fill-opacity': sh }, cls)) }
  o.push(P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls))
  if (rim) o.push(S(d, SH, 0.4, { 'stroke-opacity': rim }, cls))
  return o
}
// a thick rounded tube along a path: wall, body, light
const tube = (d, c, w, { cls = 'wm-k', g = 2, dx = 0.3, dy = 0.4, sh = 0.3 } = {}) => [S(mv(d, dx, dy), c, w, {}, cls), S(mv(d, dx, dy), SH, w, { 'stroke-opacity': sh }, cls), S(d, c, w, {}, cls), S(d, u(g), w, {}, cls)]
// Roles: housing c1, red c2, amber c3, green c4. Motion: whole wm-k (pulse, pop), lamps wm-a (fill).
const SH = v('shadow', '#141414'), SN = v('shine', '#FFFFFF')
const C1 = v('c1', '#383838'), C2 = v('c2', '#E53935'), C3 = v('c3', '#FFB300'), C4 = v('c4', '#43A047')
export default function render() {
  const out = [GR(0, 2, 4), ...ground(12.4, 21.6, 5.6, 1)]
  // pole stub and housing
  out.push(...solid(rr(10.9, 18.6, 2.2, 2.9, 0.5), C1, { g: 2, dx: 0.25, dy: 0, n: 1, rim: 0.3 }))
  const BODY = rr(6.4, 1.6, 11.2, 17.8, 3.6)
  out.push(...solid(BODY, C1, { dx: 0.6, dy: 0.6, n: 3, sh: 0.4, rim: 0 }))
  out.push(P(BODY, { fill: SN, 'fill-opacity': 0.06 }))
  out.push(S(BODY, SN, 0.4, { 'stroke-opacity': 0.22 }))
  out.push(S('M7.3 16.5V5.4Q7.3 2.5 10.2 2.5H13', SN, 0.55, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  // the lamps
  for (const [y, c] of [[5.95, C2], [10.5, C3], [15.05, C4]]) {
    out.push(P(ell(12, y, 2.95), { fill: SH, 'fill-opacity': 0.55 }))
    out.push(P(ell(12, y, 2.45), { fill: c }, 'wm-a'), P(ell(12, y, 2.45), { fill: u(4) }, 'wm-a'))
    out.push(S(`M${q(12.4, y + 2.05)}A2.1 2.1 0 0 0 ${q(14.1, y + 0.4)}`, SH, 0.35, { 'stroke-opacity': 0.25 }, 'wm-a'))
    // visor over the lamp
    out.push(P(`M${q(8.7, y - 0.2)}A3.3 3.3 0 0 1 ${q(15.3, y - 0.2)}L${q(14.7, y - 0.2)}A2.7 2.85 0 0 0 ${q(9.3, y - 0.2)}Z`, { fill: C1 }))
    out.push(P(`M${q(8.7, y - 0.2)}A3.3 3.3 0 0 1 ${q(15.3, y - 0.2)}L${q(14.7, y - 0.2)}A2.7 2.85 0 0 0 ${q(9.3, y - 0.2)}Z`, { fill: SN, 'fill-opacity': 0.16 }))
  }
  return out
}
