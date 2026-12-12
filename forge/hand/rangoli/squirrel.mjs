// forge/hand/rangoli/squirrel.mjs — a sitting squirrel facing left: a small saffron body and round head with a pointed
// ear, dark eye and nose, holding a violet-capped acorn in its paws, and a big kumkum-to-violet S-curved tail standing
// behind it with a clear gap (the generated drawing let the tail swallow the body). Motion: the squirrel sways and hops
// (wm-k); the tail is wm-a.
import { parsePath, resample, ribbon, circle, setD } from '../../kernel/geom.mjs'
import { solid, normalize, unionSets, translateSet } from '../../kernel/bool.mjs'
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const ring = d => normalize(parsePath(d)[0].pts)
// tail: a bushy band from the rump, sweeping right, up and curling over at the top
const TAIL = 'M12.8 19.4C17.4 20.2 20.4 17.6 19.6 14C19 11.2 16.4 10 16.6 6.6C16.8 4.2 18.6 3.2 20.2 3.6C21.4 3.9 21.8 5.2 21.2 6.2'
function tail() {
  const pts = resample(parsePath(TAIL).flatMap(s => s.pts), 0.25).map(o => o.p)
  const w = u => u < 0.15 ? 2.6 + 18 * u : 5.3 - 2.6 * Math.pow((u - 0.15) / 0.85, 1.4)
  return unionSets([solid(ribbon(pts, (t, i, u) => w(u))), normalize(circle(pts.at(-1)[0], pts.at(-1)[1], w(1) / 2, 0.1))])
}
const BODY = 'M7.2 20.6C5.4 20.6 5 19.4 5.4 17.8C6 14.4 7.6 11.2 10.2 11.2C12.4 11.2 13.6 13.4 13.6 16.2C13.6 18.8 12.6 20.6 10.6 20.6Z'
const HEAD = 'M3.4 9.6C3.4 7.4 5.2 5.6 7.6 5.6C10 5.6 11.6 7.4 11.6 9.4C11.6 11.6 9.8 12.8 7.6 12.8C6.2 12.8 5.2 12.2 4.4 11.4C3.8 10.8 3.4 10.4 3.4 9.6Z'
const EAR = 'M7.4 6.4L8.6 2.6C8.8 2.1 9.4 2.1 9.6 2.6C10.2 4 10.4 5.4 10.2 6.8Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'squirrel'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const T = tail()
  const animal = unionSets([ring(BODY), ring(HEAD), ring(EAR)])
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 6, cy: 6, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 20, y1: 3, x2: 12, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: setD(translateSet(unionSets([T, animal]), 0, 0.55)), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: setD(T), fill: url(1), class: 'wm-a' }],
    ['path', { d: 'M18.6 15.6C19 13.6 18 12.2 16.4 11M16.8 6.4C16.9 5 17.6 4.2 18.8 4', fill: 'none', stroke: col('edge'), 'stroke-opacity': 0.75, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: setD(animal), fill: url(0), class: 'wm-k' }],
    // inner ear, belly
    ['path', { d: 'M8.5 5.9L9.1 3.8C9.5 4.6 9.6 5.4 9.5 6.2Z', fill: col('c3'), 'fill-opacity': 0.8, class: 'wm-k' }],
    ['path', { d: 'M9.6 14.6C11.2 14.8 12 16.4 11.8 18.4C11.7 19.4 11 19.8 10.2 19.8', fill: 'none', stroke: col('edge'), 'stroke-opacity': 0.8, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    // eye, nose
    ['circle', { cx: 6.4, cy: 8.8, r: 0.85, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 6.15, cy: 8.55, r: 0.3, fill: col('shine'), class: 'wm-k' }],
    ['circle', { cx: 3.55, cy: 9.8, r: 0.55, fill: col('shadow'), class: 'wm-k' }],
    // acorn in the paws
    ['path', { d: 'M4.4 15.2C4.4 16.9 5.2 18 6.2 18C7.2 18 8 16.9 8 15.2Z', fill: col('tint'), stroke: col('shadow'), 'stroke-opacity': 0.35, 'stroke-width': 0.35, class: 'wm-k' }],
    ['path', { d: 'M4 15.3C4 14.1 5 13.4 6.2 13.4C7.4 13.4 8.4 14.1 8.4 15.3Z', fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M6.2 13.5V12.7', fill: 'none', stroke: col('c4'), 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M4.6 8.4C4.9 7.4 5.7 6.7 6.7 6.5', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(3.4, 3.4, 1.4), fill: col('accent'), class: 'wm-deco' }],
  ]
}
