// forge/hand/luxe/avatar-monster-fluffy.mjs — a round sapphire fluff-ball monster: a smooth cloud-fur outline of eight even scallops,
// two big gold eyes with engraved pupils and a wide engraved grin with two ivory fangs (the generated drawing was a jagged lump).
// Built with the Luxe recipe (_luxe-core build); the fangs are laid over the grin.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, K } from '../../styles/_luxe-core.mjs'

const r2 = v => +v.toFixed(2)
// eight equal fur scallops: valleys on r 8, arc radius 3.3 (crests reach r 9.45)
const FUR = (() => {
  const N = 8, r0 = 8, ra = 3.3
  const pt = k => { const a = (-90 + (k + 0.5) * 360 / N) * Math.PI / 180; return [r2(12 + r0 * Math.cos(a)), r2(12.25 + r0 * Math.sin(a))] }
  let d = `M${pt(0).join(' ')}`
  for (let k = 1; k <= N; k++) d += ` A${ra} ${ra} 0 0 1 ${pt(k % N).join(' ')}`
  return d + ' Z'
})()
const circ = (cx, cy, r) => `M${r2(cx + r)} ${cy} A${r} ${r} 0 1 1 ${r2(cx - r)} ${cy} A${r} ${r} 0 1 1 ${r2(cx + r)} ${cy} Z`
const EYE_L = circ(8.75, 10, 1.65), EYE_R = circ(15.25, 10, 1.65)
const MOUTH = 'M8.25 14 H15.75 Q15.75 18 12 18 Q8.25 18 8.25 14 Z'
const G = {
  paths: [
    { d: FUR, plate: 'K' },
    { d: EYE_L, plate: 'A' },
    { d: EYE_R, plate: 'A' },
  ],
  fills: [FUR, EYE_L, EYE_R],
  cutouts: [circ(9.1, 10.3, 0.85), circ(15.6, 10.3, 0.85), MOUTH],
}

function prep(name) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

const s = K.SCALE, n = v => +v.toFixed(2)
const X = x => n((x - 12) * s + 12 + K.TX), Y = y => n((y - 12) * s + 12 + K.TY)
const col = r => `var(--with-luxe-${r}, ${{ tint: '#FFEFC4', shadow: '#0A0B26', shine: '#FFFFFF' }[r]})`
const fang = (x, dx) => `M${X(x - 1.05)} ${Y(14)} H${X(x + 1.05)} L${X(x + dx)} ${Y(16.4)} Z`

export default function render(icon) {
  return [
    ...build(prep(icon.name)),
    // two ivory fangs hanging from the top lip of the grin
    ['path', { d: fang(10.1, 0.15), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: fang(13.9, -0.15), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: `M${X(10.6)} ${Y(14)} H${X(11.15)} L${X(10.25)} ${Y(16.4)} Z M${X(14.4)} ${Y(14)} H${X(14.95)} L${X(13.75)} ${Y(16.4)} Z`, fill: col('shadow'), 'fill-opacity': 0.25, class: 'wm-k' }],
  ]
}
