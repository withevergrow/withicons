// forge/hand/soft3d/toran.mjs — a door garland: a red string sagging between five ruffled orange and yellow marigolds, with four green mango leaves hanging from its low points; replaces the gold bar with three cluttered red leaves.
const N = 'toran'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => +(+n).toFixed(2)
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks a few moved copies into the body's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a top-down tone (1)
const DEFS = (...k) => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 0.3, y2: 1 }, [stop(0, SN, 0.4), stop(0.35, SN, 0.04), stop(0.65, SH, 0), stop(1, SH, 0.3)]],
].filter((_, i) => !k.length || k.includes(i))]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, extra = {}) => [P(wall(d), { fill: c, ...extra }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.28, ...extra }, cls), P(d, { fill: c, ...extra }, cls), P(d, { fill: u(g), ...extra }, cls)]
const STRING = v('c1', '#C93B32'), LEAF = v('c2', '#3FA34D'), MARI = v('c3', '#F5921E'), MARI2 = v('c4', '#F7C531')
// mango leaf hanging from (x, y0): long, pointed, widest near the top
const leaf = (x, y0, len, w = 1.55) => `M${f(x)} ${f(y0)}C${f(x - w * 1.25)} ${f(y0 + len * 0.18)} ${f(x - w * 1.05)} ${f(y0 + len * 0.7)} ${f(x)} ${f(y0 + len)}C${f(x + w * 1.05)} ${f(y0 + len * 0.7)} ${f(x + w * 1.25)} ${f(y0 + len * 0.18)} ${f(x)} ${f(y0)}Z`
// a marigold head: a scalloped disc of n petals
const bloom = (x, y, r, n, ph = 0) => {
  const p = k => { const a = (k / n + ph) * 2 * Math.PI; return [x + r * 0.84 * Math.cos(a), y + r * 0.84 * Math.sin(a)] }
  const b = f(r * Math.sin(Math.PI / n) * 0.84 * 1.15)
  let d = `M${f(p(0)[0])} ${f(p(0)[1])}`
  for (let k = 1; k <= n; k++) d += `A${b} ${b} 0 0 1 ${f(p(k)[0])} ${f(p(k)[1])}`
  return d + 'Z'
}
const XS = [3.4, 7.7, 12, 16.3, 20.6], Y = 4.4
export default function render() {
  const out = [DEFS(), ...ground(12, 21.5, 7)]
  // string sagging between the flowers
  const s = 'M1.3 2.8Q2.4 4.2 3.4 4.4' + XS.slice(1).map((x, i) => `Q${f((XS[i] + x) / 2)} 8 ${x} ${Y}`).join('') + 'Q21.6 4.2 22.7 2.8'
  // leaves hang from the low points of the string (the garland's moving part)
  const LV = [[5.55, 9.6], [9.85, 11.4], [14.15, 11.4], [18.45, 9.6]]
  for (const [x, len] of LV) {
    const d = leaf(x, 5.8, len)
    out.push(P(mv(d, 0.35, 0.45), { fill: SH, 'fill-opacity': 0.22 }, 'wm-a'))
    out.push(P(d, { fill: LEAF }, 'wm-a'), P(d, { fill: u(1) }, 'wm-a'))
    out.push(S(`M${f(x)} 6.9V${f(5.8 + len * 0.82)}`, SN, 0.4, { 'stroke-opacity': 0.55 }, 'wm-a'))
  }
  out.push(S(s, STRING, 0.9, {}, 'wm-k'))
  // marigolds: ruffled orange and yellow heads on the string
  XS.forEach((x, i) => {
    const c = i % 2 ? MARI2 : MARI, b = bloom(x, Y, 2, 11, i * 0.03), inner = bloom(x, Y, 1.25, 8, 0.06)
    out.push(P(mv(b, 0.3, 0.4), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
    out.push(P(b, { fill: c }, 'wm-k'), P(b, { fill: u(0) }, 'wm-k'))
    out.push(P(inner, { fill: SH, 'fill-opacity': 0.14 }, 'wm-k'), P(inner, { fill: c }, 'wm-k'))
    out.push(P(ell(x - 0.15, Y - 0.2, 0.55), { fill: SN, 'fill-opacity': 0.5 }, 'wm-shine'))
  })
  return out
}
