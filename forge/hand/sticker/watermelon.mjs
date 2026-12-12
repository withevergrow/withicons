// forge/hand/sticker/watermelon.mjs — a die-cut watermelon wedge, point up: red flesh with dark seeds, a white rind line and a green skin along the curved bottom; replaces the generated drawing, a thin half-moon bowl with yellow seeds that read as a bowl of corn.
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
// rounded rectangle
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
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

const SKIN = 'M11.2 3.6Q12 2.6 12.8 3.6L21.2 16.4Q12 23 2.8 16.4Z'
const RIND = 'M11.2 3.6Q12 2.6 12.8 3.6L20.4 15.2Q12 20.8 3.6 15.2Z'
const FLESH = 'M11.2 3.6Q12 2.6 12.8 3.6L19.6 14Q12 19.2 4.4 14Z'
const SEED = (x, y) => `M${x} ${f(y - 0.75)}Q${f(x + 0.6)} ${f(y + 0.1)} ${x} ${f(y + 0.75)}Q${f(x - 0.6)} ${f(y + 0.1)} ${x} ${f(y - 0.75)}Z`
export default function render() {
  return [
    ...paper(SKIN),
    ['path', { d: SKIN, fill: C(2, '#3FDDA4') }],
    ['path', { d: RIND, fill: EDGE }],
    ['path', { d: FLESH, fill: C(1, '#FF4D5E') }],
    ['path', { d: 'M4.4 14Q12 19.2 19.6 14', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.35 }],
    ['path', { d: SKIN, stroke: INK, 'stroke-width': 1.5 }],
    // seeds (motion parts.S twinkles them)
    ['path', { d: SEED(12, 8.4) + SEED(9.6, 12.4) + SEED(14.4, 12.4) + SEED(12, 15.2), fill: INK, class: 'wm-s' }],
    ['path', { d: 'M10.4 6.4L8.6 9.2', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    ['path', { d: spark(18.4, 5.4, 1.8), fill: ACC('#FFD43B'), class: 'wm-deco' }],
    ['path', { d: spark(5.2, 6.6, 1), fill: ACC('#FFD43B'), class: 'wm-deco' }],
  ]
}
