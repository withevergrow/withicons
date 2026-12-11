// forge/hand/chrome/address-book.mjs — a chrome contacts book with three evenly spaced hot-pink enamel index tabs standing
// off its right edge, and a large contact bust set into the cover as a flat gunmetal head and shoulders: the person's
// shape is cut from the cover (so the cover's light bevel rings it) and filled with one flat dark inlay. The earlier one
// had lumpy chrome tabs fused into the cover (a blob with a bump) and a small person. The inlay is the nodding part
// (wm-a, origin [11, 12]); the tabs are enamel jewels (wm-s). Chrome model and paint from _chrome-core.mjs.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { model, layers, emit, col, K } from '../../styles/_chrome-core.mjs'

// a skeleton in the shape model() expects: parts [{ d, plate, fill }], cutouts [d]
function skeleton(name, parts, cuts = []) {
  const paths = parts.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = parsePath(p.d); return { d: p.d, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}

const BOOK = 'M5.5 2.5 H15.5 A2 2 0 0 1 17.5 4.5 V19.5 A2 2 0 0 1 15.5 21.5 H5.5 A2 2 0 0 1 3.5 19.5 V4.5 A2 2 0 0 1 5.5 2.5 Z'
// three short tab strokes (the style inflates them into pills), evenly spaced down the edge
const TABS = [6, 12, 18].map(y => `M18.5 ${y} H20`)
// the contact, on the 24 grid: head r 2.5 at (10.25, 8.5), shoulders 6-14.5 x 13-18
const HX = 10.25, HY = 8.5, HR = 2.5
const BUST = [6, 13, 14.5, 18, 3] // x0 y0 x1 y1 corner radius
const bustD = ([x0, y0, x1, y1, r], f = v => v, s = 1) =>
  `M${f(x0, 0)} ${f(y1, 1)} V${f(y0 + r, 1)} A${r * s} ${r * s} 0 0 1 ${f(x0 + r, 0)} ${f(y0, 1)} H${f(x1 - r, 0)} A${r * s} ${r * s} 0 0 1 ${f(x1, 0)} ${f(y0 + r, 1)} V${f(y1, 1)} Z`
const headD = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`

export default function render(icon) {
  const name = (icon && icon.name) || 'address-book'
  const Ls = layers(model(skeleton(name, [
    { d: BOOK, plate: 'K', fill: true },
    ...TABS.map(d => ({ d, plate: 'S' })),
  ], [headD(HX, HY, HR), bustD(BUST)])))
  for (const L of Ls.list) if (!L.cls) L.cls = 'wm-k'
  const out = emit(Ls, name, 0)
  // the inlay, in the model's placement (scale about the centre, lifted for the shadow)
  const r2 = v => Math.round(v * 100) / 100
  const f = (v, axis) => r2((v - 12) * K.SCALE + 12 + (axis ? K.TY : K.TX))
  const ink = col('c3')
  out.push(['circle', { cx: f(HX, 0), cy: f(HY, 1), r: r2(HR * K.SCALE), fill: ink, class: 'wm-a' }])
  out.push(['path', { d: bustD(BUST, f, K.SCALE).replace(/(\d+\.\d{3,})/g, m => String(r2(+m))), fill: ink, class: 'wm-a' }])
  // each tab gets its own enamel ramp (the shared one spans all three, leaving the top tab white)
  const defs = out[0][2], ei = defs.findIndex(g => g[2].some(st => /accent/.test(st[1]['stop-color'])))
  const ni = ei < 0 ? -1 : out.findIndex(n => n[0] === 'path' && n[1].fill === `url(#${defs[ei][1].id})`)
  if (ni >= 0) {
    const parts = out[ni][1].d.split(/(?=M)/)
    const ys = TABS.map(d => f(+d.split(' ')[1], 1))
    const nodes = ys.map((y, k) => {
      const id = `wg-chrome-${name}-${defs.length + k}`
      defs.push(['linearGradient', { ...defs[ei][1], id, y1: r2(y - 0.95), y2: r2(y + 0.95) }, defs[ei][2]])
      const d = parts.filter(p => { const py = +(p.match(/^M\s*-?[\d.]+[\s,]*(-?[\d.]+)/) || [0, NaN])[1]; return ys.every(o => Math.abs(py - y) <= Math.abs(py - o)) }).join('')
      return d ? ['path', { ...out[ni][1], d, fill: `url(#${id})` }] : null
    }).filter(Boolean)
    out.splice(ni, 1, ...nodes)
    defs.splice(ei, 1)
  }
  // keep the glint last, on top
  const gi = out.findIndex(n => n[0] === 'path' && n[1].class === 'wm-shine' && /Q/.test(n[1].d))
  if (gi >= 0) out.push(out.splice(gi, 1)[0])
  return out
}
