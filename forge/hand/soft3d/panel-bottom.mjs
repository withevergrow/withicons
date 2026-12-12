// forge/hand/soft3d/panel-bottom.mjs: a soft3d window slab with a pale recessed content area on top and a raised bottom sheet
// in a contrasting colour filling the lower third (with a grab handle and two rows); replaces an empty frame.
const N = 'panel-bottom'
const r2 = n => +n.toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#6A5AE0'), c2: v('c2', '#F5A524'), c4: v('c4', '#EEF0FA'), edge: v('edge', '#FFFFFF'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = `url(#wg-soft3d-${N}-0)`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const rr = (x, y, w, h, r) => `M${r2(x + r)} ${r2(y)}H${r2(x + w - r)}A${r} ${r} 0 0 1 ${r2(x + w)} ${r2(y + r)}V${r2(y + h - r)}A${r} ${r} 0 0 1 ${r2(x + w - r)} ${r2(y + h)}H${r2(x + r)}A${r} ${r} 0 0 1 ${r2(x)} ${r2(y + h - r)}V${r2(y + r)}A${r} ${r} 0 0 1 ${r2(x + r)} ${r2(y)}Z`
const P = (d, fill, cls, o) => ['path', o == null ? { d, fill, class: cls } : { d, fill, 'fill-opacity': o, class: cls }]
const ln = (d, c, w, o, cls = 'wm-shine') => ['path', { d, stroke: c, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round', fill: 'none', class: cls }]
export default function render() {
  const FR = y => rr(2.2, y, 19.6, 16.6, 2.8)
  return [
    ['defs', {}, [['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [
      stop(0, C.shine, 0.36), stop(0.42, C.shine, 0), stop(0.62, C.shadow, 0), stop(1, C.shadow, 0.24)]]]],
    ['ellipse', { cx: 12, cy: 21.7, rx: 9.8, ry: 1.3, fill: C.shadow, 'fill-opacity': 0.08, class: 'wm-shadow' }],
    ['ellipse', { cx: 12, cy: 21.7, rx: 6.8, ry: 0.9, fill: C.shadow, 'fill-opacity': 0.1, class: 'wm-shadow' }],
    P(FR(3.8), C.c1, 'wm-k'), P(FR(3.8), C.shadow, 'wm-k', 0.4),
    P(FR(2.9), C.c1, 'wm-k'), P(FR(2.9), g, 'wm-k'),
    ln('M5 4H19', C.shine, 0.6, 0.55),
    // content area: a pale recessed well
    P(rr(4, 4.7, 16, 8, 1.4), C.shadow, 'wm-k', 0.35),
    P(rr(4, 5.1, 16, 7.6, 1.4), C.c4, 'wm-k'), P(rr(4, 5.1, 16, 7.6, 1.4), g, 'wm-k'),
    // the bottom sheet: raised, contrasting
    P(rr(4, 14.4, 16, 4.6, 1.4), C.shadow, 'wm-k', 0.4),
    P(rr(4, 13.7, 16, 4.6, 1.4), C.c2, 'wm-k'), P(rr(4, 13.7, 16, 4.6, 1.4), g, 'wm-k'),
    ln('M5.6 14.4H18.4', C.shine, 0.6, 0.6),
    P(rr(10.4, 14.6, 3.2, 0.8, 0.4), C.edge, 'wm-k', 0.85),
    ln('M6.4 16.7H12.4', C.edge, 0.8, 0.6, 'wm-k'),
  ]
}
