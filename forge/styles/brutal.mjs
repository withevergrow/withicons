// BRUTAL — creative (site group "Trend"). Neo-brutalism, the bold look of indie SaaS
// and creator-tool sites: thick pure-ink outlines, flat saturated fills and a hard
// offset shadow (the whole silhouette again, solid ink, pushed down-right; real
// geometry, no blur). Secondary (A) parts take a second flat colour, separate
// fields a third, and S-plate badges are stuck on top as bold c4 discs with their
// own little hard shadow. Line-only glyphs become fat ink tubes with a c1 core.
// The outline adapts: dense drawings (a christmas tree, an abacus, a QR code) get a thinner pen, down to
// K.W_MIN, and a shorter shadow, so every colour region keeps a visible interior (inkWeight, _brutal-core.mjs).
//
// Geometry lives in _brutal-core.mjs (signed distance fields), per-icon tuning in
// _brutal-tune.mjs. Flat on purpose: no defs, no gradients.
//
// Variables (role-named, see forge/lib/palette-map.mjs):
//   --with-brutal-ink     #16130F       outlines AND the hard shadow (fixed dark, never white)
//   --with-brutal-c1      #FFD23F       main body (yellow)
//   --with-brutal-c2      #FF6BA8       secondary parts, doors, keyholes, pupils (pink)
//   --with-brutal-c3      #4D7CFE       a second separate field (blue)
//   --with-brutal-c4      #3DDC97       badges (green)
//   --with-brutal-accent  #FF8A3D       a third separate field (orange)
//
// Motion parts (forge/MOTION.md): the hard shadow is `wm-shadow` (a full solid
// silhouette, so it stays whole while the object pops); badges, slashes and their
// shadow are `wm-s`; colour fields and outline are the object (untagged).
import { build, loopsD, trace, K } from './_brutal-core.mjs'
import * as F from './_brutal-field.mjs'
import { isPerson } from './_people.mjs'
import { buildPerson, personPalette } from './_brutal-people.mjs'
import { snowman } from './_brutal-snowman.mjs'
import { dragon } from './_rich-dragon.mjs'

export const PALETTE = {
  c1: '#FFD23F', c2: '#FF6BA8', c3: '#4D7CFE', c4: '#3DDC97', accent: '#FF8A3D',
}
// ink is a fixed near-black, never currentColor: white outlines on light pages destroyed the icons
const INK = 'var(--with-brutal-ink, #16130F)'
const paint = k => k === 'ink' ? INK : `var(--with-brutal-${k}, ${PALETTE[k]})`
// a light paper keyline behind object + shadow (the sticker edge): invisible on light pages, it keeps the
// dark ink outline readable on dark ones
const PAPER = 'var(--with-brutal-shine, #FFFDF5)'
// far cells carry the field's margin, which differs between parts: distances are rebuilt from the outline first
function halo(sil, off) {
  if (!sil) return null
  const s = Math.round(off / F.H)
  const H = F.union(F.copy(sil), F.shift(sil, s, s))
  return F.offset(F.redistance(H, F.trace(H, 0.03, 0.1), 1.2), -0.5)
}

// people avatars (forge/styles/_people.mjs): flat skin c1, hair c2, loud clothing c4 (_brutal-people.mjs)
function drawPerson(icon) {
  const B = buildPerson(icon), P = personPalette(icon)
  const pp = k => k === 'ink' ? paint('ink') : `var(--with-brutal-${k}, ${P[k]})`
  const nodes = []
  const add = (Fd, fill, tol, minArea, cls, dx = 0, dy = 0) => {
    if (!Fd) return
    const d = loopsD(trace(Fd, tol, minArea), 2, dx, dy)
    if (!d) return
    const a = { d, fill, 'fill-rule': 'evenodd' }
    if (cls) a.class = cls
    nodes.push(['path', a])
  }
  add(F.sweep(B.shadow, K.OFF), pp('ink'), K.TOL_C, 0.2, 'wm-shadow')
  for (const f of B.fields) add(f.f, pp(f.c), K.TOL_C, 0.3)
  add(B.ink, pp('ink'), K.TOL, 0.1)
  // features (eyes, mouth, glasses) in the ink role with a fixed dark default: they stay dark on skin in dark mode
  add(B.feat, 'var(--with-brutal-ink, #16130F)', K.TOL, 0.1)
  add(B.glint, pp('tint'), K.TOL, 0.05)
  return nodes
}

// flat colours by letter (_brutal-tune.mjs). Letters take the roles c1 c2 c3 accent c4 in the order the icon's data map
// names them, so c1 is always the main body and a palette recolours the drawing part by part; white is the shine role
export const HEX = {
  Y: '#FFD23F', P: '#FF6BA8', B: '#4D7CFE', G: '#3DDC97', O: '#FF8A3D', R: '#FF4D4D', V: '#9B6BFF', T: '#5CC8FF',
  N: '#C98A52', K: '#C4CAD6', W: '#FFFDF5', C: '#FFE9B8', F: '#FFC79E',
}
const ROLES = ['c1', 'c2', 'c3', 'accent', 'c4', 'tint']
const MODS = [[/^(check|plus|play|charging|up|incoming|input|download)$/, 'G'], [/^(x|minus|off|crash|missed|closed|ban)$/, 'R'], [/^(alert|warning|zap|pen)$/, 'O'], [/^(star|lock|key|sparkles|clock)$/, 'Y'], [/^(dot|heart)$/, 'R'], [/^cog$/, 'K']]
function roles(T, name) {
  const map = new Map(), order = [...String(T.c || 'YPB').replace('/', '')]
  for (const l of order) if (!map.has(l)) map.set(l, l === 'W' && map.size ? 'shine' : ROLES[Math.min([...map.values()].filter(r => r !== 'shine').length, 5)])
  const mod = T.s || name.split('-').slice(1).flatMap(w => MODS.filter(([re]) => re.test(w)).map(m => m[1])).at(-1) || 'P'
  return k => {
    if (k === 'L') return `var(--with-brutal-tint, #BFE6FF)`
    if (k === 'H') k = 'O'
    else if (k === 'S') k = mod
    const r = map.get(k) || (k === 'W' ? 'shine' : ['c4', 'accent', 'tint', 'c3', 'c2'].find(q => ![...map.values()].includes(q)) || 'c4')
    if (!map.has(k)) map.set(k, r)
    return `var(--with-brutal-${r}, ${HEX[k]})`
  }
}

function draw(icon) {
  if (isPerson(icon)) return drawPerson(icon)
  const B = build(icon), col = roles(B.tune, String(icon.name || ''))
  const nodes = []
  const path = (d, fill, cls) => { if (d) nodes.push(['path', { d, fill, 'fill-rule': 'evenodd', ...(cls ? { class: cls } : {}) }]) }
  const add = (Fd, fill, tol, minArea, cls) => path(Fd && loopsD(trace(Fd, tol, minArea)), fill, cls)
  // one paper keyline round everything, one hard shadow, one ink silhouette, then the flat colours
  const all = halo(B.sil, B.off)
  if (B.S) F.union(all, halo(B.S.sil, B.S.off))
  if (B.text) F.union(all, F.offset(F.copy(B.text), -0.5)) // printed text keeps its paper edge too: readable on dark pages
  add(all, PAPER, 0.09, 0.3, 'wm-shadow')
  const loops = trace(B.sil, K.TOL, 0.15)
  add(F.sweep(B.sil, B.off), paint('ink'), K.TOL, 0.15, 'wm-shadow')
  path(loopsD(loops), paint('ink'))
  for (const f of B.fields) add(f.f, col(f.c), K.TOL, 0.12)
  if (B.S) {
    const sl = trace(B.S.sil, K.TOL, 0.15)
    add(F.sweep(B.S.sil, B.S.off), paint('ink'), K.TOL, 0.15, 'wm-s')
    path(loopsD(sl), paint('ink'), 'wm-s')
    for (const f of B.S.fields) add(f.f, col(f.c), K.TOL, 0.1, 'wm-s')
    add(B.S.ink, paint('ink'), K.TOL, 0.1, 'wm-s')
  }
  // live free text: printed ink, no shadow
  if (B.text) add(B.text, paint('ink'), K.TOL, 0.05, 'wm-a')
  return nodes
}

export default {
  name: 'brutal',
  title: 'Brutal',
  kind: 'creative',
  description: 'Neo-brutalism: thick black outlines, flat loud colours and a hard offset shadow, like the boldest startup sites.',
  strokeWidth: false,
  root: { fill: INK },
  render(icon) {
    if (icon && icon.name === 'snowman') { try { return snowman() } catch { /* generic below */ } }
    if (icon && icon.name === 'dragon-head') { try { return dragon('brutal') } catch { /* generic below */ } }
    try {
      const nodes = draw(icon)
      if (nodes.length) return nodes
    } catch { /* degrade below */ }
    try {
      return (icon.paths || []).filter(p => p && p.d).map(p => ['path', { d: p.d, fill: 'none', stroke: INK, 'stroke-width': K.W, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }])
    } catch { return [] }
  },
}
