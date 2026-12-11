// forge/hand/rangoli/fan.mjs — an electric desk fan: three wide curved blades in festive glow radiating from a dark hub,
// inside a thin kumkum-violet guard ring with a few spokes, on a neck and a rounded stand base (the generated drawing
// read as a clock face). Motion: blades + hub wm-a (spin at 12 10.5), guard + stand wm-k.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'fan'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const f = v => +v.toFixed(2)
const CX = 12, CY = 10.5
// one blade in local coords (x outward), rotated by ang degrees about the hub
const BLADE = [['M', [1.2, -1.1]], ['C', [3, -4.4], [6.6, -4.4], [7, -1.2]], ['C', [7.2, 0.8], [5.8, 2.6], [4.2, 2.4]], ['C', [2.9, 2.2], [1.9, 1.4], [1.3, 0.9]], ['Z']]
function blade(ang, dy = 0) {
  const a = ang * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  const P = ([x, y]) => `${f(CX + x * c - y * s)} ${f(CY + dy + x * s + y * c)}`
  return BLADE.map(([k, ...pts]) => k + pts.map(P).join(' ')).join('')
}

export default function render() {
  const blades = dy => [-90, 30, 150].map(a => blade(a, dy)).join('')
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9, cy: 7, r: 12, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 2, x2: 20, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: 'M12 18.6V20.4', stroke: url(1), 'stroke-width': 2, class: 'wm-k' }],
    ['path', { d: 'M8.2 20.2H15.8A1.1 1.1 0 0 1 15.8 22.4H8.2A1.1 1.1 0 0 1 8.2 20.2Z', fill: url(1), class: 'wm-k' }],
    ['path', { d: blades(0.5), fill: col('shadow'), 'fill-opacity': 0.4, class: 'wm-shadow' }],
    ['path', { d: blades(0), fill: url(0), class: 'wm-a' }],
    ['circle', { cx: CX, cy: CY, r: 1.7, fill: col('ink'), stroke: col('accent'), 'stroke-width': 0.5, class: 'wm-a' }],
    ['circle', { cx: CX, cy: CY, r: 8.2, fill: 'none', stroke: url(1), 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M12 2.3V4.2M12 16.8V18.7M3.8 10.5H5.7M18.3 10.5H20.2', stroke: url(1), 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M5.2 8.2A7.2 7.2 0 0 1 9 4', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.65, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
