// forge/hand/line/person-dancing.mjs — a dancer in a balanced pose: one arm raised high, the other on the hip, one
// straight standing leg and one bent knee, drawn with the same limb weights as person-walking (was a stumbling figure).
export default function render() {
  return [
    ['circle', { cx: 13, cy: 4.5, r: 2 }],
    ['path', { d: 'M12.5 8.5L12 14L11.5 21.5' }],
    ['path', { d: 'M12 14L15.5 16.25L13 19.25' }],
    ['path', { d: 'M18.5 2.5L17.5 6.5L12.5 8.5L8.5 10.5L11.5 13.5', class: 'wm-a' }],
  ]
}
