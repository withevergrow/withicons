// forge/hand/soft3d/pill-bottle.mjs: a soft3d pharmacy bottle: an amber rounded body with a white wrap-around label (a white
// cross on a small red tile and two text rows), a darker collar and a ribbed white cap; replaces a cluttered stack of rings.
const N = 'pill-bottle'
const r2 = n => +n.toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#E08E1B'), c2: v('c2', '#FFFFFF'), c3: v('c3', '#F4F4F4'), c4: v('c4', '#2B6CB0'), accent: v('accent', '#E53935'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = `url(#wg-soft3d-${N}-0)`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const rr = (x, y, w, h, r) => `M${r2(x + r)} ${r2(y)}H${r2(x + w - r)}A${r} ${r} 0 0 1 ${r2(x + w)} ${r2(y + r)}V${r2(y + h - r)}A${r} ${r} 0 0 1 ${r2(x + w - r)} ${r2(y + h)}H${r2(x + r)}A${r} ${r} 0 0 1 ${r2(x)} ${r2(y + h - r)}V${r2(y + r)}A${r} ${r} 0 0 1 ${r2(x + r)} ${r2(y)}Z`
const P = (d, fill, cls, o) => ['path', o == null ? { d, fill, class: cls } : { d, fill, 'fill-opacity': o, class: cls }]
const ln = (d, c, w, o, cls = 'wm-shine') => ['path', { d, stroke: c, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round', fill: 'none', class: cls }]
export default function render() {
  const BODY = y => rr(5, y, 14, 12, 2.8)
  const CAP = y => rr(5.4, y, 13.2, 3.8, 1.4)
  const LABEL = 'M5 11H19V16.6H5Z'
  return [
    ['defs', {}, [['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [
      stop(0, C.shine, 0.36), stop(0.42, C.shine, 0), stop(0.62, C.shadow, 0), stop(1, C.shadow, 0.24)]]]],
    ['ellipse', { cx: 12, cy: 21.7, rx: 8.4, ry: 1.25, fill: C.shadow, 'fill-opacity': 0.08, class: 'wm-shadow' }],
    ['ellipse', { cx: 12, cy: 21.7, rx: 5.8, ry: 0.85, fill: C.shadow, 'fill-opacity': 0.1, class: 'wm-shadow' }],
    // body
    P(BODY(8.3), C.c1, 'wm-k'), P(BODY(8.3), C.shadow, 'wm-k', 0.42),
    P(BODY(7.4), C.c1, 'wm-k'), P(BODY(7.4), g, 'wm-k'),
    // label wrapped round the body
    P('M5 11.8H19V17.4H5Z', C.shadow, 'wm-k', 0.22),
    P(LABEL, C.c3, 'wm-k'), P(LABEL, g, 'wm-k'),
    P(rr(6.4, 11.65, 4.4, 4.4, 1), C.accent, 'wm-k'), P(rr(6.4, 11.65, 4.4, 4.4, 1), g, 'wm-k'),
    ln('M8.6 12.75V14.95M7.5 13.85H9.7', C.shadow, 1.6, 0.55, 'wm-k'), ln('M8.6 12.75V14.95M7.5 13.85H9.7', C.shine, 1, 1, 'wm-k'),
    ln('M12.4 13H16.8M12.4 14.9H15.2', C.c4, 0.9, 0.85, 'wm-k'),
    ln('M6.6 9.4V9.9M6.6 17.8V18.3', C.shine, 0.9, 0.55),
    // collar
    P(rr(6, 5.8, 12, 2.4, 0.8), C.c1, 'wm-k'), P(rr(6, 5.8, 12, 2.4, 0.8), C.shadow, 'wm-k', 0.38),
    // cap
    P(CAP(2.6), C.c2, 'wm-k'), P(CAP(2.6), C.shadow, 'wm-k', 0.42),
    P(CAP(1.8), C.c2, 'wm-k'), P(CAP(1.8), g, 'wm-k'),
    ['path', { d: 'M8.2 2.7V4.8M10.1 2.7V4.8M12 2.7V4.8M13.9 2.7V4.8M15.8 2.7V4.8', stroke: C.shadow, 'stroke-width': 0.55, 'stroke-opacity': 0.18, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ln('M7.2 2.6H16.8', C.shine, 0.6, 0.7),
  ]
}
