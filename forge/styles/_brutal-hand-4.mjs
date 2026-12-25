// Shared assembly for hand-drawn brutal icons (the leading _ keeps the loader away): painter-order shapes finished exactly like
// the generated ones: paper halo, one hard ink shadow, ink outline, flat fills. Colours are the letters of brutal.mjs HEX and
// take the roles c1 c2 c3 accent c4 tint in the order given by `c` (else first use), so palettes recolour part by part.
const HEX = {
  Y: '#FFD23F', P: '#FF6BA8', B: '#4D7CFE', G: '#3DDC97', O: '#FF8A3D', R: '#FF4D4D', V: '#9B6BFF', T: '#5CC8FF',
  N: '#C98A52', K: '#C4CAD6', W: '#FFFDF5', C: '#FFE9B8', F: '#FFC79E',
}
const ROLES = ['c1', 'c2', 'c3', 'accent', 'c4', 'tint']
const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const SHIFT = -0.45, HALO = 1
const f = n => +(+n).toFixed(2)
// path helpers (absolute commands only)
export const c = (x, y, r) => e(x, y, r, r)
export const e = (x, y, a, b) => `M${f(x - a)} ${y}A${a} ${b} 0 1 1 ${f(x + a)} ${y}A${a} ${b} 0 1 1 ${f(x - a)} ${y}Z`
export const r = (x, y, w, h, q = 1) => `M${f(x + q)} ${y}H${f(x + w - q)}A${q} ${q} 0 0 1 ${f(x + w)} ${f(y + q)}V${f(y + h - q)}A${q} ${q} 0 0 1 ${f(x + w - q)} ${f(y + h)}H${f(x + q)}A${q} ${q} 0 0 1 ${x} ${f(y + h - q)}V${f(y + q)}A${q} ${q} 0 0 1 ${f(x + q)} ${y}Z`
export const p = (...n) => 'M' + n.reduce((o, v, i) => o + (i ? (i % 2 ? ' ' : 'L') : '') + f(v), '') + 'Z'
// polygon given in a rotated frame: origin (x, y), axis u at `deg`; points are u,v pairs
export const rot = (x, y, deg, ...n) => {
  const a = deg * Math.PI / 180, C = Math.cos(a), S = Math.sin(a), o = []
  for (let i = 0; i < n.length; i += 2) o.push(x + n[i] * C - n[i + 1] * S, y + n[i] * S + n[i + 1] * C)
  return p(...o)
}
export const star = (x, y, R, q = 0.5, n = 5, a0 = -90) => p(...Array.from({ length: 2 * n }, (_, i) => {
  const a = (a0 + i * 180 / n) * Math.PI / 180, k = i % 2 ? R * q : R
  return [x + k * Math.cos(a), y + k * Math.sin(a)]
}).flat())
export const cog = (x, y, R, q, n = 8) => p(...Array.from({ length: n }, (_, i) => [[-15, q], [-9.5, R], [9.5, R], [15, q]].flatMap(([d, k]) => {
  const a = (i * 360 / n + d * 8 / n - 90) * Math.PI / 180
  return [x + k * Math.cos(a), y + k * Math.sin(a)]
})).flat())
// parts: s solid with outline, t colour tube of outer width w, i outlined detail on a body, l ink detail line, b flat blob
export const s = (d, fill, o) => ({ d, fill, ...o })
export const t = (d, fill, tube = 4, o) => ({ d, fill, tube, ...o })
export const i = (d, fill, w = 1.15, o) => ({ d, fill, w, inner: 1, ...o })
export const l = (d, w = 1.25, o) => ({ d, line: w, inner: 1, ...o })
export const b = (d, fill = 'I', o) => ({ d, fill, w: 0, inner: 1, ...o })
export const A = o => ({ ...o, cls: 'wm-a' })

function mv(d, k) {
  let out = ''
  for (const [, q, a] of d.matchAll(/([MLCQAHVZ])([^MLCQAHVZ]*)/g)) {
    out += q + (a.match(/-?\d*\.?\d+/g) || []).map((v, j) => q === 'A' && j % 7 < 5 ? +v : f(+v + k)).join(' ')
  }
  return out
}
// draw(parts, { w: outline, c: colour order, s: badge parts (own shadow, class wm-s) })
export function draw(parts, { w = 1.45, c: order = '', s: badge = [], off = 1 } = {}) {
  const map = new Map(), out = []
  const col = k => {
    if (k === 'I') return INK
    if (k === 'none') return k
    if (!map.has(k)) map.set(k, k === 'W' && map.size ? 'shine' : ROLES[Math.min([...map.values()].filter(v => v !== 'shine').length, 5)])
    return `var(--with-brutal-${map.get(k)}, ${HEX[k]})`
  }
  for (const k of order) col(k)
  const cap = { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  const put = (d, k, a, cls) => out.push(['path', { d: mv(d, SHIFT + k), ...a, ...(cls ? { class: cls } : {}) }])
  const wid = q => q.tube || q.line || (q.w ?? w), open = q => q.tube || q.line
  // the same paint on many outlines goes into one path per weight
  const flat = (list, ks, paint, grow, cls) => {
    const by = new Map()
    for (const q of list) if (!q.inner) { const key = `${wid(q)}|${open(q) ? 1 : 0}`; by.set(key, [...(by.get(key) || []), q]) }
    for (const g of by.values()) out.push(['path', { d: ks.flatMap(k => g.map(q => mv(q.d, SHIFT + k))).join(''), fill: open(g[0]) ? 'none' : paint, stroke: paint, 'stroke-width': f(wid(g[0]) + grow), ...cap, class: cls }])
  }
  const paintAll = (list, dflt) => {
    for (const q of list) {
      const cls = q.cls || dflt
      if (q.tube) {
        put(q.d, 0, { fill: 'none', stroke: INK, 'stroke-width': q.tube, ...cap }, cls)
        put(q.d, 0, { fill: 'none', stroke: col(q.fill), 'stroke-width': f(q.tube - 2 * (q.w ?? Math.min(w, 1.2))), ...cap }, cls)
      } else if (q.line) put(q.d, 0, { fill: 'none', stroke: q.fill ? col(q.fill) : INK, 'stroke-width': q.line, ...cap }, cls)
      else put(q.d, 0, { fill: col(q.fill), ...(wid(q) ? { stroke: INK, 'stroke-width': wid(q), ...cap } : {}) }, cls)
    }
  }
  flat(parts, [0, off], PAPER, HALO, 'wm-shadow')
  flat(badge, [0, 0.75], PAPER, HALO, 'wm-shadow')
  flat(parts, [off / 3, off / 1.5, off], INK, 0, 'wm-shadow')
  paintAll(parts)
  flat(badge, [0.25, 0.5, 0.75], INK, 0, 'wm-s')
  paintAll(badge, 'wm-s')
  return out
}

// shared props
export const FILE = 'M6.5 2.6H13.5L18.5 7.6V19.4A2 2 0 0 1 16.5 21.4H6.5A2 2 0 0 1 4.5 19.4V4.6A2 2 0 0 1 6.5 2.6Z'
export const FOLD = 'M13.5 2.6V6A1.6 1.6 0 0 0 15.1 7.6H18.5Z'
export const folder = (x, y, w, h) => `M${f(x + 1.6)} ${y}H${f(x + w * 0.34)}L${f(x + w * 0.34 + 2.4)} ${f(y + 2.4)}H${f(x + w - 1.6)}A1.6 1.6 0 0 1 ${f(x + w)} ${f(y + 4)}V${f(y + h - 1.6)}A1.6 1.6 0 0 1 ${f(x + w - 1.6)} ${f(y + h)}H${f(x + 1.6)}A1.6 1.6 0 0 1 ${x} ${f(y + h - 1.6)}V${f(y + 1.6)}A1.6 1.6 0 0 1 ${f(x + 1.6)} ${y}Z`
// anticlockwise "reset" arrow inside a badge disc
export const reset = (x, y, fill) => [s(c(x, y, 4.4), fill), l(`M${f(x - 1.5)} ${f(y - 1.5)}A2.15 2.15 0 1 1 ${f(x - 1.6)} ${f(y + 1.45)}`, 1.2), b(p(x - 2.85, y - 0.05, x - 2.75, y - 2.4, x - 0.6, y - 0.6))]
export const bigA = (x, y, w, h) => `M${x} ${f(y + h)}L${f(x + w / 2)} ${y}L${f(x + w)} ${f(y + h)}M${f(x + w * 0.17)} ${f(y + h * 0.68)}H${f(x + w * 0.83)}`
