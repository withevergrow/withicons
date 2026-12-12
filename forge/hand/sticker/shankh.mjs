// forge/hand/sticker/shankh.mjs — a die-cut conch (shankh): a cream shell with a round spiral cap on the left, a ridge and two knobs, tapering to a pointed tip on the right, with the flared mouth along its underside showing a pink interior; replaces the generated drawing, a lumpy yellow shape that read as a lemon.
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

const SHELL = 'M4 11.4C4 7.8 6.6 5.6 9.6 5.6C12.6 5.6 15.4 7.4 17.6 10C18.8 11.4 19.8 13 20.6 14.8C18.4 15.6 16 16.6 13.6 17.6C11.6 18.4 9.6 18.6 7.8 17.8C5.4 16.8 4 14.4 4 11.4Z'
const MOUTH = 'M9.2 16.4C12.4 14.6 16.6 13.6 20.4 14.6C18 16.6 14.2 18.6 11.2 19C9.6 19.2 8.7 17.6 9.2 16.4Z'
const KNOBS = circ(13.6, 6.6, 1.1) + circ(16.4, 8.8, 0.95)
export default function render() {
  return [
    ...paper(SHELL + KNOBS + MOUTH),
    ['path', { d: KNOBS, fill: C(1, '#FFE9A8'), stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: SHELL, fill: C(1, '#FFE9A8') }],
    // tan shade along the underside
    ['path', { d: 'M5 14.8C6.6 15.6 9.4 16 12.4 15.6L10.4 16.4C10.2 17.3 10.9 18.2 11.8 18C10.4 18.6 9 18.5 7.8 17.8C6.6 17.3 5.6 16.2 5 14.8Z', fill: C(4, '#F2C27A') }],
    // the spiral cap and the ridge behind it
    ['path', { d: 'M9.3 10.8C9.4 11.6 8.3 11.9 7.8 11.2C7.2 10.3 8.2 9.2 9.4 9.4C10.9 9.7 11.3 11.7 10.3 12.8C9.1 14.1 6.7 13.7 6 11.9C5.3 9.9 6.9 7.7 9.4 7.7', stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: 'M13.2 7.9Q14.4 11.4 13.2 15.4', stroke: INK, 'stroke-width': 1 }],
    // the mouth with its pink interior (motion parts.A breathes it)
    ['path', { d: SHELL, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: MOUTH, fill: C(2, '#FF8FC4'), stroke: INK, 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: 'M11.4 17.2Q14 16 16.8 15.6', stroke: C(3, '#FFD0E6'), 'stroke-width': 0.9, class: 'wm-a' }],
    ['path', { d: 'M14.8 9.8Q16 10.6 16.8 11.8', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    ['path', { d: spark(20.4, 5, 1.6), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
    ['path', { d: spark(3.4, 20.4, 1), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
  ]
}
