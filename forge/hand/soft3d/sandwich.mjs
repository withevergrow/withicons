// forge/hand/soft3d/sandwich.mjs: a soft3d sandwich seen from the side: two flat slices of toast (golden crust, pale crumb edge)
// held by a cocktail pick with an olive, a ruffled lettuce leaf, two tomato slices and a drooping cheese slice between them; replaces a green wedge read as a hat.
const N = 'sandwich'
const r2 = n => +n.toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#D99A4E'), c2: v('c2', '#6BB04A'), c3: v('c3', '#E2483D'), c4: v('c4', '#FBE7C0'), accent: v('accent', '#F5C542'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = `url(#wg-soft3d-${N}-0)`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const rr = (x, y, w, h, r) => `M${r2(x + r)} ${r2(y)}H${r2(x + w - r)}A${r} ${r} 0 0 1 ${r2(x + w)} ${r2(y + r)}V${r2(y + h - r)}A${r} ${r} 0 0 1 ${r2(x + w - r)} ${r2(y + h)}H${r2(x + r)}A${r} ${r} 0 0 1 ${r2(x)} ${r2(y + h - r)}V${r2(y + r)}A${r} ${r} 0 0 1 ${r2(x + r)} ${r2(y)}Z`
const P = (d, fill, cls, o) => ['path', o == null ? { d, fill, class: cls } : { d, fill, 'fill-opacity': o, class: cls }]
const ln = (d, c, w, o, cls = 'wm-shine') => ['path', { d, stroke: c, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round', fill: 'none', class: cls }]
const LETTUCE = 'M2.2 12.2C2.2 11.4 2.8 11 3.6 11H20.4C21.2 11 21.8 11.4 21.8 12.2C21.8 13.1 21.1 13.6 20.3 13.3C19.5 14.3 18.3 14.3 17.6 13.4C16.8 14.4 15.4 14.4 14.6 13.4C13.8 14.4 12.5 14.4 11.7 13.4C10.9 14.4 9.6 14.4 8.8 13.4C8 14.4 6.6 14.4 5.8 13.4C5.1 14.3 3.9 14.3 3.2 13.3C2.6 13.4 2.2 12.9 2.2 12.2Z'
const CHEESE = 'M3.2 14.9H20.8V16.4H16.4L15.4 17.8Q15 18.3 14.6 17.8L13.6 16.4H3.2Z'
export default function render() {
  return [
    ['defs', {}, [['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [
      stop(0, C.shine, 0.36), stop(0.42, C.shine, 0), stop(0.62, C.shadow, 0), stop(1, C.shadow, 0.24)]]]],
    ['ellipse', { cx: 12, cy: 21.7, rx: 9.8, ry: 1.3, fill: C.shadow, 'fill-opacity': 0.08, class: 'wm-shadow' }],
    ['ellipse', { cx: 12, cy: 21.7, rx: 6.8, ry: 0.9, fill: C.shadow, 'fill-opacity': 0.1, class: 'wm-shadow' }],
    // bottom slice
    P(rr(2.8, 16.9, 18.4, 3.7, 1.6), C.c1, 'wm-k'), P(rr(2.8, 16.9, 18.4, 3.7, 1.6), C.shadow, 'wm-k', 0.4),
    P(rr(2.8, 16.1, 18.4, 3.7, 1.6), C.c1, 'wm-k'), P(rr(2.8, 16.1, 18.4, 3.7, 1.6), g, 'wm-k'),
    P(rr(4, 16.9, 16, 1.6, 0.8), C.c4, 'wm-k'),
    // cheese with a drip
    P(CHEESE, C.accent, 'wm-k'), P(CHEESE, g, 'wm-k'),
    // tomato slices
    P(rr(4.2, 13.6, 7.4, 1.9, 0.95), C.c3, 'wm-k'), P(rr(4.2, 13.6, 7.4, 1.9, 0.95), g, 'wm-k'),
    P(rr(12.4, 13.6, 7.4, 1.9, 0.95), C.c3, 'wm-k'), P(rr(12.4, 13.6, 7.4, 1.9, 0.95), g, 'wm-k'),
    // lettuce
    P(LETTUCE, C.c2, 'wm-a'), P(LETTUCE, g, 'wm-a'),
    ln('M4.4 11.9H19.6', C.shine, 0.5, 0.45, 'wm-a'),
    // top slice: a flat toast slab (crust on top, pale crumb edge)
    P(rr(2.8, 7.9, 18.4, 3.6, 1.6), C.c1, 'wm-k'), P(rr(2.8, 7.9, 18.4, 3.6, 1.6), C.shadow, 'wm-k', 0.4),
    P(rr(2.8, 7.1, 18.4, 3.6, 1.6), C.c1, 'wm-k'), P(rr(2.8, 7.1, 18.4, 3.6, 1.6), g, 'wm-k'),
    P(rr(4, 9, 16, 1.4, 0.7), C.c4, 'wm-k'),
    ln('M4.6 7.9H19.4', C.shine, 0.6, 0.6),
    // a cocktail pick with an olive holds it together
    ['path', { d: 'M12 4.4V9.4', stroke: C.c1, 'stroke-width': 0.7, 'stroke-linecap': 'round', fill: 'none', class: 'wm-deco' }],
    ['circle', { cx: 12, cy: 4.1, r: 1.5, fill: C.c2, class: 'wm-deco' }],
    ['circle', { cx: 12, cy: 4.1, r: 1.5, fill: g, class: 'wm-deco' }],
    ['circle', { cx: 11.5, cy: 3.6, r: 0.4, fill: C.shine, 'fill-opacity': 0.7, class: 'wm-deco' }],
  ]
}
