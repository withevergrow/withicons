// forge/hand/line/nutcracker.mjs — a toy soldier nutcracker front on: tall shako hat with a brim, round face with two
// eyes and a mouth bar, a rectangular body with a two-line belt, replacing the dense face/beard block.
export default function render() {
  return [
    ['path', { d: 'M9 6.5V3.5A1.5 1.5 0 0 1 10.5 2H13.5A1.5 1.5 0 0 1 15 3.5V6.5' }],
    ['path', { d: 'M7.5 6.5H16.5' }],
    ['path', { d: 'M9 6.5V10.5A3 3 0 0 0 15 10.5V6.5' }],
    ['circle', { cx: 10.75, cy: 8.5, r: 0.85, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 13.25, cy: 8.5, r: 0.85, fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M10.75 11H13.25' }],
    ['path', { d: 'M8.5 13.5H15.5A1.5 1.5 0 0 1 17 15V20A1.5 1.5 0 0 1 15.5 21.5H8.5A1.5 1.5 0 0 1 7 20V15A1.5 1.5 0 0 1 8.5 13.5Z' }],
    ['path', { d: 'M7 16.25H17' }],
    ['path', { d: 'M7 18.75H17' }],
  ]
}
