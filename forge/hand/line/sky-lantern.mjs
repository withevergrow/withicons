// forge/hand/line/sky-lantern.mjs — a paper sky lantern rising: a tall paper body with a domed top tapering to a rim
// band at the open bottom, a flame glowing inside above the rim, and a short lift line (was a caged box on thin legs).
export default function render() {
  return [
    ['path', { d: 'M7.5 17.5L5.5 6.5C5.25 4 8 2.5 12 2.5C16 2.5 18.75 4 18.5 6.5L16.5 17.5', class: 'wm-k' }],
    ['path', { d: 'M7.5 17.5H16.5L16.1 19.75H7.9Z', class: 'wm-k' }],
    ['path', { d: 'M12 10.5C13.75 12.25 14.25 13.25 14.25 14.25A2.25 2.25 0 0 1 9.75 14.25C9.75 13.25 10.25 12.25 12 10.5Z', class: 'wm-a' }],
    ['path', { d: 'M12 19.75V21.75' }],
  ]
}
