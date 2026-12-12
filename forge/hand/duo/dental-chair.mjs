// forge/hand/duo/dental-chair.mjs: a dental chair in profile: one bold tinted reclined seat (headrest, back, seat, leg rest) on a pedestal and base, with the overhead lamp on an arm that rises from the headrest.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const SEAT = 'M3.25 7.25 A1.75 1.75 0 0 1 6.5 6 L9.5 11 H15.25 L20.5 15.75 A1.75 1.75 0 0 1 18.25 18.5 L13.75 14.5 H8.25 Z'
const POST = 'M9.75 14.5 H13 V19 H9.75 Z'
const LAMP = 'M13 7 A3 2.5 0 0 1 19 7 Z'
export default function render() {
  return [
    ['path', { d: SEAT, ...TONE }],
    ['path', { d: LAMP, ...TONE, class: 'wm-a' }],
    ['path', { d: SEAT }],
    ['path', { d: 'M9.75 14.5 V19 M13 14.5 V19 M6.5 21 H16.25' }],
    ['path', { d: 'M5.25 5.75 V3.25 C5.25 2.75 5.75 2.25 6.25 2.25 H16 V4.5', stroke: ACC, class: 'wm-a' }],
    ['path', { d: LAMP, class: 'wm-a' }],
  ]
}
