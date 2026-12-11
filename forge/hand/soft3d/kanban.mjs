// forge/hand/soft3d/kanban.mjs: a soft3d kanban board: one thick rounded board slab with three recessed columns, each topped
// by a coloured header strip and holding 3, 2 and 1 raised white cards; replaces a flat tile with three loose bars.
const N = 'kanban'
const r2 = n => +n.toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#3D7BEA'), c2: v('c2', '#F5CD47'), c3: v('c3', '#4BCE97'), c4: v('c4', '#F87168'), edge: v('edge', '#FFFFFF'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = `url(#wg-soft3d-${N}-0)`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const rr = (x, y, w, h, r) => `M${r2(x + r)} ${r2(y)}H${r2(x + w - r)}A${r} ${r} 0 0 1 ${r2(x + w)} ${r2(y + r)}V${r2(y + h - r)}A${r} ${r} 0 0 1 ${r2(x + w - r)} ${r2(y + h)}H${r2(x + r)}A${r} ${r} 0 0 1 ${r2(x)} ${r2(y + h - r)}V${r2(y + r)}A${r} ${r} 0 0 1 ${r2(x + r)} ${r2(y)}Z`
const P = (d, fill, cls, o) => ['path', o == null ? { d, fill, class: cls } : { d, fill, 'fill-opacity': o, class: cls }]
const ln = (d, c, w, o, cls = 'wm-shine') => ['path', { d, stroke: c, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round', fill: 'none', class: cls }]
const COLS = [[3.6, 3, C.c2], [9.7, 2, C.c3], [15.8, 1, C.c4]]
const CW = 4.6
export default function render() {
  const out = [
    ['defs', {}, [['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [
      stop(0, C.shine, 0.36), stop(0.42, C.shine, 0), stop(0.62, C.shadow, 0), stop(1, C.shadow, 0.24)]]]],
    ['ellipse', { cx: 12, cy: 21.7, rx: 9.8, ry: 1.3, fill: C.shadow, 'fill-opacity': 0.08, class: 'wm-shadow' }],
    ['ellipse', { cx: 12, cy: 21.7, rx: 6.8, ry: 0.9, fill: C.shadow, 'fill-opacity': 0.1, class: 'wm-shadow' }],
    P(rr(2, 3.6, 20, 16.8, 2.6), C.c1, 'wm-k'), P(rr(2, 3.6, 20, 16.8, 2.6), C.shadow, 'wm-k', 0.4),
    P(rr(2, 2.7, 20, 16.8, 2.6), C.c1, 'wm-k'), P(rr(2, 2.7, 20, 16.8, 2.6), g, 'wm-k'),
    ln('M4.8 3.8H19.2', C.shine, 0.6, 0.55),
  ]
  for (const [x] of COLS) out.push(P(rr(x, 4.3, CW, 13.6, 1.2), C.shadow, 'wm-k', 0.26))
  for (const [x, n, col] of COLS) {
    out.push(P(rr(x, 4.3, CW, 2, 1), col, 'wm-k'), P(rr(x, 4.3, CW, 2, 1), g, 'wm-k'))
    for (let i = 0; i < n; i++) {
      const y = 7.3 + i * 3.5
      out.push(P(rr(x + 0.45, y + 0.55, CW - 0.9, 2.8, 0.8), C.shadow, 'wm-a', 0.3))
      out.push(P(rr(x + 0.45, y, CW - 0.9, 2.8, 0.8), C.edge, 'wm-a'), P(rr(x + 0.45, y, CW - 0.9, 2.8, 0.8), g, 'wm-a'))
      out.push(ln(`M${r2(x + 1.3)} ${r2(y + 1.4)}H${r2(x + (i % 2 ? 2.6 : 3.3))}`, C.shadow, 0.6, 0.22, 'wm-a'))
    }
  }
  return out
}
