// forge/hand/soft3d/armchair.mjs — a plump club armchair seen from the front: a tall rounded back, a light seat cushion,
// two rolled armrests standing clear of it, a darker skirt and four small wooden feet (the back pair peeks out between
// the front pair). Replaces the generated drawing whose arms, seat and back melted into one green lump.
// Roles: back + arms c1, skirt c2, feet c3, seat cushion c4. Motion: whole chair wm-k (jelly), shadow, speculars.
const N = 'armchair'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ell = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// rounded rect, clockwise
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}L${f(x + w - r)} ${f(y)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}L${f(x + w)} ${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}L${f(x + r)} ${f(y + h)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}L${f(x)} ${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move by dx, dy (absolute M L C Q A Z paths only)
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const GRADS = () => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.22)]],
  ['radialGradient', { id: id(1), cx: 0.35, cy: 0.3, r: 0.75 }, [stop(0, SN, 0.5), stop(0.45, SN, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.3), stop(0.35, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.32)]],
]]
// drawing kit over one output list: extruded blocks (shaded wall to the lower right, lit face, thin rim), lights, darks
function kit(out) {
  const blk = (d, col, o = {}) => {
    const { dx = 0.8, dy = 0.8, n = 3, g = 0, cls = 'wm-k', rim = 0.3 } = o
    if (dx || dy) { const W = wall(d, dx, dy, n); out.push(P(W, { fill: col }, cls), P(W, { fill: SH, 'fill-opacity': o.ws ?? 0.34 }, cls)) }
    out.push(P(d, { fill: col }, cls))
    if (g >= 0) out.push(P(d, { fill: url(g) }, cls))
    if (rim) out.push(P(d, { fill: 'none', stroke: SH, 'stroke-opacity': rim, 'stroke-width': 0.45 }, cls))
  }
  const line = (c, d, w, op, cls) => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-opacity': op, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  const light = (d, w = 0.55, op = 0.6, cls = 'wm-shine') => line(SN, d, w, op, cls)
  const dark = (d, w = 0.55, op = 0.25, cls = 'wm-k') => line(SH, d, w, op, cls)
  const soft = (d, op = 0.22, cls = 'wm-k', dx = 0.3, dy = 0.4) => out.push(P(mv(d, dx, dy), { fill: SH, 'fill-opacity': op }, cls))
  const shadowEll = (x, y, rx, ry) => [1, 0.8, 0.58].forEach((a, i) => out.push(P(ell(x, y, rx * a, ry * a), { fill: SH, 'fill-opacity': [0.06, 0.08, 0.11][i] }, 'wm-shadow')))
  return { blk, light, dark, soft, shadowEll }
}
const C = { c1: v('c1', '#E2A33B'), c2: v('c2', '#B97E22'), c3: v('c3', '#8E5E36'), c4: v('c4', '#F6E1A6') }

export default function render() {
  const out = []
  const { blk, light, dark, soft, shadowEll } = kit(out)
  shadowEll(12.3, 21.3, 10, 1.1)
  // back feet (in shade, behind the skirt), then the front feet under the arms
  blk(rr(7.4, 17.6, 1.3, 2.5, 0.55), C.c3, { dx: 0, dy: 0, ws: 0 })
  blk(rr(15.6, 17.6, 1.3, 2.5, 0.55), C.c3, { dx: 0, dy: 0, ws: 0 })
  out.push(P(rr(7.4, 17.6, 1.3, 2.5, 0.55) + rr(15.6, 17.6, 1.3, 2.5, 0.55), { fill: SH, 'fill-opacity': 0.3 }))
  blk(rr(3.5, 17.8, 1.7, 3.1, 0.7), C.c3, { dx: 0.4, dy: 0.3 })
  blk(rr(18.9, 17.8, 1.7, 3.1, 0.7), C.c3, { dx: 0.4, dy: 0.3 })
  // back
  blk(rr(5, 2.8, 14, 11, 3.2), C.c1)
  out.push(P(rr(7, 4.6, 10, 7.4, 2.2), { fill: SH, 'fill-opacity': 0.08 }))
  // skirt
  blk(rr(5.2, 14.8, 13.6, 3.6, 1), C.c2, { dx: 0.6, dy: 0.6 })
  // seat cushion
  soft(rr(6, 11.4, 12, 4.4, 1.8), 0.22, 'wm-k', 0.2, 0.6)
  blk(rr(6, 11.4, 12, 4.4, 1.8), C.c4, { dx: 0.5, dy: 0.5, g: 1 })
  // armrests (rolled tops), each casting a soft shade on the seat
  soft(rr(2.2, 9, 4.8, 9.8, 2.4), 0.24, 'wm-k', 0.6, 0.2)
  blk(rr(2.2, 9, 4.8, 9.8, 2.4), C.c1)
  blk(rr(17, 9, 4.8, 9.8, 2.4), C.c1)
  // lights and darks
  light('M6.4 9.6V6.4Q6.4 4.2 8.6 4.2H12.4', 0.6, 0.6)
  light('M3.4 15.8V11.2Q3.4 10.2 4.4 10.2', 0.55, 0.65)
  light('M18.2 15.8V11.2Q18.2 10.2 19.2 10.2', 0.55, 0.65)
  light('M7.6 12.6H11.4', 0.55, 0.8)
  light('M4.2 18.8V20', 0.4, 0.5)
  light('M19.6 18.8V20', 0.4, 0.5)
  dark('M6.6 17.5H17.4', 0.5, 0.18)
  return [GRADS(), ...out]
}
