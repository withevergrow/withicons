// forge/hand/soft3d/ticket-check.mjs — the family's coral ticket, validated: a raised green disc with a white check stamped on it beside the tear line. Roles: card c1, disc accent. Motion: the disc pops (wm-s) near 12 12.
const N = 'ticket-check'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#7A1C22')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, op = 1, cls) => P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls)
const S = (d, c, w, op = 1, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// run a point function over an absolute M L C Q A Z path (arcs keep their radii)
const map = (d, fn) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => {
  const n = s.trim().split(/[\s,]+/).map(Number), o = [], k = c === 'A' ? 5 : 0
  for (let i = 0; i < n.length; i += k + 2) o.push(...n.slice(i, i + k), ...fn(n[i + k], n[i + k + 1]).map(f))
  return c + o.join(' ')
})
const mv = (d, dx, dy) => map(d, (x, y) => [x + dx, y + dy])
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.2 * k), SH, o, 'wm-shadow'))
// a solid: thickness to the lower right (colour + shade), the face, its light g, a thin rim
const blk = (d, c, { dx = 0.45, dy = 0.7, g = 0, rim = 0.25, cls, n = 3 } = {}) => {
  const W = Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
  return [...(dx || dy ? [F(W, c, 1, cls), F(W, SH, 0.42, cls)] : []), F(d, c, 1, cls), F(d, u(g), 1, cls), ...(rim ? [S(d, SH, 0.35, rim, cls)] : [])]
}
// the family badge: a small raised 3D disc on a white ring, with a white glyph in a soft dark edge (survives pale disc colours)
const badge = (glyph, col, { cx = 17.8, cy = 17.6, r = 4.3, cls = 'wm-s', w = 1.3, ring = true } = {}) => [F(ell(cx + 0.35, cy + 0.65, r + 0.45), SH, 0.3, cls),
  ...(ring ? [F(ell(cx, cy, r + 0.55), SN, 1, cls)] : []), F(ell(cx + 0.2, cy + 0.45, r), col, 1, cls), F(ell(cx + 0.2, cy + 0.45, r), SH, 0.42, cls), F(ell(cx, cy, r), col, 1, cls), F(ell(cx, cy, r), u(1), 1, cls),
  S(mv(glyph, cx, cy), SH, w + 0.6, 0.34, cls), S(mv(glyph, cx + 0.14, cy + 0.26), SH, w, 0.28, cls), S(mv(glyph, cx, cy), SN, w, 1, cls)]
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const CARD = v('c1', '#F0544F'), COL = v('accent', '#2EB56B')
const T = 'M4 5.2L20 5.2A2 2 0 0 1 22 7.2L22 9.6A2.2 2.2 0 0 0 22 14L22 16.4A2 2 0 0 1 20 18.4L4 18.4A2 2 0 0 1 2 16.4L2 14A2.2 2.2 0 0 0 2 9.6L2 7.2A2 2 0 0 1 4 5.2Z'

export default function render() {
  return fin([
    ...ground(12, 21.2, 9.6),
    ...blk(T, CARD, { dx: 0.3, dy: 0.8, rim: 0.15 }),
    S('M17.4 7.4L17.4 8.4M17.4 11.3L17.4 12.3M17.4 15.2L17.4 16.2', SH, 1.15, 0.6),
    S('M4.2 6.1L12.6 6.1', SN, 0.6, 0.75, 'wm-shine'),
    ...badge('M-2 0.1L-0.5 1.6L2.1 -1.5', COL, { cx: 10.2, cy: 11.8, r: 4.2, w: 1.4 }),
  ])
}
