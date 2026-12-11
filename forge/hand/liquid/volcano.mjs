// forge/hand/liquid/volcano.mjs: a clear-glass cone with a dark crater, coral lava pouring over the rim in three drips, and a violet glass smoke cloud rising above (wm-a).
import { parsePath, setD, circle } from '../../kernel/geom.mjs'
import { setOf, unionSets, roundStrokeSet } from '../../kernel/bool.mjs'
const HEX = { c1: '#4A9DFF', c2: '#A77BFF', c3: '#1C3F9E', c4: '#FF7EC1', accent: '#FF5F8F', shine: '#FFFFFF', shadow: '#0C1A3A', edge: '#B9E6FF', tint: '#EAF6FF' }
const V = r => `var(--with-liquid-${r}, ${HEX[r]})`
const r2 = n => String(Math.round(n * 100) / 100)
const shiftD = (d, dx, dy) => { let i = 0; return d.replace(/-?\d*\.?\d+/g, m => r2(+m + (i++ % 2 ? dy : dx))) }
function shift([tag, a], dx, dy) {
  const o = { ...a }
  if (o.d) o.d = shiftD(o.d, dx, dy)
  for (const k of ['x', 'cx']) if (k in o) o[k] = +r2(+o[k] + dx)
  for (const k of ['y', 'cy']) if (k in o) o[k] = +r2(+o[k] + dy)
  return [tag, o]
}
// glass kit: gradients 0 clear, 1 violet, 2 refraction, 3 rim, 4 lens, 5 ground, 6 accent
function kit(name) {
  const id = n => `wg-liquid-${name}-${n}`
  const lin = (n, stops, x1 = 2, y1 = 2, x2 = 22, y2 = 22) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' },
    stops.map(([o, c, op]) => ['stop', op == null ? { offset: o, 'stop-color': V(c) } : { offset: o, 'stop-color': V(c), 'stop-opacity': op }])]
  const defs = ['defs', {}, [
    lin(0, [[0, 'c1', 0.14], [0.6, 'c1', 0.36], [1, 'c1', 0.62]]),
    lin(1, [[0, 'c2', 0.3], [1, 'c2', 0.75]]),
    lin(2, [[0, 'c3', 0.36], [1, 'c3', 0.95]]),
    lin(3, [[0, 'shine'], [1, 'shine', 0.15]], 6, 6),
    ['radialGradient', { id: id(4), cx: 9, cy: 8, r: 10, gradientUnits: 'userSpaceOnUse' }, [['stop', { offset: 0, 'stop-color': V('shine'), 'stop-opacity': 0.8 }], ['stop', { offset: 1, 'stop-color': V('shine'), 'stop-opacity': 0 }]]],
    lin(5, [[0, 'shadow', 0.1], [1, 'c4', 0.32]], 2, 10, 8, 22),
    lin(6, [[0, 'accent', 0.7], [1, 'accent', 1]]),
  ]]
  const u = n => `url(#${id(n)})`
  const glass = (s, cls, fill) => {
    const [t, a] = s
    return [
      [t, { ...a, fill, stroke: 'currentColor', 'stroke-opacity': 0.3, 'stroke-width': 0.22, class: cls }],
      [t, { ...a, fill: 'none', stroke: u(2), 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: cls }],
      [t, { ...a, fill: u(4), class: cls === 'wm-k' ? 'wm-shine' : cls }],
    ]
  }
  return {
    defs, u,
    shadow: s => { const [t, a] = shift(s, 0.5, 0.8); return [t, { ...a, fill: u(5), class: 'wm-shadow' }] },
    body: (s, cls = 'wm-k') => glass(s, cls, u(0)),
    part: (s, cls = 'wm-a') => glass(s, cls, u(1)),
    hot: (s, cls = 'wm-a') => glass(s, cls, u(6)),
    dark: (s, cls = 'wm-a', op = 0.9) => [[s[0], { ...s[1], fill: V('c3'), 'fill-opacity': op, class: cls }]],
    line: (d, cls = 'wm-shine', w = 0.5, c = 'edge', op = 0.9) => ['path', { d, fill: 'none', stroke: V(c), 'stroke-opacity': op, 'stroke-width': w, 'stroke-linecap': 'round', class: cls }],
    stroke: (d, cls, w, c, op = 0.8) => ['path', { d, fill: 'none', stroke: V(c), 'stroke-opacity': op, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }],
  }
}
const P = d => ['path', { d }]
const C = (cx, cy, r) => ['circle', { cx: r2(cx), cy: r2(cy), r: r }]
const E = (cx, cy, rx, ry) => ['ellipse', { cx: r2(cx), cy: r2(cy), rx, ry }]
// mirror an absolute-coordinate path (M L C Z only) about x = 12
const mirror = d => { let i = 0; return d.replace(/-?\d*\.?\d+/g, m => r2(i++ % 2 ? +m : 24 - +m)) }
function compose(k, items) {
  const out = [k.defs]
  for (const it of items) if (!it.nosh && it.kind !== 'dark' && it.kind !== 'raw') out.push(k.shadow(it.s))
  for (const it of items) {
    if (it.kind === 'raw') { out.push(...it.n); continue }
    out.push(...k[it.kind](it.s, it.cls))
    for (const e of it.extra || []) out.push(e)
  }
  return out
}
const ringsOf = d => parsePath(d).map(s => s.pts)
const U = (...sets) => P(setD(unionSets(sets), 0.02))
const S = d => setOf(ringsOf(d))
const D = (cx, cy, r) => setOf([circle(cx, cy, r, 0.15)])
const tube = (d, w) => roundStrokeSet(parsePath(d)[0].pts, w)
const CONE = P('M3.2 20 L8.4 9.8 C8.8 9 9.4 8.6 10.2 8.6 L13.8 8.6 C14.6 8.6 15.2 9 15.6 9.8 L20.8 20 C21.3 21 20.8 21.8 19.6 21.8 L4.4 21.8 C3.2 21.8 2.7 21 3.2 20 Z')
const LAVA = P('M10.2 8.6 L13.8 8.6 C14.6 8.6 15.2 9 15.6 9.8 L16.5 11.6 C16.9 12.5 16 13.1 15.4 12.5 L14.7 11.7 C14.2 11.2 13.6 11.5 13.6 12.1 L13.6 14.6 C13.6 15.7 11.8 15.7 11.8 14.6 L11.8 12.6 C11.8 12 11.1 11.8 10.7 12.3 L9.7 13.6 C9.1 14.3 8 14.1 7.8 13.2 L7.5 11.6 L8.4 9.8 C8.8 9 9.4 8.6 10.2 8.6 Z')
export default function render(icon) {
  const k = kit((icon && icon.name) || 'volcano')
  const SMOKE = U(D(9.6, 5.3, 1.9), D(12.6, 3.7, 2.4), D(15.6, 5.2, 1.8))
  return compose(k, [
    { kind: 'body', s: CONE, cls: 'wm-k', extra: [k.line('M6 16.6 L7.8 13', 'wm-shine', 0.5, 'shine', 0.8)] },
    { kind: 'hot', s: LAVA, cls: 'wm-k', nosh: true },
    { kind: 'dark', s: E(12, 9.1, 2.6, 0.7), cls: 'wm-k' },
    { kind: 'part', s: SMOKE, cls: 'wm-a', extra: [k.line('M11.2 2.8 C11.6 2.3 12.3 2 13 2.1', 'wm-shine', 0.5, 'shine', 0.85)] },
  ])
}
