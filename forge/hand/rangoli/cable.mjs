// forge/hand/rangoli/cable.mjs — a thick S-curved cord in the festive glow joining a USB plug pointing up at the top left
// to a connector pointing down at the bottom right; both plugs have solid kumkum-to-violet bodies, strain reliefs and
// cream metal tips with slots. Replaces the generated thin J-hook with a detached plug. Motion: cord wm-k, plugs wm-a.
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'cable'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const rr = (x0, y0, x1, y1, r) => `M${r2(x0 + r)} ${r2(y0)}H${r2(x1 - r)}Q${r2(x1)} ${r2(y0)} ${r2(x1)} ${r2(y0 + r)}V${r2(y1 - r)}Q${r2(x1)} ${r2(y1)} ${r2(x1 - r)} ${r2(y1)}H${r2(x0 + r)}Q${r2(x0)} ${r2(y1)} ${r2(x0)} ${r2(y1 - r)}V${r2(y0 + r)}Q${r2(x0)} ${r2(y0)} ${r2(x0 + r)} ${r2(y0)}Z`
const CORD = 'M5.5 11.5C5.5 17.6 11.6 19.2 12 12C12.4 4.8 18.5 6.4 18.5 12.5'
const plugs = (dy = 0) => rr(2.9, 5 + dy, 8.1, 11.2 + dy, 1.2) + rr(4.3, 10.6 + dy, 6.7, 12.6 + dy, 0.6) +
  rr(15.9, 12.8 + dy, 21.1, 19 + dy, 1.2) + rr(17.3, 11.4 + dy, 19.7, 13.4 + dy, 0.6)

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 7, cy: 9, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 3, x2: 20, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: plugs(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: CORD.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (m, a, b) => `${a} ${r2(+b + 0.55)}`), fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 2.4, 'stroke-linecap': 'round', class: 'wm-shadow' }],
    ['path', { d: CORD, fill: 'none', stroke: url(0), 'stroke-width': 2.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    // metal tips with slots
    ['path', { d: rr(3.8, 1.6, 7.2, 5.4, 0.5) + rr(16.8, 18.6, 20.2, 22.4, 0.5), fill: col('tint'), stroke: col('c4'), 'stroke-width': 0.5, class: 'wm-a' }],
    ['path', { d: rr(4.6, 2.6, 5.3, 3.4, 0.15) + rr(5.7, 2.6, 6.4, 3.4, 0.15) + rr(17.6, 20.1, 19.4, 21, 0.45), fill: col('ink'), class: 'wm-a' }],
    // plug bodies
    ['path', { d: plugs(), fill: url(1), class: 'wm-a' }],
    ['path', { d: 'M4 6.4V9.6M17 14.2V17.4', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(20.4, 4.4, 1.7), fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: sparkle(3.6, 19.6, 1.1), fill: col('c3'), class: 'wm-deco' }],
  ]
}
