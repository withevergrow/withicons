// forge/hand/soft3d/ghost.mjs — a friendly round white ghost with stubby arms, big dark eyes, a small smile and pink cheeks, floating over its
// shadow. Roles: sheet c1, folds c2, cheeks c3. Motion: the eyes wm-a (blink at (12, 10.5)).
const N = 'ghost'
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
const C1 = v('c1', '#F4F3FC'), C2 = v('c2', '#A9A4D6'), C3 = v('c3', '#FF9EB8'), INK = v('ink', '#2B2F45')
export default function render() {
  const BODY = 'M12 1.8C16.4 1.8 18.9 5 19 9.4C19.6 9.7 20.4 9.4 21 8.9C21.9 8.2 22.8 9 22.4 10C21.8 11.8 20.6 12.8 19.1 13.1C19.1 14.8 19.3 16.6 19.6 18.4C19.8 19.8 18.4 20.5 17.4 19.6C16.6 18.9 15.7 18.9 15 19.7C13.6 21.2 12.8 21.1 12 20.2C11.2 19.3 10.4 19.3 9.6 20.2C8.6 21.2 7.6 21.1 6.6 19.8C6.2 19.3 5.6 19.3 5.2 19.4C4.4 19.6 4.1 19 4.3 18.2C4.7 16.6 4.9 14.8 4.9 13.1C3.4 12.8 2.2 11.8 1.6 10C1.2 9 2.1 8.2 3 8.9C3.6 9.4 4.4 9.7 5 9.4C5.1 5 7.6 1.8 12 1.8Z'
  return [['defs', {}, [['radialGradient', { id: id(0), cx: 0.38, cy: 0.26, r: 0.85 }, [stop(0, SN, 0.9), stop(0.45, SN, 0.2), stop(0.62, C2, 0), stop(1, C2, 0.65)]]]], ...ground(12.2, 22.6, 5.6, 0.8),
    P(wall(BODY, 0.35, 0.45), { fill: C2 }), P(BODY, { fill: C1 }), P(BODY, { fill: u(0) }),
    S('M15.6 15.6C15.5 16.6 15.4 17.4 15.2 18.2M8.8 15.8C8.9 16.8 9 17.8 9.3 18.6', C2, 0.6, 0.6),
    P(ell(9.4, 9.2, 1.25, 1.65) + ell(14.6, 9.2, 1.25, 1.65), { fill: INK }, 'wm-a'), P(ell(9, 8.5, 0.48) + ell(14.2, 8.5, 0.48), { fill: SN }, 'wm-a'),
    P(ell(7.4, 12, 1.1, 0.7) + ell(16.6, 12, 1.1, 0.7), { fill: C3, 'fill-opacity': 0.75 }), S('M10.7 12.2C11.2 13.3 12.8 13.3 13.3 12.2', INK, 0.8),
    S('M6.8 7.4C7.1 5.6 8 4.4 9.6 3.7', SN, 0.9, 0.95, 'wm-shine')]
}
