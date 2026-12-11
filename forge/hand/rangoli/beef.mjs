// forge/hand/rangoli/beef.mjs — a T-bone steak: a rounded irregular slab in the festive glow with a cream fat cap along its
// lower-left rim, a cream T-shaped bone between the two cuts, short fat marbling streaks and a top-left shine, replacing the
// generated shapeless swirl. Motion: whole steak breathes; sparkle wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'beef'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const slab = (dy = 0) => {
  const y = v => r2(v + dy)
  return `M2.6 ${y(10.2)}C2.6 ${y(6.2)} 6.4 ${y(4)} 11 ${y(4.3)}C16.2 ${y(4.6)} 21.4 ${y(7.2)} 21.4 ${y(12.2)}` +
    `C21.4 ${y(17.2)} 17.6 ${y(20.2)} 12.8 ${y(20.2)}C9.8 ${y(20.2)} 8.6 ${y(18.4)} 6.4 ${y(17.4)}C3.9 ${y(16.3)} 2.6 ${y(14)} 2.6 ${y(10.2)}Z`
}

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 7.5, cy: 7.5, r: 17, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.25, col('c1')), st(1, col('c2'))]],
    ]],
    ['path', { d: slab(0.6), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: slab(), fill: url(0), class: 'wm-k' }],
    // fat cap along the lower-left rim
    ['path', { d: 'M3.9 10.6C3.9 13.6 5 15.4 7 16.3C8.8 17.1 9.8 18.6 12.6 18.9', fill: 'none', stroke: col('edge'), 'stroke-width': 1.2, 'stroke-linecap': 'round', class: 'wm-k' }],
    // T-bone: a spine along the top and the bone running down between the two cuts
    ['path', { d: 'M7.6 5.9Q11 5.2 15.2 6.2M12.4 5.8Q14.6 10.6 13.6 16.8', fill: 'none', stroke: col('edge'), 'stroke-width': 1.6, 'stroke-linecap': 'round', class: 'wm-a' }],
    // marbling
    ['path', { d: 'M6.4 9.6L8.4 11.2M8.2 13.4L10.4 12.6M16.4 10.4L18.2 12.4', fill: 'none', stroke: col('edge'), 'stroke-opacity': 0.85, 'stroke-width': 0.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M4.4 8.4C5 6.6 6.2 5.6 7.4 5.2', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(20.4, 3.3, 1.6), fill: col('accent'), class: 'wm-deco' }],
  ]
}
