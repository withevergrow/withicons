// forge/hand/sticker/lighthouse.mjs — a die-cut lighthouse: a tall white tower with two pink bands, a gallery, a lemon lamp room under a red cap, and two lemon beams fanning out to each side; replaces the generated drawing, a tiny tower whose symmetric rays read as bow-ties or wings.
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

const TOWER = 'M7.6 20.6L9.2 10.2H14.8L16.4 20.6Z'
const GALLERY = rr(7.9, 8.8, 8.2, 1.6, 0.6)
const LAMP = rr(9.6, 5.4, 4.8, 3.6, 0.6)
const ROOF = 'M9 5.6L12 2.6L15 5.6Z'
const BEAMS = 'M8.4 6.6L3 4.6V9.4L8.4 7.8Z M15.6 6.6L21 4.6V9.4L15.6 7.8Z'
const BASE = 'M5 20.8H19'
export default function render() {
  return [
    ...paper(TOWER + GALLERY + LAMP + ROOF + BEAMS, [[BASE, 1.5]]),
    // beams (motion parts.S flickers them)
    ['path', { d: BEAMS, fill: C(2, '#FFD43B'), stroke: INK, 'stroke-width': 1.1, class: 'wm-s' }],
    ['path', { d: TOWER, fill: EDGE }],
    ['path', { d: 'M8.75 13H15.25L15.75 16.3H8.25Z', fill: C(1, '#FF6FB5') }],
    ['path', { d: 'M7.95 18.3H16.05L16.4 20.6H7.6Z', fill: C(1, '#FF6FB5') }],
    ['path', { d: TOWER, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: rr(11, 17.4, 2, 3.2, 0.9), fill: INK }],
    ['path', { d: LAMP, fill: C(2, '#FFD43B'), stroke: INK, 'stroke-width': 1.4 }],
    ['path', { d: 'M12 5.6V8.8', stroke: INK, 'stroke-width': 0.9, 'stroke-opacity': 0.5 }],
    ['path', { d: GALLERY, fill: C(4, '#A98BFF'), stroke: INK, 'stroke-width': 1.3 }],
    ['path', { d: ROOF, fill: C(1, '#FF6FB5'), stroke: INK, 'stroke-width': 1.4 }],
    ['path', { d: BASE, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: 'M10.1 11.6L9.8 13.6', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.6, class: 'wm-shine' }],
    ['path', { d: spark(19.6, 14.2, 1.5), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
    ['path', { d: spark(4.4, 14.6, 0.9), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
  ]
}
