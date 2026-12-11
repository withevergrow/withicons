// forge/hand/duo/avatar-person-wheelchair.mjs: a seated person in a wheelchair, side view: a round head, one solid body shape and a big tinted wheel with an accent hub, the body overlapping the wheel cleanly.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const HEAD = 'M12.25 4.5 A2.25 2.25 0 1 1 7.75 4.5 A2.25 2.25 0 1 1 12.25 4.5 Z'
const BODY = 'M8 10 A2 2 0 0 1 10 8 A2 2 0 0 1 12 10 V11.5 H16 A1.5 1.5 0 0 1 17.5 13 V18.5 H19 A1 1 0 0 1 19 20.5 H16.75 A1 1 0 0 1 15.75 19.5 V14.5 H10 A2 2 0 0 1 8 12.5 Z'
export default function render() {
  return [
    ['circle', { cx: 8.75, cy: 16.75, r: 4.75, ...TINT, class: 'wm-k' }],
    ['circle', { cx: 8.75, cy: 16.75, r: 4.75, class: 'wm-k' }],
    ['circle', { cx: 8.75, cy: 16.75, r: 1, stroke: ACC, class: 'wm-a' }],
    ['path', { d: BODY, fill: 'currentColor', class: 'wm-a' }],
    ['path', { d: HEAD, fill: 'currentColor', class: 'wm-k' }],
  ]
}
