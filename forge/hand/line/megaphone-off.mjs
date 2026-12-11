// forge/hand/line/megaphone-off.mjs — the plain megaphone cone (no handle) with a diagonal slash; the cone outline and
// its divider stop short of the slash so both stay readable (was a cluttered cone with the slash drawn over it).
export default function render() {
  return [
    ['path', { d: 'M10.33 7.83L17.6 4.2Q20 3 20 5.5V17.5', class: 'wm-k' }],
    ['path', { d: 'M17 19.5L8 15H5A2 2 0 0 1 3 13V11A2 2 0 0 1 5 9H6.5', class: 'wm-k' }],
    ['path', { d: 'M8 10.5V15', class: 'wm-a' }],
    ['path', { d: 'M3 3L21 21', class: 'wm-s' }],
  ]
}
