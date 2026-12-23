// forge/hand/soft3d/egg.mjs — one clean whole egg, narrow at the top and full at the base, a warm shell with a soft lower shade, bounce
// light and a few faint freckles. Replaces the white egg with a stray yellow bean. Roles: shell c1, freckles c4.
const N = 'egg'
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
const C1 = v('c1', '#F4D3AE'), C4 = v('c4', '#B07A4A')
export default function render() {
  const EGG = 'M12 2.2C15.8 2.2 19.2 8.6 19.2 13.6C19.2 18 16.2 21 12 21C7.8 21 4.8 18 4.8 13.6C4.8 8.6 8.2 2.2 12 2.2Z'
  return [['defs', {}, [['radialGradient', { id: id(0), cx: 0.36, cy: 0.3, r: 0.8 }, [stop(0, SN, 0.75), stop(0.45, SN, 0.12), stop(0.68, C4, 0), stop(1, C4, 0.55)]]]],
    ...ground(12.3, 21.4, 7, 1.3),
    P(wall(EGG, 0.3, 0.4), { fill: C1 }), P(wall(EGG, 0.3, 0.4), { fill: C4, 'fill-opacity': 0.55 }),
    P(EGG, { fill: C1 }), P(EGG, { fill: u(0) }),
    P([[14.6, 8.6, 0.24], [16.4, 11.8, 0.3], [13.4, 11.6, 0.2], [15.2, 14.8, 0.26], [12.2, 16.8, 0.28], [16.4, 16.6, 0.2], [9.6, 17.6, 0.22], [12.8, 6, 0.18]].map(([x, y, r]) => ell(x, y, r)).join(''), { fill: C4, 'fill-opacity': 0.5 }),
    S('M7 12.4C7.2 9.8 8.3 7.2 9.9 5.4', SN, 1.2, 0.9, 'wm-shine'), P(ell(7.1, 14.9, 0.6), { fill: SN, 'fill-opacity': 0.85 }, 'wm-shine'),
    S('M17.7 16C17 17.8 15.8 19 14.2 19.6', SN, 0.5, 0.45, 'wm-shine')]
}
