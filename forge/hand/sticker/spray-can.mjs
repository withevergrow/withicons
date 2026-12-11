// forge/hand/sticker/spray-can.mjs — a die-cut spray can: a pink can with a lemon label band, a lilac cap with a nozzle pointing right, and three sky mist dots fanning out with clear gaps; replaces the generated drawing, a plain orange pill under a cluttered nozzle and bubbles.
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

const CAN = rr(4.6, 9.4, 8.6, 11.4, 1.8)
const CAP = 'M5.8 9.4Q5.8 6.8 8.9 6.8Q12 6.8 12 9.4Z'
const NOZZLE = rr(7.8, 3.8, 2.6, 3.2, 0.6)
const MIST = circ(15.2, 5.2, 0.95) + circ(18.4, 3.2, 1.05) + circ(18.8, 7.4, 1.05)
export default function render() {
  return [
    ...paper(CAN + CAP + NOZZLE + MIST),
    ['path', { d: NOZZLE, fill: EDGE, stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: 'M10.4 5.4H11.2', stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: CAP, fill: C(4, '#A98BFF'), stroke: INK, 'stroke-width': 1.4 }],
    ['path', { d: CAN, fill: C(1, '#FF6FB5') }],
    ['path', { d: 'M4.6 12.6H13.2V17.4H4.6Z', fill: C(2, '#FFD43B') }],
    ['path', { d: 'M4.6 12.6H13.2M4.6 17.4H13.2', stroke: INK, 'stroke-width': 1 }],
    ['path', { d: CAN, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: 'M6.4 14V16', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    // mist (motion parts.S twinkles it)
    ['path', { d: MIST, fill: C(3, '#5BC6FF'), stroke: INK, 'stroke-width': 1.1, class: 'wm-s' }],
    ['path', { d: spark(19.2, 15.6, 1.7), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
  ]
}
