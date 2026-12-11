// forge/hand/rangoli/avatar-cat.mjs — a cat face in the avatar family voice: a glowing round head with two pointed ears
// and soft inner-ear tint, dark oval eyes with a glint, a small kumkum nose with a tiny mouth, and short thin ink
// whiskers kept on the cheeks (the generated drawing had heavy purple wedges that read as horns).
// Motion: head wm-k, eyes wm-a (blink at 12 12.5).
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'avatar-cat'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const head = dy => `M4.6 ${13.6 + dy}C4.6 ${11.6 + dy} 4.9 ${9.9 + dy} 5.5 ${8.6 + dy}L5 ${3.6 + dy}C4.95 ${2.9 + dy} 5.6 ${2.5 + dy} 6.2 ${2.9 + dy}L9.9 ${6.1 + dy}C10.6 ${5.95 + dy} 11.3 ${5.9 + dy} 12 ${5.9 + dy}C12.7 ${5.9 + dy} 13.4 ${5.95 + dy} 14.1 ${6.1 + dy}L17.8 ${2.9 + dy}C18.4 ${2.5 + dy} 19.05 ${2.9 + dy} 19 ${3.6 + dy}L18.5 ${8.6 + dy}C19.1 ${9.9 + dy} 19.4 ${11.6 + dy} 19.4 ${13.6 + dy}C19.4 ${17.8 + dy} 16.2 ${20.6 + dy} 12 ${20.6 + dy}C7.8 ${20.6 + dy} 4.6 ${17.8 + dy} 4.6 ${13.6 + dy}Z`
const w = d => ['path', { d, fill: 'none', stroke: col('ink'), 'stroke-width': 0.55, 'stroke-linecap': 'round', 'stroke-opacity': 0.85, class: 'wm-k' }]

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8.4, cy: 8.8, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
    ]],
    ['path', { d: head(0.5), fill: col('shadow'), 'fill-opacity': 0.5, class: 'wm-shadow' }],
    ['path', { d: head(0), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M6.3 4.7L8.6 6.7C7.8 7.1 7.1 7.6 6.6 8.2Z', fill: col('c3'), 'fill-opacity': 0.5, stroke: col('c3'), 'stroke-opacity': 0.5, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: 'M17.7 4.7L15.4 6.7C16.2 7.1 16.9 7.6 17.4 8.2Z', fill: col('c3'), 'fill-opacity': 0.5, stroke: col('c3'), 'stroke-opacity': 0.5, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['ellipse', { cx: 9, cy: 12.4, rx: 1.05, ry: 1.4, fill: col('ink'), class: 'wm-a' }],
    ['ellipse', { cx: 15, cy: 12.4, rx: 1.05, ry: 1.4, fill: col('ink'), class: 'wm-a' }],
    ['circle', { cx: 9.35, cy: 11.9, r: 0.4, fill: col('shine'), class: 'wm-a' }],
    ['circle', { cx: 15.35, cy: 11.9, r: 0.4, fill: col('shine'), class: 'wm-a' }],
    ['path', { d: 'M11 14.8H13C13.4 14.8 13.5 15.2 13.3 15.45L12.35 16.3C12.15 16.5 11.85 16.5 11.65 16.3L10.7 15.45C10.5 15.2 10.6 14.8 11 14.8Z', fill: col('c3'), class: 'wm-k' }],
    ['path', { d: 'M12 16.4V17C12 17.7 11.3 18.1 10.6 17.8M12 17C12 17.7 12.7 18.1 13.4 17.8', fill: 'none', stroke: col('ink'), 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-k' }],
    w('M9 15.8L5.8 15.3M9 16.8L6 17.4'),
    w('M15 15.8L18.2 15.3M15 16.8L18 17.4'),
    ['path', { d: 'M5.9 12.6A6.4 6.4 0 0 1 7.6 9.1', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.6, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
