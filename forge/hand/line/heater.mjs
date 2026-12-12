// forge/hand/line/heater.mjs — a radiator of three rounded fins joined by short pipes, standing on two feet, with two
// heat waves rising above; wide gaps between fins replace the dense fins and three squiggles that read as a jar.
const fin = x => `M${x} 11A1.75 1.75 0 0 1 ${x + 3.5} 11V18A1.75 1.75 0 0 1 ${x} 18Z`
export default function render() {
  return [
    ['path', { d: fin(3.25) }],
    ['path', { d: fin(10.25) }],
    ['path', { d: fin(17.25) }],
    ['path', { d: 'M6.75 12H10.25M13.75 12H17.25M6.75 17H10.25M13.75 17H17.25' }],
    ['path', { d: 'M5 19.75V21.5M19 19.75V21.5' }],
    ['path', { d: 'M9.5 7C8.5 6 8.5 5.25 9.5 4.5C10.5 3.75 10.5 3 9.5 2', class: 'wm-s' }],
    ['path', { d: 'M14.5 7C13.5 6 13.5 5.25 14.5 4.5C15.5 3.75 15.5 3 14.5 2', class: 'wm-s' }],
  ]
}
