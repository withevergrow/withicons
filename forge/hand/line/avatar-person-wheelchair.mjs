// forge/hand/line/avatar-person-wheelchair.mjs — a seated person in a wheelchair, facing right: head, upright torso,
// arm, thigh along the seat, shin down to the footrest, and a large open wheel arc that wraps behind without crossing the body.
export default function render() {
  return [
    ['circle', { cx: 9.5, cy: 4, r: 2 }],
    ['path', { d: 'M9.5 8.5V13H15L16.25 18.5H19' }],
    ['path', { d: 'M9.5 10H13' }],
    ['path', { d: 'M5.81 12.06A5.5 5.5 0 1 0 14.21 18.04' }],
  ]
}
