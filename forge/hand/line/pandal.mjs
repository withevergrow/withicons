// forge/hand/line/pandal.mjs — a festival pandal: a peaked tent roof with a finial, two pillars on a platform and a
// double swag of drapery under the eaves (the lattice and dangling diamond are gone).
export default function render() {
  return [
    ['path', { d: 'M12 4L21.5 9.5H2.5Z', class: 'wm-k' }],
    ['path', { d: 'M12 4V2.25' }],
    ['path', { d: 'M5 9.5V20M19 9.5V20M3 20H21' }],
    ['path', { d: 'M5 9.5C6.5 13 10.5 13 12 9.5C13.5 13 17.5 13 19 9.5', class: 'wm-a' }],
  ]
}
