// forge/hand/sticker/fishing-rod.mjs — a die-cut fishing rod: a lilac rod rising diagonally from a peach grip, a sky reel near the handle, and from the tip a line dropping straight down to a pink-and-white float and a small hook; replaces the generated drawing, whose crossing line and rod read as a violin bow or a J.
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

const ROD = 'M4 20L18.6 4.2'
const GRIP = 'M4 20L7 16.75'
const REEL_ARM = 'M8.6 15L10.1 16.4'
const LINE = 'M18.6 4.2V11.6M18.6 14.4V16.6'
const HOOK = 'M18.6 16.6V18.8A1.4 1.4 0 0 1 15.8 18.8V18.2'
const FLOAT = circ(18.6, 13, 1.5)
export default function render() {
  return [
    ...paper(FLOAT + circ(11, 17.3, 1.7), [[ROD, 1.6], [GRIP, 2.6], [LINE, 0.9], [HOOK, 1.1], [REEL_ARM, 1.2]]),
    ['path', { d: ROD, stroke: INK, 'stroke-width': 3.1 }],
    ['path', { d: ROD, stroke: C(4, '#A98BFF'), 'stroke-width': 1.6 }],
    ['path', { d: GRIP, stroke: INK, 'stroke-width': 4.1 }],
    ['path', { d: GRIP, stroke: C(3, '#FF9563'), 'stroke-width': 2.6 }],
    ['path', { d: REEL_ARM, stroke: INK, 'stroke-width': 1.4 }],
    ['path', { d: circ(11, 17.3, 1.7), fill: C(1, '#5BC6FF'), stroke: INK, 'stroke-width': 1.3 }],
    ['path', { d: circ(11, 17.3, 0.5), fill: INK }],
    // line, float and hook (motion parts.A drops them)
    ['path', { d: LINE, stroke: INK, 'stroke-width': 0.9, class: 'wm-a' }],
    ['path', { d: HOOK, stroke: INK, 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: FLOAT, fill: EDGE, class: 'wm-a' }],
    ['path', { d: 'M17.1 13A1.5 1.5 0 0 1 20.1 13Z', fill: C(2, '#FF6FB5'), class: 'wm-a' }],
    ['path', { d: FLOAT, stroke: INK, 'stroke-width': 1.2, class: 'wm-a' }],
    ['path', { d: spark(6.2, 6.2, 1.8), fill: ACC('#FFD43B'), class: 'wm-deco' }],
    ['path', { d: spark(13.4, 21, 0.9), fill: ACC('#FFD43B'), class: 'wm-deco' }],
  ]
}
