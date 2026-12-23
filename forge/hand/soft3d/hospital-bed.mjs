// forge/hand/soft3d/hospital-bed.mjs: a hospital bed in side view: silver head and foot boards, a thick white mattress with a pillow and
// a mint blanket, a dark base on two castor wheels, and a red medical cross floating above. Replaces the thin pale frame that read as mush.
// Motion: the cross is wm-s (it pulses).
const N = 'hospital-bed'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#C9D0DA'), c2: v('c2', '#F6F4EF'), c3: v('c3', '#5FC2B0'), c4: v('c4', '#5D6675'), accent: v('accent', '#E5484D'), ink: v('ink', '#2B2F3A'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = i => `url(#wg-soft3d-${N}-${i})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-opacity': op, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const E = (cx, cy, rx, ry = rx) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`
const R = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const CROSS = (x, y, a, b) => `M${x - b} ${y - a}H${x + b}V${y - b}H${x + a}V${y + b}H${x + b}V${y + a}H${x - b}V${y + b}H${x - a}V${y - b}H${x - b}Z`

export default function render() {
  const n = [['defs', {}, [
    ['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, C.shine, 0.38), stop(0.42, C.shine, 0), stop(0.62, C.shadow, 0), stop(1, C.shadow, 0.22)]],
    ['radialGradient', { id: `wg-soft3d-${N}-1`, cx: 0.32, cy: 0.28, r: 0.9 }, [stop(0, C.shine, 0.5), stop(0.5, C.shine, 0), stop(1, C.shadow, 0.24)]],
  ]]]
  const rim = (d, cls = 'wm-k') => n.push(P(d, { fill: 'none', stroke: C.shadow, 'stroke-opacity': 0.4, 'stroke-width': 0.45 }, cls))
  const fill = (d, c, cls = 'wm-k', gi = 0) => { n.push(P(d, { fill: c }, cls), P(d, { fill: g(gi) }, cls)); rim(d, cls) }
  n.push(P(E(12, 22.2, 10.4, 1), { fill: C.shadow, 'fill-opacity': 0.07 }, 'wm-shadow'), P(E(12, 22.2, 7.8, 0.7), { fill: C.shadow, 'fill-opacity': 0.1 }, 'wm-shadow'))
  // castor legs and wheels
  n.push(ln('M5.6 17.6V19.6M18.4 17.6V19.6', C.c4, 1.1, 1, 'wm-k'))
  for (const x of [5.6, 18.4]) {
    fill(E(x, 20.4, 1.45), C.ink, 'wm-k', 1)
    n.push(P(E(x, 20.4, 0.55), { fill: C.c1 }))
  }
  // head and foot boards (silver)
  fill(R(1.8, 6.4, 4.6, 18.6, 1.4), C.c1)
  fill(R(19.4, 10.6, 22.2, 18.6, 1.4), C.c1)
  n.push(ln('M2.9 8V17', C.shine, 0.6, 0.6, 'wm-shine'), ln('M20.5 12V17', C.shine, 0.6, 0.6, 'wm-shine'))
  // base frame
  fill(R(3.4, 15.4, 20.6, 18, 1.1), C.c4)
  n.push(ln('M4.8 16.2H19.2', C.shine, 0.5, 0.35, 'wm-shine'))
  // mattress
  fill(R(4.4, 11.4, 19.6, 15.8, 1.6), C.c2)
  // blanket with a turned-down white edge
  fill(R(10.2, 11.2, 19.6, 16.2, 1.5), C.c3)
  n.push(ln('M11.4 15H18.6', C.shadow, 0.5, 0.22, 'wm-k'))
  fill(R(10.2, 11, 12.6, 16.2, 1.1), C.c2)
  // pillow
  n.push(P(R(5.05, 9, 10.25, 12.6, 1.8), { fill: C.shadow, 'fill-opacity': 0.24 }))
  fill(R(4.8, 8.6, 10, 12.2, 1.8), C.c2, 'wm-k', 1)
  n.push(ln('M6.2 9.5Q7.4 9.1 8.6 9.4', C.shine, 0.6, 0.85, 'wm-shine'))
  // the red medical cross, floating above the bed
  n.push(P(CROSS(15.6, 6.1, 3.3, 1.15), { fill: C.shadow, 'fill-opacity': 0.22 }, 'wm-s'))
  const cr = CROSS(15.4, 5.5, 3.3, 1.15)
  n.push(P(cr, { fill: 'none', stroke: C.c2, 'stroke-width': 1.1, 'stroke-linejoin': 'round' }, 'wm-s'))
  n.push(P(cr, { fill: C.accent, stroke: C.accent, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }, 'wm-s'), P(cr, { fill: g(1) }, 'wm-s'))
  n.push(ln('M14.7 2.9V4.6', C.shine, 0.5, 0.7, 'wm-shine'))
  return n
}
