// forge/hand/sketch/rakhi.mjs: a rakhi in pencil: a large round flower medallion (ring of eight petals around a
// round heart with a bead) tied on a twisted thread that runs out to a bead at each side.
const R = v => Math.round(v * 100) / 100
const C = [12, 11.6]
const pol = (r, a) => `${R(C[0] + r * Math.cos(a))} ${R(C[1] + r * Math.sin(a))}`
export default function render() {
  let petals = ''
  for (let k = 0; k < 8; k++) {
    const a0 = (k / 8) * 2 * Math.PI - Math.PI / 2, a1 = ((k + 1) / 8) * 2 * Math.PI - Math.PI / 2, am = (a0 + a1) / 2
    petals += (k ? '' : `M${pol(4.4, a0)}`) + `C${pol(6.6, a0 + 0.06)} ${pol(7.4, am - 0.3)} ${pol(7.4, am)}C${pol(7.4, am + 0.3)} ${pol(6.6, a1 - 0.06)} ${pol(4.4, a1)}`
  }
  return [
    ['path', { d: 'M14.2 17.2l1.9-1.6M16.6 15.3l1.2-1.1M17.4 13.2l.6-.6', 'stroke-width': 0.8, 'stroke-opacity': 0.5, class: 'wm-k' }],
    // twisted two-strand thread running out to a bead at each side
    ['path', { d: 'M4.8 10.9Q3.6 10.2 2.4 11.4M4.8 12.3Q3.6 13 2.4 11.8M19.2 10.9Q20.4 10.2 21.6 11.4M19.2 12.3Q20.4 13 21.6 11.8', 'stroke-width': 1, class: 'wm-k' }],
    ['path', { d: 'M2.1 11.6l.01 0M21.9 11.6l.01 0', 'stroke-width': 2, class: 'wm-k' }],
    ['path', { d: petals + 'Z', class: 'wm-k' }],
    ['path', { d: `M${pol(2.4, -2.2)}A2.4 2.4 0 1 1 ${pol(2.4, -2.21)}`, class: 'wm-k' }],
    ['path', { d: `M12 11.6l.01 0`, 'stroke-width': 2.2, class: 'wm-s' }],
  ]
}
