// forge/hand/sticker/nutcracker.mjs — a die-cut nutcracker soldier standing tall: a tall black busby hat with a gold band, a pale face with rosy cheeks and a dark moustache, a big white hinged jaw, a red coat with gold epaulettes, belt and buttons, and black boots; replaces the generated drawing, a dark mass with small yellow details that was unreadable at 24px.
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

const HAT = 'M9 7.4V4.4Q9 2.8 10.6 2.8H13.4Q15 2.8 15 4.4V7.4Z'
const FACE = 'M9.2 7.4H14.8V11.6H9.2Z'
const JAW = 'M9.2 11.6H14.8V12.8Q14.8 13.6 14 13.6H10Q9.2 13.6 9.2 12.8Z'
const COAT = 'M7.4 19V15Q7.4 13.6 8.8 13.6H15.2Q16.6 13.6 16.6 15V19Z'
const ARMS = 'M6.6 14.6V17.6M17.4 14.6V17.6'
const LEGS = 'M9.4 19H11.4V21.2H9.4ZM12.6 19H14.6V21.2H12.6Z'
export default function render() {
  return [
    ...paper(HAT + FACE + JAW + COAT + LEGS, [[ARMS, 1.6]]),
    ['path', { d: LEGS, fill: C(2, '#1C1C28'), stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: ARMS, stroke: INK, 'stroke-width': 3 }],
    ['path', { d: ARMS, stroke: C(1, '#FF5470'), 'stroke-width': 1.6 }],
    ['path', { d: 'M6.6 18.4h.01M17.4 18.4h.01', stroke: INK, 'stroke-width': 2.2 }],
    ['path', { d: 'M6.6 18.4h.01M17.4 18.4h.01', stroke: SHINE, 'stroke-width': 1 }],
    ['path', { d: COAT, fill: C(1, '#FF5470'), stroke: INK, 'stroke-width': 1.3 }],
    // belt, buttons, epaulettes
    ['path', { d: 'M7.4 16.6H16.6', stroke: C(3, '#FFD43B'), 'stroke-width': 1.1 }],
    ['path', { d: 'M12 14.8h.01M12 18h.01', stroke: C(3, '#FFD43B'), 'stroke-width': 1.1 }],
    ['path', { d: 'M7.2 14.6Q7.4 13.6 8.8 13.6H9.4V14.8Z M16.8 14.6Q16.6 13.6 15.2 13.6H14.6V14.8Z', fill: C(3, '#FFD43B'), stroke: INK, 'stroke-width': 0.8 }],
    ['path', { d: COAT, stroke: INK, 'stroke-width': 1.3 }],
    // head
    ['path', { d: FACE, fill: C(4, '#FFE0C8'), stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: 'M10.7 9h.01M13.3 9h.01', stroke: INK, 'stroke-width': 1.3 }],
    ['path', { d: 'M10 10.2h.01M14 10.2h.01', stroke: 'var(--with-sticker-bubblegum, #FF6FB5)', 'stroke-width': 1, 'stroke-opacity': 0.7 }],
    ['path', { d: JAW, fill: SHINE, stroke: INK, 'stroke-width': 1 }],
    ['path', { d: 'M10.6 12.6H13.4', stroke: INK, 'stroke-width': 0.7, 'stroke-opacity': 0.6 }],
    ['path', { d: 'M10.8 11.1Q11.4 10.5 12 10.9Q12.6 10.5 13.2 11.1', stroke: INK, 'stroke-width': 0.9 }],
    ['path', { d: HAT, fill: C(2, '#1C1C28'), stroke: INK, 'stroke-width': 1.3 }],
    ['path', { d: 'M9 6.2H15', stroke: C(3, '#FFD43B'), 'stroke-width': 1.1 }],
    ['path', { d: 'M12 4.3h.01', stroke: C(3, '#FFD43B'), 'stroke-width': 1.4 }],
    ['path', { d: 'M10.1 5.2V4.4Q10.1 3.8 10.7 3.8', stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.6, class: 'wm-shine' }],
    ['path', { d: spark(19.6, 5.2, 1.7), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
    ['path', { d: spark(4.6, 7.2, 1), fill: ACC('#FFD43B'), class: 'wm-deco' }],
  ]
}
