// forge/hand/sketch/alpana.mjs: an alpana motif in pencil: a bold centre dot, six large almond petals
// and one evenly spaced ring of six dots between the petal tips.
const R = v => Math.round(v * 100) / 100
const C = 12
// one petal in local polar frame: u outward from the centre, v sideways
const PETAL = [[2.9, 0], [4, 1.4], [5.7, 1.9], [7.1, 1.6], [8.6, 1.2], [8.7, -1.2], [7.4, -1.6], [6, -1.9], [4.3, -1.3], [2.9, 0]]
const at = (ang, [u, v]) => { const a = ang * Math.PI / 180; return `${R(C + u * Math.cos(a) - v * Math.sin(a))} ${R(C + u * Math.sin(a) + v * Math.cos(a))}` }
function petal(ang) {
  const p = PETAL.map(q => at(ang, q))
  return `M${p[0]}C${p[1]} ${p[2]} ${p[3]}C${p[4]} ${p[5]} ${p[6]}C${p[7]} ${p[8]} ${p[9]}Z`
}
export default function render() {
  let petals = '', dots = ''
  for (let k = 0; k < 6; k++) {
    petals += petal(-90 + k * 60)
    const a = (-60 + k * 60) * Math.PI / 180
    const x = R(C + 9.3 * Math.cos(a)), y = R(C + 9.3 * Math.sin(a))
    dots += `M${x} ${y}l.01 0`
  }
  return [
    ['path', { d: petals, class: 'wm-k' }],
    ['path', { d: 'M12 12l.01 0', 'stroke-width': 3, class: 'wm-a' }],
    ['path', { d: dots, 'stroke-width': 1.9, class: 'wm-deco' }],
  ]
}
