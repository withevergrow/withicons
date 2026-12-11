// forge/hand/chrome/calendar-search.mjs: the whole chrome calendar (page, header groove, two binder rings; nothing cut away)
// with a separate chrome magnifier (bright glass, fat rim, handle) set in front at the bottom right.
// The generated version cut a moat for the badge out of the page. Model and paint from _chrome-core.mjs.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { model, layers, emit, col, K } from '../../styles/_chrome-core.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.map((p, i) => ({ id: "p" + i, d: p.d, plate: p.plate || "K", subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = parsePath(p.d); return { d: p.d, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate || "K", pathId: p.id }))) }
}

const r2 = v => Math.round(v * 100) / 100
const fx = v => r2((v - 12) * K.SCALE + 12 + K.TX)
const fy = v => r2((v - 12) * K.SCALE + 12 + K.TY)
const TD = d => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x, y) => `${fx(+x)} ${fy(+y)}`)
const W = w => r2(w * K.SCALE)
// one gradient added to the emitted defs (ids continue the generator's wg-chrome-<icon>-<n> run)
function grad(out, name, [x1, y1, x2, y2], stops) {
  const kids = out[0][2]
  const id = `wg-chrome-${name}-${kids.length}`
  kids.push(['linearGradient', { id, x1: fx(x1), y1: fy(y1), x2: fx(x2), y2: fy(y2), gradientUnits: 'userSpaceOnUse' },
    stops.map(([o, r, op]) => ['stop', op == null ? { offset: o, 'stop-color': col(r) } : { offset: o, 'stop-color': col(r), 'stop-opacity': op }])])
  return `url(#${id})`
}
const CHROME = [[0, 'shine'], [0.4, 'tint'], [0.55, 'c1'], [0.8, 'c3'], [1, 'tint']]
// the slash: a separate polished rod in the style's accent, lying in front of the whole object with a soft cast shadow
function rod(out, name, x1, y1, x2, y2) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = uy, ny = -ux
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const g = grad(out, name, [mx + nx * 1.05, my + ny * 1.05, mx - nx * 1.05, my - ny * 1.05],
    [[0, 'shine'], [0.3, 'accent'], [0.72, 'accent'], [1, 'c3']])
  const seg = (ax, ay, bx, by) => `M${fx(ax)} ${fy(ay)}L${fx(bx)} ${fy(by)}`
  const d = seg(x1, y1, x2, y2)
  const k = { fill: 'none', 'stroke-linecap': 'round', class: 'wm-s' }
  out.push(['path', { ...k, d: seg(x1 + 0.45, y1 + 0.65, x2 + 0.45, y2 + 0.65), stroke: col('shadow'), 'stroke-opacity': 0.25, 'stroke-width': W(2.8) }])
  out.push(['path', { ...k, d, stroke: col('shadow'), 'stroke-width': W(3.1) }])
  out.push(['path', { ...k, d, stroke: g, 'stroke-width': W(2.1) }])
  const s = 0.42, a = 0.18 * L, b = 0.45 * L
  out.push(['path', { ...k, d: seg(x1 + ux * a + nx * s, y1 + uy * a + ny * s, x1 + ux * b + nx * s, y1 + uy * b + ny * s), stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': W(0.55) }])
}
// the lens badge: a separate chrome magnifier set in front (bright glass, fat chrome rim, gunmetal-edged handle)
function magnifier(out, name, cx, cy, r, hx, hy) {
  const k = { 'stroke-linecap': 'round', class: 'wm-s' }
  const c = (x, y, rr, a) => ['circle', { cx: fx(x), cy: fy(y), r: W(rr), ...a }]
  const sx = cx + r * 0.72, sy = cy + r * 0.72
  const H = `M${fx(sx)} ${fy(sy)}L${fx(hx)} ${fy(hy)}`
  const Hs = `M${fx(sx + 0.45)} ${fy(sy + 0.65)}L${fx(hx + 0.45)} ${fy(hy + 0.65)}`
  const rim = grad(out, name, [0, cy - r - 1, 0, cy + r + 1], CHROME)
  const glass = grad(out, name, [0, cy - r, 0, cy + r], [[0, 'shine'], [0.55, 'tint'], [1, 'c1']])
  const hd = grad(out, name, [sx + 0.9, sy - 0.9, sx - 0.9, sy + 0.9], [[0, 'tint'], [0.45, 'c1'], [1, 'c3']])
  out.push(['path', { ...k, d: Hs, fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.25, 'stroke-width': W(3.2) }])
  out.push(c(cx + 0.45, cy + 0.65, r + 1.4, { fill: col('shadow'), 'fill-opacity': 0.25, class: 'wm-s' }))
  out.push(['path', { ...k, d: H, fill: 'none', stroke: col('shadow'), 'stroke-width': W(3.5) }])
  out.push(['path', { ...k, d: H, fill: 'none', stroke: hd, 'stroke-width': W(2.4) }])
  out.push(c(cx, cy, r, { fill: glass, stroke: col('shadow'), 'stroke-width': W(3.1), class: 'wm-s' }))
  out.push(c(cx, cy, r, { fill: 'none', stroke: rim, 'stroke-width': W(2), class: 'wm-s' }))
  const a0 = [cx - r * 0.62, cy + r * 0.05], a1 = [cx - r * 0.05, cy - r * 0.62]
  out.push(['path', { ...k, d: `M${fx(a0[0])} ${fy(a0[1])}A${W(r * 0.62)} ${W(r * 0.62)} 0 0 1 ${fx(a1[0])} ${fy(a1[1])}`, fill: 'none', stroke: col('shine'), 'stroke-width': W(0.7) }])
}
// the generator's little sparkle stays on top
function sparkleLast(out) {
  const gi = out.findIndex(n => n[0] === 'path' && n[1].class === 'wm-shine' && /Q/.test(n[1].d))
  if (gi >= 0) out.push(out.splice(gi, 1)[0])
  return out
}

const PAGE = 'M5 5H19A2 2 0 0 1 21 7V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V7A2 2 0 0 1 5 5Z'
const HEADER = 'M3 10H21'
const RINGS = 'M8 3V7M16 3V7'

export default function render(icon) {
  const name = (icon && icon.name) || 'calendar-search'
  const Ls = layers(model(skeleton(name, [
    { d: PAGE, plate: 'K', fill: true },
    { d: HEADER, plate: 'K' },
    { d: RINGS, plate: 'A' },
  ], [HEADER])))
  for (const L of Ls.list) if (!L.cls) L.cls = 'wm-k'
  const out = emit(Ls, name, 0)
  magnifier(out, name, 15.2, 15.2, 4, 21, 21)
  return sparkleLast(out)
}
