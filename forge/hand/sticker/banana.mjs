// forge/hand/sticker/banana.mjs — a die-cut banana: one full yellow crescent lying on its back, a brown stem at the right end and a brown tip at the left, a soft ridge line and a gloss; replaces the generated drawing, a thin orange-and-blue crescent that read as a hot-dog or a boomerang.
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

const BODY = 'M3.45 10.95C3.58 11.48 3.81 13.22 4.22 14.16C4.63 15.11 5.2 15.95 5.92 16.63C6.64 17.3 7.57 17.93 8.53 18.21C9.5 18.49 10.72 18.52 11.72 18.31C12.71 18.1 13.69 17.56 14.51 16.94C15.33 16.33 16 15.52 16.61 14.63C17.23 13.74 17.78 12.74 18.2 11.59C18.63 10.44 19.01 8.37 19.17 7.72A1.1 1.1 0 0 0 17.23 6.68C16.82 7.11 15.52 8.52 14.78 9.26C14.04 10 13.4 10.62 12.82 11.1C12.24 11.58 11.71 11.89 11.3 12.11C10.89 12.34 10.61 12.39 10.36 12.47C10.11 12.54 10.04 12.57 9.8 12.55C9.55 12.54 9.29 12.56 8.9 12.39C8.5 12.21 8 11.95 7.41 11.52C6.82 11.1 5.7 10.13 5.35 9.85A1.1 1.1 0 0 0 3.45 10.95Z'
const SHADE = 'M3.98 13.59C4.17 13.95 4.66 15.09 5.14 15.72C5.62 16.36 6.18 16.96 6.85 17.4C7.52 17.84 8.34 18.21 9.16 18.36C9.97 18.52 10.91 18.49 11.72 18.31C12.53 18.14 13.32 17.75 14.01 17.3C14.7 16.86 15.3 16.28 15.85 15.64C16.39 15.01 16.87 14.29 17.3 13.5C17.74 12.71 18.27 11.33 18.47 10.9L17.91 10.54C17.68 10.93 16.99 12.16 16.5 12.85C16.01 13.54 15.51 14.16 14.97 14.69C14.44 15.22 13.88 15.69 13.28 16.05C12.68 16.41 12.04 16.7 11.38 16.85C10.72 17 10 17.03 9.34 16.93C8.69 16.83 8.02 16.57 7.44 16.24C6.85 15.91 6.32 15.46 5.83 14.95C5.34 14.45 4.72 13.49 4.5 13.19Z'
const RIDGE = 'M6.27 13.9C6.51 14.12 7.18 14.88 7.7 15.22C8.21 15.55 8.79 15.8 9.36 15.91C9.94 16.02 10.57 16.01 11.15 15.88C11.74 15.74 12.33 15.47 12.88 15.12C13.44 14.76 13.97 14.29 14.48 13.74C15 13.18 15.72 12.12 15.97 11.79'
const TIP = 'M3.45 10.95A1.1 1.1 0 0 1 5.35 9.85L6 10.4L4.2 12.2Z'
const STEM = 'M18.2 7.2Q18.8 5.6 18.9 4'
export default function render() {
  return [
    ...paper(BODY, [[STEM, 2.2]]),
    ['path', { d: BODY, fill: C(1, '#FFD43B') }],
    // warmer underside
    ['path', { d: SHADE, fill: C(3, '#E8A13C'), opacity: 0.35 }],
    ['path', { d: TIP, fill: C(3, '#7A4A28') }],
    ['path', { d: RIDGE, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.35 }],
    ['path', { d: BODY, stroke: INK, 'stroke-width': 1.5 }],
    // stem
    ['path', { d: STEM, stroke: INK, 'stroke-width': 3.2 }],
    ['path', { d: STEM, stroke: C(2, '#8BC34A'), 'stroke-width': 1.8 }],
    ['path', { d: 'M18.9 4h.01', stroke: C(3, '#7A4A28'), 'stroke-width': 1.8 }],
    // gloss
    ['path', { d: 'M13.04 12.06C13.24 11.89 13.83 11.43 14.26 11.03C14.69 10.63 15.39 9.9 15.61 9.67', stroke: SHINE, 'stroke-width': 1.1, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    ['path', { d: spark(5.2, 5.6, 1.7), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
    ['path', { d: spark(21.4, 12.6, 1), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
  ]
}
