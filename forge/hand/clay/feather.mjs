// forge/hand/clay/feather.mjs — a violet clay feather: a long curved vane sweeping up to a fine tip at the upper right,
// the quill pressed along its centre as a crease, a split notch cut into each edge, and a short cream quill tip
// out of the base. The generated feather was a leaf-like blob beside a loose orange stick; here vane, quill and notch
// read as one feather. Same model and light as the generator (_clay-core.mjs).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
// cream quill fallbacks (palettes still set the roles)
const QUILL = { c2: '#FFF3E2', c3: '#E2C7A6' }
function recolor(n) {
  if (!Array.isArray(n)) return
  if (typeof n[0] !== 'string') { n.forEach(recolor); return }
  const a = n[1] || {}
  for (const k in a) if (typeof a[k] === 'string') a[k] = a[k].replace(/var\(--with-clay-(c2|c3), #[0-9A-Fa-f]+\)/g, (m, r) => `var(--with-clay-${r}, ${QUILL[r]})`)
  if (Array.isArray(n[2])) n[2].forEach(recolor)
}

const VANE = 'M6.75 18C4.5 12 9.5 4.5 21 2.5C20 12 14 17.5 6.75 18Z'
const RACHIS = 'M8 16.6C11.25 12.9 15.25 8.3 19.6 3.9'
// the split: a narrow wedge cut in from the lower edge toward the quill
const NOTCH = 'M18.9 15.1L14.7 11.9L16.5 16.6Z'
const NOTCH_TOP = 'M10.3 5.7L12.7 8.6L12.2 5.1Z'
const TIP = 'M3.5 20.5L7.75 16.25'

export default function render(icon) {
  const name = (icon && icon.name) || 'feather'
  const nodes = build(skeleton(name, [
    { d: 'M13.5 10A0.5 0.5 0 1 0 13.5 9.99Z', f: VANE, plate: 'K' },
    { d: RACHIS, plate: 'K' },
    { d: TIP, plate: 'A' },
  ], [NOTCH, NOTCH_TOP]))
  recolor(nodes)
  return nodes
}
