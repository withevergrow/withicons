// forge/hand/soft3d/usb.mjs: the USB trident as one rounded tube with a ball root, an arrow tip, a ball arm and a block arm.
const N = 'usb'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, op = 1, cls = 'wm-k') => P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls)
const S = (d, stroke, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// rounded rect; r is a number or [top, bottom]
const rr = (x, y, w, h, r) => { const [a, b] = Array.isArray(r) ? r : [r, r]
  return `M${f(x + a)} ${f(y)}H${f(x + w - a)}A${a} ${a} 0 0 1 ${f(x + w)} ${f(y + a)}V${f(y + h - b)}A${b} ${b} 0 0 1 ${f(x + w - b)} ${f(y + h)}H${f(x + b)}A${b} ${b} 0 0 1 ${f(x)} ${f(y + h - b)}V${f(y + a)}A${a} ${a} 0 0 1 ${f(x + a)} ${f(y)}Z` }
// a polygon with eased corners
const rpoly = (pts, r) => pts.map((p, i) => {
  const n = pts.length, to = q => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) * r / l, p[1] + (q[1] - p[1]) * r / l] }
  const a = to(pts[(i + n - 1) % n]), b = to(pts[(i + 1) % n])
  return `${i ? 'L' : 'M'}${f(a[0])} ${f(a[1])}Q${f(p[0])} ${f(p[1])} ${f(b[0])} ${f(b[1])}`
}).join('') + 'Z'
// move an absolute path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.4, dy = 0.65, n = 4) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx, ry = 1.15) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, ry * k), SH, o, 'wm-shadow'))
// studio light: 0 pillow light from the upper left, 1 a diagonal tone, 2 across a drum
const LIGHTS = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(1, SH, 0.36)]],
]
// the leading defs node, with only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out); return [['defs', {}, LIGHTS().filter(g => s.includes(`#${g[1].id})`))], ...out] }
// a pillowy solid: thickness, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', { g = 0, rim = 0.14, dx, dy } = {}) => [F(wall(d, dx, dy), c, 1, cls), F(wall(d, dx, dy), SH, 0.3, cls), F(d, c, 1, cls), F(d, u(g), 1, cls),
  ...(rim ? [S(d, INK, 0.35, rim, cls)] : [])]
// a round tube along a centre line: thickness, body, a slim top-left gloss
const tube = (d, c, w, cls = 'wm-k', gloss = d) => [S(mv(d, 0.3, 0.55), c, w, 1, cls), S(mv(d, 0.3, 0.55), SH, w, 0.3, cls), S(d, c, w, 1, cls),
  ...(gloss ? [S(mv(gloss, -w * 0.16, -w * 0.18), SN, w * 0.2, 0.5, 'wm-shine')] : [])]
// a glossy ball with a specular arc
const ball = (x, y, r, c, cls = 'wm-k') => [...solid(ell(x, y, r), c, cls, { rim: 0.12, dx: r * 0.13, dy: r * 0.2 }),
  S(`M${f(x - r * 0.62)} ${f(y - r * 0.12)}A${f(r * 0.66)} ${f(r * 0.66)} 0 0 1 ${f(x - r * 0.12)} ${f(y - r * 0.62)}`, SN, Math.max(0.45, r * 0.2), 0.85, 'wm-shine')]
// one storage drum: side, lit top disc, a status light
const drum = (x, y, rx, h, c, led, cls = 'wm-k') => { const ry = rx * 0.32, side = `M${f(x - rx)} ${f(y)}V${f(y + h)}A${f(rx)} ${f(ry)} 0 0 0 ${f(x + rx)} ${f(y + h)}V${f(y)}Z`, top = ell(x, y, rx, ry)
  return [F(mv(side, 0, 0.7), c, 1, cls), F(mv(side, 0, 0.7), SH, 0.42, cls), F(side, c, 1, cls), F(side, u(2), 1, cls),
    F(top, c, 1, cls), F(top, SN, 0.32, cls), F(top, u(1), 1, cls), S(`M${f(x - rx + 0.2)} ${f(y + 0.2)}A${f(rx)} ${f(ry)} 0 0 0 ${f(x + rx - 0.2)} ${f(y + 0.2)}`, SN, 0.35, 0.6, 'wm-shine'),
    F(ell(x + rx * 0.52, y + ry + h * 0.47, 0.6), led, 1, cls)] }
const C = v('c1', '#5F7EB8')
export default function render() {
  return fin([
    ...ground(12, 22.3, 6.4, 0.7),
    ...tube('M12 19V5M12 17.4C12 14.4 5.8 14.8 5.8 11.2V9.4M12 14.4C12 11.4 18.2 11.8 18.2 8.6V7', C, 2, 'wm-k', 'M12 16V7'),
    ...solid(rpoly([[12, 0.9], [15, 6], [9, 6]], 0.8), C),
    ...ball(12, 19.2, 2.5, C), ...ball(5.8, 9.2, 2.1, C),
    ...solid(rr(16.2, 4.6, 4, 4, 0.8), C), S('M17 6.2V5.9A0.5 0.5 0 0 1 17.5 5.4H18.6', SN, 0.5, 0.75, 'wm-shine'),
  ])
}
