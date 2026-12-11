// forge/hand/line/plumbob.mjs — a clean faceted diamond: a wide pointed outline with one horizontal belt and one vertical
// facet line below it (replaces the thin crossed octahedron that read as a crypto logo).
export default function render() {
  return [
    ['path', { d: 'M12 2.5L18.5 9.5L12 21.5L5.5 9.5Z', class: 'wm-k' }],
    ['path', { d: 'M5.5 9.5L12 11.5L18.5 9.5M12 2.5V21.5', class: 'wm-k' }],
  ]
}
