// forge/hand/rangoli/volcano.mjs — a volcano: a violet truncated cone with a glowing gold crater mouth, a festive-glow lava
// flow pouring from the lip in two drips, and a billowing glow plume of three ash puffs above with gold sparks (the
// generated drawing was a plain triangle with sparks that read as a tent). Motion: the plume rises (wm-a), sparks wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'volcano'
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
const CONE = 'M3.1 20.3C5.6 17.1 7.3 13.9 8.4 11.1Q8.8 10.3 9.6 10.3H14.4Q15.2 10.3 15.6 11.1C16.7 13.9 18.4 17.1 20.9 20.3Q21.3 20.9 20.6 20.9H3.4Q2.7 20.9 3.1 20.3Z'
const LAVA = 'M9.1 10.6H14.9Q15.1 11.2 14.5 11.6C13.7 12.2 13.5 13.2 13.7 14.6C13.9 16 13.3 16.8 12.7 16.3C12.2 15.8 12.5 14.6 12.1 13.6C11.8 12.8 11.1 13.1 10.9 14.3C10.7 15.4 10 15.6 9.8 14.8C9.6 13.6 10 12.2 9.6 11.6Q9 11.2 9.1 10.6Z'
const PUFFS = [[9.2, 7, 2], [14.8, 6.8, 2.2], [12, 4.5, 2.4]]
export default function render() {
  const puff = (dy = 0) => PUFFS.map(([x, y, r]) => ['circle', { cx: x, cy: r2(y + dy), r }])
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9, cy: 4, r: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.35, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 9, x2: 18, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: shift(CONE, 0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: CONE, fill: url(1), class: 'wm-k' }],
    ['path', { d: LAVA, fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M9.5 10.5Q12 9.5 14.5 10.5Q12 11.3 9.5 10.5Z', fill: col('accent'), class: 'wm-k' }],
    ['path', { d: 'M4.6 19.2C6.4 16.8 7.6 14.4 8.5 12.2', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.55, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ...puff(0.55).map(([t, a]) => [t, { ...a, fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-a' }]),
    ...puff().map(([t, a]) => [t, { ...a, fill: url(0), class: 'wm-a' }]),
    ['path', { d: 'M10.4 3.6Q10.9 2.9 11.8 2.8', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: sparkle(4.6, 6, 1.5) + sparkle(19.6, 4.4, 1.2), fill: col('accent'), class: 'wm-deco' }],
    ['circle', { cx: 18.8, cy: 9.6, r: 0.6, fill: col('c3'), class: 'wm-deco' }],
  ]
}
