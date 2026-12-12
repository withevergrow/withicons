// forge/hand/rangoli/whale.mjs — a whale facing left: a big rounded festive-glow body that narrows into an upturned
// two-lobed fluke, cream throat pleats along the belly, a violet flipper, an eye and smile, and a violet water
// spout fanning up from the blowhole with two droplets (the generated drawing read as a bird or fish).
// Motion: the spout rises (wm-s); the body floats.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'whale'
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
const BODY = 'M2.4 13.6C2.4 10.2 5.4 8.2 9.8 8.2C13.8 8.2 16.2 10.2 17.4 12.6C17.9 11.2 17.8 9.8 17.4 8.4C18.6 8.6 19.4 9.2 19.9 9.9C20.4 9 21.2 8.4 22 8.2C22 10.8 20.9 13.2 19.2 15C17.6 17 14.8 18.6 10.6 18.6C5.6 18.6 2.4 16.8 2.4 13.6Z'
const SPOUT = 'M6.4 7.6C6.6 6.4 6.4 5.4 5.8 4.6C5 4.1 3.9 4.1 3.2 4.6C3.6 3.4 4.8 2.8 6.2 3.2C6.6 2.7 7.4 2.7 7.8 3.2C9.2 2.8 10.4 3.4 10.8 4.6C10.1 4.1 9 4.1 8.2 4.6C7.6 5.4 7.4 6.4 7.6 7.6Z'
export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 7, cy: 9, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 2, x2: 13, y2: 20, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: shift(BODY, 0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: BODY, fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M3.6 15.4Q8.6 17.2 14.6 15.8M4.9 16.8Q9 18.1 13 17.2', fill: 'none', stroke: col('edge'), 'stroke-opacity': 0.85, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M8.6 14.8C9.8 14.8 11 15.6 11.4 16.8C11.6 17.6 11 18 10.4 17.6C9.6 17 8.8 16.2 8.6 14.8Z', fill: url(1), class: 'wm-k' }],
    ['circle', { cx: 6.4, cy: 12.4, r: 0.85, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 6.15, cy: 12.15, r: 0.28, fill: col('shine'), class: 'wm-k' }],
    ['path', { d: 'M2.8 14.2Q4.4 14.9 6.2 14.4', fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.55, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M4 11.4C5 9.9 6.9 9.2 9 9.2', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: SPOUT, fill: url(1), class: 'wm-s' }],
    ['circle', { cx: 3, cy: 6.2, r: 0.55, fill: url(1), class: 'wm-s' }],
    ['circle', { cx: 11, cy: 6.2, r: 0.55, fill: url(1), class: 'wm-s' }],
  ]
}
