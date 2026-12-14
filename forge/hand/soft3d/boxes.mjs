// forge/hand/soft3d/boxes.mjs — a stack of three soft cardboard crates in two colours: two side by side on the floor and one
// sitting on top, each with a lit front face, a bright top face, a shaded side and a strip of packing tape, separated by clear seams.
// Replaces cubes that merged into one blue lump. Roles: crates c1 / c2, tape tint. Motion: the top crate hops (wm-a).
const N = 'boxes'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const A = v('c1', '#E39A4C'), B = v('c2', '#4C8FE0'), TAPE = v('tint', '#F6E6C8')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, c, w, o, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const F = (d, c, o, cls) => P(d, { fill: c, ...(o < 1 ? { 'fill-opacity': o } : {}) }, cls)
const J = (d, c, w, o, cls) => P(d, { fill: c, stroke: c, 'stroke-width': w, 'stroke-linejoin': 'round', ...(o < 1 ? { 'fill-opacity': o, 'stroke-opacity': o } : {}) }, cls)
const ell = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const poly = pts => 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z'
const DX = 2.3, DY = -1.7
// one crate: front square at (x, y) of size s, top face and side face receding by (DX, DY)
function crate(x, y, s, col, cls) {
  const front = poly([[x, y], [x + s, y], [x + s, y + s], [x, y + s]])
  const top = poly([[x, y], [x + DX, y + DY], [x + s + DX, y + DY], [x + s, y]])
  const side = poly([[x + s, y], [x + s + DX, y + DY], [x + s + DX, y + s + DY], [x + s, y + s]])
  const m = x + s / 2, t = 1.3
  const tapeTop = poly([[m - t / 2, y], [m - t / 2 + DX, y + DY], [m + t / 2 + DX, y + DY], [m + t / 2, y]])
  const tapeFront = poly([[m - t / 2, y], [m + t / 2, y], [m + t / 2, y + s * 0.42], [m - t / 2, y + s * 0.42]])
  return [
    J(side, col, 0.7, 1, cls), J(side, SH, 0.7, 0.34, cls),
    J(top, col, 0.7, 1, cls), J(top, SN, 0.7, 0.3, cls),
    J(front, col, 0.7, 1, cls), F(front, url(0), 1, cls),
    F(tapeTop + tapeFront, TAPE, 0.9, cls), F(tapeFront, url(0), 1, cls),
    S(poly([[x - 0.35, y - 0.35], [x + DX - 0.2, y + DY - 0.35], [x + s + DX + 0.35, y + DY - 0.35], [x + s + DX + 0.35, y + s + DY + 0.2], [x + s + 0.35, y + s + 0.35], [x - 0.35, y + s + 0.35]]), SH, 0.5, 0.4, cls),
    S(`M${f(x - 0.35)} ${f(y)}H${f(x + s)}L${f(x + s + DX)} ${f(y + DY)}M${f(x + s)} ${f(y)}V${f(y + s + 0.35)}`, SH, 0.4, 0.22, cls),
    S(`M${f(x + 0.6)} ${f(y + 0.75)}V${f(y + s - 0.8)}`, SN, 0.5, 0.55, 'wm-shine'),
  ]
}

export default function render() {
  const n = [['defs', {}, [
    ['radialGradient', { id: id(0), cx: 0.3, cy: 0.22, r: 1.0 }, [stop(0, SN, 0.45), stop(0.4, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.26)]],
  ]]]
  for (const [k, o] of [[1, 0.06], [0.78, 0.08], [0.56, 0.11]]) n.push(F(ell(12, 21.5, 10 * k, 1.2 * k), SH, o, 'wm-shadow'))
  n.push(...crate(1.6, 12.4, 8.3, A, 'wm-k'))
  n.push(...crate(10.7, 12.4, 8.3, B, 'wm-k'))
  n.push(...crate(6.2, 3.6, 8.0, A, 'wm-a'))
  return n
}
