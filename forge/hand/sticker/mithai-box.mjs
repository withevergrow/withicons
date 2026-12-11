// forge/hand/sticker/mithai-box.mjs — a die-cut open sweets box: the lid tilted up behind, a golden laddoo, a silver diamond of kaju katli and a second laddoo sitting in the tray, and a ribbon band on the red box front; replaces the generated drawing, a purple box with a crown-like lid that read as a treasure chest.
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

const LID = 'M5.4 14L6.4 7.6Q6.5 6.9 7.2 7L18.6 8Q19.3 8.1 19.2 8.8L18.4 14Z'
const BOX = 'M4.4 14.4H19.6V19.2Q19.6 20.6 18.2 20.6H5.8Q4.4 20.6 4.4 19.2Z'
const L1 = circ(7.9, 11.8, 2.7), L2 = circ(16.2, 11.9, 2.6)
const KATLI = 'M12 7.8L14.9 11L12 14.2L9.1 11Z'
export default function render() {
  const sweets = L1 + L2 + KATLI
  return [
    ...paper(LID + BOX),
    ['path', { d: LID, fill: C(2, '#FF9563') }],
    ['path', { d: LID, stroke: INK, 'stroke-width': 1.5 }],
    // the sweets (motion parts.A bobs them)
    ['path', { d: L1 + L2, fill: C(4, '#FFD43B'), class: 'wm-a' }],
    ['path', { d: KATLI, fill: C(3, '#E9EDF5'), class: 'wm-a' }],
    ['path', { d: sweets, stroke: INK, 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: 'M7.1 11.2h.01M8.7 12.4h.01M15.4 11.4h.01M16.9 12.5h.01', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.4, class: 'wm-a' }],
    ['path', { d: 'M10.7 10.2L11.7 9.1', stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.95, class: 'wm-shine' }],
    // box front with a ribbon band
    ['path', { d: BOX, fill: C(1, '#FF5470') }],
    ['path', { d: 'M10.6 14.4H13.4V20.6H10.6Z', fill: C(4, '#FFD43B') }],
    ['path', { d: BOX, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: 'M10.6 14.4V20.6M13.4 14.4V20.6', stroke: INK, 'stroke-width': 0.8 }],
    ['path', { d: 'M6.2 18.8V16.2', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.8, class: 'wm-shine' }],
    ['path', { d: spark(20.6, 4, 1.6), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
    ['path', { d: spark(2.6, 4.2, 1), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
  ]
}
