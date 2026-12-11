// forge/hand/luxe/avatar-penguin.mjs — a sapphire penguin: an egg-shaped navy back with two flippers held out, a raised ivory belly,
// white eyes, a gold beak and gold feet (the generated drawing read as a hooded ghost with a dark belly hole).
// Built with the Luxe recipe (_luxe-core build): the body with its gold beak and feet, then the belly as a second ivory enamel
// piece set on it; the eyes (the blink part) are laid over the head.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, K } from '../../styles/_luxe-core.mjs'

const BODY = 'M12 2.5 C16.25 2.5 18.25 6.5 18.25 11.5 C18.25 16.5 16.5 19.75 12 19.75 C7.5 19.75 5.75 16.5 5.75 11.5 C5.75 6.5 7.75 2.5 12 2.5 Z'
const BEAK = 'M10.75 8.75 H13.25 Q13.25 9.25 12.5 10 Q12 10.5 11.5 10 Q10.75 9.25 10.75 8.75 Z'
const FOOT_L = 'M11 20.5 C11 21.2 10.25 21.5 9.25 21.5 C8.25 21.5 7.5 21.2 7.5 20.5 C7.5 19.8 8.25 19.5 9.25 19.5 C10.25 19.5 11 19.8 11 20.5 Z'
const FOOT_R = 'M13 20.5 C13 21.2 13.75 21.5 14.75 21.5 C15.75 21.5 16.5 21.2 16.5 20.5 C16.5 19.8 15.75 19.5 14.75 19.5 C13.75 19.5 13 19.8 13 20.5 Z'
const BELLY = 'M12 11.75 C14.5 11.75 15.75 13.75 15.75 15.5 C15.75 17.4 14.1 18.4 12 18.4 C9.9 18.4 8.25 17.4 8.25 15.5 C8.25 13.75 9.5 11.75 12 11.75 Z'
const BODY_G = {
  paths: [
    { d: BODY, plate: 'K' },
    { d: 'M6.25 10.5 C4.5 11.75 3.25 13.5 2.75 15.5', plate: 'K' },
    { d: 'M17.75 10.5 C19.5 11.75 20.75 13.5 21.25 15.5', plate: 'K' },
    { d: BEAK, plate: 'A' },
    { d: FOOT_L, plate: 'A' },
    { d: FOOT_R, plate: 'A' },
  ],
  fills: [BODY, BEAK, FOOT_L, FOOT_R],
  cutouts: [],
}
const BELLY_G = { paths: [{ d: BELLY, plate: 'K' }], fills: [BELLY], cutouts: [] }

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
// ivory enamel: the face in tint over the navy side wall, its rim light white
const IVORY = { c1: ['tint', '#FFEFC4'], edge: ['shine', '#FFFFFF'] }

const s = K.SCALE, n = v => +v.toFixed(2)
const X = x => n((x - 12) * s + 12 + K.TX), Y = y => n((y - 12) * s + 12 + K.TY)
const col = r => `var(--with-luxe-${r}, ${{ ink: '#0B1033', shine: '#FFFFFF', shadow: '#0A0B26' }[r]})`
const ell = (cx, cy, rx, ry, fill, op = 1) => ['ellipse', { cx: X(cx), cy: Y(cy), rx: n(rx * s), ry: n(ry * s), fill: col(fill), ...(op < 1 ? { 'fill-opacity': op } : {}), class: 'wm-a' }]
const eye = (x, y, px) => [ell(x + 0.1, y + 0.2, 1.05, 1.2, 'shadow', 0.35), ell(x, y, 1.05, 1.2, 'shine'), ell(x + px, y + 0.2, 0.55, 0.68, 'ink'), ell(x + px - 0.2, y - 0.08, 0.2, 0.2, 'shine', 0.95)]

export default function render(icon) {
  const body = piece(build(prep(BODY_G, icon.name)), 'wm-k', {}, true).map(([t, a]) => [t, a.class === 'wm-a' ? { ...a, class: 'wm-k' } : a])
  const belly = piece(build(prep(BELLY_G, 'avatar-penguin-belly')), 'wm-k', IVORY)
  return [...body, ...belly, ...eye(9.75, 6.9, 0.3), ...eye(14.25, 6.9, -0.3)]
}
