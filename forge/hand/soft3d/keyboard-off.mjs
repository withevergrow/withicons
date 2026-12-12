// forge/hand/soft3d/keyboard-off.mjs: an intact soft 3D keyboard (a lighter graphite slab with a lower lip, two rows of
// pale keycaps and a blue space bar) with a small glossy red off token at the lower right instead of a slash through it.
const N = 'keyboard-off'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#4E5668'), c2: v('c2', '#E6EAF0'), c3: v('c3', '#3D7EE0'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const SHB = C.shadow, SNB = C.shine, RED = v('accent', '#EF4B4B')
const g = `url(#wg-soft3d-${N}-0)`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const f = n => (Math.round(n * 100) / 100).toString()
const slab = y => `M4.5 ${f(y)}H19.5A2.5 2.5 0 0 1 22 ${f(y + 2.5)}V${f(y + 11)}A2.5 2.5 0 0 1 19.5 ${f(y + 13.5)}H4.5A2.5 2.5 0 0 1 2 ${f(y + 11)}V${f(y + 2.5)}A2.5 2.5 0 0 1 4.5 ${f(y)}Z`
const rr = (x, y, w, h) => `M${f(x + 0.8)} ${f(y)}H${f(x + w - 0.8)}A0.8 0.8 0 0 1 ${f(x + w)} ${f(y + 0.8)}V${f(y + h - 0.8)}A0.8 0.8 0 0 1 ${f(x + w - 0.8)} ${f(y + h)}H${f(x + 0.8)}A0.8 0.8 0 0 1 ${f(x)} ${f(y + h - 0.8)}V${f(y + 0.8)}A0.8 0.8 0 0 1 ${f(x + 0.8)} ${f(y)}Z`
const key = (x, y, w, h, fill, cls) => {
  const d = rr(x, y, w, h)
  const low = rr(x, y + 0.7, w, h)
  return [
    ['path', { d: low, fill, class: cls }],
    ['path', { d: low, fill: C.shadow, 'fill-opacity': 0.4, class: cls }],
    ['path', { d, fill, class: cls }],
    ['path', { d, fill: g, class: cls }],
    ['path', { d: `M${f(x + 0.9)} ${f(y + 0.5)}H${f(x + w - 0.9)}`, stroke: C.shine, 'stroke-width': 0.45, 'stroke-opacity': 0.6, 'stroke-linecap': 'round', fill: 'none', class: 'wm-shine' }],
  ]
}
// the off badge, drawn the way the style paints a modifier token: a soft contact shadow, a thick coin edge below,
// the red face with the coin light, and an embossed white bar (with its own soft shadow)
const BX = 18.9, BY = 17.4, BR = 3.9
const circ = (x, y, r) => `M${f(x - r)} ${f(y)}A${r} ${r} 0 1 0 ${f(x + r)} ${f(y)}A${r} ${r} 0 1 0 ${f(x - r)} ${f(y)}Z`
const COIN = ['radialGradient', { id: `wg-soft3d-${N}-1`, cx: 0.34, cy: 0.26, r: 0.85 }, [
  stop(0, SNB, 0.55), stop(0.45, SNB, 0.06), stop(0.75, SHB, 0), stop(1, SHB, 0.3)]]
function badge() {
  const bar = (dx, dy) => `M${f(BX - 1.45 + dx)} ${f(BY - 1.45 + dy)}L${f(BX + 1.45 + dx)} ${f(BY + 1.45 + dy)}`
  const st = { fill: 'none', 'stroke-width': 1.55, 'stroke-linecap': 'round', class: 'wm-s' }
  return [
    ['path', { d: circ(BX + 0.4, BY + 0.95, BR), fill: SHB, 'fill-opacity': 0.24, class: 'wm-shadow' }],
    ['path', { d: circ(BX, BY + 0.62, BR), fill: RED, class: 'wm-s' }],
    ['path', { d: circ(BX, BY + 0.62, BR), fill: SHB, 'fill-opacity': 0.3, class: 'wm-s' }],
    ['path', { d: circ(BX, BY, BR), fill: RED, class: 'wm-s' }],
    ['path', { d: circ(BX, BY, BR), fill: `url(#wg-soft3d-${N}-1)`, class: 'wm-s' }],
    ['path', { d: bar(0.14, 0.3), stroke: SHB, 'stroke-opacity': 0.32, ...st }],
    ['path', { d: bar(0, 0), stroke: SNB, ...st }],
  ]
}
export default function render() {
  const out = [
    ['defs', {}, [['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [
      stop(0, C.shine, 0.34), stop(0.42, C.shine, 0), stop(0.62, C.shadow, 0), stop(1, C.shadow, 0.22)]], COIN]],
    ['ellipse', { cx: 12, cy: 21.4, rx: 10.2, ry: 1.5, fill: C.shadow, 'fill-opacity': 0.08, class: 'wm-shadow' }],
    ['ellipse', { cx: 12, cy: 21.4, rx: 7.6, ry: 1, fill: C.shadow, 'fill-opacity': 0.1, class: 'wm-shadow' }],
    ['path', { d: slab(5.5), fill: C.c1, class: 'wm-k' }],
    ['path', { d: slab(5.5), fill: C.shadow, 'fill-opacity': 0.4, class: 'wm-k' }],
    ['path', { d: slab(4), fill: C.c1, class: 'wm-k' }],
    ['path', { d: slab(4), fill: g, class: 'wm-k' }],
    ['path', { d: 'M4.6 5.1H19.4', stroke: C.shine, 'stroke-width': 0.7, 'stroke-opacity': 0.5, 'stroke-linecap': 'round', fill: 'none', class: 'wm-shine' }],
  ]
  for (const x of [4.4, 8.4, 12.4, 16.4]) out.push(...key(x, 6.9, 3.2, 2.5, C.c2, 'wm-a'))
  for (const x of [6.4, 10.4, 14.4]) out.push(...key(x, 10.7, 3.2, 2.5, C.c2, 'wm-a'))
  out.push(...key(6.4, 14.5, 11.2, 2.5, C.c3, 'wm-a'))
  out.push(...badge())
  return out
}
