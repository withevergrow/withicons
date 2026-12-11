// forge/hand/line/squirrel.mjs — a squirrel sitting up facing right: one closed body with a pointed ear, eye and a front
// paw, and a separate bushy S-curved tail on the left with clear space between (was one lumpy merged outline).
export default function render() {
  return [
    ['path', { d: 'M11.25 20.5C10.5 17 11 14 13 12C12 10.5 12.25 7.75 14.25 6.5L14.5 3.5L16.5 5.75C18.25 6.25 19.75 7.5 19.75 9C19.75 10.25 18.5 10.75 17.25 10.75C18.5 13 19 17 17.75 20.5Z', class: 'wm-k' }],
    ['circle', { cx: 16.75, cy: 8.25, r: 0.85, fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M17.5 13.5C16.25 13.75 15.5 14.5 15.75 15.5', class: 'wm-k' }],
    ['path', { d: 'M10.5 20.5C5 20.5 3 17.5 4.5 13.5C5.5 11 5.5 9 4 7.5C3.5 4.5 6 2.5 8.5 3.5C10.5 4.25 10.75 6.5 9.25 7.5C8.5 9.5 9 11.5 8.25 14C7.5 16.5 8 18 10.5 18.5', class: 'wm-a' }],
  ]
}
