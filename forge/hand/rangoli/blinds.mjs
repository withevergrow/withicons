// forge/hand/rangoli/blinds.mjs — a window blind: a violet headrail across the top, four saffron-glow slats and a
// heavier bottom rail hung on two ladder strings, and a pull cord down the right side ending in a violet tassel knob;
// the generated drawing had no headrail and read as a scroll or shelf. Motion: the slats lower (wm-a).
import { col } from '../../styles/_rangoli-core.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const rr = (x, y, w, h, r, dy = 0) => {
  const t = r2(y + dy), b = r2(y + h + dy)
  return `M${r2(x + r)} ${t}H${r2(x + w - r)}Q${r2(x + w)} ${t} ${r2(x + w)} ${r2(t + r)}V${r2(b - r)}Q${r2(x + w)} ${b} ${r2(x + w - r)} ${b}` +
    `H${r2(x + r)}Q${x} ${b} ${x} ${r2(b - r)}V${r2(t + r)}Q${x} ${t} ${r2(x + r)} ${t}Z`
}
const RAIL = dy => rr(2, 2, 20, 3, 1.2, dy)
const SLATS = dy => [6.3, 9.1, 11.9, 14.7].map(y => rr(3.4, y, 14.2, 1.8, 0.9, dy)).join('') + rr(3, 17.5, 15, 2.3, 1.15, dy)
const KNOB = 'M20 15.7Q21.7 17.7 21.5 19.3Q21.3 20.9 20 20.9Q18.7 20.9 18.5 19.3Q18.3 17.7 20 15.7Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'blinds'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 5, cy: 6, r: 18, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 2, x2: 21, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: RAIL(0.5), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: SLATS(0.5), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    // ladder strings behind the slats, and the pull cord
    ['path', { d: 'M6.6 5V17.5M14.4 5V17.5', fill: 'none', stroke: col('c4'), 'stroke-width': 0.6, class: 'wm-a' }],
    ['path', { d: 'M20 5V16.2', fill: 'none', stroke: col('c4'), 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: SLATS(0), fill: url(0), class: 'wm-a' }],
    ['path', { d: 'M4.6 7.1H9.5M4.6 9.9H8.5M4.4 18.4H9', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: RAIL(0), fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M3.6 3.1H12', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.6, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: KNOB, fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M19.4 17.6Q19.6 17.1 20 16.7', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
