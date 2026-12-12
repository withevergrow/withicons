// forge/hand/soft3d/gift-stack.mjs — two wrapped presents stacked: a wide red box at the bottom and a smaller green box
// on top, both tied with one gold ribbon band, and a single gold bow crowning the top box. Replaces the generated
// drawing whose three red boxes merged into a busy lump.
// Roles: bottom box c1, ribbon + bow c2, top box c3. Motion: boxes wm-k (rock), bow wm-a (pop), shadow, speculars.
const N = 'gift-stack'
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
const C = { c1: v('c1', '#D7263D'), c2: v('c2', '#F2C14E'), c3: v('c3', '#2E8B57') }
const LOOP_L = 'M12 6.1C9.6 6.7 6.6 6 6.6 4C6.6 2.4 8.5 2.2 9.7 3.2C10.8 4.1 11.7 5.1 12 6.1Z'
const LOOP_R = 'M12 6.1C14.4 6.7 17.4 6 17.4 4C17.4 2.4 15.5 2.2 14.3 3.2C13.2 4.1 12.3 5.1 12 6.1Z'
const circ = (x, y, r) => `M${f(x - r)} ${f(y)}A${f(r)} ${f(r)} 0 1 1 ${f(x + r)} ${f(y)}A${f(r)} ${f(r)} 0 1 1 ${f(x - r)} ${f(y)}Z`

export default function render() {
  const out = []
  const { blk, light, dark, soft, shadowEll } = kit(out)
  shadowEll(12.3, 21.5, 10, 1.15)
  // bottom box: body, lid, ribbon band
  blk(rr(3.6, 13.6, 16.8, 7, 1.4), C.c1)
  out.push(P('M3.6 15.4H20.4V16.8H3.6Z', { fill: SH, 'fill-opacity': 0.14 }))
  blk(rr(2.8, 11.6, 18.4, 3.4, 1.2), C.c1)
  out.push(P(rr(10.7, 11.6, 2.6, 9, 0.3), { fill: C.c2 }), P(rr(10.7, 11.6, 2.6, 9, 0.3), { fill: url(2) }))
  out.push(P('M10.7 15H13.3V15.8H10.7Z', { fill: SH, 'fill-opacity': 0.16 }))
  // top box sits on the lid and shades it
  soft(rr(5.8, 7.8, 12.4, 4.2, 1.2), 0.24, 'wm-k', 0.5, 0.6)
  blk(rr(6.2, 8.2, 11.6, 3.8, 1), C.c3)
  out.push(P('M6.2 9H17.8V10.2H6.2Z', { fill: SH, 'fill-opacity': 0.14 }))
  blk(rr(5.6, 6.2, 12.8, 3, 1), C.c3)
  out.push(P(rr(10.8, 6.2, 2.4, 5.8, 0.3), { fill: C.c2 }), P(rr(10.8, 6.2, 2.4, 5.8, 0.3), { fill: url(2) }))
  // bow
  blk(LOOP_L, C.c2, { dx: 0.45, dy: 0.45, g: 1, cls: 'wm-a', rim: 0.3 })
  blk(LOOP_R, C.c2, { dx: 0.45, dy: 0.45, g: 1, cls: 'wm-a', rim: 0.3 })
  out.push(P('M10.2 4.6Q9.3 3.6 8 3.8M13.8 4.6Q14.7 3.6 16 3.8', { fill: 'none', stroke: SH, 'stroke-opacity': 0.3, 'stroke-width': 0.55, 'stroke-linecap': 'round' }, 'wm-a'))
  blk(circ(12, 6, 1.25), C.c2, { dx: 0.35, dy: 0.35, g: 1, cls: 'wm-a', rim: 0.3 })
  // lights
  light('M4.6 13.6V18.8', 0.55, 0.5)
  light('M4 12.9Q4 12.5 4.6 12.5H9', 0.55, 0.65)
  light('M6.8 7.4Q6.8 7 7.3 7H9.4', 0.5, 0.65)
  light('M7.4 3.5Q7.8 3 8.6 3', 0.45, 0.8, 'wm-a')
  dark('M20.2 15.2V19.4', 0.5, 0.14)
  return [GRADS(), ...out]
}
