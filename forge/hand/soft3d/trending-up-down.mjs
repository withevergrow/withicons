// forge/hand/soft3d/trending-up-down.mjs — a green climbing trend crossing over a red falling one.
// One of the soft3d arrow family: a solid of even thickness, extruded down and right: wall, lit rim, face, two soft crown
// steps, one shine. Every step is opaque and spans all parts, so shaft and head meet without a seam. Roles: c1 climbs, c2 falls.
const N = 'trending-up-down'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SN = v('shine', '#FFFFFF'), SH = v('shadow', '#1D2130'), C1 = v('c1', '#34B65A'), DK = v('shadow', '#0B5A28')
const C2 = v('c2', '#EB4640'), DK2 = v('shadow', '#840F1A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, ...s) => ['linearGradient', { id: id(n), gradientUnits: 'userSpaceOnUse', x1, y1, x2, y2 }, s.map(a => stop(...a))]
// the light falls from the upper left; k lifts the crown steps
const light = (n, k, dk) => lin(n, 4.56, 2.45, 18.63, 19.35, [0, SN, 0.24 + k], [0.5, SN, 0.03 + k * 0.8], [0.5, SN, 0.03 + k * 0.8], [1, dk, 0.2 - k])
const mv = (d, dx, dy) => d.replace(/([MLCA])([^MLCAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
// close copies in one path: the thickness, without gaps
const wall = (d, dx, dy, n = 5) => Array.from({ length: n + 1 }, (_, i) => mv(d, dx * i / n, dy * i / n)).join('')
const S = (d, stroke, w, o, cls) => ['path', { d, stroke, 'stroke-width': f(w), ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
const F = (d, fill, o, cls) => ['path', { d, fill, ...(o < 1 ? { 'fill-opacity': o } : {}), class: cls }]
// centre lines, back to front: [motion class, path]
const G = [
  [['wm-k', 'M3 4.2L6.4 7.6L8.8 5.2L20.2 17.9'],
    ['wm-a', 'M15.4 17.9L20.2 17.9L20.2 13.1']],
  [['wm-k', 'M3 17.6L6.4 14.2L8.8 16.6L20.2 3.9'],
    ['wm-a', 'M15.4 3.9L20.2 3.9L20.2 8.7']],
]
const W = 2.9
export default function render() {
  const out = [['defs', {}, [
    lin(0, 0, 2.45, 0, 20.65, [0, DK, 0.42], [1, DK, 0.72]), light(1, 0, DK), light(2, 0.08, DK), light(3, 0.16, DK),
    ['radialGradient', { id: id(9), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, SH, 0.34), stop(0.45, SH, 0.2), stop(1, SH, 0)]],
    lin(4, 0, 2.45, 0, 20.65, [0, DK2, 0.42], [1, DK2, 0.72]), light(5, 0, DK2), light(6, 0.08, DK2), light(7, 0.16, DK2),
  ]], ['ellipse', { cx: 11.8, cy: 20.9, rx: 10.6, ry: 1.5, fill: u(9), class: 'wm-shadow' }]]
  G.forEach((g, i) => {
    const C = i ? C1 : C2, k = i ? 0 : 4 // the falling trend is behind
    for (const [c, d, w = W] of g) { const t = wall(d, w * 0.11, w * 0.1 + 0.95); out.push(S(t, C, w, 1, c), S(t, u(k), w, 1, c)) }
    for (const [c, d, w = W] of g) out.push(S(d, C, w, 1, c), S(d, SN, w, 0.5, c))
    // [width, shift right, shift down, light]
    for (const [q, dx, dy, l] of [[0.86, 0.035, 0.04, 1], [0.58, -0.035, -0.045, 2], [0.3, -0.08, -0.1, 3]])
      for (const [c, d, w = W] of g) { const p = mv(d, w * dx, w * dy); out.push(S(p, C, w * q, 1, c), S(p, u(k + l), w * q, 1, c)) }
  })
  out.push(S("M11.7 12.33L17.4 5.98", SN, 0.49, 0.72, 'wm-shine'))
  return out
}
