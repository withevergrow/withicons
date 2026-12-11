// forge/hand/chrome/candy-bucket.mjs: a chrome pumpkin pail (round body with two rib grooves, a bail handle arching
// behind) with a lollipop and a wrapped sweet peeking out of the top.
// The generated tapered pail read as a plain bucket. Model and paint from _chrome-core.mjs; only geometry is drawn here.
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
function grad(out, name, [x1, y1, x2, y2], stops) {
  const kids = out[0][2]
  const id = `wg-chrome-${name}-${kids.length}`
  kids.push(['linearGradient', { id, x1: fx(x1), y1: fy(y1), x2: fx(x2), y2: fy(y2), gradientUnits: 'userSpaceOnUse' },
    stops.map(([o, r]) => ['stop', { offset: o, 'stop-color': col(r) }])])
  return `url(#${id})`
}

const BODY = 'M12 9C17.25 9 20.75 10.5 20.75 15C20.75 19.5 17.75 21.75 12 21.75C6.25 21.75 3.25 19.5 3.25 15C3.25 10.5 6.75 9 12 9Z'
const RIBS = 'M9 12.75Q7.75 16.5 9 20.25M15 12.75Q16.25 16.5 15 20.25'
const HANDLE = 'M4 11.5Q3.75 1.75 12 1.75Q20.25 1.75 20 11.5'
const STICK = 'M8 8.5V10'
const WRAP = 'M13.75 7.25L12 5.5V10.5L13.75 8.75Q15.5 10.5 17.25 8.75L19 10.5V5.5L17.25 7.25Q15.5 5.5 13.75 7.25Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'candy-bucket'
  const Ls = layers(model(skeleton(name, [
    { d: BODY, plate: 'K', fill: true },
    { d: RIBS, plate: 'K' },
    { d: HANDLE, plate: 'A' },
    { d: STICK, plate: 'A' },
  ], [RIBS])))
  for (const L of Ls.list) if (!L.cls) L.cls = 'wm-k'
  const out = emit(Ls, name, 0)
  // the sweets: glossy accent candy set in front, each with a dark rim so it reads on the chrome
  const g = grad(out, name, [0, 3.75, 0, 10.5], [[0, 'shine'], [0.3, 'accent'], [0.75, 'accent'], [1, 'c3']])
  const paint = { fill: g, stroke: col('shadow'), 'stroke-width': W(0.6), 'stroke-linejoin': 'round', class: 'wm-a' }
  out.push(['circle', { cx: fx(8), cy: fy(6.25), r: W(2.5), ...paint }])
  out.push(['path', { d: TD(WRAP), ...paint }])
  out.push(['circle', { cx: fx(7.1), cy: fy(5.3), r: W(0.55), fill: col('shine'), class: 'wm-shine' }])
  return out
}
