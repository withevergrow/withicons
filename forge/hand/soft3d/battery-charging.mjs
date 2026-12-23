// forge/hand/soft3d/battery-charging.mjs — a pale soft3d battery filled edge to edge with glossy green charge, with a clean
// yellow lightning bolt standing on its own raised white rounded panel in the middle, kept inside the body so nothing is chopped.
// Roles: body tint, cap c4, charge c1, bolt c2. Motion: the bolt + panel flicker (wm-s), charge wm-a.
const N = 'battery-charging'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const BODYC = v('tint', '#DCE2EA'), CAP = v('c4', '#9AA5B6'), CELL = v('c1', '#3DC86A'), BOLTC = v('c2', '#FFC92E')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, c, w, o, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const F = (d, c, o, cls) => P(d, { fill: c, ...(o < 1 ? { 'fill-opacity': o } : {}) }, cls)
const ell = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z`
// the extruded wall: copies of a rounded rect stepping down-right
const wallRR = (x, y, w, h, r, vx, vy, k = 4) => Array.from({ length: k }, (_, i) => rr(x + vx * (i + 1) / k, y + vy * (i + 1) / k, w, h, r)).join('')
const BLOCK = (x, y, w, h, r, col, g, cls, vx = 0.45, vy = 0.95, dark = 0.32, rim = 0.45) => {
  const W = wallRR(x, y, w, h, r, vx, vy), d = rr(x, y, w, h, r)
  return [F(W, col, 1, cls), F(W, SH, dark, cls), F(d, col, 1, cls), F(d, url(g), 1, cls), S(d, SH, 0.5, rim, cls)]
}
const BP = [[12.2, 7.1], [7.6, 12.75], [10.15, 12.75], [9.0, 16.8], [13.4, 10.95], [10.85, 10.95]]
const poly = (pts, dx = 0, dy = 0) => 'M' + pts.map(([x, y]) => `${f(x + dx)} ${f(y + dy)}`).join('L') + 'Z'
const BOLT = poly(BP)

export default function render() {
  const n = [['defs', {}, [
    ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.2)]],
    ['radialGradient', { id: id(1), cx: 0.34, cy: 0.26, r: 0.92 }, [stop(0, SN, 0.58), stop(0.38, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.26)]],
  ]]]
  for (const [k, o] of [[1, 0.06], [0.78, 0.08], [0.56, 0.11]]) n.push(F(ell(12, 21, 10 * k, 1.3 * k), SH, o, 'wm-shadow'))
  // metal cap, then the pale body
  n.push(...BLOCK(18.4, 9.2, 3.8, 5.6, 1.3, CAP, 0, 'wm-k', 0.35, 0.8, 0.35))
  n.push(S('M20.2 10.2H21.1', SN, 0.6, 0.7, 'wm-shine'))
  n.push(...BLOCK(1.6, 5.8, 17.8, 11.8, 3.1, BODYC, 0, 'wm-k'))
  n.push(S('M4.6 6.85H16.4', SN, 0.7, 0.75, 'wm-shine'))
  // the sunken well, filled edge to edge with glossy charge
  const well = rr(3.2, 7.4, 14.6, 8.6, 1.7)
  n.push(F(well, SH, 0.5, 'wm-k'))
  n.push(S('M4.6 16.4H16.4', SN, 0.5, 0.7, 'wm-shine'))
  const cell = rr(3.55, 7.75, 13.9, 7.9, 1.4)
  n.push(F(cell, CELL, 1, 'wm-a'), F(cell, url(1), 1, 'wm-a'), S(cell, SH, 0.5, 0.25, 'wm-a'))
  n.push(S('M4.6 8.95V13.2M15.2 8.9H16.4', SN, 0.6, 0.7, 'wm-shine'))
  // the raised white panel holding the bolt
  n.push(F(rr(7.15, 6.7, 7.2, 11.0, 2.3), SH, 0.22, 'wm-s'))
  n.push(F(rr(6.8, 6.2, 7.2, 11.0, 2.3), SN, 1, 'wm-s'), F(rr(6.8, 6.2, 7.2, 11.0, 2.3), url(0), 1, 'wm-s'), S(rr(6.8, 6.2, 7.2, 11.0, 2.3), SH, 0.5, 0.35, 'wm-s'))
  // the bolt: a darker heel offset down-right, the yellow face, a lit edge
  n.push(P(poly(BP, 0.35, 0.45), { fill: SH, 'fill-opacity': 0.3, stroke: SH, 'stroke-opacity': 0.3, 'stroke-width': 0.9, 'stroke-linejoin': 'round' }, 'wm-s'))
  n.push(P(BOLT, { fill: BOLTC, stroke: BOLTC, 'stroke-width': 0.9, 'stroke-linejoin': 'round' }, 'wm-s'))
  n.push(F(BOLT, url(1), 1, 'wm-s'))
  n.push(S(BOLT, SH, 0.4, 0.3, 'wm-s'))
  n.push(S('M11.5 8.4L9.2 11.3', SN, 0.5, 0.85, 'wm-shine'))
  return n
}
