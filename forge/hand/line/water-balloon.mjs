// forge/hand/line/water-balloon.mjs — a filled water balloon: a heavy body that sags wide at the bottom, tied off with a
// small knot on top, one highlight arc and a water drop beside it (was a pouch with a wave that read as a sack of grain).
export default function render() {
  return [
    ['path', { d: 'M11 9C8.25 9.25 6.5 11 5.25 13.75C3.75 17 4.75 21.5 11 21.5C17.25 21.5 18.25 17 16.75 13.75C15.5 11 13.75 9.25 11 9Z', class: 'wm-k' }],
    ['path', { d: 'M11 9L9.75 6.5C10.5 6.85 11.5 6.85 12.25 6.5Z', class: 'wm-k' }],
    ['path', { d: 'M7.5 16.75C7.5 15.25 8 14 9 13', class: 'wm-a' }],
    ['path', { d: 'M18.5 3C17.25 4.75 16.75 5.75 16.75 6.5A1.75 1.75 0 0 0 20.25 6.5C20.25 5.75 19.75 4.75 18.5 3Z', class: 'wm-deco' }],
  ]
}
