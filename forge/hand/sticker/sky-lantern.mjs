// forge/hand/sticker/sky-lantern.mjs — a die-cut paper lantern: a rounded warm orange shade with darker cap and rim bands, fine ribs, a yellow glow inside and a small flame under its open mouth, hung from a short cord; replaces the generated drawing, a dark purple diamond with tassels that read as a robot or a jellyfish.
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

const BODY = 'M7.4 5.6H16.6Q18.3 5.6 18.1 7.3L17 16.3Q16.8 17.6 15.5 17.6H8.5Q7.2 17.6 7 16.3L5.9 7.3Q5.7 5.6 7.4 5.6Z'
const CORD = 'M12 2.4V5.6'
const FLAME = 'M12 18.6C12.9 19.4 13.3 20 13.3 20.6C13.3 21.3 12.7 21.8 12 21.8C11.3 21.8 10.7 21.3 10.7 20.6C10.7 20 11.1 19.4 12 18.6Z'
export default function render() {
  return [
    ...paper(BODY + FLAME, [[CORD, 1.3]]),
    ['path', { d: CORD, stroke: INK, 'stroke-width': 1.3 }],
    ['path', { d: BODY, fill: C(1, '#FF9563') }],
    // the glow (motion parts.A sways the light)
    ['path', { d: oval(12, 13.4, 4, 3.4), fill: C(3, '#FFD43B'), opacity: 0.9, class: 'wm-a' }],
    ['path', { d: oval(12, 14.2, 2, 1.8), fill: SHINE, opacity: 0.75, class: 'wm-a' }],
    // ribs
    ['path', { d: 'M9.8 7.6L10.3 15.9M14.2 7.6L13.7 15.9', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.45 }],
    // cap and rim bands
    ['path', { d: 'M7.4 5.6H16.6Q18.3 5.6 18.1 7.3L18 7.9H6L5.9 7.3Q5.7 5.6 7.4 5.6Z', fill: C(2, '#E8622C') }],
    ['path', { d: 'M7.2 15.9H16.8L16.9 16.3Q16.8 17.6 15.5 17.6H8.5Q7.2 17.6 7 16.3Z', fill: C(2, '#E8622C') }],
    ['path', { d: BODY, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: FLAME, fill: C(3, '#FFD43B'), stroke: INK, 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: 'M7.6 10.4Q7.6 9.4 8.2 8.9', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    ['path', { d: spark(19.8, 3, 1.6), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
    ['path', { d: spark(4, 20.6, 1), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
  ]
}
