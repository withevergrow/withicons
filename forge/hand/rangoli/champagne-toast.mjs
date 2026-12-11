// forge/hand/rangoli/champagne-toast.mjs — two champagne flutes tilted toward each other until their rims clink: glow
// bowls of champagne with rising bubbles, slim kumkum-to-violet stems and bases, a clear gap between the glasses, and
// a gold sparkle with two sparks above the clink. Replaces the generated muddy mass. Motion: sparkles wm-s twinkle at 12 3.5.
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'champagne-toast'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
// a flute standing on (bx, 21.5) tilted deg (clockwise); local y up = negative
function flute(bx, deg, dy = 0) {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  const P = (u, v) => `${r2(bx + u * c - v * s)} ${r2(21.5 + dy + u * s + v * c)}`
  const bowl = `M${P(-0.7, -6.4)}C${P(-2.1, -7)} ${P(-2.25, -9.6)} ${P(-2.25, -14.9)}H`.replace('H', '') +
    `L${P(2.25, -14.9)}C${P(2.25, -9.6)} ${P(2.1, -7)} ${P(0.7, -6.4)}Z`
  const stem = `M${P(-0.45, -6.6)}L${P(0.45, -6.6)}L${P(0.45, -1.2)}L${P(2.4, -0.9)}Q${P(2.6, 0)} ${P(1.9, 0)}L${P(-1.9, 0)}Q${P(-2.6, 0)} ${P(-2.4, -0.9)}L${P(-0.45, -1.2)}Z`
  const fizz = `M${P(-2.05, -13.2)}L${P(2.05, -13.2)}`
  const bub = (u, v, r) => { const p = P(u, v).split(' '); return `M${r2(+p[0] - r)} ${p[1]}A${r} ${r} 0 1 0 ${r2(+p[0] + r)} ${p[1]}A${r} ${r} 0 1 0 ${r2(+p[0] - r)} ${p[1]}Z` }
  const bubbles = bub(-0.4, -8.6, 0.35) + bub(0.6, -10.4, 0.3) + bub(-0.5, -11.8, 0.28)
  const shine = `M${P(-1.5, -13)}L${P(-1.4, -9.6)}`
  return { bowl, stem, fizz, bubbles, shine }
}

export default function render() {
  const L = flute(6.6, 12), R = flute(17.4, -12)
  const Ls = flute(6.6, 12, 0.55), Rs = flute(17.4, -12, 0.55)
  const line = (d, stroke, w, cls, op) => ['path', { d, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', ...(op ? { 'stroke-opacity': op } : {}), class: cls }]
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9, cy: 7, r: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 12, x2: 20, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: Ls.bowl + Rs.bowl + Ls.stem + Rs.stem, fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: L.stem + R.stem, fill: url(1), class: 'wm-k' }],
    ['path', { d: L.bowl + R.bowl, fill: url(0), class: 'wm-k' }],
    line(L.fizz + R.fizz, col('edge'), 0.9, 'wm-k'),
    ['path', { d: L.bubbles + R.bubbles, fill: col('edge'), 'fill-opacity': 0.9, class: 'wm-k' }],
    line(L.shine + R.shine, col('shine'), 0.55, 'wm-shine', 0.7),
    ['path', { d: sparkle(12, 3.4, 1.9), fill: col('accent'), class: 'wm-s' }],
    ['circle', { cx: 8.6, cy: 3.6, r: 0.6, fill: col('c3'), class: 'wm-s' }],
    ['circle', { cx: 15.4, cy: 3.6, r: 0.6, fill: col('c3'), class: 'wm-s' }],
  ]
}
