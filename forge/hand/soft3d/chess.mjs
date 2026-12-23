// forge/hand/soft3d/chess.mjs — an ivory chess knight in profile: a clear horse head with an ear, eye, nostril and cheek, a scalloped mane down the
// neck and a turned round base. Replaces the blue anvil with a red eye. Roles: ivory c1, mane and turning c2, details c3.
const N = 'chess'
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
const C1 = v('c1', '#F3E7CC'), C2 = v('c2', '#C9A76C'), C3 = v('c3', '#6B5232')
export default function render() {
  const HEAD = 'M7.6 17.4C7.6 14.4 10.6 13.4 11.4 10.8C10.3 11.4 9.3 11.4 8.6 11.8C7.9 12.8 6.9 13.4 5.8 12.9C4.6 12.4 4.1 11.2 4.6 10.1C5.6 8.2 6.4 6.6 7.8 5.1C8.4 4.5 9 4.1 9.7 3.9L10 2.1Q10.1 1.5 10.7 1.8C11.6 2.3 12.2 2.9 12.6 3.6C16.6 4.4 18.6 8 18 12C17.7 14 16.8 15.4 16.8 17.4Z'
  // mane: scallops down the back of the neck
  const MANE = 'M12.6 3.6C16.6 4.4 18.6 8 18 12C17.7 14 16.8 15.4 16.8 17.4H15C14.6 16.6 14.7 15.8 15.2 15.2C14.4 14.6 14.3 13.6 14.9 12.8C14.1 12.2 14 11 14.7 10.3C13.8 9.7 13.6 8.6 14.2 7.8C13.2 7.4 12.7 6.6 12.9 5.7C12.3 5.2 12.2 4.3 12.6 3.6Z'
  const base = (x, y, w, h, r) => [...solid(rr(x, y, w, h, r), C1, 'wm-k', 1, 0.3, 0.4, 0.3)]
  return [['defs', {}, GR(0, 1)], ...ground(12.3, 21.9, 8, 1.1),
    ...solid(HEAD, C1, 'wm-k', 0, 0.5, 0.35, 0.32),
    P(MANE, { fill: C2 }), P(MANE, { fill: u(1) }),
    S('M15.6 6.6C16.4 7.6 16.8 8.8 16.8 10M16.9 12.2C16.7 13.2 16.4 14.2 16.2 15', C3, 0.45, 0.4),
    // cheek, eye, nostril, mouth
    S('M11.4 10.8C12.6 9.8 12.8 8.4 12 7.2', C3, 0.5, 0.45), P(ell(9.3, 7.3, 0.72, 0.68), { fill: C3 }), P(ell(9.1, 7.1, 0.22), { fill: SN }, 'wm-shine'),
    P(ell(5.8, 10.5, 0.36, 0.42), { fill: C3 }), S('M5.6 12C6.4 12 7.1 11.7 7.6 11.2', C3, 0.45, 0.8), S('M10.5 3.6L10.6 2.8', C3, 0.45, 0.6),
    S('M6.6 8.6C7.1 7.6 7.7 6.7 8.4 6', SN, 0.7, 0.95, 'wm-shine'), S('M9.2 15.6C9.8 14.4 11 13.6 11.8 12.4', SN, 0.7, 0.85, 'wm-shine'),
    // turned base
    ...base(6.4, 16.4, 11.8, 2, 1), P(rr(7, 18.1, 10.6, 0.9, 0.4), { fill: C2 }), ...base(4.8, 18.6, 14.6, 2.9, 1.2),
    S('M6 19.4H14.6', SN, 0.55, 0.95, 'wm-shine')]
}
