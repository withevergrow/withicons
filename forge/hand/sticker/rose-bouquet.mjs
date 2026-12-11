// forge/hand/sticker/rose-bouquet.mjs — a die-cut bouquet: three round pink-red rose heads with one swirl each and two green leaves over a cream paper cone tied with a pink bow; replaces the generated drawing, a near-black clustered mass where the roses were barely readable.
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

const ROSES = [[12, 6.4, 3.1], [8.1, 9.6, 3], [15.9, 9.6, 3]]
const LEAF_L = 'M7.6 12.2C5.6 11.9 3.9 13.1 3.2 15.4C5.6 16 7.6 15 8.4 13.4Z'
const LEAF_R = 'M16.4 12.2C18.4 11.9 20.1 13.1 20.8 15.4C18.4 16 16.4 15 15.6 13.4Z'
const CONE = 'M6.4 11.8H17.6L12.9 20.9Q12 22.1 11.1 20.9Z'
const swirl = (x, y) => `M${f(x - 0.9)} ${f(y + 0.3)}C${f(x - 0.9)} ${f(y - 1)} ${f(x + 1)} ${f(y - 1.2)} ${f(x + 1.1)} ${f(y + 0.1)}C${f(x + 1.2)} ${f(y + 1.5)} ${f(x - 1.2)} ${f(y + 1.9)} ${f(x - 1.9)} ${f(y + 0.5)}`
export default function render() {
  const heads = ROSES.map(([x, y, r]) => circ(x, y, r))
  const out = [...paper(heads.join('') + LEAF_L + LEAF_R + CONE)]
  // leaves and roses (motion parts.A sways them in the wrap)
  out.push(['path', { d: LEAF_L + LEAF_R, fill: C(3, '#3FDDA4'), stroke: INK, 'stroke-width': 1, class: 'wm-a' }])
  ROSES.forEach(([x, y, r], i) => {
    out.push(['path', { d: heads[i], fill: C(1, '#FF5470'), stroke: INK, 'stroke-width': 1.1, class: 'wm-a' }])
    out.push(['path', { d: circ(x + 0.1, y + 0.2, r * 0.55), fill: C(4, '#FF9EC4'), class: 'wm-a' }])
    out.push(['path', { d: swirl(x, y), stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.7, class: 'wm-a' }])
  })
  out.push(['path', { d: 'M9.8 4.9Q10.4 4 11.4 3.8', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.92, class: 'wm-shine' }])
  // the paper cone and its bow
  out.push(['path', { d: CONE, fill: C(2, '#FFE3B8'), stroke: INK, 'stroke-width': 1.1 }])
  out.push(['path', { d: 'M9 12.4L11.2 19.4', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.35 }])
  out.push(['path', { d: 'M12 15.4L9.8 14.3Q9.3 14.2 9.3 14.7V16.1Q9.3 16.6 9.8 16.5L12 15.4L14.2 14.3Q14.7 14.2 14.7 14.7V16.1Q14.7 16.6 14.2 16.5Z', fill: C(4, '#FF9EC4'), stroke: INK, 'stroke-width': 1 }])
  out.push(['path', { d: spark(20.6, 3.4, 1.6), fill: ACC('#FFD43B'), class: 'wm-deco' }])
  out.push(['path', { d: spark(3.6, 20.4, 1), fill: ACC('#FFD43B'), class: 'wm-deco' }])
  return out
}
