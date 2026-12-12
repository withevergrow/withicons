// forge/hand/glass/avatar-person-wheelchair.mjs — a person in a wheelchair, painted like avatar-person: a clear frosted head,
// a violet glass torso, thigh and shin in one bold bar, seated in front of a deeper violet wheel disc with a hub (a clean
// parting gap between them) and a small caster, so the figure has avatar-person's mass and holds at 16px.
// Motion: wheel and caster wm-k, figure wm-a.
import { V } from '../../styles/_glass-soft.mjs'
import { circle, setD, simplify } from '../../kernel/geom.mjs'
import { setOf, unionSets, erode, dilate, translateSet, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'

const NAME = 'avatar-person-wheelchair'
const S = 0.94
const tidy = set => set.map(r => simplify(r.map(([x, y]) => [Math.round(x * 1e3) / 1e3, Math.round(y * 1e3) / 1e3]), 0.01, true)).filter(r => r.length > 2)
const place = set => tidy(set.map(r => r.map(([x, y]) => [12 + (x - 12) * S - 0.5, 12 + (y - 12) * S - 0.5])))
const D = (s, t = 0.05) => setD(s, t)
const stop = (offset, color, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': color } : { offset, 'stop-color': color, 'stop-opacity': op }]
const rimOf = F => { const e = tidy(erode(F, 0.1)); return differenceSets(e, translateSet(e, 0.3, 0.45)) }
const EDGE = { stroke: 'currentColor', 'stroke-opacity': 0.38, 'stroke-width': 0.5, 'stroke-linejoin': 'round' }
const disc = (x, y, r) => setOf([circle(x, y, r, 0.1)])
const W = [8.9, 16.3] // wheel centre

function pieces() {
  const torso = roundStrokeSet([[10.9, 8.7], [11.1, 12.7], [15.3, 12.7]], 3.5)
  const leg = roundStrokeSet([[15.3, 12.7], [16.5, 18.5], [19.8, 18.5]], 2.6)
  const figure = unionSets([torso, leg])
  const wheel = differenceSets(differenceSets(disc(W[0], W[1], 6), disc(W[0], W[1], 3.3)), dilate(figure, 0.85))
  return [
    [unionSets([wheel, disc(W[0], W[1], 1.4), disc(20, 21.2, 1.3)]), 'dark', 'wm-k', 0.85],
    [figure, 'dark', 'wm-a', 0.5],
    [disc(11.7, 4.2, 2.55), 'skin', 'wm-a'],
  ]
}

export default function render(icon) {
  const name = (icon && icon.name) || NAME
  let n = 0
  const defs = []
  const grad = (tag, a, stops) => { const id = `wg-glass-${name}-${n++}`; defs.push([tag, { id, ...a, gradientUnits: 'userSpaceOnUse' }, stops]); return `url(#${id})` }
  const gBack = grad('linearGradient', { x1: 3, y1: 2, x2: 21, y2: 23 }, [stop(0, V.c1), stop(1, V.shadow)])
  const gGlow = grad('radialGradient', { cx: 15, cy: 17, r: 7.5 }, [stop(0, V.accent, 0.6), stop(0.5, V.accent, 0.22), stop(1, V.accent, 0)])
  const gPane = grad('linearGradient', { x1: 9, y1: 1.5, x2: 14, y2: 7 }, [stop(0, V.frost, 0.8), stop(0.4, V.tint, 0.72), stop(1, V.tint, 0.6)])
  const gHood = grad('linearGradient', { x1: 3, y1: 6, x2: 20, y2: 22 }, [stop(0, V.frost, 0.42), stop(0.5, V.tint, 0.18), stop(1, V.tint, 0.08)])
  const P = pieces()
  const sets = P.map(([s]) => place(s))
  const vis = sets.map((s, i) => i < sets.length - 1 ? tidy(differenceSets(s, unionSets(sets.slice(i + 1)))) : s)
  const all = tidy(translateSet(tidy(erode(unionSets(sets), 0.3)), 0.8, 0.8))
  const out = []
  out.push(['path', { d: D(translateSet(dilate(all, 0.9), 0, 0.5), 0.14), fill: V.shadow, 'fill-opacity': 0.06, 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  out.push(['path', { d: D(translateSet(dilate(all, 0.35), 0, 0.5), 0.1), fill: V.shadow, 'fill-opacity': 0.08, 'fill-rule': 'evenodd', class: 'wm-shadow' }])
  const bd = D(all, 0.07)
  out.push(['path', { d: bd, fill: gBack, 'fill-rule': 'evenodd', class: 'wm-k' }])
  out.push(['path', { d: bd, fill: gGlow, 'fill-rule': 'evenodd', class: 'wm-k' }])
  vis.forEach((s, i) => {
    const [, kind, cls = 'wm-k', op = 0.55] = P[i]
    if (!s.length) return
    out.push(['path', { d: D(s), fill: kind === 'skin' ? gPane : gHood, ...EDGE, 'fill-rule': 'evenodd', class: cls }])
    if (kind === 'dark') out.push(['path', { d: D(s), fill: V.c1, 'fill-opacity': op, 'fill-rule': 'evenodd', class: cls }])
    out.push(['path', { d: D(rimOf(s)), fill: V.shine, 'fill-opacity': kind === 'dark' ? 0.7 : 0.85, class: 'wm-shine' }])
  })
  return [['defs', {}, defs], ...out]
}
