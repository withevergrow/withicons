// forge/hand/line/spider-web.mjs — an open spider web hanging from a single thread: six spokes and two sagging rings,
// replacing the dense eight-spoke, three-ring octagon that turned into a grey knot at 16px.
const f = n => Math.round(n * 100) / 100
const C = [12, 13.25]
const pol = (r, t) => [C[0] + r * Math.cos(t), C[1] + r * Math.sin(t)]
const pt = p => `${f(p[0])} ${f(p[1])}`
function ring(r, sag) {
  let d = ''
  for (let i = 0; i < 6; i++) {
    const t1 = (i / 6) * Math.PI * 2, t2 = ((i + 1) / 6) * Math.PI * 2
    const a = pol(r, t1), b = pol(r, t2), c = pol(r * sag, (t1 + t2) / 2)
    d += (i === 0 ? `M${pt(a)}` : '') + `Q${pt(c)} ${pt(b)}`
  }
  return d + 'Z'
}
export default function render() {
  const spokes = [0, 1, 2].map(i => { const t = (i / 6) * Math.PI * 2; return `M${pt(pol(9.5, t))}L${pt(pol(9.5, t + Math.PI))}` }).join('')
  return [
    ['path', { d: 'M12 2V6.25', class: 'wm-k' }],
    ['path', { d: spokes, class: 'wm-k' }],
    ['path', { d: ring(8.5, 0.86), class: 'wm-k' }],
    ['path', { d: ring(4.75, 0.86), class: 'wm-k' }],
  ]
}
