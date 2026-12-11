// forge/hand/sticker/mandarin-orange.mjs — a die-cut mandarin: a squat orange fruit with a darker shade, a gloss, rind pores and a navel, a short stem and one green leaf; replaces the generated drawing, a blue blob that read as a blueberry or a plum.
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

const FRUIT = oval(12, 14, 7.3, 6.4)
const LEAF = 'M12.3 7.6C12.5 5.2 14.6 3.6 17.8 3.9C17.4 6.6 15.2 8 12.3 7.6Z'
const STEM = 'M12 7.8Q11.8 6.3 10.9 5.3'
export default function render() {
  return [
    ...paper(FRUIT + LEAF, [[STEM, 1.5]]),
    ['path', { d: FRUIT, fill: C(1, '#FF9563') }],
    // darker shade on the lower right
    ['path', { d: 'M18.9 12.4C19.5 16.4 16.6 20.2 12 20.4C10.4 20.4 8.9 20 7.8 19.2C12.6 19.4 17.2 17.2 18.9 12.4Z', fill: C(4, '#E8622C'), opacity: 0.55 }],
    ['path', { d: FRUIT, stroke: INK, 'stroke-width': 1.5 }],
    // navel and rind pores
    ['path', { d: 'M10.9 8.3Q12 9 13.1 8.3', stroke: INK, 'stroke-width': 1 }],
    ['path', { d: 'M15.2 11.6h.01M16.6 14.6h.01M13.9 16.9h.01M9.6 17.1h.01', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.45 }],
    // stem and leaf (motion parts.A sways about the stem)
    ['path', { d: LEAF, fill: C(2, '#3FDDA4'), stroke: INK, 'stroke-width': 1.5, class: 'wm-a' }],
    ['path', { d: 'M13.2 7.1Q15 6.1 16.4 5.1', stroke: INK, 'stroke-width': 0.8, class: 'wm-a' }],
    ['path', { d: STEM, stroke: INK, 'stroke-width': 1.5, class: 'wm-a' }],
    // gloss
    ['path', { d: 'M6.9 13.6Q7 11.2 9 9.9', stroke: SHINE, 'stroke-width': 1.2, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    ['path', { d: 'M7.5 15.6h.01', stroke: SHINE, 'stroke-width': 1.2, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    ['path', { d: spark(20.6, 7.2, 1.7), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
    ['path', { d: spark(2.4, 21.6, 1), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
  ]
}
