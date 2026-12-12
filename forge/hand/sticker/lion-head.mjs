// forge/hand/sticker/lion-head.mjs — a die-cut lion head: a round scalloped orange mane with a few soft tuft strokes, a golden face with two round ears, dark eyes, a white two-lobed muzzle, a dark nose and a little mouth; replaces the generated drawing, a busy mane with an unclear face that read as a pumpkin or a monkey.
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

// a scalloped circle: n bumps of radius b on a circle of radius R about (cx, cy)
function scallop(cx, cy, R, n, b, a0) {
  const P = i => { const a = a0 + (i * 2 * Math.PI) / n; return `${f(cx + R * Math.cos(a))} ${f(cy + R * Math.sin(a))}` }
  let d = `M${P(0)}`
  for (let i = 1; i <= n; i++) d += `A${b} ${b} 0 0 1 ${P(i)}`
  return d + 'Z'
}
const MANE = scallop(12, 12, 8, 11, 2.6, -Math.PI / 2)
const EARS = circ(8.4, 8.2, 1.6) + circ(15.6, 8.2, 1.6)
const FACE = 'M12 7.6C14.9 7.6 16.6 9.6 16.6 12.2C16.6 15.2 14.6 17.2 12 17.2C9.4 17.2 7.4 15.2 7.4 12.2C7.4 9.6 9.1 7.6 12 7.6Z'
const MUZZLE = 'M12 13.2C12.6 12.7 13.4 12.6 14 12.8C15.2 13.1 15.6 14.2 15.2 15C14.8 15.8 13.6 16 12 15.4C10.4 16 9.2 15.8 8.8 15C8.4 14.2 8.8 13.1 10 12.8C10.6 12.6 11.4 12.7 12 13.2Z'
const NOSE = 'M10.8 12.4H13.2Q13.8 12.4 13.4 12.9L12.5 13.9Q12 14.4 11.5 13.9L10.6 12.9Q10.2 12.4 10.8 12.4Z'
// tuft strokes between the scallops (lighter ink, the mane stays light)
let TUFTS = ''
for (let i = 0; i < 11; i++) {
  const a = -Math.PI / 2 + ((i + 0.5) * 2 * Math.PI) / 11
  if (Math.sin(a) < -0.5) continue
  TUFTS += `M${f(12 + 7 * Math.cos(a))} ${f(12 + 7 * Math.sin(a))}L${f(12 + 8.2 * Math.cos(a))} ${f(12 + 8.2 * Math.sin(a))}`
}
export default function render() {
  return [
    ...paper(MANE),
    ['path', { d: MANE, fill: C(1, '#FF9563') }],
    ['path', { d: MANE, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: TUFTS, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.35 }],
    // mane shade around the face
    ['path', { d: circ(12, 12.4, 5.6), fill: SHADOW, opacity: 0.14 }],
    ['path', { d: EARS, fill: C(2, '#FFD43B'), stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: circ(8.4, 8.2, 0.65) + circ(15.6, 8.2, 0.65), fill: C(1, '#FF9563') }],
    ['path', { d: FACE, fill: C(2, '#FFD43B'), stroke: INK, 'stroke-width': 1.3 }],
    ['path', { d: 'M8.6 11Q8.9 9.4 10.2 8.7', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.85, class: 'wm-shine' }],
    // eyes (motion parts.A blinks them)
    ['path', { d: 'M10 11h.01M14 11h.01', stroke: INK, 'stroke-width': 1.9, class: 'wm-a' }],
    ['path', { d: MUZZLE, fill: C(3, '#FFFFFF') }],
    ['path', { d: 'M9.9 14.1h.01M14.1 14.1h.01', stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.5 }],
    ['path', { d: NOSE, fill: INK }],
    ['path', { d: 'M12 13.8V14.7M12 14.7Q11.4 15.5 10.5 15.1M12 14.7Q12.6 15.5 13.5 15.1', stroke: INK, 'stroke-width': 0.9 }],
    ['path', { d: spark(21, 3.4, 1.6), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
  ]
}
