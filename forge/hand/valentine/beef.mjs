// forge/hand/valentine/beef.mjs — a T-bone steak: a red marbled cut inside a cream fat rim with a cream T bone and a tail,
// so it reads as raw beef; the generated one was a pink blob with a hook swirl and one hole.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const G = 'url(#wg-valentine-beef-0)'
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]

const FAT = 'M3.5 9.5C3.5 6 7 4 11.5 4C16.8 4 20.5 6.8 20.5 11C20.5 14.6 18 17 15 18.3C12.5 19.4 10.2 21 7.5 20.5C5.6 20.1 5.2 18.4 6 16.6C6.6 15.2 6 14 4.9 13C4 12.1 3.5 10.9 3.5 9.5Z'
const MEAT = 'M5.1 9.6C5.1 7.1 7.9 5.5 11.5 5.5C15.7 5.5 18.9 7.7 18.9 11C18.9 13.7 17 15.7 14.4 16.9C12.2 17.9 10.2 19.2 8 19.05C7.15 19 6.95 18.3 7.4 17.2C8.05 15.6 7.5 13.8 6.2 12.6C5.5 11.9 5.1 10.9 5.1 9.6Z'
// the bone: a curved crossbar under the fat and a tapering spine down the cut (stroked)
const BONE = 'M7.9 9.1C10.1 7.9 13.1 7.5 15.6 8.2M11.75 8.1C12.1 10.8 11.7 13.6 10.6 15.9'

export default function render() {
  return [
    ['defs', {}, [
      ['linearGradient', { id: 'wg-valentine-beef-0', x1: 10, y1: 5, x2: 14, y2: 19.5, gradientUnits: 'userSpaceOnUse' }, [
        ['stop', { offset: 0, 'stop-color': C.c1 }],
        ['stop', { offset: 0.3, 'stop-color': C.c1 }],
        ['stop', { offset: 1, 'stop-color': C.c2 }],
      ]],
    ]],
    ['path', { d: FAT, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: 'wm-k' }],
    ['path', { d: heartD(21, 3.4, 1.15), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    // fat rim, then the red cut inside it
    ink(FAT, C.c4),
    ['path', { d: 'M19.7 12.4C19.2 14.8 17.2 16.6 14.7 17.7C12.4 18.8 10.4 20.1 8.1 19.85', fill: 'none', stroke: C.shadow, 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.3, class: 'wm-shadow' }],
    ink(MEAT, G, 'wm-k', 0.6),
    // marbling
    ['path', { d: 'M14.4 11.2C15.4 11.6 15.9 12.6 16.9 12.8M6.9 10.6C7.7 10.9 8.3 11.7 8.7 12.6M13.6 14.2C14.4 14.3 15 14.8 15.6 14.6', fill: 'none', stroke: C.shine, 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.75, class: 'wm-shine' }],
    // the T bone
    ['path', { d: BONE, fill: 'none', stroke: C.ink, 'stroke-width': 2.25, ...LJ, class: 'wm-k' }],
    ['path', { d: BONE, fill: 'none', stroke: C.c4, 'stroke-width': 1.05, ...LJ, class: 'wm-k' }],
    ['path', { d: 'M5.4 8.4C5.9 7.1 7.4 6.2 9.2 5.9', fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
