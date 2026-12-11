// forge/hand/sticker/tram-front.mjs — a die-cut tram seen head-on: a rounded pink front with a big sky windscreen, two lemon headlights, a lilac pantograph touching the overhead wire, and two rails under the wheels; replaces the generated drawing, whose pink body and legs read as a robot or a bus.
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

const BODY = 'M5.4 10.6Q5.4 7.4 8.6 7.2L15.4 7.2Q18.6 7.4 18.6 10.6V17Q18.6 18.6 17 18.6H7Q5.4 18.6 5.4 17Z'
const SCREEN = 'M7.2 11Q7.2 9.2 9 9.1H15Q16.8 9.2 16.8 11V12.6Q16.8 13.2 16.2 13.2H7.8Q7.2 13.2 7.2 12.6Z'
const PANTO = 'M12 7.2L10.3 5.3L12 3.4L13.7 5.3Z'
const WIRE = 'M8 3.4H16'
const RAILS = 'M8.4 18.6L7.4 20.6M15.6 18.6L16.6 20.6M3.6 20.8H20.4'
export default function render() {
  return [
    ...paper(BODY, [[PANTO, 1.2], [WIRE, 1.4], [RAILS, 1.5]]),
    ['path', { d: PANTO, stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: WIRE, stroke: INK, 'stroke-width': 1.4 }],
    ['path', { d: RAILS, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: BODY, fill: C(1, '#FF6FB5'), stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: SCREEN, fill: C(3, '#5BC6FF'), stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: 'M8.6 11.8L10 10.4', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    ['path', { d: circ(8.6, 15.9, 1.1) + circ(15.4, 15.9, 1.1), fill: C(2, '#FFD43B'), stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: 'M11 15.9H13', stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: spark(20.2, 4.6, 1.7), fill: ACC('#FFD43B'), class: 'wm-deco' }],
    ['path', { d: spark(3.6, 4.8, 1), fill: ACC('#FFD43B'), class: 'wm-deco' }],
  ]
}
