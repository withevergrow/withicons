// forge/hand/rangoli/elephant.mjs — a side-view elephant facing left with its trunk raised in a curl: a festive-glow
// body and domed head on four separated legs, a big round violet ear, a cream tusk, an eye and a short tail (the
// generated drawing was a blob whose trunk merged with the legs). Motion: the whole elephant rocks (wm-k).
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'elephant'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const shift = (d, dy) => {
  let c = '', i = 0, out = ''
  for (const k of d.match(/[A-Za-z]|-?\d*\.?\d+/g)) {
    if (/[A-Za-z]/.test(k)) { c = k; i = 0; out += k; continue }
    let v = +k
    if (('MLCQ'.includes(c) && i % 2 === 1) || c === 'V') v += dy
    i++; out += (/[A-Za-z]$/.test(out) ? '' : ' ') + r2(v)
  }
  return out
}
// body + head as one clockwise outline, legs as clockwise rounded columns
const BODY = 'M7.6 6C9 6 10 6.6 10.8 7.4C12 7 13.4 6.8 15 6.8C18.6 6.8 21 9 21 12.4C21 14.8 20 16.6 18.6 16.6H8.6C6.6 16.6 4.6 14.4 4.2 12.2C3.8 10.6 4 9.2 4.6 8.2C5.3 6.8 6.3 6 7.6 6Z'
const leg = (x0, x1) => `M${x0} 15H${x1}V19.6Q${x1} 20.4 ${r2(x1 - 0.8)} 20.4H${r2(x0 + 0.8)}Q${x0} 20.4 ${x0} 19.6Z`
const LEGS = leg(7.6, 10) + leg(11, 13.4) + leg(14.8, 17.2) + leg(18.2, 20.4)
const TRUNK = 'M5 11.6C3.2 11.8 2.4 10.4 2.4 8.6C2.4 7.2 2.8 6 3.2 5.2'
export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 7, r: 16, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 6, y1: 5, x2: 14, y2: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: shift(BODY + LEGS, 0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: shift(TRUNK, 0.55), fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 2.2, 'stroke-linecap': 'round', class: 'wm-shadow' }],
    ['path', { d: 'M20.8 11.2C21.8 12 22 13.4 21.7 14.6', fill: 'none', stroke: col('c2'), 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: LEGS, fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M11 15H13.4V16.6H11ZM18.2 15H20.4V16.6H18.2Z', fill: col('shadow'), 'fill-opacity': 0.25, class: 'wm-k' }],
    ['path', { d: BODY, fill: url(0), class: 'wm-k' }],
    ['path', { d: TRUNK, fill: 'none', stroke: url(0), 'stroke-width': 2.2, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M9.4 7.6C11.6 7.2 13.4 8.8 13.4 11C13.4 13.4 11.6 14.8 9.8 14.6C8.6 14.4 8.4 13.2 8.6 12C8.8 10.8 8.2 9.8 8.4 8.8C8.5 8.1 8.8 7.7 9.4 7.6Z', fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M10 9.2C11.2 9.2 12 10.2 12 11.2', fill: 'none', stroke: col('edge'), 'stroke-opacity': 0.6, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M5.2 12.3C4.8 13.8 3.8 14.6 2.4 14.5C3.4 13.9 4 13.1 4.2 12Z', fill: col('tint'), stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 0.35, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['circle', { cx: 6.6, cy: 9.2, r: 0.75, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 6.4, cy: 9, r: 0.25, fill: col('shine'), class: 'wm-k' }],
    ['path', { d: 'M14.6 8.1C16.6 7.9 18.6 8.6 19.6 10', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(18.6, 3.6, 1.6), fill: col('accent'), class: 'wm-deco' }],
  ]
}
