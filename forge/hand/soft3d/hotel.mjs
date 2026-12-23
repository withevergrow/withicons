// forge/hand/soft3d/hotel.mjs: a tall soft cream hotel tower with a terracotta roof cap, a star sign on top, a grid of blue
// windows (two lit warm), and an entrance with a red awning. Replaces the generated cream block with an unreadable brown scribble.
// Motion: the entrance (door + awning) is wm-a and breathes at [12, 17.5].
const N = 'hotel'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#F3E7D3'), c2: v('c2', '#D9603F'), c3: v('c3', '#6FA9E0'), c4: v('c4', '#7A5434'), accent: v('accent', '#FFC23A'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = i => `url(#wg-soft3d-${N}-${i})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-opacity': op, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const E = (cx, cy, rx, ry = rx) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`
const R = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const f = n => +(+n).toFixed(2)
const STAR = (cx, cy, ro, ri) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? ri : ro; return `${i ? 'L' : 'M'}${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}` }).join('') + 'Z'

export default function render() {
  const n = [['defs', {}, [
    ['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, C.shine, 0.38), stop(0.42, C.shine, 0), stop(0.62, C.shadow, 0), stop(1, C.shadow, 0.22)]],
    ['radialGradient', { id: `wg-soft3d-${N}-1`, cx: 0.3, cy: 0.25, r: 0.9 }, [stop(0, C.shine, 0.5), stop(0.5, C.shine, 0), stop(1, C.shadow, 0.25)]],
  ]]]
  const rim = (d, cls = 'wm-k') => n.push(P(d, { fill: 'none', stroke: C.shadow, 'stroke-opacity': 0.35, 'stroke-width': 0.45 }, cls))
  const fill = (d, c, cls = 'wm-k', gi = 0) => { n.push(P(d, { fill: c }, cls), P(d, { fill: g(gi) }, cls)) }
  n.push(P(E(12, 21.8, 9.6, 1.1), { fill: C.shadow, 'fill-opacity': 0.07 }, 'wm-shadow'), P(E(12, 21.8, 7, 0.8), { fill: C.shadow, 'fill-opacity': 0.1 }, 'wm-shadow'))
  // tower: thickness then the face
  const body = R(4.6, 5.6, 19.4, 21, 1.6)
  n.push(P(R(4.6, 6.4, 19.4, 21.6, 1.6), { fill: C.c1 }), P(R(4.6, 6.4, 19.4, 21.6, 1.6), { fill: C.shadow, 'fill-opacity': 0.4 }))
  fill(body, C.c1); rim(body)
  n.push(P('M18 7V19.8Q18 20.4 18.6 20.2Q19.4 20 19.4 19.2V7Z', { fill: C.shadow, 'fill-opacity': 0.1 }))
  // roof cap
  const cap = R(3.8, 4.2, 20.2, 7.2, 1.2)
  n.push(P(R(3.8, 4.8, 20.2, 7.8, 1.2), { fill: C.shadow, 'fill-opacity': 0.3 }))
  fill(cap, C.c2); rim(cap)
  n.push(ln('M5.2 5H18.8', C.shine, 0.55, 0.55, 'wm-shine'))
  // star sign on the roof
  const sign = R(8.6, 0.9, 15.4, 4.6, 1.5)
  fill(sign, C.c2, 'wm-k', 1); rim(sign)
  n.push(P(STAR(12, 2.85, 1.55, 0.68), { fill: C.accent }, 'wm-deco'), P(STAR(12, 2.85, 1.55, 0.68), { fill: g(1) }, 'wm-deco'))
  // windows: three columns, three rows (the entrance takes the middle of the lowest row)
  const cols = [6.3, 10.7, 15.1], rows = [8.6, 12.1, 15.6]
  const lit = new Set(['1,0', '2,1'])
  rows.forEach((y, j) => cols.forEach((x, i) => {
    if (j === 2 && i === 1) return
    const w = R(x, y, x + 2.6, y + 2.3, 0.5)
    n.push(P(R(x, y - 0.3, x + 2.6, y + 2.3, 0.5), { fill: C.shadow, 'fill-opacity': 0.3 }))
    fill(w, lit.has(`${i},${j}`) ? C.accent : C.c3, 'wm-k', 1)
    n.push(ln(`M${x + 0.5} ${y + 0.55}H${x + 1.4}`, C.shine, 0.45, 0.7, 'wm-shine'))
  }))
  // entrance: a wooden door under a red awning
  const door = 'M10.3 21V17.9Q10.3 16.6 12 16.6Q13.7 16.6 13.7 17.9V21Z'
  n.push(P('M10.3 21V17.6Q10.3 16.3 12 16.3Q13.7 16.3 13.7 17.6V21Z', { fill: C.shadow, 'fill-opacity': 0.35 }, 'wm-a'))
  fill(door, C.c4, 'wm-a', 0)
  n.push(ln('M12 17V20.6', C.shadow, 0.4, 0.35, 'wm-a'))
  const awn = R(9.3, 14.6, 14.7, 16.1, 0.7)
  n.push(P(R(9.3, 15, 14.7, 16.5, 0.7), { fill: C.shadow, 'fill-opacity': 0.28 }, 'wm-a'))
  fill(awn, C.c2, 'wm-a', 1); rim(awn, 'wm-a')
  n.push(ln('M5.8 7.4V19.4', C.shine, 0.55, 0.45, 'wm-shine'))
  return n
}
