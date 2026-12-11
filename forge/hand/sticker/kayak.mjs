// forge/hand/sticker/kayak.mjs — a die-cut kayak seen from above: a long pointed peach hull with an ink cockpit, crossed at an angle by a lemon paddle with a sky blade at each end; replaces the generated drawing, whose tangled purple hull and small blades read as an insect or a leaf.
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

const HULL = 'M2.4 14Q12 9 21.6 14Q12 19 2.4 14Z'
const COCKPIT = oval(12, 14, 2.6, 1.5)
// paddle: shaft through (12, 12.4) at -56deg, blades as baked rotated ellipses
const A = -56 * Math.PI / 180, ux = Math.cos(A), uy = Math.sin(A)
const PC = [12, 12.4]
const at = t => [f(PC[0] + ux * t), f(PC[1] + uy * t)]
const SHAFT = `M${at(-6.2).join(' ')}L${at(6.2).join(' ')}`
const blade = t => {
  const [cx, cy] = [PC[0] + ux * t, PC[1] + uy * t], rx = 2.5, ry = 1.25
  const p = s => `${f(cx + ux * rx * s)} ${f(cy + uy * rx * s)}`
  return `M${p(-1)}A${rx} ${ry} -56 1 1 ${p(1)}A${rx} ${ry} -56 1 1 ${p(-1)}Z`
}
const BLADES = blade(7.6) + blade(-7.6)
export default function render() {
  return [
    ...paper(HULL + BLADES, [[SHAFT, 1.4]]),
    ['path', { d: HULL, fill: C(1, '#FF9563') }],
    ['path', { d: 'M3.6 14Q12 17.8 20.4 14Q12 19 3.6 14Z', fill: C(4, '#B8243A'), opacity: 0.3 }],
    ['path', { d: HULL, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: 'M4.2 14H8.6M15.4 14H19.8', stroke: INK, 'stroke-width': 0.9, 'stroke-opacity': 0.45 }],
    ['path', { d: COCKPIT, fill: INK }],
    ['path', { d: 'M6 12.6Q7.6 12 9 11.7', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.92, class: 'wm-shine' }],
    // paddle (motion parts.A rocks it)
    ['path', { d: SHAFT, stroke: INK, 'stroke-width': 2.9, class: 'wm-a' }],
    ['path', { d: SHAFT, stroke: C(2, '#FFD43B'), 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: BLADES, fill: C(3, '#5BC6FF'), stroke: INK, 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: spark(4.6, 5.4, 1.7), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
    ['path', { d: spark(19.6, 20, 1), fill: ACC('#FF6FB5'), class: 'wm-deco' }],
  ]
}
