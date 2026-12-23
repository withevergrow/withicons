// forge/hand/soft3d/rotate-3d.mjs — a ring arrow turning round a small solid cube.
// One of the soft3d arrow family: a solid of even thickness, extruded down and right: wall, lit rim, face, two soft crown
// steps, one shine. Every step is opaque and spans all parts, so shaft and head meet without a seam. Roles: c1, c2 cube.
const N = 'rotate-3d'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SN = v('shine', '#FFFFFF'), SH = v('shadow', '#1D2130'), C1 = v('c1', '#1FAE9E'), DK = v('shadow', '#07564F')
const C2 = v('c2', '#F7A51E'), DK2 = v('shadow', '#9A4B00')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, ...s) => ['linearGradient', { id: id(n), gradientUnits: 'userSpaceOnUse', x1, y1, x2, y2 }, s.map(a => stop(...a))]
// the light falls from the upper left; k lifts the crown steps
const light = (n, k, dk) => lin(n, 6.13, 1.73, 18.83, 21.47, [0, SN, 0.24 + k], [0.5, SN, 0.03 + k * 0.8], [0.5, SN, 0.03 + k * 0.8], [1, dk, 0.2 - k])
const mv = (d, dx, dy) => d.replace(/([MLCA])([^MLCAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
// close copies in one path: the thickness, without gaps
const wall = (d, dx, dy, n = 5) => Array.from({ length: n + 1 }, (_, i) => mv(d, dx * i / n, dy * i / n)).join('')
const S = (d, stroke, w, o, cls) => ['path', { d, stroke, 'stroke-width': f(w), ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
const F = (d, fill, o, cls) => ['path', { d, fill, ...(o < 1 ? { 'fill-opacity': o } : {}), class: cls }]
// centre lines, back to front: [motion class, path]
const G = [
  [['wm-k', 'M4.76 15.45C5.91 17.62 7.98 19.16 10.39 19.64C12.8 20.12 15.3 19.5 17.2 17.94C19.1 16.38 20.2 14.06 20.2 11.6C20.2 9.14 19.1 6.82 17.2 5.26C15.3 3.7 12.8 3.08 10.39 3.56C7.98 4.04 5.91 5.58 4.76 7.75'],
    ['wm-a', 'M4.76 3.79L4.76 7.75L8.72 7.75']],
]
const W = 2.7
export default function render() {
  const out = [['defs', {}, [
    lin(0, 0, 1.73, 0, 22.77, [0, DK, 0.42], [1, DK, 0.72]), light(1, 0, DK), light(2, 0.08, DK), light(3, 0.16, DK),
    ['radialGradient', { id: id(9), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, SH, 0.34), stop(0.45, SH, 0.2), stop(1, SH, 0)]],
  ]], ['ellipse', { cx: 12.45, cy: 22.4, rx: 7.79, ry: 1.5, fill: u(9), class: 'wm-shadow' }]]
  for (const g of G) {
    const C = C1, k = 0
    for (const [c, d, w = W] of g) { const t = wall(d, w * 0.11, w * 0.1 + 0.95); out.push(S(t, C, w, 1, c), S(t, u(k), w, 1, c)) }
    for (const [c, d, w = W] of g) out.push(S(d, C, w, 1, c), S(d, SN, w, 0.5, c))
    // [width, shift right, shift down, light]
    for (const [q, dx, dy, l] of [[0.86, 0.035, 0.04, 1], [0.58, -0.035, -0.045, 2], [0.3, -0.08, -0.1, 3]])
      for (const [c, d, w = W] of g) { const p = mv(d, w * dx, w * dy); out.push(S(p, C, w * q, 1, c), S(p, u(k + l), w * q, 1, c)) }
  }
  // the cube: thickness, three lit faces, bright front edges
  const E = (d, fill, o = 1) => ['path', { d, fill, stroke: fill, 'stroke-width': 0.9, 'stroke-linejoin': 'round', ...(o < 1 ? { opacity: o } : {}), class: 'wm-a' }]
  out.push(E('M13 9.1L15.94 10.8L15.94 14.2L13 15.9L10.06 14.2L10.06 10.8Z', C2), F('M13 9.1L15.94 10.8L13 12.5L10.06 10.8Z', SN, 0.42, 'wm-a'), F('M10.06 10.8L13 12.5L13 15.9L10.06 14.2Z', SN, 0.08, 'wm-a'), F('M15.94 10.8L15.94 14.2L13 15.9L13 12.5Z', DK2, 0.42, 'wm-a'),
    S('M10.61 10.85L13 12.23L15.39 10.85', SN, 0.4, 0.75, 'wm-a'), S('M13 12.5L13 15.4', SN, 0.4, 0.4, 'wm-a'))
  out.push(S("M7.37 4.19C9.02 3.15 10.97 2.7 12.91 2.91", SN, 0.46, 0.72, 'wm-shine'))
  return out
}
