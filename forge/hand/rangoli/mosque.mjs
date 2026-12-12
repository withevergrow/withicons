// forge/hand/rangoli/mosque.mjs — a mosque in front view: a kumkum-to-violet onion dome with a gold crescent finial over
// a glowing prayer hall with a dark arched door, two matching minarets with balconies and pointed caps, all on one
// base line (the generated drawing crowded the dome with one minaret, a sliver of a second and a floating badge).
// Motion: the mosque breathes from 12 21.5; crescent wm-s twinkles.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'mosque'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const P = (x, y) => `${r2(x)} ${r2(y)}`
const minaret = (cx, dy = 0) => {
  const y = v => r2(v + dy)
  return `M${r2(cx - 1.2)} ${y(20.4)}V${y(9.6)}H${r2(cx + 1.2)}V${y(20.4)}Z`
}
const cap = (cx, dy = 0) => {
  const y = v => r2(v + dy)
  return `M${r2(cx - 1.6)} ${y(9)}C${r2(cx - 1.6)} ${y(7.6)} ${r2(cx - 0.5)} ${y(6.6)} ${r2(cx)} ${y(5.2)}C${r2(cx + 0.5)} ${y(6.6)} ${r2(cx + 1.6)} ${y(7.6)} ${r2(cx + 1.6)} ${y(9)}Z`
}
const hall = (dy = 0) => `M7.4 ${r2(20.4 + dy)}V${r2(13.6 + dy)}H16.6V${r2(20.4 + dy)}Z`
const dome = (dy = 0) => {
  const y = v => r2(v + dy)
  return `M7.9 ${y(13)}C7.5 ${y(10.8)} 9.4 ${y(9.4)} 11 ${y(8.4)}C11.6 ${y(8)} 12 ${y(7.5)} 12 ${y(6.8)}C12 ${y(7.5)} 12.4 ${y(8)} 13 ${y(8.4)}` +
    `C14.6 ${y(9.4)} 16.5 ${y(10.8)} 16.1 ${y(13)}Z`
}
// crescent: circle (12, 3.9) r 1.7 minus circle (12.75, 3.35) r 1.4
function crescent() {
  const [ax, ay, ar, bx, by, br] = [12, 3.9, 1.75, 12.8, 3.3, 1.45]
  const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy)
  const a = (ar * ar - br * br + d * d) / (2 * d), h = Math.sqrt(ar * ar - a * a)
  const mx = ax + a * dx / d, my = ay + a * dy / d
  const p1 = [mx + h * dy / d, my - h * dx / d], p2 = [mx - h * dy / d, my + h * dx / d]
  return `M${P(...p1)}A${ar} ${ar} 0 1 0 ${P(...p2)}A${br} ${br} 0 0 1 ${P(...p1)}Z`
}

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 7, cy: 10, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 3, x2: 20, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: minaret(4.3, 0.5) + minaret(19.7, 0.5) + hall(0.5) + dome(0.5), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: minaret(4.3) + minaret(19.7) + hall(), fill: url(0), class: 'wm-k' }],
    ['path', { d: cap(4.3) + cap(19.7) + dome(), fill: url(1), class: 'wm-k' }],
    // minaret balconies
    ['path', { d: 'M2.9 13.2H5.7M18.3 13.2H21.1', fill: 'none', stroke: url(1), 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-k' }],
    // arched door
    ['path', { d: 'M10.4 20.4V17.6C10.4 16.5 11.2 15.8 12 15.8C12.8 15.8 13.6 16.5 13.6 17.6V20.4Z', fill: col('shadow'), class: 'wm-k' }],
    // base line
    ['path', { d: 'M2.6 21.25H21.4', fill: 'none', stroke: url(1), 'stroke-width': 1.3, 'stroke-linecap': 'round', class: 'wm-k' }],
    // finial
    ['path', { d: 'M12 6.9V5.7', fill: 'none', stroke: col('accent'), 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M9.2 11.4Q9.8 10.2 11 9.4M8.6 15V18.6', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: crescent(), fill: col('accent'), class: 'wm-s' }],
  ]
}
