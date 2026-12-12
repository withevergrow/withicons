// forge/hand/sketch/shankh.mjs: an upright conch in pencil: a stepped, pointed spire of three whorls on top, a knobbed
// shoulder, the body swelling into a wide flared lip on the right with a clear aperture, and the siphon canal below.
const HATCH = { 'stroke-width': 0.8, 'stroke-opacity': 0.5 }
export default function render() {
  return [
    ['path', { d: 'M16.3 17.4l2.4-2.4M16.6 14.4l3-2.9M16.4 11.6l2.2-2.1', ...HATCH, class: 'wm-a' }],
    // outer shell: spire tip, stepped whorls, knobbed shoulder, swelling body, canal, flared lip
    ['path', { d: 'M11.1 1.8L9.7 4.1L8.3 6.3L6.6 8.1L5.7 9.6Q4.6 13.4 6.6 16.6Q8.2 19 10.4 22L12 21.4Q12.6 20.4 13.6 19.9Q17.6 19.1 19.8 16.3Q21.6 13.3 20.6 10.6Q19.6 8.4 16.6 8.2L14.2 6.3L12.6 4.1L11.1 1.8', class: 'wm-k' }],
    // whorl sutures
    ['path', { d: 'M9.7 4.1Q11.2 4.8 12.6 4.1M8.3 6.3Q11.2 7.3 14.2 6.3M6.6 8.1Q11.2 9.7 16.6 8.2', class: 'wm-k' }],
    // aperture: inner lip edge sweeping from the canal up under the shoulder
    ['path', { d: 'M13.6 19.9Q15.6 16.2 15 12.6Q14.6 10.4 15.8 8.6', class: 'wm-a' }],
    // body ridges
    ['path', { d: 'M6.2 12.2Q9 13.1 11.8 12M7.3 15.8Q9.6 16.4 12 15.6', 'stroke-width': 0.9, class: 'wm-k' }],
  ]
}
