// forge/hand/soft3d/calendar-minus.mjs: a pillowy calendar with a red header band and graphite rings, a chunky raised red minus bar across the page (the old all-white page vanished on white).
const N = 'calendar-minus'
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
// a status chip (check or plus): white rim, glossy solid, a white glyph with a soft drop
const chip = (cx, cy, r, c, glyph) => [
  P(ell(cx + 0.45, cy + 0.85, r + 0.3), { fill: SH, 'fill-opacity': 0.14 }, 'wm-s'),
  P(ell(cx, cy, r + 0.55), { fill: SN, 'fill-opacity': 0.92 }, 'wm-s'),
  ...solid(ell(cx, cy, r), c, 'wm-s', 0, 0),
  S(glyph(0.25, 0.4), SH, 1.35, 0.25, 'wm-s'), S(glyph(0, 0), SN, 1.3, 1, 'wm-s'),
  S(`M${f(cx - r * 0.62)} ${f(cy - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${f(cx - r * 0.15)} ${f(cy - r * 0.66)}`, SN, 0.45, 0.55, 'wm-shine'),
]
const PAGE = v('c1', '#F4F6FB'), CRED = v('c2', '#EF4B43'), RING = v('c3', '#454B5E')
export default function render() {
  const x = 2.6, y = 4.4, w = 18.8, h = 16, r = 3.4, hb = 5
  const head = `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + hb)}H${f(x)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
  const out = [['defs', {}, GR()], ...ground(12.2, 21.7, 9.2), ...solid(rr(x, y, w, h, r), PAGE, 'wm-k', 0, 0.22),
    P(head, { fill: CRED }), P(head, { fill: u(0) }),
    P(`M${f(x)} ${f(y + hb)}H${f(x + w)}V${f(y + hb + 0.8)}H${f(x)}Z`, { fill: SH, 'fill-opacity': 0.12 }),
    S(`M${f(x + r)} ${f(y + 0.9)}H${f(x + w - r - 1.5)}`, SN, 0.55, 0.6, 'wm-shine'),
    P(rr(x + 0.9, y + hb + 0.8, w - 1.8, h - hb - 1.7, 2.6), { fill: SH, 'fill-opacity': 0.05 })]
  for (const k of [0.28, 0.72]) {
    const rx = x + w * k
    out.push(P(ell(rx + 0.2, y + 1.9, 1.1, 0.8), { fill: SH, 'fill-opacity': 0.3 }))
    out.push(...solid(rr(rx - 0.95, y - 2.2, 1.9, 4.6, 0.95), RING, 'wm-k', 0, 0))
    out.push(S(`M${f(rx - 0.3)} ${f(y - 1.4)}V${f(y + 1)}`, SN, 0.4, 0.6, 'wm-shine'))
  }
  const bar = rr(6.6, 12.6, 10.8, 3.4, 1.7)
  out.push(P(rr(6.9, 13.3, 10.8, 3.4, 1.7), { fill: SH, 'fill-opacity': 0.14 }, 'wm-a'), ...solid(bar, CRED, 'wm-a', 0, 0),
    S('M8.3 13.4H13.2', SN, 0.55, 0.7, 'wm-shine'))
  return out
}
