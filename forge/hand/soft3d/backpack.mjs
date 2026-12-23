// forge/hand/soft3d/backpack.mjs — a blue school backpack straight on: a top loop, a big flap edge with a zip, side pockets and a front pocket with a yellow buckle. Roles: bag c1, pocket c2, buckle c4. Motion: hangs from the loop; the pocket follows (wm-a).
const N = 'backpack'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#14264F')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, op = 1, cls) => P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls)
const S = (d, c, w, op = 1, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}L${f(x + w - r)} ${f(y)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}L${f(x + w)} ${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}L${f(x + r)} ${f(y + h)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}L${f(x)} ${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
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
// a round bar along a centre line: thickness, body, shaded underside, lit upper edge
const tube = (d, c, w, { cls, sh = 0.7 } = {}) => [S(mv(d, 0.3, 0.5), c, w, 1, cls), S(mv(d, 0.3, 0.5), SH, w, 0.45, cls), S(d, SH, w + 0.25, 0.35, cls), S(d, c, w, 1, cls),
  S(mv(d, w * 0.1, w * 0.14), SH, w * 0.62, 0.14, cls), S(mv(d, -w * 0.08, -w * 0.1), c, w * 0.6, 1, cls), S(mv(d, -w * 0.17, -w * 0.19), SN, w * 0.2, sh, 'wm-shine')]
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const BAG = v('c1', '#3F72D8'), POC = v('c2', '#5C90F0'), BUC = v('c4', '#FFC83D'), LOOP = v('c3', '#2C4F9E')

export default function render() {
  return fin([
    ...ground(12.2, 21.9, 8),
    ...tube('M9.6 6L9.6 4.2A2.4 2.2 0 0 1 14.4 4.2L14.4 6', LOOP, 1.5),
    ...blk(rr(2.6, 13, 4.4, 6.8, 1.5), LOOP, { dx: 0.1, dy: 0.4 }), ...blk(rr(17, 13, 4.4, 6.8, 1.5), LOOP, { dx: 0.3, dy: 0.4 }),
    ...blk('M10.6 4.8L13.4 4.8C16.9 4.8 19.4 7.4 19.4 11L19.4 18.8A2.2 2.2 0 0 1 17.2 21L6.8 21A2.2 2.2 0 0 1 4.6 18.8L4.6 11C4.6 7.4 7.1 4.8 10.6 4.8Z', BAG, { dx: 0.45, dy: 0.5 }),
    S('M7.2 10.6C8.6 9.7 15.4 9.7 16.8 10.6', SH, 0.9, 0.5, 'wm-a'), S('M7.2 11.1C8.6 10.2 15.4 10.2 16.8 11.1', SN, 0.35, 0.45, 'wm-a'),
    F(mv(rr(6.8, 13.2, 10.4, 6.4, 1.6), 0.2, 0.6), SH, 0.35, 'wm-a'), ...blk(rr(6.8, 13.2, 10.4, 6.4, 1.6), POC, { dx: 0.2, dy: 0.4, cls: 'wm-a' }), S('M7.2 15.4L16.8 15.4', SH, 0.5, 0.4, 'wm-a'),
    ...blk(rr(10.9, 14.2, 2.2, 3, 0.6), BUC, { dx: 0.15, dy: 0.3, cls: 'wm-a' }),
    S('M6 11.4C6 8.8 7.4 7 9.4 6.3', SN, 0.65, 0.85, 'wm-shine'), S('M8 14.1L10 14.1', SN, 0.45, 0.75, 'wm-shine'),
  ])
}
