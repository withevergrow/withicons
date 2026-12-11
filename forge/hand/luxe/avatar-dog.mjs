// forge/hand/luxe/avatar-dog.mjs — a sapphire puppy face: a round skull with two deep-navy floppy ears hanging clear of it, white
// eyes, a polished gold muzzle with a dark nose, a smile line and a ruby tongue (the generated head was a lump with merged ears).
// Built with the Luxe recipe (_luxe-core build): the head with its gold muzzle, then each ear as a second deeper enamel piece
// hanging over the head's sides; nose, mouth, tongue and eyes (the blink part) are laid over the face.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, K } from '../../styles/_luxe-core.mjs'

const HEAD = 'M12 3.5 C16.25 3.5 18 6.75 18 11.5 C18 16.75 15.25 20.25 12 20.25 C8.75 20.25 6 16.75 6 11.5 C6 6.75 7.75 3.5 12 3.5 Z'
const MUZZLE = 'M12 12.75 C14.4 12.75 15.75 14 15.75 15.75 C15.75 17.6 14 18.75 12 18.75 C10 18.75 8.25 17.6 8.25 15.75 C8.25 14 9.6 12.75 12 12.75 Z'
const EAR_L = 'M8.75 4.5 C6.5 4 4.25 5 3.5 7.5 C2.75 10 3 13 3.75 14.5 C4.5 15.75 6 15.25 6.5 13.5 C7 11.25 7.25 9 8 7.5 C8.5 6.5 9.25 5.25 8.75 4.5 Z'
const EAR_R = 'M15.25 4.5 C17.5 4 19.75 5 20.5 7.5 C21.25 10 21 13 20.25 14.5 C19.5 15.75 18 15.25 17.5 13.5 C17 11.25 16.75 9 16 7.5 C15.5 6.5 14.75 5.25 15.25 4.5 Z'
const HEAD_G = { paths: [{ d: HEAD, plate: 'K' }, { d: MUZZLE, plate: 'A' }], fills: [HEAD, MUZZLE], cutouts: [] }
const EARS_G = { paths: [{ d: EAR_L, plate: 'K' }, { d: EAR_R, plate: 'K' }], fills: [EAR_L, EAR_R], cutouts: [] }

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

// deep enamel: the face in the side-wall navy, its own wall in ink
const DEEP = { c1: ['c3', '#16206E'], c3: ['ink', '#0B1033'] }

const s = K.SCALE, n = v => +v.toFixed(2)
const X = x => n((x - 12) * s + 12 + K.TX), Y = y => n((y - 12) * s + 12 + K.TY)
const col = r => `var(--with-luxe-${r}, ${{ ink: '#0B1033', c2: '#C0174F', shine: '#FFFFFF', shadow: '#0A0B26' }[r]})`
const ell = (cx, cy, rx, ry, fill, op = 1, cls = 'wm-a') => ['ellipse', { cx: X(cx), cy: Y(cy), rx: n(rx * s), ry: n(ry * s), fill: col(fill), ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const eye = (x, y, px) => [ell(x + 0.1, y + 0.2, 1.05, 1.2, 'shadow', 0.35), ell(x, y, 1.05, 1.2, 'shine'), ell(x + px, y + 0.2, 0.6, 0.72, 'ink'), ell(x + px - 0.2, y - 0.08, 0.22, 0.22, 'shine', 0.95)]

export default function render(icon) {
  const head = piece(build(prep(HEAD_G, icon.name)), 'wm-k', {}, true).map(([t, a]) => [t, a.class === 'wm-a' ? { ...a, class: 'wm-k' } : a])
  const ears = piece(build(prep(EARS_G, 'avatar-dog-ears')), 'wm-k', DEEP)
  const nose = `M${X(10.6)} ${Y(14)} H${X(13.4)} Q${X(13.4)} ${Y(14.9)} ${X(12)} ${Y(15.7)} Q${X(10.6)} ${Y(14.9)} ${X(10.6)} ${Y(14)} Z`
  const tongue = `M${X(11.1)} ${Y(16.9)} H${X(12.9)} V${Y(17.9)} Q${X(12.9)} ${Y(18.9)} ${X(12)} ${Y(18.9)} Q${X(11.1)} ${Y(18.9)} ${X(11.1)} ${Y(17.9)} Z`
  const mouth = `M${X(12)} ${Y(15.6)} V${Y(16.6)} M${X(10.25)} ${Y(16.4)} Q${X(12)} ${Y(17.6)} ${X(12)} ${Y(16.6)} Q${X(12)} ${Y(17.6)} ${X(13.75)} ${Y(16.4)}`
  return [
    ...head, ...ears,
    ['path', { d: tongue, fill: col('c2'), class: 'wm-k' }],
    ['path', { d: mouth, fill: 'none', stroke: col('ink'), 'stroke-width': n(0.55 * s), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: nose, fill: col('ink'), class: 'wm-k' }],
    ell(11.4, 14.35, 0.5, 0.25, 'shine', 0.8, 'wm-k'),
    ...eye(9.5, 10.5, 0.25), ...eye(14.5, 10.5, -0.25),
  ]
}
