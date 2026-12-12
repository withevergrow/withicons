// forge/hand/sticker/wreath.mjs — a die-cut Christmas wreath: a leafy green ring with lighter leaf tips, three clusters of red berries and a red ribbon bow at the bottom; replaces the generated drawing, an orange ring with blue dots that read as a donut or a flower.
const f = v => +v.toFixed(2)
const INK = 'var(--with-sticker-ink, #1D1530)'
const EDGE = 'var(--with-sticker-edge, #FFFFFF)'
const SHINE = 'var(--with-sticker-shine, #FFFFFF)'
const SHADOW = 'var(--with-sticker-shadow, #1D1530)'
const C = (n, hex) => `var(--with-sticker-c${n}, ${hex})`
const ACC = hex => `var(--with-sticker-accent, ${hex})`

// translate an absolute path (M L H V C Q A Z)
function shift(d, dx, dy) {
  return d.replace(/([MLHVCQAZ])([^MLHVCQAZ]*)/g, (_, c, a) => {
    const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
    const o = []
    if (c === 'H') n.forEach(v => o.push(f(v + dx)))
    else if (c === 'V') n.forEach(v => o.push(f(v + dy)))
    else if (c === 'A') for (let i = 0; i < n.length; i += 7) o.push(n[i], n[i + 1], n[i + 2], n[i + 3], n[i + 4], f(n[i + 5] + dx), f(n[i + 6] + dy))
    else for (let i = 0; i < n.length; i += 2) o.push(f(n[i] + dx), f(n[i + 1] + dy))
    return c + o.join(' ')
  })
}
const spark = (cx, cy, r) => `M${f(cx)} ${f(cy - r)}Q${f(cx + r * 0.2)} ${f(cy - r * 0.2)} ${f(cx + r)} ${f(cy)}Q${f(cx + r * 0.2)} ${f(cy + r * 0.2)} ${f(cx)} ${f(cy + r)}Q${f(cx - r * 0.2)} ${f(cy + r * 0.2)} ${f(cx - r)} ${f(cy)}Q${f(cx - r * 0.2)} ${f(cy - r * 0.2)} ${f(cx)} ${f(cy - r)}Z`
const oval = (cx, cy, rx, ry) => { const k = 0.552; return `M${f(cx - rx)} ${f(cy)}C${f(cx - rx)} ${f(cy - ry * k)} ${f(cx - rx * k)} ${f(cy - ry)} ${f(cx)} ${f(cy - ry)}C${f(cx + rx * k)} ${f(cy - ry)} ${f(cx + rx)} ${f(cy - ry * k)} ${f(cx + rx)} ${f(cy)}C${f(cx + rx)} ${f(cy + ry * k)} ${f(cx + rx * k)} ${f(cy + ry)} ${f(cx)} ${f(cy + ry)}C${f(cx - rx * k)} ${f(cy + ry)} ${f(cx - rx)} ${f(cy + ry * k)} ${f(cx - rx)} ${f(cy)}Z` }
const circ = (cx, cy, r) => oval(cx, cy, r, r)
// the die-cut paper: soft offset shadow, hairline, white border; fills = closed silhouette, lines = [[d, width]]
function paper(fills, lines = []) {
  const out = []
  const lay = (dx, dy, paint, grow, extra) => {
    if (fills) out.push(['path', { d: shift(fills, dx, dy), fill: paint, stroke: paint, 'stroke-width': f(4.4 + grow), ...extra }])
    for (const [d, w] of lines) out.push(['path', { d: shift(d, dx, dy), stroke: paint, 'stroke-width': f(w + 4.4 + grow), ...extra }])
  }
  lay(0.5, 0.8, SHADOW, 0, { opacity: 0.22, class: 'wm-shadow' })
  lay(0, 0, 'currentColor', 0.64, { opacity: 0.3 })
  lay(0, 0, EDGE, 0, {})
  return out
}

// a scalloped ring edge: n bumps of radius b on a circle of radius R about (12, cy); out = bumps point outwards
function scallop(cy, R, n, b, out, a0 = -Math.PI / 2) {
  const P = i => { const a = a0 + (i * 2 * Math.PI) / n; return `${f(12 + R * Math.cos(a))} ${f(cy + R * Math.sin(a))}` }
  let d = `M${P(0)}`
  for (let i = 1; i <= n; i++) d += `A${b} ${b} 0 0 ${out ? 1 : 0} ${P(i)}`
  return d + 'Z'
}
// a pointed leaf centred at (x, y) along angle a, length l, half width w
function leaf(x, y, a, l, w) {
  const u = [Math.cos(a), Math.sin(a)], n = [-u[1], u[0]]
  const P = (s, t) => `${f(x + u[0] * s + n[0] * t)} ${f(y + u[1] * s + n[1] * t)}`
  return `M${P(-l / 2, 0)}Q${P(0, w * 2)} ${P(l / 2, 0)}Q${P(0, -w * 2)} ${P(-l / 2, 0)}Z`
}
const CY = 11.6
const OUTER = scallop(CY, 7.6, 12, 2.2, true, -Math.PI / 2 + Math.PI / 12)
const INNER = scallop(CY, 3.9, 8, 1.7, false)
// leaves laid along the ring, tangent to it
let LEAVES = ''
for (let i = 0; i < 12; i++) {
  const a = -Math.PI / 2 + (i * Math.PI) / 6
  LEAVES += leaf(12 + 5.8 * Math.cos(a), CY + 5.8 * Math.sin(a), a + Math.PI / 2 + 0.35, 3, 0.62)
}
const cluster = (a, r = 5.8) => {
  const x = 12 + r * Math.cos(a), y = CY + r * Math.sin(a)
  return circ(x - 0.95, y + 0.45, 1.1) + circ(x + 0.95, y + 0.45, 1.1) + circ(x, y - 0.95, 1.1)
}
const BERRIES = cluster(-Math.PI / 2) + cluster(-Math.PI / 2 - 2.2) + cluster(-Math.PI / 2 + 2.2)
const LOOPS = 'M12 18.6C10.6 16.6 7.6 16 7.2 17.8C6.8 19.6 9.8 20.2 12 18.6ZM12 18.6C13.4 16.6 16.4 16 16.8 17.8C17.2 19.6 14.2 20.2 12 18.6Z'
const TAILS = 'M11.4 19.2L9.6 21.4M12.6 19.2L14.4 21.4'
const RING = OUTER + INNER
export default function render() {
  return [
    ...paper(OUTER + LOOPS, [[TAILS, 1.6]]),
    ['path', { d: RING, fill: C(1, '#3FDDA4'), 'fill-rule': 'evenodd' }],
    ['path', { d: LEAVES, fill: C(4, '#A8F0C8'), opacity: 0.75 }],
    ['path', { d: RING, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: 'M6.2 9.4Q6.8 7.6 8.2 6.6', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.85, class: 'wm-shine' }],
    ['path', { d: BERRIES, fill: C(2, '#FF5470'), stroke: INK, 'stroke-width': 0.75 }],
    // the ribbon bow (motion parts.A)
    ['path', { d: TAILS, stroke: INK, 'stroke-width': 3, class: 'wm-a' }],
    ['path', { d: TAILS, stroke: C(2, '#FF5470'), 'stroke-width': 1.6, class: 'wm-a' }],
    ['path', { d: LOOPS, fill: C(2, '#FF5470'), stroke: INK, 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: circ(12, 18.6, 1.05), fill: C(2, '#FF5470'), stroke: INK, 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: spark(20.6, 3.6, 1.6), fill: ACC('#FFD43B'), class: 'wm-deco' }],
    ['path', { d: spark(3.4, 20.4, 1), fill: ACC('#FFD43B'), class: 'wm-deco' }],
  ]
}
