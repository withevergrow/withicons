// forge/hand/soft3d/calendar-search.mjs: an intact pillowy calendar (red header, rings, date chips) with a separate 3D magnifier (rim, glass lens, chunky handle) in front at the lower right.
const N = 'calendar-search'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path (for the rounded wall under each solid)
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.35, dy = 0.65, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.25 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// pillow light from the upper left (0) and a soft diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a pillowy solid: rounded wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.14) => [P(wall(d), { fill: c }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.3 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a puffy tube along a centre line: wall, body, light
const tube = (d, c, w, cls = 'wm-k') => [S(mv(d, 0.3, 0.6), c, w, 1, cls), S(mv(d, 0.3, 0.6), SH, w, 0.3, cls), S(d, c, w, 1, cls), S(d, u(0), w, 1, cls)]
// a soft pillowy calendar: white page, rounded red header, two graphite rings, a few date dots (one red)
const PAGE = v('c1', '#F6F8FC'), CRED = v('c2', '#EF4B43'), RING = v('c3', '#454B5E')
const calendar = (x, y, w, h, dots = true) => {
  const r = 3.4, hb = 4.8, out = []
  out.push(...solid(rr(x, y, w, h, r), PAGE))
  const head = `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + hb)}H${f(x)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
  out.push(P(head, { fill: CRED }), P(head, { fill: u(0) }))
  out.push(P(`M${f(x)} ${f(y + hb)}H${f(x + w)}V${f(y + hb + 0.7)}H${f(x)}Z`, { fill: SH, 'fill-opacity': 0.1 }))
  out.push(S(`M${f(x + r)} ${f(y + 0.9)}H${f(x + w - r - 1.5)}`, SN, 0.55, 0.6, 'wm-shine'))
  if (dots) {
    const cols = [0.27, 0.5, 0.73].map(k => x + w * k), rows = [0.57, 0.8].map(k => y + h * k)
    rows.forEach((yy, j) => cols.forEach((xx, i) => {
      const hot = i === 0 && j === 0
      out.push(P(rr(xx - 1.1, yy - 0.95, 2.2, 1.9, 0.8), { fill: hot ? CRED : SH, 'fill-opacity': hot ? 1 : 0.16 }))
    }))
  }
  for (const k of [0.3, 0.7]) {
    const rx = x + w * k
    out.push(P(ell(rx + 0.2, y + 1.9, 1.1, 0.8), { fill: SH, 'fill-opacity': 0.3 }))
    out.push(...solid(rr(rx - 0.9, y - 2.1, 1.8, 4.4, 0.9), RING, 'wm-k', 0, 0))
    out.push(S(`M${f(rx - 0.3)} ${f(y - 1.3)}V${f(y + 1)}`, SN, 0.4, 0.6, 'wm-shine'))
  }
  return out
}
const RIM = v('c4', '#3D4356'), GLASS = v('tint', '#BFE3FF')
export default function render() {
  const cx = 16, cy = 15.6, R = 4.3
  return [['defs', {}, [...GR(),
      ['radialGradient', { id: id(2), cx: 0.35, cy: 0.3, r: 0.85 }, [stop(0, SN, 0.95), stop(0.4, GLASS, 0.75), stop(1, GLASS, 1)]]]],
    ...ground(12, 21.6, 9.6),
    ...calendar(2, 3.6, 16, 15),
    // magnifier lying in front: contact shadow, chunky handle, rim, glass
    P(ell(cx + 0.8, cy + 1.2, R + 0.3), { fill: SH, 'fill-opacity': 0.16 }, 'wm-s'),
    ...tube(`M${f(cx + 3.3)} ${f(cy + 3.3)}L20.9 20.9`, RIM, 2.4, 'wm-s'),
    ...solid(ell(cx, cy, R), RIM, 'wm-s', 0, 0),
    P(ell(cx, cy, R - 1.15), { fill: SN }, 'wm-s'),
    P(ell(cx, cy, R - 1.15), { fill: u(2) }, 'wm-s'),
    S(`M${f(cx - 2)} ${f(cy + 0.3)}A2 2 0 0 1 ${f(cx - 0.3)} ${f(cy - 2)}`, SN, 0.75, 0.95, 'wm-shine'),
    S(`M${f(cx - 3.4)} ${f(cy - 1.3)}A3.7 3.7 0 0 1 ${f(cx - 1.4)} ${f(cy - 3.4)}`, SN, 0.45, 0.5, 'wm-shine')]
}
