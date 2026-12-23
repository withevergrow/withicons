// forge/hand/soft3d/flame.mjs — a plump orange flame with an amber middle and a glowing yellow core, all rising from one base. Roles: flame c1, core c2. Motion: the core flickers (wm-a) from its foot.
const N = 'flame'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#8A2A08')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, op = 1, cls) => P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls)
const S = (d, c, w, op = 1, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// run a point function over an absolute M L C Q A Z path (arcs keep their radii)
const map = (d, fn) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => {
  const n = s.trim().split(/[\s,]+/).map(Number), o = [], k = c === 'A' ? 5 : 0
  for (let i = 0; i < n.length; i += k + 2) o.push(...n.slice(i, i + k), ...fn(n[i + k], n[i + k + 1]).map(f))
  return c + o.join(' ')
})
const mv = (d, dx, dy) => map(d, (x, y) => [x + dx, y + dy])
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.2 * k), SH, o, 'wm-shadow'))
// a solid: thickness to the lower right (colour + shade), the face, its light g, a thin rim
const blk = (d, c, { dx = 0.45, dy = 0.7, g = 0, rim = 0.25, cls, n = 3 } = {}) => {
  const W = Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
  return [...(dx || dy ? [F(W, c, 1, cls), F(W, SH, 0.42, cls)] : []), F(d, c, 1, cls), F(d, u(g), 1, cls), ...(rim ? [S(d, SH, 0.35, rim, cls)] : [])]
}
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const FIRE = v('c1', '#F4701E'), CORE = v('c2', '#FFDF4D')
const OUT = 'M12 21.3C7.9 21.3 4.8 18.5 4.8 14.6C4.8 11.5 6.4 9.6 7.4 7.1C8.7 7.8 9.4 8.9 9.7 10.1C10.9 7.6 10.7 4.8 13 2.3C13.4 5 15 6.5 16.6 8.5C18.2 10.5 19.2 12.2 19.2 14.6C19.2 18.5 16.1 21.3 12 21.3Z'
const MID = 'M12 20.4C9.1 20.4 7 18.6 7 15.8C7 14.1 7.7 12.9 8.4 11.8C9.2 12.2 9.8 12.7 10.2 13.4C11.4 11.8 11.4 9.9 12.6 8.4C13.2 10.1 14.4 11 15.5 12.4C16.5 13.6 17 14.6 17 15.8C17 18.6 14.9 20.4 12 20.4Z'
const IN = 'M12 20C10.2 20 9 18.8 9 17.2C9 15.4 10.9 14.6 11.8 12.4C13.4 13.9 15 15.3 15 17.2C15 18.8 13.8 20 12 20Z'

export default function render() {
  return fin([
    ...ground(12, 21.7, 7),
    ...blk(OUT, FIRE, { g: 1, rim: 0.12, dx: 0.4, dy: 0.45 }),
    F(MID, CORE, 0.45), F(MID, SN, 0.05),
    F(IN, CORE, 1, 'wm-a'), F(mv(ell(11.8, 17.6, 1.5, 1.7), 0, 0), SN, 0.55, 'wm-a'),
    S('M6.2 14.2C6.2 12.3 6.9 11.1 7.7 9.6', SN, 0.7, 0.7, 'wm-shine'), S('M12.2 6.2C12.3 5.6 12.4 5.2 12.6 4.7', SN, 0.5, 0.6, 'wm-shine'),
  ])
}
