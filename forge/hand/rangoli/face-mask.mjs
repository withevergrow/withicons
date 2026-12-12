// forge/hand/rangoli/face-mask.mjs — a surgical face mask: a softly curved rounded-rectangle panel in festive glow with
// three pleat lines, and thin curved ear loops in the second gradient on both sides (the generated drawing was a flat
// oval with a blob behind it). Motion: whole mask breathes; mask wm-k, loops wm-a, pleats wm-k.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'face-mask'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const mask = dy => `M5 ${9.6 + dy}C5 ${8 + dy} 6.1 ${7 + dy} 7.6 ${7 + dy}C10.4 ${7.7 + dy} 13.6 ${7.7 + dy} 16.4 ${7 + dy}C17.9 ${7 + dy} 19 ${8 + dy} 19 ${9.6 + dy}V${13.8 + dy}C19 ${15.7 + dy} 17.6 ${16.9 + dy} 15.6 ${17.2 + dy}C13.2 ${17.7 + dy} 10.8 ${17.7 + dy} 8.4 ${17.2 + dy}C6.4 ${16.9 + dy} 5 ${15.7 + dy} 5 ${13.8 + dy}Z`
const ln = (d, extra) => ['path', { d, fill: 'none', 'stroke-linecap': 'round', ...extra }]

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 8.5, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 2, y1: 8, x2: 22, y2: 16, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ln('M5.2 9C1.6 8.6 1.2 15.4 5.4 15.2', { stroke: url(1), 'stroke-width': 1.2, class: 'wm-a' }),
    ln('M18.8 9C22.4 8.6 22.8 15.4 18.6 15.2', { stroke: url(1), 'stroke-width': 1.2, class: 'wm-a' }),
    ['path', { d: mask(0.6), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: mask(0), fill: url(0), class: 'wm-k' }],
    ln('M7.2 10.3C10.4 10.9 13.6 10.9 16.8 10.3', { stroke: col('shadow'), 'stroke-opacity': 0.5, 'stroke-width': 0.85, class: 'wm-k' }),
    ln('M7 12.5C10.3 13.1 13.7 13.1 17 12.5', { stroke: col('shadow'), 'stroke-opacity': 0.5, 'stroke-width': 0.85, class: 'wm-k' }),
    ln('M7.2 14.7C10.4 15.3 13.6 15.3 16.8 14.7', { stroke: col('shadow'), 'stroke-opacity': 0.5, 'stroke-width': 0.85, class: 'wm-k' }),
    ln('M5.9 12.6V9.7C5.9 8.7 6.6 7.9 7.6 7.9', { stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, class: 'wm-shine' }),
  ]
}
