// forge/hand/sticker/baggage-claim.mjs — a die-cut baggage carousel: a lilac belt loop with rollers carrying a tall pink suitcase and a smaller sky case, each with a handle; replaces the generated drawing, a small green case on a flat strip with wheels that read as a toy or a tray.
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

const BELT = rr(2.6, 15.6, 18.8, 5, 2.5)
const BIG = rr(4.6, 7.2, 7, 9, 1.4)
const BIG_H = 'M6.6 7.2V5.6Q6.6 4.8 7.4 4.8H8.8Q9.6 4.8 9.6 5.6V7.2'
const SMALL = rr(13.4, 10.2, 6, 6, 1.3)
const SMALL_H = 'M15.2 10.2V9.2Q15.2 8.4 16 8.4H16.8Q17.6 8.4 17.6 9.2V10.2'
export default function render() {
  return [
    ...paper(BELT + BIG + SMALL, [[BIG_H, 1.4], [SMALL_H, 1.4]]),
    ['path', { d: BELT, fill: C(4, '#A98BFF'), stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: circ(6.4, 18.1, 0.8) + circ(12, 18.1, 0.8) + circ(17.6, 18.1, 0.8), fill: INK }],
    // the cases ride the belt (motion parts.A)
    ['path', { d: BIG_H, stroke: INK, 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: BIG, fill: C(1, '#FF6FB5'), stroke: INK, 'stroke-width': 1.5, class: 'wm-a' }],
    ['path', { d: 'M4.6 11.2H11.6', stroke: INK, 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: rr(7, 10.4, 2.2, 1.6, 0.5), fill: C(2, '#FFD43B'), stroke: INK, 'stroke-width': 0.9, class: 'wm-a' }],
    ['path', { d: SMALL_H, stroke: INK, 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: SMALL, fill: C(3, '#5BC6FF'), stroke: INK, 'stroke-width': 1.5, class: 'wm-a' }],
    ['path', { d: 'M15.4 10.2V16.2M17.4 10.2V16.2', stroke: INK, 'stroke-width': 0.9, 'stroke-opacity': 0.5, class: 'wm-a' }],
    ['path', { d: 'M6 13.4V14.6', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: spark(18.8, 3.8, 1.8), fill: ACC('#FFD43B'), class: 'wm-deco' }],
    ['path', { d: spark(14.2, 5.2, 0.9), fill: ACC('#FFD43B'), class: 'wm-deco' }],
  ]
}
