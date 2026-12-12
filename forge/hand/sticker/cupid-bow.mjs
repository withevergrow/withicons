// forge/hand/sticker/cupid-bow.mjs — a die-cut Cupid's bow: one clean golden arc with a straight string, crossed by a single straight arrow with a bold pink heart tip and ink fletching, every part clear of the others; replaces the generated drawing, where bow and heart arrow tangled into an angular knot.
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

// the heart, pointing down in its own frame, turned so its point leads the arrow up and to the right
const HEART = [[0, 3], [-2.5, 1.2], [-3.2, -0.2], [-3.2, -1.3], [-3.2, -2.6], [-2.2, -3.4], [-1.2, -3.4], [-0.5, -3.4], [0, -2.9], [0, -2.3], [0, -2.9], [0.5, -3.4], [1.2, -3.4], [2.2, -3.4], [3.2, -2.6], [3.2, -1.3], [3.2, -0.2], [2.5, 1.2], [0, 3]]
function heart(cx, cy, s) {
  const c = Math.cos(-0.75 * Math.PI), n = Math.sin(-0.75 * Math.PI)
  const p = HEART.map(([x, y]) => `${f(cx + (x * c - y * n) * s)} ${f(cy + (x * n + y * c) * s)}`)
  let d = `M${p[0]}`
  for (let i = 1; i < p.length; i += 3) d += `C${p[i]} ${p[i + 1]} ${p[i + 2]}`
  return d + 'Z'
}
const HEART_D = heart(16.9, 7.1, 1.05)
const BOW = 'M4.4 9.2Q14.2 9.8 14.8 19.6'
const STRING = 'M4.4 9.2L14.8 19.6'
const SHAFT = 'M6.2 17.8L15.2 8.8'
const FLETCH = 'M7.7 16.3L5.7 16.1M7.7 16.3L7.9 18.3M6.6 17.4L4.6 17.2M6.6 17.4L6.8 19.4'
export default function render() {
  return [
    ...paper(HEART_D, [[BOW, 3.4], [STRING, 0.9], [SHAFT, 1.3], [FLETCH, 1.2]]),
    ['path', { d: STRING, stroke: INK, 'stroke-width': 0.9 }],
    ['path', { d: BOW, stroke: INK, 'stroke-width': 3.4 }],
    ['path', { d: BOW, stroke: C(1, '#FFD43B'), 'stroke-width': 1.6 }],
    // the arrow (motion parts.A lets it fly)
    ['path', { d: SHAFT, stroke: INK, 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: FLETCH, stroke: INK, 'stroke-width': 1.2, class: 'wm-a' }],
    ['path', { d: HEART_D, fill: C(2, '#FF6FB5'), stroke: INK, 'stroke-width': 1.5, class: 'wm-a' }],
    ['path', { d: 'M15.8 5.4Q16.6 4.8 17.4 5', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    ['path', { d: spark(20.8, 14.6, 1.6), fill: ACC('#A98BFF'), class: 'wm-deco' }],
    ['path', { d: spark(3.6, 3.6, 1), fill: ACC('#A98BFF'), class: 'wm-deco' }],
  ]
}
