// forge/hand/rangoli/worm.mjs — a cheerful earthworm: a saffron body in one wave with even thickness and a rounded tail,
// kumkum segment rings across it, and a round head at the right end with a dark eye, catchlight, pink cheek and smile
// (the generated drawing was a tangled ribbon with a blob head). Motion: the whole worm wriggles (wm-k).
import { parsePath, resample, ribbon, circle, setD } from '../../kernel/geom.mjs'
import { solid, normalize, unionSets, translateSet } from '../../kernel/bool.mjs'
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const r2 = v => Math.round(v * 100) / 100
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const SPINE = 'M3 16.4C3.8 12.6 7.6 12.2 9.1 15.4C10.6 18.6 14.4 18.8 15.6 14.6L16.2 12.6'
const HC = [17.4, 10.2], HR = 3.4

export default function render(icon) {
  const name = (icon && icon.name) || 'worm'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const pts = resample(parsePath(SPINE).flatMap(s => s.pts), 0.2)
  const w = u => 2.6 + 0.8 * u
  const body = unionSets([
    solid(ribbon(pts.map(o => o.p), (t, i, u) => w(u))),
    normalize(circle(pts[0].p[0], pts[0].p[1], w(0) / 2, 0.1)),
    normalize(circle(HC[0], HC[1], HR, 0.1)),
  ])
  // segment rings across the body
  let rings = ''
  for (const u of [0.14, 0.3, 0.46, 0.62, 0.78]) {
    const o = pts[Math.round(u * (pts.length - 1))], n = [-o.t[1], o.t[0]], h = w(u) / 2 - 0.25
    rings += `M${r2(o.p[0] + n[0] * h)} ${r2(o.p[1] + n[1] * h)}L${r2(o.p[0] - n[0] * h)} ${r2(o.p[1] - n[1] * h)}`
  }
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 9, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
    ]],
    ['path', { d: setD(translateSet(body, 0, 0.55)), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: setD(body), fill: url(0), class: 'wm-k' }],
    ['path', { d: rings, fill: 'none', stroke: col('c3'), 'stroke-opacity': 0.85, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-k' }],
    // face
    ['circle', { cx: 18.6, cy: 9.3, r: 0.95, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 18.35, cy: 9.0, r: 0.33, fill: col('shine'), class: 'wm-k' }],
    ['circle', { cx: 19.4, cy: 11.6, r: 0.6, fill: col('c3'), 'fill-opacity': 0.7, class: 'wm-k' }],
    ['path', { d: 'M17 11.9Q17.9 12.7 18.8 12.2', fill: 'none', stroke: col('shadow'), 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M15.2 9.2C15.5 8.2 16.3 7.5 17.3 7.3', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M3.2 14C3.7 13 4.6 12.5 5.6 12.5', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.6, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(5.4, 5.6, 1.7), fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: sparkle(21.6, 19.4, 1.1), fill: col('c3'), class: 'wm-deco' }],
  ]
}
