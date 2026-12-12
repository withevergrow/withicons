// forge/hand/sticker/avatar-person-wheelchair.mjs — a die-cut person seated in a wheelchair: a skin-tone head with a brown cap of hair, a candy shirt over a bent body with the leg on the footrest, the chair back and a big sky-blue wheel with a paper rim and hub; replaces the generated drawing, a thin bare ink figure far lighter than the other avatars.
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

// Slots: skin c1, hair c2, shirt c4 (the avatar family's roles), wheel c3.
const HEAD = circ(10.4, 5, 2.6)
const HAIR = 'M7.9 5.2C7.6 3.4 8.8 2.3 10.4 2.3C12 2.3 13.2 3.4 12.9 5.2C12.6 4.4 12 4 11.2 4C10.2 4 9.4 3.8 9 3.3C8.8 4.2 8.4 4.8 7.9 5.2Z'
const BODY = 'M8.4 10.2Q8.4 8.4 10.2 8.4H10.8Q12.6 8.4 12.6 10.2V11.8H15.4Q16.6 11.8 16.9 13L18 17.6H15.6L14.8 14.6H10Q8.4 14.6 8.4 13Z'
const WHEEL = circ(9.4, 16.8, 4.3)
const CHAIR = 'M5.6 8.4H6.8V14.4H15.6M15.6 14.4L16.2 19.4H18.8'
export default function render() {
  const out = [...paper(HEAD + HAIR + BODY + WHEEL, [[CHAIR, 1.4]])]
  out.push(['path', { d: CHAIR, stroke: INK, 'stroke-width': 1.4 }])
  out.push(['path', { d: WHEEL, fill: C(3, '#5BC6FF'), stroke: INK, 'stroke-width': 1.5 }])
  out.push(['path', { d: circ(9.4, 16.8, 2.4), fill: EDGE, stroke: INK, 'stroke-width': 1 }])
  out.push(['path', { d: circ(9.4, 16.8, 0.8), fill: INK }])
  out.push(['path', { d: BODY, fill: C(4, '#FF6FB5'), stroke: INK, 'stroke-width': 1.3 }])
  out.push(['path', { d: 'M16.4 18.4H18.6', stroke: INK, 'stroke-width': 1.6 }])
  out.push(['path', { d: HEAD, fill: C(1, '#F6D2B6'), stroke: INK, 'stroke-width': 1.2 }])
  out.push(['path', { d: 'M9.6 5.6h.01M11.6 5.6h.01', stroke: INK, 'stroke-width': 1 }])
  out.push(['path', { d: HAIR, fill: C(2, '#6A3F22'), stroke: INK, 'stroke-width': 0.9 }])
  out.push(['path', { d: 'M9.6 10.4Q9.8 9.6 10.4 9.4', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.8, class: 'wm-shine' }])
  out.push(['path', { d: 'M6.6 15.4Q7 14 8.2 13.4', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.8, class: 'wm-shine' }])
  out.push(['path', { d: spark(19.4, 4, 1.6), fill: ACC('#FF6FB5'), class: 'wm-deco' }])
  out.push(['path', { d: spark(20.4, 21.6, 1), fill: ACC('#FF6FB5'), class: 'wm-deco' }])
  return out
}
