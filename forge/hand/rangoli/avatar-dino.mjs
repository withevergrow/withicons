// forge/hand/rangoli/avatar-dino.mjs — a cute side-view dino standing on two stubby legs: round head with eye, nostril
// and smile, a tapered tail lifted off the ground, and a row of kumkum-to-violet back spikes, replacing the generated
// lumpy orange cloud. Motion: whole body sways from the feet (origin 8.5 21.5); spikes wm-a, sparkle wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'avatar-dino'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const body = (dy = 0) => {
  const y = v => r2(v + dy)
  return `M1.6 ${y(13.6)}C4.4 ${y(15)} 6.2 ${y(10.6)} 10.2 ${y(10.6)}C11.6 ${y(10.6)} 12.6 ${y(10.2)} 12.9 ${y(9.2)}` +
    `L13.2 ${y(6.6)}C13.2 ${y(3.9)} 15.2 ${y(2.6)} 17.6 ${y(2.6)}C20.6 ${y(2.6)} 22.5 ${y(3.9)} 22.5 ${y(6)}` +
    `C22.5 ${y(7.8)} 21.1 ${y(8.6)} 19.6 ${y(8.6)}C18.4 ${y(8.6)} 17.7 ${y(9.2)} 17.7 ${y(10.6)}` +
    `L17.7 ${y(14)}C17.7 ${y(15.6)} 17.3 ${y(16.8)} 16.7 ${y(17.5)}V${y(20.5)}Q16.7 ${y(21.5)} 15.7 ${y(21.5)}H14.4Q13.4 ${y(21.5)} 13.4 ${y(20.5)}V${y(18.4)}` +
    `C12.2 ${y(18.7)} 11.1 ${y(18.7)} 9.9 ${y(18.4)}V${y(20.5)}Q9.9 ${y(21.5)} 8.9 ${y(21.5)}H7.6Q6.6 ${y(21.5)} 6.6 ${y(20.5)}V${y(17.4)}` +
    `C4.6 ${y(16.9)} 3 ${y(15.6)} 1.6 ${y(13.6)}Z`
}
// a rounded spike standing on (x, y), leaning along the outward normal (nx, ny)
const spike = (x, y, nx, ny, h, w) => {
  const tx = -ny, ty = nx
  const P = (a, b) => `${r2(x + a * tx + b * nx)} ${r2(y + a * ty + b * ny)}`
  return `M${P(-w, -0.6)}L${P(-w * 0.18, h - 0.3)}Q${P(0, h)} ${P(w * 0.18, h - 0.3)}L${P(w, -0.6)}Z`
}

export default function render() {
  const spikes = spike(5.2, 12.6, -0.45, -0.89, 1.9, 1.1) + spike(8, 11, -0.2, -0.98, 2.1, 1.2) +
    spike(11, 10.4, 0.15, -0.99, 2, 1.15) + spike(13.1, 7.6, -0.99, -0.1, 1.7, 1)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9, cy: 7, r: 17, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 8, x2: 14, y2: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: body(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: spikes, fill: url(1), class: 'wm-a' }],
    ['path', { d: body(), fill: url(0), class: 'wm-k' }],
    // belly plate
    ['path', { d: 'M17.1 12.4C17.1 15.2 15.6 17 13.4 17.5C14.9 15.9 15.5 14.2 15.4 12.1Z', fill: col('edge'), 'fill-opacity': 0.8, class: 'wm-k' }],
    // eye, nostril, smile, blush
    ['circle', { cx: 17.9, cy: 5.3, r: 1.15, fill: col('ink'), class: 'wm-k' }],
    ['circle', { cx: 18.3, cy: 4.9, r: 0.42, fill: col('shine'), class: 'wm-shine' }],
    ['circle', { cx: 21.3, cy: 4.6, r: 0.38, fill: col('ink'), class: 'wm-k' }],
    ['path', { d: 'M19.3 7.05Q20.5 7.6 21.6 6.8', fill: 'none', stroke: col('ink'), 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['ellipse', { cx: 16.4, cy: 7.3, rx: 0.8, ry: 0.5, fill: col('c3'), 'fill-opacity': 0.5, class: 'wm-deco' }],
    ['path', { d: 'M14.1 6.2C14.2 4.6 15.4 3.5 17 3.4M4.2 13.4C5.6 12.6 7 11.7 9.2 11.5', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(4.2, 5.2, 1.7), fill: col('accent'), class: 'wm-deco' }],
  ]
}
