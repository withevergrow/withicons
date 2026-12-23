// forge/hand/soft3d/eye-off.mjs: exactly the eye of eye.mjs with the small red off badge standing on its lower-right corner.
const N = 'eye-off'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.4, dy = 0.75, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.15 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// a pillowy solid: wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.16, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.32 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
const GR = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
]]
// the "off" badge (same as camera-off): a glossy red button with a white bar, standing in front of the whole object
const RED = v('accent', '#E8392E')
const badge = (cx, cy, r = 3.3) => {
  const d = ell(cx, cy, r), w = [1, 2, 3].map(n => mv(d, n * 0.12, n * 0.22)).join('')
  return [
    P(ell(cx + 0.45, cy + 0.85, r + 0.3), { fill: SH, 'fill-opacity': 0.14 }, 'wm-s'), P(ell(cx + 0.25, cy + 0.5, r + 0.1), { fill: SH, 'fill-opacity': 0.16 }, 'wm-s'),
    P(ell(cx, cy, r + 0.55), { fill: SN, 'fill-opacity': 0.92 }, 'wm-s'),
    P(w, { fill: RED }, 'wm-s'), P(w, { fill: SH, 'fill-opacity': 0.3 }, 'wm-s'), P(d, { fill: RED }, 'wm-s'), P(d, { fill: u(0) }, 'wm-s'),
    S(`M${f(cx - r * 0.5)} ${f(cy + r * 0.5)}L${f(cx + r * 0.5)} ${f(cy - r * 0.5)}`, SH, 1.35, 0.25, 'wm-s'),
    S(`M${f(cx - r * 0.52)} ${f(cy + r * 0.42)}L${f(cx + r * 0.48)} ${f(cy - r * 0.58)}`, SN, 1.3, 1, 'wm-s'),
    S(`M${f(cx - r * 0.62)} ${f(cy - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${f(cx - r * 0.15)} ${f(cy - r * 0.66)}`, SN, 0.45, 0.55, 'wm-shine'),
  ]
}
export default function render() {
  return [GR(),
    ...ground(12, 20.9, 8.8),
    ...solid('M1.6 11.79C4.04 7.15 7.7 4.71 11.84 4.71C15.99 4.71 19.65 7.15 22.09 11.79C19.65 16.42 15.99 18.86 11.84 18.86C7.7 18.86 4.04 16.42 1.6 11.79Z', v('c4', '#EEF1F6'), 'wm-k', 0, 0.35, 0.45, 0.8),
    ...solid(ell(11.9, 11.8, 4.5), v('c1', '#3D8BF2'), 'wm-a', 0, 0.16, 0.15, 0.25),
    P(ell(11.9, 11.8, 2.1), { fill: v('ink', '#2B2F3A') }, 'wm-a'),
    P(ell(10.5, 10.4, 1.1), { fill: SN, 'fill-opacity': 0.95 }, 'wm-a'),
    P(ell(13.4, 13.4, 0.45), { fill: SN, 'fill-opacity': 0.6 }, 'wm-a'),
    S('M4.6 10C6.6 7.6 8.6 6.4 11.2 6.2', SN, 0.65, 0.85, 'wm-shine'),
    ...badge(18, 17.4),
  ]
}
