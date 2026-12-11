// forge/hand/liquid/loader-pinwheel.mjs: a four-blade pinwheel in alternating violet and coral glass sails, cleanly parted, around a dark glass hub with a bright pin dot.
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
const BLADE = 'M12.7 11.2 L12.7 3.6 C12.7 2.9 13.3 2.5 13.9 2.8 C17.2 4.4 19.4 6.6 20.3 8.6 C20.6 9.3 20.2 9.8 19.6 9.9 L13.6 11.8 C13.1 11.9 12.7 11.7 12.7 11.2 Z'
// rotate an absolute M/L/C path a quarter turn clockwise about (12, 12)
const rot = (d, n) => { for (let t = 0; t < n; t++) { const a = []; d.replace(/-?\d*\.?\d+/g, m => { a.push(+m); return m }); let i = 0; d = d.replace(/(-?\d*\.?\d+)[ ,](-?\d*\.?\d+)/g, () => { const x = a[i++], y = a[i++]; return r2(24 - y) + ' ' + r2(x) }) } return d }
export default function render(icon) {
  const k = kit((icon && icon.name) || 'loader-pinwheel')
  return compose(k, [
    { kind: 'part', s: P(BLADE), cls: 'wm-k', extra: [k.line('M13.9 4.2 C15.8 5.2 17.4 6.6 18.6 8.2', 'wm-shine', 0.5, 'shine', 0.85)] },
    { kind: 'hot', s: P(rot(BLADE, 1)), cls: 'wm-k' },
    { kind: 'part', s: P(rot(BLADE, 2)), cls: 'wm-k' },
    { kind: 'hot', s: P(rot(BLADE, 3)), cls: 'wm-k' },
    { kind: 'dark', s: C(12, 12, 2.1), cls: 'wm-k' },
    { kind: 'raw', n: [['circle', { cx: 11.4, cy: 11.4, r: 0.65, fill: V('shine'), 'fill-opacity': 0.9, class: 'wm-shine' }]] },
  ])
}
