// forge/hand/sticker/door-open.mjs — a die-cut open door: a slim candy frame round a dark doorway, the door leaf hinged on the left jamb and swung toward you in a contrasting colour with its knob; replaces the generated drawing, whose heavy frame swallowed a cramped door sliver.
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

const FRAME = 'M6.2 19.6V5Q6.2 4 7.2 4H16.8Q17.8 4 17.8 5V19.6Z'
const HOLE = 'M7.4 19.6V5.2H16.6V19.6Z'
const LEAF = 'M7.4 5.2L13.8 3.2V21.4L7.4 19.6Z'
export default function render() {
  return [
    ...paper(FRAME + LEAF, [['M4.6 19.6H19.4', 1.5]]),
    ['path', { d: FRAME, fill: C(1, '#5BC6FF') }],
    ['path', { d: HOLE, fill: INK, opacity: 0.9 }],
    // a sliver of warm light on the floor of the doorway
    ['path', { d: 'M13.8 19.6L16.6 19.6L16.6 17.6Z', fill: C(3, '#FFD43B'), opacity: 0.85 }],
    ['path', { d: FRAME, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: LEAF, fill: C(2, '#FF9563'), stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: 'M8.9 7.4L12.3 6.3V11L8.9 11.6Z', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.5 }],
    ['path', { d: 'M4.6 19.6H19.4', stroke: INK, 'stroke-width': 1.5 }],
    // knob (motion parts.A wiggles it)
    ['path', { d: circ(12.2, 13.2, 0.9), fill: INK, class: 'wm-a' }],
    ['path', { d: 'M8.8 17.6V14', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.8, class: 'wm-shine' }],
    ['path', { d: 'M15.2 6.4Q15.9 6.4 16 7.2', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.6, class: 'wm-shine' }],
    ['path', { d: spark(20.6, 3.6, 1.7), fill: ACC('#A98BFF'), class: 'wm-deco' }],
    ['path', { d: spark(2.6, 3.8, 1), fill: ACC('#A98BFF'), class: 'wm-deco' }],
  ]
}
