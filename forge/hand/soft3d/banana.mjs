// forge/hand/soft3d/banana.mjs — one ripe banana curving up on both ends: a lit upper face, a shaded lower face meeting at a soft ridge, a
// green-brown stem and a small dark tip. Replaces the tube with a slot. Roles: skin c1, green c2, brown c3, light c4.
const N = 'banana'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
const C1 = v('c1', '#FFD437'), C2 = v('c2', '#A8B83A'), C3 = v('c3', '#6B4A24'), C4 = v('c4', '#FFF1A8'), AC = v('accent', '#E89B1C')
export default function render() {
  const BODY = 'M16.4 5.2C16.8 4.6 18.4 4.4 19.2 5C21.6 11.4 18.2 19.8 10.4 20.4C7 20.7 4 19.4 2.7 17.5C2.3 16.8 2.7 15.9 3.6 15.8C10.4 15.6 15 11.6 16.4 5.2Z'
  const LOW = 'M18.1 5.2C19.6 11.8 14.6 17.6 8.6 18.2C6.2 18.4 4.2 17.8 2.6 17C3.6 19.2 6.8 20.7 10.4 20.4C18.2 19.8 21.6 11.4 19.2 5C18.9 4.8 18.4 4.8 18.1 5.2Z'
  return [['defs', {}, GR(1)], ...ground(12.4, 21.4, 8.2, 1.1),
    P(wall(BODY, 0.3, 0.45), { fill: AC }), P(BODY, { fill: C1 }), P(LOW, { fill: AC, 'fill-opacity': 0.55 }), P(BODY, { fill: u(1) }),
    // green fades in at the neck, brown stem and tip
    P('M16.4 5.2C16.8 4.6 18.4 4.4 19.2 5C19.5 5.8 19.7 6.6 19.8 7.4C18.6 8 17 7.9 15.8 7.2C16.1 6.6 16.3 5.9 16.4 5.2Z', { fill: C2, 'fill-opacity': 0.55 }),
    P('M16.1 2.4C16.7 1.8 17.9 1.7 18.6 2.1C18.7 3.2 18.9 4.2 19.3 5.2C18.4 5.9 17.2 5.9 16.3 5.4C16.4 4.4 16.4 3.4 16.1 2.4Z', { fill: C2 }),
    P('M17.6 1.9C18 1.9 18.3 2 18.6 2.1C18.7 3.2 18.9 4.2 19.3 5.2C18.9 5.5 18.5 5.7 18 5.7C17.9 4.4 17.9 3.2 17.6 1.9Z', { fill: SH, 'fill-opacity': 0.22 }),
    P(ell(17.35, 2.2, 1.25, 0.55), { fill: C3 }),
    P('M3.6 15.8C2.7 15.9 2.3 16.8 2.7 17.5C3.1 18.1 3.6 18.5 4.2 18.9C4.7 18 4.8 16.8 4.4 15.8Z', { fill: C3 }),
    S('M17.7 7.6C17.4 12.2 13 16.9 6.6 17.3', C4, 0.7, 0.75, 'wm-shine'), S('M15.9 9.6C14.7 12.6 12.4 14.8 9.4 16', SN, 0.7, 0.75, 'wm-shine')]
}
