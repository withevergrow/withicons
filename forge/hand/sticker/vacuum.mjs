// forge/hand/sticker/vacuum.mjs — a die-cut canister vacuum cleaner: a round pink canister on a wheel, a lilac hose arcing up into a long wand that runs down to a lemon floor nozzle; replaces the generated drawing, a yellow dome and pink wedge that read as a hat and a ramp.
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

const CAN = 'M3 17.6Q3 12.4 7.6 12.4Q12.2 12.4 12.2 17.6V18.4Q12.2 19.4 11.2 19.4H4Q3 19.4 3 18.4Z'
const HOSE = 'M9.4 12.8Q10.2 5.4 14.6 5.6'
const WAND = 'M14.6 5.6L18 17.4'
const NOZZLE = 'M14.6 20.2V19Q14.6 17.4 16.4 17.2L20 16.9Q21.6 16.8 21.6 18.4V20.2Z'
export default function render() {
  return [
    ...paper(CAN + NOZZLE + circ(7.6, 19.6, 1.5), [[HOSE, 1.8], [WAND, 1.6]]),
    // hose and wand (motion parts.A wiggles them)
    ['path', { d: HOSE, stroke: INK, 'stroke-width': 3.3, class: 'wm-a' }],
    ['path', { d: HOSE, stroke: C(4, '#A98BFF'), 'stroke-width': 1.8, class: 'wm-a' }],
    ['path', { d: WAND, stroke: INK, 'stroke-width': 3.1, class: 'wm-a' }],
    ['path', { d: WAND, stroke: C(3, '#5BC6FF'), 'stroke-width': 1.6, class: 'wm-a' }],
    ['path', { d: NOZZLE, fill: C(2, '#FFD43B'), stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: 'M16.2 19.2H20.2', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.45 }],
    ['path', { d: CAN, fill: C(1, '#FF6FB5'), stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: 'M3 16.4H12.2', stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: 'M4.8 15Q5.2 14 6.4 13.7', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    ['path', { d: circ(7.6, 19.6, 1.5), fill: INK }],
    ['path', { d: circ(7.6, 19.6, 0.5), fill: EDGE }],
    ['path', { d: spark(4.6, 5.6, 1.8), fill: ACC('#5BC6FF'), class: 'wm-deco' }],
    ['path', { d: spark(20.4, 4.4, 1), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
  ]
}
