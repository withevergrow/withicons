// forge/hand/soft3d/surprised.mjs — a surprised glossy 3D emoticon from the shared face family: the round yellow ball, raised brows, wide glossy eyes and a round O mouth.
// Roles (forge/palettes/surprised.json): face c1, features ink, shading shadow, gloss shine.
// Motion: face wm-k, mouth wm-a (zoom about 12 15.5), ground shadow wm-shadow, gloss wm-shine.
const N = 'surprised'
const C1 = `var(--with-soft3d-c1, #FFD23F)`, INK = `var(--with-soft3d-ink, #2B2100)`
const SH = `var(--with-soft3d-shadow, #735E1C)`, SN = `var(--with-soft3d-shine, #FFFFFF)`
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// an ellipse turned by deg (baked as an arc x-axis rotation, no transform)
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${q(x - c, y - s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x + c, y + s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x - c, y - s)}Z` }
// move an absolute M L H V Q C A Z path
const mv = (d, dx, dy) => d.replace(/([MLHVQCA])([^MLHVQCAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
// ---- the shared emoticon ball (same in every face icon): size, light, shadow, gloss ----
const BX = 12, BY = 11.3, BR = 9.2
const GR = () => [
  // face light from the upper left, soft shade to the lower right
  ['radialGradient', { id: id(0), cx: 0.34, cy: 0.27, r: 0.85 }, [stop(0, SN, 0.6), stop(0.28, SN, 0.14), stop(0.52, SN, 0), stop(0.74, SH, 0.04), stop(1, SH, 0.5)]],
  // ground shadow
  ['radialGradient', { id: id(1), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, SH, 0.42), stop(0.6, SH, 0.16), stop(1, SH, 0)]],
  // gloss on the dark features
  ['radialGradient', { id: id(2), cx: 0.3, cy: 0.2, r: 0.8 }, [stop(0, SN, 0.42), stop(0.42, SN, 0.06), stop(1, SN, 0)]],
  // specular highlight
  ['radialGradient', { id: id(3), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, SN, 0.95), stop(0.55, SN, 0.4), stop(1, SN, 0)]],
  // extra depth to the lower right
  ['linearGradient', { id: id(4), x1: 0.2, y1: 0.1, x2: 0.85, y2: 1 }, [stop(0, SH, 0), stop(0.55, SH, 0), stop(1, SH, 0.3)]],
]
function ball(c1) {
  const disc = ell(BX, BY, BR)
  const r = BR - 0.75, pt = a => q(BX + r * Math.cos(a * Math.PI / 180), BY + r * Math.sin(a * Math.PI / 180))
  return [
    P(ell(12.3, 21.45, 7.6, 1.35), { fill: u(1) }, 'wm-shadow'),
    P(disc, { fill: c1 }), P(disc, { fill: u(4) }), P(disc, { fill: u(0) }),
    S(disc, SH, 0.4, { 'stroke-opacity': 0.22 }),
    // bounce light along the lower-right rim, and the gloss upper left
    S(`M${pt(20)}A${f(r)} ${f(r)} 0 0 1 ${pt(105)}`, SN, 0.55, { 'stroke-opacity': 0.32 }, 'wm-shine'),
    P(rell(7.7, 5.7, 2.7, 1.35, -38), { fill: u(3) }, 'wm-shine'),
  ]
}
// a raised dark feature: a lit lip under it, the ink, its gloss (sw: rounded edge for filled shapes)
function blob(d, cls, sw = 0) {
  const e = sw ? { stroke: INK, 'stroke-width': sw, 'stroke-linejoin': 'round' } : {}
  const l = sw ? { stroke: SN, 'stroke-opacity': 0.42, 'stroke-width': sw, 'stroke-linejoin': 'round' } : {}
  return [P(mv(d, 0.1, 0.34), { fill: SN, 'fill-opacity': 0.42, ...l }, cls), P(d, { fill: INK, ...e }, cls), P(d, { fill: u(2) }, cls)]
}
function line(d, w, cls) {
  return [S(mv(d, 0.1, 0.34), SN, w, { 'stroke-opacity': 0.42 }, cls), S(d, INK, w, {}, cls), S(d, u(2), w, {}, cls)]
}
// a glossy oval eye with a catchlight
function eye(x, y, cls, rx = 1.25, ry = 1.7) {
  return [...blob(ell(x, y, rx, ry), cls), P(ell(x - rx * 0.36, y - ry * 0.42, 0.44), { fill: SN, 'fill-opacity': 0.92 }, cls), P(ell(x + rx * 0.3, y + ry * 0.5, 0.18), { fill: SN, 'fill-opacity': 0.45 }, cls)]
}
const EL = 8.9, ER = 15.1, EY = 9.4
// mouths
const SMILE = 'M7.3 13.3Q12 16.9 16.7 13.3Q12 20.1 7.3 13.3Z'

export default function render() {
  const out = [['defs', {}, GR()], ...ball(C1)]
  out.push(...line('M7.5 5.9Q8.9 4.8 10.3 5.7', 1.0, 'wm-k'), ...line('M13.7 5.7Q15.1 4.8 16.5 5.9', 1.0, 'wm-k'))
  out.push(...eye(EL, EY, 'wm-k', 1.3, 1.85), ...eye(ER, EY, 'wm-k', 1.3, 1.85))
  out.push(...blob(ell(12, 15.6, 1.85, 2.25), 'wm-a', 0.4))
  out.push(S('M10.9 16.9Q12 17.9 13.1 16.9', SN, 0.35, { 'stroke-opacity': 0.3 }, 'wm-a'))
  return out
}
