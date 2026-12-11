// forge/hand/rangoli/cow.mjs — a cow's face: a rounded festive-glow head with small violet horns, leaf ears out to the
// sides lined in kumkum, a violet patch over one eye, and a wide pink muzzle with two nostrils and a smile (the
// generated drawing's square head read as a bull robot). Motion: the whole head nods (wm-k).
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'cow'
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
const HORNS = 'M8.2 6.2C7.2 5.4 6.9 4 7.4 2.8C8.3 3.6 9.3 4.4 9.9 5.4ZM15.8 6.2C16.8 5.4 17.1 4 16.6 2.8C15.7 3.6 14.7 4.4 14.1 5.4Z'
const EARS = 'M7.2 8.4C5.4 7.4 3.2 7.6 2 9C3.2 10.6 5.4 11.2 7.2 10.6ZM16.8 8.4C18.6 7.4 20.8 7.6 22 9C20.8 10.6 18.6 11.2 16.8 10.6Z'
const HEAD = 'M12 4.4C15.6 4.4 17.2 6.4 17.2 9.4C17.2 11.2 16.6 12.4 16.6 13.6H7.4C7.4 12.4 6.8 11.2 6.8 9.4C6.8 6.4 8.4 4.4 12 4.4Z'
const MUZZLE = 'M10.2 12.4H13.8C16.2 12.4 17.8 14.2 17.8 16.4C17.8 18.6 16.2 20.4 13.8 20.4H10.2C7.8 20.4 6.2 18.6 6.2 16.4C6.2 14.2 7.8 12.4 10.2 12.4Z'
export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9, cy: 6.5, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 2, x2: 20, y2: 12, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: shift(HORNS + EARS + HEAD + MUZZLE, 0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: HORNS, fill: url(1), class: 'wm-k' }],
    ['path', { d: EARS, fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M6.6 8.9C5.4 8.4 4.3 8.5 3.5 9C4.3 9.8 5.5 10.1 6.6 9.9Z M17.4 8.9C18.6 8.4 19.7 8.5 20.5 9C19.7 9.8 18.5 10.1 17.4 9.9Z', fill: col('c3'), 'fill-opacity': 0.85, class: 'wm-k' }],
    ['path', { d: HEAD, fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M13.4 4.6C15.2 4.8 16.6 5.9 16.9 7.6C16.4 9.4 15 9.7 14 9.1C13.1 8.5 13.6 7.4 13 6.6C12.7 6.1 12.8 5.2 13.4 4.6Z', fill: url(1), class: 'wm-k' }],
    ['circle', { cx: 9.5, cy: 9.3, r: 0.95, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 14.5, cy: 9.3, r: 0.95, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 9.2, cy: 9, r: 0.3, fill: col('shine'), class: 'wm-k' }],
    ['circle', { cx: 14.2, cy: 9, r: 0.3, fill: col('shine'), class: 'wm-k' }],
    ['path', { d: MUZZLE, fill: col('tint'), class: 'wm-k' }],
    ['path', { d: MUZZLE, fill: col('c3'), 'fill-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: 'M9.8 15.2C10.6 15.2 10.9 16 10.6 16.9C10.3 17.6 9.3 17.6 9.1 16.8C8.9 16 9.2 15.2 9.8 15.2ZM14.2 15.2C13.4 15.2 13.1 16 13.4 16.9C13.7 17.6 14.7 17.6 14.9 16.8C15.1 16 14.8 15.2 14.2 15.2Z', fill: col('shadow'), class: 'wm-k' }],
    ['path', { d: 'M10.4 18.7Q12 19.5 13.6 18.7', fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M7.9 10.8C7.6 9 8 7.2 9.4 6', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
