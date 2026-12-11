// forge/hand/glass/rat.mjs — Glass rat, hand-drawn: the generated drawing melted the new side-view skeleton into one
// lumpy violet pane with no visible tail and a faint ear, so it read as a bean or a mole. Here the arched body, a round
// ear with a pink inner pane, two feet and a long tapering curled tail are separate frosted panes over the style's
// violet back layer; a solid etch eye and a pink nose on the pointed snout make it an unmistakable rat at 16px.
// Roles: back/shadow body, pane/frost glass, accent glow + inner ear + nose, etch eye, shine rim. Motion: all wm-k.
import { parsePath, ribbon, setD } from '../../kernel/geom.mjs'
import { solid } from '../../kernel/bool.mjs'

const NAME = 'rat'
const f = n => (Math.round(n * 100) / 100).toString()
const V = (r, h) => `var(--with-glass-${r}, ${h})`
const P = s => (dx, dy) => s.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (_, a, b) => `${f(+a + dx)} ${f(+b + dy)}`)
const ci = (cx, cy, r) => (dx, dy) => `M${f(cx + dx - r)} ${f(cy + dy)}A${f(r)} ${f(r)} 0 1 0 ${f(cx + dx + r)} ${f(cy + dy)}A${f(r)} ${f(r)} 0 1 0 ${f(cx + dx - r)} ${f(cy + dy)}Z`
const rr = (x, y, w, h, r) => (dx, dy) => { const X = x + dx, Y = y + dy; return `M${f(X + r)} ${f(Y)}H${f(X + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(X + w)} ${f(Y + r)}V${f(Y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(X + w - r)} ${f(Y + h)}H${f(X + r)}A${f(r)} ${f(r)} 0 0 1 ${f(X)} ${f(Y + h - r)}V${f(Y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(X + r)} ${f(Y)}Z` }

// the tail: a tapering ribbon around a curling centreline (rump -> down and round -> forward under the body)
const TAIL_C = 'M5.25 15.25 C2.75 16.25 1.75 18.25 2.75 19.5 C3.75 20.75 6.75 20.5 9.25 19.75'
const tailD = (() => {
  const pts = parsePath(TAIL_C, 0.15)[0].pts
  return setD(solid(ribbon(pts, (t, i, u) => 1.6 - 0.95 * u)), 0.02)
})()
const tail = P(tailD)
const body = P('M8.75 17.5 C5.5 17.5 4 15.25 4 12.75 C4 8.75 7.25 6 11.25 6 C14.25 6 16.25 7.5 17.75 9.5 L20.75 13.25 C21.25 14 21 15 20 15.25 L18 15.75 C17 17 16 17.5 14.75 17.5 H8.75 Z')
const footA = rr(10.25, 16, 1.75, 3, 0.875)
const footB = rr(14.5, 16, 1.75, 3, 0.875)
const ear = ci(14.5, 6.25, 2.2)

export default function render(icon) {
  const name = (icon && icon.name) || NAME
  const id = n => `wg-glass-${name}-${n}`
  const defs = ['defs', {}, [
    ['linearGradient', { id: id(0), x1: '2.5', y1: '4.5', x2: '22.5', y2: '21.5', gradientUnits: 'userSpaceOnUse' }, [
      ['stop', { offset: '0', 'stop-color': V('back', '#7484FF') }],
      ['stop', { offset: '1', 'stop-color': V('shadow', '#6A45D6') }]]],
    ['radialGradient', { id: id(1), cx: '17', cy: '16', r: '8', gradientUnits: 'userSpaceOnUse' }, [
      ['stop', { offset: '0', 'stop-color': V('accent', '#F2679E'), 'stop-opacity': '0.6' }],
      ['stop', { offset: '0.5', 'stop-color': V('accent', '#F2679E'), 'stop-opacity': '0.22' }],
      ['stop', { offset: '1', 'stop-color': V('accent', '#F2679E'), 'stop-opacity': '0' }]]],
    ['linearGradient', { id: id(2), x1: '2', y1: '4', x2: '21', y2: '20', gradientUnits: 'userSpaceOnUse' }, [
      ['stop', { offset: '0', 'stop-color': V('frost', '#FFFFFF'), 'stop-opacity': '0.6' }],
      ['stop', { offset: '0.4', 'stop-color': V('pane', '#E4E8FF'), 'stop-opacity': '0.55' }],
      ['stop', { offset: '1', 'stop-color': V('pane', '#E4E8FF'), 'stop-opacity': '0.42' }]]],
  ]]
  const shapes = [tail, footA, footB, body, ear]
  const out = [defs]
  for (const s of shapes) out.push(['path', { d: s(1.1, 1.3), fill: V('shadow', '#6A45D6'), 'fill-opacity': '0.1', 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  for (const s of shapes) {
    // thin parts (tail, feet) shift less, like the style's rods
    const k = s === body || s === ear ? 1 : 0.5
    out.push(['path', { d: s(0.7 * k, 0.8 * k), fill: `url(#${id(0)})`, 'fill-rule': 'evenodd', class: 'wm-k' }])
    out.push(['path', { d: s(0.7 * k, 0.8 * k), fill: `url(#${id(1)})`, 'fill-rule': 'evenodd', class: 'wm-k' }])
    out.push(['path', { d: s(0, 0), fill: `url(#${id(2)})`, stroke: 'currentColor', 'stroke-opacity': '0.2', 'stroke-width': '0.5', 'fill-rule': 'evenodd', class: 'wm-k' }])
  }
  // the tail is a thin naked pink tail: tint it with the accent so it reads at 16px
  out.push(['path', { d: tail(0, 0), fill: V('accent', '#F2679E'), 'fill-opacity': '0.45', class: 'wm-k' }])
  // inner ear and nose: pink accent glass
  out.push(['path', { d: ci(14.6, 6.35, 1.15)(0, 0), fill: V('accent', '#F2679E'), 'fill-opacity': '0.7', class: 'wm-k' }])
  out.push(['path', { d: ci(20.55, 14.05, 0.7)(0, 0), fill: V('accent', '#F2679E'), class: 'wm-k' }])
  // eye and whiskers: etch ink
  out.push(['path', { d: ci(17.1, 11.2, 0.8)(0, 0), fill: V('etch', '#3E3A8C'), 'fill-opacity': '0.9', class: 'wm-k' }])
  out.push(['path', { d: 'M18.5 14.5 L16.75 14.25 M18.75 15.25 L17 15.75', fill: 'none', stroke: V('etch', '#3E3A8C'), 'stroke-opacity': '0.55', 'stroke-width': '0.45', 'stroke-linecap': 'round', class: 'wm-k' }])
  // shine: rim along the arched back, specular dot in the eye
  out.push(['path', { d: 'M5.25 11.75 C5.75 9.25 7.75 7.25 10.75 7', fill: 'none', stroke: V('shine', '#FFFFFF'), 'stroke-opacity': '0.85', 'stroke-width': '0.8', 'stroke-linecap': 'round', class: 'wm-shine' }])
  out.push(['path', { d: 'M16.85 10.95 L16.9 10.9', fill: 'none', stroke: V('shine', '#FFFFFF'), 'stroke-opacity': '0.9', 'stroke-width': '0.5', 'stroke-linecap': 'round', class: 'wm-shine' }])
  return out
}
