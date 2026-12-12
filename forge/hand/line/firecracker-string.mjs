// forge/hand/line/firecracker-string.mjs — a ladi of crackers: one hanging string with three capsule crackers tied on
// alternately left and right by short fuses, and a crackle of sparks at the bottom end
// (was three upright tubes on a rail that read as lanterns or batteries).
const f = n => Math.round(n * 100) / 100
function cracker(x0, y0, ang, len, w) {
  const c = Math.cos(ang), s = Math.sin(ang), r = w / 2
  const P = (u, v) => [f(x0 + c * u - s * v), f(y0 + s * u + c * v)]
  const a = P(r, -r), b = P(len - r, -r), d = P(len - r, r), e = P(r, r)
  return `M${a[0]} ${a[1]}L${b[0]} ${b[1]}A${r} ${r} 0 0 1 ${d[0]} ${d[1]}L${e[0]} ${e[1]}A${r} ${r} 0 0 1 ${a[0]} ${a[1]}Z`
}
export default function render() {
  const A = 0.5, nodes = [['path', { d: 'M12 2V16.5', class: 'wm-k' }]]
  let fuse = ''
  for (const [side, y] of [[-1, 4], [1, 8.5], [-1, 13]]) {
    const ang = side > 0 ? A : Math.PI - A, c = Math.cos(ang), s = Math.sin(ang)
    const x0 = 12 + c * 1.75, y0 = y + s * 1.75
    const body = cracker(x0, y0, ang, 6.5, 3.5)
    nodes.push(['path', { d: body, class: 'wm-k' }])
    fuse += `M12 ${y}L${f(x0)} ${f(y0)}`
  }
  nodes.push(['path', { d: fuse }])
  nodes.push(['path', { d: 'M12 20V21.75M9 18.75L7.75 19.75M15 18.75L16.25 19.75', class: 'wm-s' }])
  return nodes
}
