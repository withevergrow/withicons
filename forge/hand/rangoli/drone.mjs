// forge/hand/rangoli/drone.mjs — a quadcopter in three-quarter view: a rounded glow body with a hanging camera, four
// kumkum-to-violet arms out to four rotors drawn as flat spinning discs, and two landing legs. Replaces the generated
// four-circles-and-an-X diagram. Motion: drone floats; rotors wm-a pulse.
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'drone'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const BODY = dy => `M10.4 ${r2(8.6 + dy)}H13.6Q15.8 ${r2(8.6 + dy)} 15.8 ${r2(10.8 + dy)}V${r2(11.4 + dy)}Q15.8 ${r2(13.4 + dy)} 13.6 ${r2(13.4 + dy)}H10.4Q8.2 ${r2(13.4 + dy)} 8.2 ${r2(11.4 + dy)}V${r2(10.8 + dy)}Q8.2 ${r2(8.6 + dy)} 10.4 ${r2(8.6 + dy)}Z`
const ROT = [[7.4, 4.4, 2.9, 0.8], [16.6, 4.4, 2.9, 0.8], [4.6, 7.8, 3.1, 0.95], [19.4, 7.8, 3.1, 0.95]]

export default function render() {
  const thin = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 10, cy: 9, r: 7, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 3, x2: 21, y2: 18, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: BODY(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    // arms + rotor posts
    ['path', { d: 'M10 9.6L7.4 5.4V4.4M14 9.6L16.6 5.4V4.4M9 10.8L4.6 8.6V7.8M15 10.8L19.4 8.6V7.8', stroke: url(1), 'stroke-width': 1.3, ...thin, class: 'wm-k' }],
    // landing legs
    ['path', { d: 'M10 13.2L8.6 16.8H7.2M14 13.2L15.4 16.8H16.8', stroke: url(1), 'stroke-width': 1.2, ...thin, class: 'wm-k' }],
    // rotors
    ...ROT.map(([cx, cy, rx, ry]) => ['ellipse', { cx, cy, rx, ry, fill: url(1), 'fill-opacity': 0.85, class: 'wm-a' }]),
    ...ROT.map(([cx, cy]) => ['circle', { cx, cy, r: 0.5, fill: col('accent'), class: 'wm-a' }]),
    ['path', { d: BODY(0), fill: url(0), class: 'wm-k' }],
    // camera
    ['circle', { cx: 12, cy: 14.3, r: 1.7, fill: url(1), class: 'wm-k' }],
    ['circle', { cx: 12, cy: 14.3, r: 0.85, fill: col('ink'), class: 'wm-k' }],
    ['circle', { cx: 11.7, cy: 14, r: 0.3, fill: col('shine'), class: 'wm-shine' }],
    ['path', { d: 'M9.4 10.4Q9.6 9.5 10.6 9.5', ...thin, stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, class: 'wm-shine' }],
    ['path', { d: sparkle(4.4, 19.4, 1.4), fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: sparkle(19.8, 19.6, 1), fill: col('c3'), class: 'wm-deco' }],
  ]
}
