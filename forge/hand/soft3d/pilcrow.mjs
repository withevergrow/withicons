// forge/hand/soft3d/pilcrow.mjs: a single chunky soft3d pilcrow: a round bowl joined by a top bar to two rounded stems, the
// second stem its own part, one thick blue slab with a darker underside; replaces a thin stem with a dark bar stuck on.
const N = 'pilcrow'
const r2 = n => +n.toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#2F6FE0'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = `url(#wg-soft3d-${N}-0)`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, fill, cls, o) => ['path', o == null ? { d, fill, class: cls } : { d, fill, 'fill-opacity': o, class: cls }]
const ln = (d, c, w, o, cls = 'wm-shine') => ['path', { d, stroke: c, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round', fill: 'none', class: cls }]
// bowl + first stem + the top bar (the bar runs under the second stem)
const BODY = y => `M9.5 ${y}H17.6V${r2(y + 2.6)}H15V${r2(y + 16.6)}A1.3 1.3 0 0 1 12.4 ${r2(y + 16.6)}V${r2(y + 10)}H9.5A5 5 0 0 1 9.5 ${y}Z`
const STEM = y => `M16.9 ${y}H18.2A1.3 1.3 0 0 1 19.5 ${r2(y + 1.3)}V${r2(y + 16.6)}A1.3 1.3 0 0 1 16.9 ${r2(y + 16.6)}V${y}Z`
export default function render() {
  return [
    ['defs', {}, [['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [
      stop(0, C.shine, 0.4), stop(0.4, C.shine, 0), stop(0.62, C.shadow, 0), stop(1, C.shadow, 0.26)]]]],
    ['ellipse', { cx: 12, cy: 21.7, rx: 8.6, ry: 1.2, fill: C.shadow, 'fill-opacity': 0.08, class: 'wm-shadow' }],
    ['ellipse', { cx: 13, cy: 21.7, rx: 5.6, ry: 0.85, fill: C.shadow, 'fill-opacity': 0.1, class: 'wm-shadow' }],
    P(BODY(3.6), C.c1, 'wm-k'), P(BODY(3.6), C.shadow, 'wm-k', 0.42),
    P(STEM(3.6), C.c1, 'wm-a'), P(STEM(3.6), C.shadow, 'wm-a', 0.42),
    P(BODY(2.7), C.c1, 'wm-k'), P(BODY(2.7), g, 'wm-k'),
    P(STEM(2.7), C.c1, 'wm-a'), P(STEM(2.7), g, 'wm-a'),
    ln('M6.1 9.4A3.9 3.9 0 0 1 9.4 3.8H12.6', C.shine, 0.8, 0.6),
    ln('M13.3 6.2V17.6', C.shine, 0.6, 0.4),
    ln('M17.8 4.2V17.6', C.shine, 0.6, 0.4, 'wm-a'),
  ]
}
