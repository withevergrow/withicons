// forge/hand/valentine/avatar-monster.mjs — a cute one-eyed pink monster: gold horns and stubby arms set apart from the body,
// one big blinking eye (plate A), a fanged smile, blush and a fringed hem; the generated one was a lumpy ghost with a bullseye.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const G = 'url(#wg-valentine-avatar-monster-0)'
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const rim = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k') => ['path', { d, fill, stroke: C.ink, 'stroke-width': 0.72, ...LJ, class: cls }]

const BODY = 'M6 10C6 6.4 8.7 4 12 4C15.3 4 18 6.4 18 10V18.5C18 19.7 17.2 20.5 16 20.5C15 20.5 14.7 19.7 14 19.7C13.3 19.7 13 20.5 12 20.5C11 20.5 10.7 19.7 10 19.7C9.3 19.7 9 20.5 8 20.5C6.8 20.5 6 19.7 6 18.5Z'
const HORNS = 'M7.4 6.4C6.2 5.3 5.4 3.9 5.2 2.4C6.8 2.8 8.3 3.7 9.5 4.9Z M16.6 6.4C17.8 5.3 18.6 3.9 18.8 2.4C17.2 2.8 15.7 3.7 14.5 4.9Z'
const ARMS = 'M6.4 12.1C4.6 12.1 3 13.2 2.7 14.9C2.6 15.8 3.5 16.3 4.2 15.8C4.8 15.3 5.6 15 6.4 15Z M17.6 12.1C19.4 12.1 21 13.2 21.3 14.9C21.4 15.8 20.5 16.3 19.8 15.8C19.2 15.3 18.4 15 17.6 15Z'
const EYE = 'M8.9 10.25a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0 -6.2 0Z'
const PUPIL = 'M10.95 10.6a1.45 1.45 0 1 0 2.9 0a1.45 1.45 0 1 0 -2.9 0Z'
const MOUTH = 'M9.4 14.3C10.3 16.9 13.7 16.9 14.6 14.3Z'
const FANGS = 'M10.35 14.3L10.8 15.35L11.25 14.3Z M12.75 14.3L13.2 15.35L13.65 14.3Z'

export default function render() {
  return [
    ['defs', {}, [
      ['linearGradient', { id: 'wg-valentine-avatar-monster-0', x1: 10, y1: 3.5, x2: 14, y2: 20.5, gradientUnits: 'userSpaceOnUse' }, [
        ['stop', { offset: 0, 'stop-color': C.c1 }],
        ['stop', { offset: 0.4, 'stop-color': C.c1 }],
        ['stop', { offset: 1, 'stop-color': C.c2 }],
      ]],
    ]],
    rim(HORNS), rim(ARMS), rim(BODY),
    ['path', { d: heartD(21.2, 8.4, 1.15), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ink(HORNS, C.tint),
    ['path', { d: 'M6.6 3.6C7.2 4 7.7 4.4 8.1 4.8', fill: 'none', stroke: C.shine, 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ink(ARMS, G),
    ink(BODY, G),
    ['path', { d: 'M17.25 10.6V18.5C17.25 19.15 16.85 19.6 16.2 19.7', fill: 'none', stroke: C.shadow, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-shadow' }],
    ['path', { d: 'M7.25 9.6C7.25 7.9 8.1 6.5 9.4 5.7', fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
    // the big eye (plate A: it blinks)
    ink(EYE, C.c4, 'wm-a'),
    ['path', { d: PUPIL, fill: C.ink, class: 'wm-a' }],
    ['circle', { cx: 11.85, cy: 9.95, r: 0.5, fill: C.shine, class: 'wm-a' }],
    // fanged smile and blush
    ink(MOUTH, C.ink),
    ['path', { d: FANGS, fill: C.c4, class: 'wm-k' }],
    ['ellipse', { cx: 7.9, cy: 14.5, rx: 0.95, ry: 0.55, fill: C.edge, 'fill-opacity': 0.9, class: 'wm-k' }],
    ['ellipse', { cx: 16.1, cy: 14.5, rx: 0.95, ry: 0.55, fill: C.edge, 'fill-opacity': 0.9, class: 'wm-k' }],
  ]
}
