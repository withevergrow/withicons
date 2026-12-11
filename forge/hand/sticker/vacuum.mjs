// forge/hand/sticker/vacuum.mjs — a die-cut upright vacuum cleaner: a lemon T-grip on a tall stick, a candy-pink body with a sky dust cup, and a long lilac floor head with a back wheel; replaces the generated drawing, a yellow dome and pink wedge that read as a hat and a ramp.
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

const GRIP = 'M13.2 3.2H18.2'
const STICK = 'M15.7 3.6V8'
const BODY = rr(12.6, 7.4, 6.2, 9.4, 2.6)
const HEAD = 'M3.4 19.6V18.4Q3.4 16.4 5.6 16.2L16.2 15.4Q19.4 15.2 19.4 17.9V19.6Q19.4 20.6 18.4 20.6H4.4Q3.4 20.6 3.4 19.6Z'
const CUP = rr(14.1, 9.4, 3.2, 3.8, 1.2)
export default function render() {
  return [
    ...paper(BODY + HEAD + circ(19.2, 19.6, 1.6), [[GRIP, 1.9], [STICK, 1.5]]),
    ['path', { d: STICK, stroke: INK, 'stroke-width': 3 }],
    ['path', { d: STICK, stroke: C(4, '#A98BFF'), 'stroke-width': 1.5 }],
    ['path', { d: GRIP, stroke: INK, 'stroke-width': 3.4 }],
    ['path', { d: GRIP, stroke: C(2, '#FFD43B'), 'stroke-width': 1.9 }],
    ['path', { d: BODY, fill: C(1, '#FF6FB5'), stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: CUP, fill: C(3, '#5BC6FF'), stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: 'M15.1 12.2V11.4', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    // floor head (motion parts.A wiggles it)
    ['path', { d: HEAD, fill: C(4, '#A98BFF'), stroke: INK, 'stroke-width': 1.5, class: 'wm-a' }],
    ['path', { d: 'M5.6 18.4H13.6', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.45, class: 'wm-a' }],
    ['path', { d: 'M5.4 17.6Q5.6 17.3 6.4 17.2', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: circ(19.2, 19.6, 1.6), fill: INK }],
    ['path', { d: circ(19.2, 19.6, 0.55), fill: EDGE }],
    ['path', { d: spark(5.4, 6.4, 1.7), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
    ['path', { d: spark(8.6, 11.2, 1), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
  ]
}
