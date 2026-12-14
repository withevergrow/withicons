// forge/hand/soft3d/building.mjs — an office block as one coloured soft volume: a lit front face with a bold 3 x 4 grid of glowing
// windows and a dark door, a shaded side face receding to the right with its own window columns, and a pale roof lip.
// Replaces a pale slab with tiny windows. Roles: body c1, windows c2, roof c4, door ink. Motion: windows light up (wm-a).
const N = 'building'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const BODY = v('c1', '#4F8FD9'), WIN = v('c2', '#FFD36B'), ROOF = v('c4', '#DCE6F2'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, c, w, o, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const F = (d, c, o, cls) => P(d, { fill: c, ...(o < 1 ? { 'fill-opacity': o } : {}) }, cls)
const J = (d, c, w, o, cls) => P(d, { fill: c, stroke: c, 'stroke-width': w, 'stroke-linejoin': 'round', ...(o < 1 ? { 'fill-opacity': o, 'stroke-opacity': o } : {}) }, cls)
const ell = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z`
const poly = pts => 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z'
// front face x 3.4..14.6, y 4.2..21; the side face recedes to x 19.6 rising by K per unit
const X0 = 3.4, X1 = 14.6, Y0 = 4.2, Y1 = 21, XS = 19.6, K = -0.3
const sy = (x, y) => y + (x - X1) * K

export default function render() {
  const n = [['defs', {}, [
    ['radialGradient', { id: id(0), cx: 0.3, cy: 0.2, r: 1.0 }, [stop(0, SN, 0.5), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
    ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.6), stop(0.45, SN, 0.08), stop(1, SH, 0.28)]],
  ]]]
  for (const [k, o] of [[1, 0.06], [0.78, 0.08], [0.56, 0.11]]) n.push(F(ell(12, 21.6, 9.8 * k, 1.2 * k), SH, o, 'wm-shadow'))
  // side face in shade
  const side = poly([[X1, Y0], [XS, sy(XS, Y0)], [XS, sy(XS, Y1)], [X1, Y1]])
  n.push(J(side, BODY, 0.8, 1, 'wm-k'), J(side, SH, 0.8, 0.36, 'wm-k'))
  // the lit front face
  const front = rr(X0, Y0, X1 - X0, Y1 - Y0, 1.1)
  n.push(F(front, BODY, 1, 'wm-k'), F(front, url(0), 1, 'wm-k'), S(front, SH, 0.5, 0.35, 'wm-k'))
  // roof lip: a pale band across the front and the side
  const lip = rr(X0 - 0.3, Y0 - 1.2, X1 - X0 + 0.6, 1.7, 0.7)
  const lipS = poly([[X1 + 0.3, Y0 - 1.2], [XS + 0.2, sy(XS + 0.2, Y0 - 1.2)], [XS + 0.2, sy(XS + 0.2, Y0 + 0.5)], [X1 + 0.3, Y0 + 0.5]])
  n.push(J(lipS, ROOF, 0.5, 1, 'wm-k'), J(lipS, SH, 0.5, 0.3, 'wm-k'))
  n.push(F(lip, ROOF, 1, 'wm-k'), F(lip, url(1), 1, 'wm-k'), S(lip, SH, 0.45, 0.35, 'wm-k'))
  n.push(S(`M${X0 + 0.8} ${Y0 - 0.65}H${X1 - 0.8}`, SN, 0.45, 0.8, 'wm-shine'))
  // front windows: a 3 x 4 grid, each a raised glowing pane over a dark recess
  const wins = [], recess = []
  for (const y of [6.1, 9.0, 11.9, 14.8]) for (const x of [5.0, 8.0, 11.0]) {
    recess.push(rr(x + 0.25, y + 0.3, 2.2, 1.9, 0.5)); wins.push(rr(x, y, 2.2, 1.9, 0.5))
  }
  // side windows: two narrow columns following the receding slope
  const sw = []
  for (const y of [6.1, 9.0, 11.9, 14.8]) for (const [a, b] of [[15.5, 16.9], [17.7, 18.9]])
    sw.push(poly([[a, sy(a, y)], [b, sy(b, y)], [b, sy(b, y + 1.9)], [a, sy(a, y + 1.9)]]))
  n.push(F(recess.join(''), SH, 0.45, 'wm-a'))
  n.push(F(wins.join(''), WIN, 1, 'wm-a'), F(wins.join(''), url(1), 1, 'wm-a'), S(wins.join(''), SH, 0.4, 0.4, 'wm-a'))
  n.push(J(sw.join(''), WIN, 0.4, 1, 'wm-a'), J(sw.join(''), SH, 0.4, 0.2, 'wm-a'))
  // the door
  const door = 'M7.9 21V18.9A1.3 1.3 0 0 1 9.2 17.6H10.8A1.3 1.3 0 0 1 12.1 18.9V21Z'
  n.push(F(door, INK, 1, 'wm-k'), F(door, url(1), 0.5, 'wm-k'))
  n.push(S('M10 18.2V21', SN, 0.35, 0.35, 'wm-k'))
  // lit rim down the left edge, a dark seam where the faces meet
  n.push(S(`M${X0 + 0.4} 5.4V19.8`, SN, 0.5, 0.45, 'wm-shine'))
  n.push(S(`M${X1} ${Y0 + 0.6}V${Y1 - 0.2}`, SH, 0.45, 0.3, 'wm-k'))
  return n
}
