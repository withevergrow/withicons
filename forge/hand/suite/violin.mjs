// forge/hand/suite/violin.mjs — a violin upright: figure-8 body with waisted C-bouts, a dark fingerboard up the neck to
// a curled scroll, two f-holes, a light bridge and tailpiece, and a violet bow laid across the strings; the generated
// drawing read as a guitar or a bowling pin with a stray ball on top.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'violin'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])

const body = (dy = 0) => {
  const P = 'M12 8.25C14.75 8.25 16.5 9.25 16.5 11C16.5 12.25 15.25 12.75 15.25 14C15.25 15 17.75 15.5 17.75 18C17.75 20.5 15.25 21.75 12 21.75C8.75 21.75 6.25 20.5 6.25 18C6.25 15.5 8.75 15 8.75 14C8.75 12.75 7.5 12.25 7.5 11C7.5 9.25 9.25 8.25 12 8.25Z'
  if (!dy) return P
  let k = 0
  return P.replace(/-?\d+(?:\.\d+)?/g, v => (k++ % 2 ? String(Math.round((+v + dy) * 100) / 100) : v))
}
const NECK = 'M11.1 4.5H12.9V9H11.1Z'
const BOARD = 'M11.3 5H12.7L13 15.5H11Z'
const FL = 'M10 14.25C9.25 14.5 9.25 15.25 9.75 15.75C10.25 16.25 10.25 17.25 9.5 17.5'
const FR = 'M14 14.25C14.75 14.5 14.75 15.25 14.25 15.75C13.75 16.25 13.75 17.25 14.5 17.5'

export default function render() {
  const thin = { 'stroke-width': 0.75, 'stroke-linecap': 'round' }
  return [
    ['defs', {}, [
      lipG(0, 'c1'),
      sheenG(1, 6, 8, 18, 22),
    ]],
    // the bow, laid behind the body and showing on both sides
    ['path', { d: 'M3.25 17.5L21 7.5', stroke: col('c2'), 'stroke-width': 1.1, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: 'M3.9 18.4L21.1 8.7', stroke: col('c2'), 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-a' }],
    ['rect', { x: 2.25, y: 16.75, width: 2.25, height: 1.75, rx: 0.5, fill: col('c2'), class: 'wm-a' }],
    // neck and scroll (behind the body)
    ['path', { d: NECK, fill: col('c4'), class: 'wm-k' }],
    ['circle', { cx: 12, cy: 3.4, r: 1.6, fill: col('c4'), class: 'wm-k' }],
    ['circle', { cx: 12.25, cy: 3.25, r: 0.6, fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-k' }],
    ['path', { d: 'M10.6 5.6H9.75M13.4 5.6H14.25M10.6 7.1H9.75M13.4 7.1H14.25', stroke: col('c4'), 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-k' }],
    // body
    ['path', { d: body(0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: body(), fill: col('c1'), class: 'wm-k' }],
    ['path', { d: body(), fill: url(1), class: 'wm-k' }],
    // f-holes
    ['path', { d: FL, stroke: col('shadow'), ...thin, 'stroke-opacity': 0.7, class: 'wm-k' }],
    ['path', { d: FR, stroke: col('shadow'), ...thin, 'stroke-opacity': 0.7, class: 'wm-k' }],
    // fingerboard, strings, bridge, tailpiece
    ['path', { d: BOARD, fill: col('ink'), class: 'wm-k' }],
    ['path', { d: 'M11.5 18.75L12.5 18.75L12.75 20.75H11.25Z', fill: col('ink'), class: 'wm-k' }],
    ['path', { d: 'M11.6 15.5V18.75M12.4 15.5V18.75', stroke: col('edge'), 'stroke-width': 0.35, 'stroke-opacity': 0.8, class: 'wm-k' }],
    ['rect', { x: 10.4, y: 16.75, width: 3.2, height: 0.9, rx: 0.3, fill: col('tint'), class: 'wm-k' }],
  ]
}
