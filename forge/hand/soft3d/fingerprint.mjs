// forge/hand/soft3d/fingerprint.mjs: a fingerprint of clean concentric ridges, all one even round thickness: an outer arch, an inner loop and a core (inner ones wm-a). Role: c1.
const N = 'fingerprint'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, { fill: c, ...(o < 1 ? { 'fill-opacity': o } : {}) }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the thickness towards the lower right
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' '))
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.2 * k), SH, o, 'wm-shadow'))
// light from the upper left on a face (0), diagonal light on flat slabs (1)
const GR = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.52), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.38), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.2)]],
]]
// keep only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out.slice(1)); out[0] = ['defs', {}, out[0][2].filter(g => s.includes(`#${g[1].id})`))]; return out }
const C = v('c1', '#4F86F0')
const ridge = (d, cls) => [S(mv(d, 0.15, 0.35), C, 2.3, 1, cls), S(mv(d, 0.3, 0.65), C, 2.3, 1, cls), S(mv(d, 0.3, 0.65), SH, 2.3, 0.38, cls),
  S(d, C, 2.3, 1, cls), S(d, SN, 2.3, 0.3, cls), S(mv(d, 0.09, 0.1), C, 1.9, 1, cls), S(mv(d, -0.1, -0.12), SN, 0.95, 0.18, cls)]
export default function render() {
  return fin([GR,
    ...ground(12, 22.5, 8),
    ...ridge('M3.4 15.8V10.4A8.5 8.5 0 0 1 20.4 10.4V13.4C20.4 15.6 20.1 17.4 19.4 19', 'wm-k'),
    ...ridge('M8.7 20.3C7.9 18.3 7.6 16.4 7.6 14.2V10.4A4.3 4.3 0 0 1 16.2 10.4V14.4C16.2 16.6 15.9 18.6 15.2 20.4', 'wm-a'),
    ...ridge('M11.9 10.4V20.4', 'wm-a'),
    S('M5.6 5.9A7.6 7.6 0 0 1 9.4 3', SN, 0.6, 0.75, 'wm-shine'),
  ])
}
