// forge/hand/soft3d/monitor-off.mjs: an intact soft 3D silver monitor on its stand with a dark, switched-off screen (only a faint
// glass sheen, no blue glow) and a small glossy red off token at the lower right instead of a slash through it.
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const N = 'monitor-off'
const f = n => (Math.round(n * 100) / 100).toString()
const SHB = SH, SNB = SN, RED = v('accent', '#EF4B4B')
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
  const C1 = v('c1', '#C9CFD8'), C2 = v('c2', '#9AA3B0'), INK = v('ink', '#262A36'), C3 = v('c3', '#5BB8E8')
  const g = `url(#wg-soft3d-${N}-0)`
  const FRAME = 'M4.5 3h15A2.5 2.5 0 0 1 22 5.5V14a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 14V5.5A2.5 2.5 0 0 1 4.5 3z'
  const NECK = 'M10.6 16h2.8l.5 3.6h-3.8z'
  return [
    ['defs', {}, [['radialGradient', { id: `wg-soft3d-${N}-0`, cx: 0.32, cy: 0.22, r: 0.95 }, [stop(0, SN, 0.6), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]], COIN]],
    ['ellipse', { cx: 12, cy: 21.6, rx: 6.5, ry: 0.9, fill: SH, 'fill-opacity': 0.14, class: 'wm-shadow' }],
    ['path', { d: NECK, fill: C2, class: 'wm-k' }],
    ['path', { d: NECK, fill: SH, 'fill-opacity': 0.18, class: 'wm-k' }],
    ['ellipse', { cx: 12, cy: 20.2, rx: 5, ry: 1.2, fill: C1, class: 'wm-k' }],
    ['ellipse', { cx: 12, cy: 20.2, rx: 5, ry: 1.2, fill: g, class: 'wm-k' }],
    ['path', { d: 'M8.4 19.7h7.2', stroke: SN, 'stroke-width': 0.5, 'stroke-opacity': 0.6, 'stroke-linecap': 'round', fill: 'none', class: 'wm-shine' }],
    ['path', { d: FRAME, fill: C1, class: 'wm-k' }],
    ['path', { d: FRAME, fill: g, class: 'wm-k' }],
    ['rect', { x: 3.9, y: 4.9, width: 16.2, height: 9.7, rx: 1, fill: INK, class: 'wm-k' }],
    ['path', { d: 'M5.2 13.3L11 5.9h2.2l-5.8 7.4z', fill: SN, 'fill-opacity': 0.08, class: 'wm-shine' }],
    ['path', { d: 'M4.6 3.9h14.8', stroke: SN, 'stroke-width': 0.6, 'stroke-opacity': 0.7, 'stroke-linecap': 'round', fill: 'none', class: 'wm-shine' }],
    ...badge(),
  ]
}
