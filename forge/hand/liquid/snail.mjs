// forge/hand/liquid/snail.mjs — a glass snail: a long coloured foot rising to a head with two eye stalks, under a separate clear-glass shell with a spiral groove; foot and stalks are coloured glass (wm-a, they wiggle).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_liquid-core.mjs'

// a prepared skeleton for the liquid glass model: [d, plate] centrelines, fill masses, cut-through cutouts
function glass(name, paths, fills = [], cutouts = []) {
  const ps = paths.map(([d, plate], i) => ({ id: 'p' + i, d, plate, subs: parsePath(d) }))
  return {
    name, paths: ps,
    lines: ps.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fills: fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(s => s.pts)) } }),
    cutouts: cutouts.map(d => ({ d, subs: parsePath(d) })),
  }
}
const circ = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`

// the shell's groove: an Archimedean spiral centreline, out from the core (deterministic, rounded to 2 decimals)
function spiral(cx, cy, r0, r1, turns, n = 36) {
  let d = ''
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = Math.PI * 0.5 + t * turns * 2 * Math.PI, r = r0 + (r1 - r0) * t
    d += `${i ? 'L' : 'M'}${Math.round((cx + r * Math.cos(a)) * 100) / 100} ${Math.round((cy - r * Math.sin(a)) * 100) / 100}`
  }
  return d
}
const SHELL = circ(9.5, 11, 5.25)
const GROOVE = spiral(9.5, 11, 0.4, 3.6, 1.3)
const FOOT = 'M2.5 19.5 H15.5 C17.5 19.5 18.5 18.25 18.5 16.5 V12'
const STALKS = 'M17.5 12 L16.25 7.5 M19.5 12 L20.75 7.5'
export default function render(icon) {
  return build(glass((icon && icon.name) || 'snail', [
    [SHELL, 'K'], [GROOVE, 'K'], [FOOT, 'A'], [STALKS, 'A'],
  ], [SHELL, circ(16.25, 7, 1.1), circ(20.75, 7, 1.1)])) || []
}
