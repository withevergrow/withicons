// forge/hand/luxe/avatar-koala.mjs — a sapphire koala face: a wide head with two big round ears standing clear behind it, each
// with a gold inner disc, a big polished gold oval nose in the centre, white eyes and a small smile (the generated ears merged
// with the head into a bat-like blob and the face was tiny).
// Built with the Luxe recipe (_luxe-core build): the ears with their gold discs, then the head with its gold nose set in front;
// the eyes (the blink part) and the smile are laid over the face.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, K } from '../../styles/_luxe-core.mjs'

const circ = (cx, cy, r) => `M${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} Z`
const HEAD = 'M12 5.75 C16.75 5.75 19.25 8.75 19.25 13 C19.25 17.5 16.25 20.25 12 20.25 C7.75 20.25 4.75 17.5 4.75 13 C4.75 8.75 7.25 5.75 12 5.75 Z'
const NOSE = 'M12 11.25 C13.5 11.25 14.1 12.6 14.1 14.25 C14.1 16 13.15 17 12 17 C10.85 17 9.9 16 9.9 14.25 C9.9 12.6 10.5 11.25 12 11.25 Z'
const EAR_L = circ(5, 7.5, 3.75), EAR_R = circ(19, 7.5, 3.75)
const IN_L = circ(4.5, 7, 1.75), IN_R = circ(19.5, 7, 1.75)
const EARS_G = {
  paths: [{ d: EAR_L, plate: 'K' }, { d: EAR_R, plate: 'K' }, { d: IN_L, plate: 'A' }, { d: IN_R, plate: 'A' }],
  fills: [EAR_L, EAR_R, IN_L, IN_R], cutouts: [],
}
const HEAD_G = { paths: [{ d: HEAD, plate: 'K' }, { d: NOSE, plate: 'A' }], fills: [HEAD, NOSE], cutouts: [] }

function prep(G, name) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}
// re-tag a piece's nodes (keeping the specular sickle wm-shine) and move its colours onto other roles
const piece = (nodes, cls, roles = {}, shadow = false) => nodes.filter(([, a]) => shadow || a.class !== 'wm-shadow').map(([t, a]) => {
  const fill = a.fill.replace(/var\(--with-luxe-(\w+), (#[0-9A-Fa-f]{6})\)/, (m, r, h) => roles[r] ? `var(--with-luxe-${roles[r][0]}, ${roles[r][1]})` : m)
  return [t, { ...a, fill, class: a.class === 'wm-shine' || a.class === 'wm-shadow' ? a.class : cls }]
})

const s = K.SCALE, n = v => +v.toFixed(2)
const X = x => n((x - 12) * s + 12 + K.TX), Y = y => n((y - 12) * s + 12 + K.TY)
const col = r => `var(--with-luxe-${r}, ${{ ink: '#0B1033', shine: '#FFFFFF', shadow: '#0A0B26' }[r]})`
const ell = (cx, cy, rx, ry, fill, op = 1, cls = 'wm-a') => ['ellipse', { cx: X(cx), cy: Y(cy), rx: n(rx * s), ry: n(ry * s), fill: col(fill), ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const eye = (x, y, px) => [ell(x + 0.1, y + 0.2, 1.05, 1.2, 'shadow', 0.35), ell(x, y, 1.05, 1.2, 'shine'), ell(x + px, y + 0.2, 0.6, 0.72, 'ink'), ell(x + px - 0.2, y - 0.08, 0.2, 0.2, 'shine', 0.95)]
const gold2k = ([t, a]) => [t, a.class === 'wm-a' ? { ...a, class: 'wm-k' } : a]

export default function render(icon) {
  const ears = piece(build(prep(EARS_G, 'avatar-koala-ears')), 'wm-k', {}, true).map(gold2k)
  const head = piece(build(prep(HEAD_G, icon.name)), 'wm-k', {}, true).map(gold2k)
  const smile = `M${X(10.6)} ${Y(18.2)} Q${X(12)} ${Y(19)} ${X(13.4)} ${Y(18.2)}`
  return [
    ...ears, ...head,
    ['path', { d: smile, fill: 'none', stroke: col('ink'), 'stroke-width': n(0.55 * s), 'stroke-linecap': 'round', class: 'wm-k' }],
    ...eye(8, 11.6, 0.25), ...eye(16, 11.6, -0.25),
  ]
}
