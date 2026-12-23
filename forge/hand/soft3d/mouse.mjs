// forge/hand/soft3d/mouse.mjs — a light grey computer mouse from above: two split buttons, a blue scroll wheel in a dark slot and a soft palm rest.
// Replaces the black capsule with a blue belt. Roles: body c1, seams c2, wheel c3, slot c4.
const N = 'mouse'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const rr = (x, y, w, h, r) => `M${q(x + r, y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${q(x + w, y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${q(x + w - r, y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${q(x, y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${q(x + r, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#DDE3EB'), C2 = v('c2', '#8D99AB'), C3 = v('c3', '#3B82F6'), C4 = v('c4', '#4A566B')
export default function render() {
  const BODY = 'M12 1.8C16.4 1.8 18.8 4.6 19.1 8.6C19.3 10.6 19.4 12.4 19.2 14.4C18.8 18.4 16 21 12 21C8 21 5.2 18.4 4.8 14.4C4.6 12.4 4.7 10.6 4.9 8.6C5.2 4.6 7.6 1.8 12 1.8Z'
  return [['defs', {}, GR(0, 1)], ...ground(12.3, 21.6, 7.6, 1.2),
    ...solid(BODY, C1, 'wm-k', 0, 0.45, 0.55, 0.36),
    S('M4.9 11.2C9.4 12.6 14.6 12.6 19.1 11.2M12 2V12.1', C2, 0.55), S('M5 11.8C9.4 13.2 14.6 13.2 19 11.8', SN, 0.4, 0.8, 'wm-shine'),
    P(rr(10.2, 4.4, 3.6, 5.8, 1.8), { fill: C4 }), ...solid(rr(10.95, 5.1, 2.1, 4.4, 1.05), C3, 'wm-k', 1, 0.05, 0.15), S('M11.2 6.5H12.8M11.2 7.4H12.8M11.2 8.3H12.8', SH, 0.3, 0.35),
    S('M6.6 9C6.7 6.6 7.6 4.8 9.2 3.9', SN, 1, 0.95, 'wm-shine'), S('M7 15.6C7.5 17.2 8.4 18.3 9.8 18.9', SN, 0.7, 0.85, 'wm-shine')]
}
