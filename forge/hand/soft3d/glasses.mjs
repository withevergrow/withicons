// forge/hand/soft3d/glasses.mjs — reading glasses seen from the front: a glossy dark frame, clear pale-blue lenses with a glint and folded-back temples (replaces the lumpy sunglasses).
const N = 'glasses'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x - rx, y)}Z`
// rounded rect (one radius or [tl, tr, br, bl])
const rr = (x, y, w, h, r) => { const [a, b, c, e] = Array.isArray(r) ? r : [r, r, r, r]
  return `M${q(x + a, y)}L${q(x + w - b, y)}A${b} ${b} 0 0 1 ${q(x + w, y + b)}L${q(x + w, y + h - c)}A${c} ${c} 0 0 1 ${q(x + w - c, y + h)}L${q(x + e, y + h)}A${e} ${e} 0 0 1 ${q(x, y + h - e)}L${q(x, y + a)}A${a} ${a} 0 0 1 ${q(x + a, y)}Z` }
// move an absolute M L C Q A path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
// light: flat face from the upper left (0), a round body (1), a cylinder across its width (2)
const GRADS = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.33, cy: 0.27, r: 0.85 }, [stop(0, SN, 0.58), stop(0.42, SN, 0.05), stop(0.66, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.3), stop(0.3, SN, 0.08), stop(0.6, SH, 0), stop(1, SH, 0.34)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, v('c2', '#8FC7EA'), 0), stop(1, v('c2', '#8FC7EA'), 0.9)]],
]
const LENS = v('c1', '#CFE8F7'), TINT = v('c2', '#8FC7EA'), FRAME = v('ink', '#2C313C')
export default function render() {
  const out = []
  const put = (d, fill, op = 1, cls = 'wm-k') => out.push(P(d, { fill, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const line = (d, c, w, op = 1, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  const light = (d, w = 0.6, op = 0.65, cls = 'wm-shine') => line(d, SN, w, op, cls)
  // a round tube along a centre line
  const tube = (d, col, w, { dx = 0.3, dy = 0.4, cls = 'wm-k', ridge = 0.5 } = {}) => {
    line(mv(d, dx, dy), col, w, 1, cls); line(mv(d, dx, dy), SH, w, 0.42, cls); line(d, col, w, 1, cls)
    if (ridge) line(mv(d, -w * 0.16, -w * 0.2), SN, w * 0.3, ridge, cls)
  }
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(12.2, 19.4, 9.6)
  // temples run back from the hinges
  for (const s of [-1, 1]) tube(`M${f(12 + s * 9.6)} 9.8L${f(12 + s * 8.4)} 5.8Q${f(12 + s * 8.1)} 4.8 ${f(12 + s * 7.1)} 5`, FRAME, 1.3)
  tube('M9.6 11.2Q12 9 14.4 11.2', FRAME, 1.6)
  for (const x of [1.7, 13.1]) { const o = rr(x, 8.6, 9.2, 8.4, [2.6, 2.6, 4, 4]), n = rr(x + 1.2, 9.8, 6.8, 6, [1.6, 1.6, 2.9, 2.9])
    put(wall(o, 0.4, 0.8, 3), FRAME); put(wall(o, 0.4, 0.8, 3), SH, 0.4); put(o, FRAME); line(mv(o, 0.1, 0.1), SN, 0.25, 0.25)
    put(n, LENS); put(n, url(3)); line(`M${f(x + 1.5)} 13.4L${f(x + 1.5)} 11.4Q${f(x + 1.5)} 10.2 ${f(x + 2.7)} 10.2L${f(x + 7)} 10.2`, SH, 0.5, 0.28)
    light(`M${f(x + 2.7)} 13.6L${f(x + 5.3)} 11`, 1, 0.9); light(`M${f(x + 4.3)} 14.4L${f(x + 5.9)} 12.8`, 0.6, 0.75)
    light(`M${f(x + 0.6)} 12.2L${f(x + 0.6)} 11.2Q${f(x + 0.6)} 9.2 ${f(x + 2.6)} 9.2L${f(x + 5)} 9.2`, 0.45, 0.6) }
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
