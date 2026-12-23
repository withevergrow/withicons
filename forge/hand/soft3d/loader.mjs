// forge/hand/soft3d/loader.mjs: eight equal rounded spokes around one centre, fading in even steps from full blue at the top to pale behind it. Role: c1.
const N = 'loader'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, { fill: c, ...(o < 1 ? { 'fill-opacity': o } : {}) }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the thickness towards the lower right
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.2 * k), SH, o, 'wm-shadow'))
// light from the upper left on a face (0), diagonal light on flat slabs (1)
const GR = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.52), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.38), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.2)]],
]]
// keep only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out.slice(1)); out[0] = ['defs', {}, out[0][2].filter(g => s.includes(`#${g[1].id})`))]; return out }
const C = v('c1', '#4F86F0')
// a capsule from a to b, half width h (always clockwise)
const pill = (a, b, h) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * h, ny = (b[0] - a[0]) / l * h, q = (p, s) => `${f(p[0] + s * nx)} ${f(p[1] + s * ny)}`
  return `M${q(a, -1)}L${q(b, -1)}A${h} ${h} 0 0 1 ${q(b, 1)}L${q(a, 1)}A${h} ${h} 0 0 1 ${q(a, -1)}Z`
}
const spoke = i => {
  const t = (i * 45 - 90) * Math.PI / 180, q = r => [11.9 + r * Math.cos(t), 11.3 + r * Math.sin(t)], d = pill(q(5.3), q(8.7), 1.45), k = (8 - i) % 8 * 0.1
  return [F(wall(d, 0.25, 0.55), C), F(wall(d, 0.25, 0.55), SH, 0.34), ...(k ? [F(wall(d, 0.25, 0.55), SN, k * 0.8)] : []), F(d, C), F(d, u(0)), ...(k ? [F(d, SN, k)] : []), S(d, INK, 0.3, 0.16)]
}
export default function render() {
  return fin([GR,
    ...ground(12, 22.6, 7),
    ...[0, 1, 2, 3, 4, 5, 6, 7].flatMap(spoke),
  ])
}
