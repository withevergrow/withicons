// forge/hand/luxe/plumbob.mjs — a tall emerald-green enamel crystal (slim double pyramid, upper half taller) seen slightly turned:
// a lime-lit left facet and a deep green right facet split by an engraved centre ridge and girdle, floating with a gold twinkle.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, K } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

// emerald enamel (still the c1 / c3 / shadow / edge role variables, so palettes recolour it)
TUNE['plumbob'] = { tone: { c1: '#2DB64C', c3: '#0C5A22', shadow: '#04220C', edge: '#C9F78C' }, wk: 0.9, cut: 0.55 }

const GEM = 'M12 1.75 L17.25 13.75 L12 22.25 L6.75 13.75 Z'
const G = {
  paths: [{ d: GEM, plate: 'K' }],
  fills: [GEM],
  cutouts: ['M12 2.75 L12.75 14.75 L12 21.25', 'M7.75 13.9 L12.75 14.75 L16.25 13.9'],
}

// facet tones laid over the enamel face, mapped onto the style's drawing frame
const tf = ([x, y]) => [+((x - 12) * K.SCALE + 12 + K.TX).toFixed(2), +((y - 12) * K.SCALE + 12 + K.TY).toFixed(2)]
const poly = pts => 'M' + pts.map(tf).map(p => p.join(' ')).join(' L') + ' Z'
const v = (r, h) => `var(--with-luxe-${r}, ${h})`
const FACETS = [
  ['path', { d: poly([[12.35, 3.6], [16.55, 13.45], [13.05, 14.2]]), fill: v('shadow', '#04220C'), 'fill-opacity': 0.26, class: 'wm-k' }],
  ['path', { d: poly([[13.05, 15.3], [16.55, 14.25], [12.35, 20.6]]), fill: v('shadow', '#04220C'), 'fill-opacity': 0.42, class: 'wm-k' }],
  ['path', { d: poly([[7.75, 14.35], [12.25, 15.25], [11.75, 20.5]]), fill: v('shadow', '#04220C'), 'fill-opacity': 0.16, class: 'wm-k' }],
  ['path', { d: poly([[11.7, 3.6], [12.3, 13.9], [7.75, 13.2]]), fill: v('edge', '#C9F78C'), 'fill-opacity': 0.42, class: 'wm-shine' }],
]
// a small gold four-point twinkle beside the gem
const s = (x, y, r) => { const a = tf([x, y]); const k = r * 0.28; return `M${a[0]} ${+(a[1] - r).toFixed(2)} Q${+(a[0] + k).toFixed(2)} ${+(a[1] - k).toFixed(2)} ${+(a[0] + r).toFixed(2)} ${a[1]} Q${+(a[0] + k).toFixed(2)} ${+(a[1] + k).toFixed(2)} ${a[0]} ${+(a[1] + r).toFixed(2)} Q${+(a[0] - k).toFixed(2)} ${+(a[1] + k).toFixed(2)} ${+(a[0] - r).toFixed(2)} ${a[1]} Q${+(a[0] - k).toFixed(2)} ${+(a[1] - k).toFixed(2)} ${a[0]} ${+(a[1] - r).toFixed(2)} Z` }
const TWINKLE = [['path', { d: s(19.25, 5.25, 2), fill: v('accent', '#E3AE47'), class: 'wm-deco' }], ['path', { d: s(5.25, 19, 1.25), fill: v('accent', '#E3AE47'), 'fill-opacity': 0.8, class: 'wm-deco' }]]

export default function render(icon) {
  return [...build(prep(icon.name, G)), ...FACETS, ...TWINKLE]
}
