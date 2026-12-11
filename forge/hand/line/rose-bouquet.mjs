// forge/hand/line/rose-bouquet.mjs — one open spiral rose sitting in the mouth of a paper cone (with a single fold),
// a leaf poking out at each side, replacing the three ringed heads that merged with the leaves and wrap into a dark clump.
export default function render() {
  return [
    ['path', { d: 'M4 12.5H20L12 21.5Z' }],
    ['path', { d: 'M9.25 12.5L12 21.5' }],
    ['path', { d: 'M12 2.75A4 4 0 1 1 12 10.75A4 4 0 1 1 12 2.75Z', class: 'wm-a' }],
    ['path', { d: 'M12 5C10.5 5 9.75 6.25 10.25 7.5C10.75 8.5 12.25 8.75 13 8C13.5 7.5 13.5 6.75 13 6.5', class: 'wm-a' }],
    ['path', { d: 'M7.5 12.5C5 12.5 3.25 11 3 8.5C5.5 8.5 7.25 10 7.5 12.5Z', class: 'wm-a' }],
    ['path', { d: 'M16.5 12.5C19 12.5 20.75 11 21 8.5C18.5 8.5 16.75 10 16.5 12.5Z', class: 'wm-a' }],
  ]
}
