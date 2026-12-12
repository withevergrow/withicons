// forge/hand/sticker/christmas-candle.mjs — a die-cut Christmas candle: a big red pillar with a soft wax drip, a bold yellow flame on its wick and one pair of holly leaves with two berries at its foot; replaces the generated drawing, where a dark holly-and-star ring buried a tiny candle.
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

const CANDLE = 'M8.6 10.4Q8.6 9.4 9.6 9.4H14.4Q15.4 9.4 15.4 10.4V19.2H8.6Z'
const FLAME = 'M12 2.2C13.9 4.3 14.6 5.6 14.4 6.8C14.2 8 13.2 8.7 12 8.7C10.8 8.7 9.8 8 9.6 6.8C9.4 5.6 10.1 4.3 12 2.2Z'
const HOLLY_L = 'M11.2 19.2C10.2 17.6 8.4 17 6.2 17.4L6.8 18.4L5 18.8L5.8 19.8L4.6 20.6C6.8 21.6 9.6 21.2 11.2 19.2Z'
const HOLLY_R = 'M12.8 19.2C13.8 17.6 15.6 17 17.8 17.4L17.2 18.4L19 18.8L18.2 19.8L19.4 20.6C17.2 21.6 14.4 21.2 12.8 19.2Z'
const BERRIES = circ(11, 19.9, 1) + circ(13, 19.9, 1)
export default function render() {
  return [
    ...paper(CANDLE + FLAME + HOLLY_L + HOLLY_R + BERRIES),
    ['path', { d: CANDLE, fill: C(1, '#FF5470') }],
    // wax drip down the front
    ['path', { d: 'M8.6 10.4Q8.6 9.4 9.6 9.4H14.4Q15.4 9.4 15.4 10.4V11.4Q14.6 11.6 14.4 12.6Q14.2 13.6 13.6 13.6Q13 13.6 13 12.4Q12.8 11.6 12 11.6H10.8Q10 11.6 10 12.6Q10 13.2 9.4 13.2Q8.6 13.2 8.6 12.2Z', fill: C(4, '#FF9EC4') }],
    ['path', { d: CANDLE, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: 'M10 17.8V14.8', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.8, class: 'wm-shine' }],
    ['path', { d: 'M12 9.4V8.6', stroke: INK, 'stroke-width': 1.2 }],
    // the flame (motion parts.A flickers it)
    ['path', { d: FLAME, fill: C(2, '#FFD43B'), stroke: INK, 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: 'M12 5.2C12.7 6 12.9 6.5 12.8 7C12.7 7.4 12.4 7.6 12 7.6C11.6 7.6 11.3 7.4 11.2 7C11.1 6.5 11.3 6 12 5.2Z', fill: C(2, '#FF9563'), class: 'wm-a' }],
    // holly pair and berries
    ['path', { d: HOLLY_L + HOLLY_R, fill: C(3, '#3FDDA4'), stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: BERRIES, fill: C(1, '#FF5470'), stroke: INK, 'stroke-width': 1 }],
    ['path', { d: spark(19.4, 6.4, 1.6), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
    ['path', { d: spark(4.8, 5.4, 1), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
  ]
}
