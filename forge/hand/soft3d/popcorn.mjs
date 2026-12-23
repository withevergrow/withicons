// forge/hand/soft3d/popcorn.mjs — a red and white striped tub, front view, heaped with puffy buttered popcorn. Replaces the faceted red
// block. Roles: tub c1, popcorn c2, stripes c3, butter c4. Motion: the popcorn wm-a (kernels bounce).
const N = 'popcorn'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const rr = (x, y, w, h, r) => `M${q(x + r, y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${q(x + w, y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${q(x + w - r, y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${q(x, y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${q(x + r, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
const C1 = v('c1', '#E0342F'), C2 = v('c2', '#FFF4CF'), C3 = v('c3', '#FFFFFF'), C4 = v('c4', '#F2B134')
// one popped kernel: four puffs around a buttery heart
const puff = (x, y, k, a) => { const o = [0, 90, 180, 270].map(b => [x + 1.05 * k * Math.cos((a + b) * Math.PI / 180), y + 0.95 * k * Math.sin((a + b) * Math.PI / 180)])
  const d = o.map(([m, n], i) => ell(m, n, k * [1.25, 1.1, 1.3, 1.15][i])).join('')
  return [P(mv(d, 0.18, 0.4), { fill: C4 }, 'wm-a'), P(d, { fill: C2 }, 'wm-a'), P(ell(x + 0.35 * k, y + 0.4 * k, 0.85 * k), { fill: C4, 'fill-opacity': 0.55 }, 'wm-a'),
    S(`M${q(x - 0.6 * k, y + 0.1 * k)}Q${q(x, y + 0.7 * k)} ${q(x + 0.7 * k, y - 0.1 * k)}`, C4, 0.4, 0.8, 'wm-a'), P(ell(x - 1.1 * k, y - 1.1 * k, 0.4 * k), { fill: SN, 'fill-opacity': 0.9 }, 'wm-shine')] }
export default function render() {
  // tub edges at height t (0 top, 1 bottom)
  const X = (s, t) => 4.4 + s * 15.2 + (0.5 - s) * 4 * t, Y = t => 10.6 + 10.4 * t
  const TUB = `M${q(X(0, 0), Y(0))}L${q(X(1, 0), Y(0))}L${q(X(1, 0.93), Y(0.93))}Q${q(X(1, 1), Y(1))} ${q(X(0.94, 1), Y(1))}L${q(X(0.06, 1), Y(1))}Q${q(X(0, 1), Y(1))} ${q(X(0, 0.93), Y(0.93))}Z`
  const stripe = i => `M${q(X(i / 7, 0), Y(0))}L${q(X((i + 1) / 7, 0), Y(0))}L${q(X((i + 1) / 7, 1), Y(1))}L${q(X(i / 7, 1), Y(1))}Z`
  return [['defs', {}, [['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 1, y2: 0.25 }, [stop(0, SN, 0.3), stop(0.35, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.28)]]]],
    ...ground(12.3, 21.6, 7.6, 1.1),
    ...puff(9.4, 5.4, 1.2, 20), ...puff(14.4, 5.2, 1.25, 50), ...puff(11.9, 3.9, 1.05, 0), ...puff(6.7, 8.4, 1.15, 40), ...puff(17.3, 8.3, 1.15, 10), ...puff(12, 7.6, 1.3, 30), ...puff(9.3, 9.6, 1.05, 60), ...puff(14.8, 9.6, 1.05, 15),
    P(mv(TUB, 0.4, 0.45), { fill: C1 }), P(mv(TUB, 0.4, 0.45), { fill: SH, 'fill-opacity': 0.32 }),
    P(TUB, { fill: C1 }), P([1, 3, 5].map(stripe).join(''), { fill: C3 }), P(TUB, { fill: u(3) }),
    P(`M${q(X(0, 0.09), Y(0.09))}L${q(X(1, 0.09), Y(0.09))}L${q(X(1, 0.2), Y(0.2))}L${q(X(0, 0.2), Y(0.2))}Z`, { fill: SH, 'fill-opacity': 0.16 }),
    P(rr(3.7, 9.9, 16.6, 1.8, 0.9), { fill: C1 }), P(rr(3.7, 9.9, 16.6, 1.8, 0.9), { fill: u(3) }), S('M4.8 10.5H15', SN, 0.5, 0.75, 'wm-shine'),
    S(`M${q(X(0.055, 0.24), Y(0.24))}L${q(X(0.06, 0.8), Y(0.8))}`, SN, 0.6, 0.6, 'wm-shine')]
}
