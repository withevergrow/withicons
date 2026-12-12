// forge/hand/line/wheat.mjs — an ear of wheat: a stalk carrying three well-spaced pairs of plump oval grains and one
// grain at the tip; replaces the tightly stacked heads that merged into a hatched mass.
const f = n => Math.round(n * 100) / 100
function oval(cx, cy, rx, ry, deg) {
  const t = deg * Math.PI / 180, ux = Math.cos(t) * rx, uy = Math.sin(t) * rx
  const a = `${f(cx + ux)} ${f(cy + uy)}`, b = `${f(cx - ux)} ${f(cy - uy)}`
  return `M${a}A${rx} ${ry} ${deg} 1 1 ${b}A${rx} ${ry} ${deg} 1 1 ${a}Z`
}
export default function render() {
  const g = []
  for (const y of [17.5, 13, 8.5]) { g.push(oval(9.75, y - 1.75, 2.25, 1.4, 45)); g.push(oval(14.25, y - 1.75, 2.25, 1.4, -45)) }
  g.push(oval(12, 4.25, 2.25, 1.4, 90))
  return [
    ['path', { d: 'M12 22V6.5', class: 'wm-k' }],
    ['path', { d: g.join(''), class: 'wm-k' }],
  ]
}
