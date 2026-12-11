// forge/hand/chrome/keyboard-off.mjs — the house chrome keyboard (a wide deck with a row of four and a staggered row of
// three square key windows over a long gunmetal space bar), whole and uncut, with a separate polished hot-pink rod
// lying across it corner to corner in front, ringed by a dark rim and casting a soft shadow, as in bluetooth-off.
// The generated drawing lost the keycaps behind a dark strike and a muddy fill. Paint from _chrome-core.mjs.
import { col, K } from '../../styles/_chrome-core.mjs'
import keyboard from './keyboard.mjs'

const r2 = v => Math.round(v * 100) / 100
const fx = v => r2((v - 12) * K.SCALE + 12 + K.TX)
const fy = v => r2((v - 12) * K.SCALE + 12 + K.TY)
const W = w => r2(w * K.SCALE)
// one gradient added to the emitted defs (ids continue the generator's wg-chrome-<icon>-<n> run)
function grad(out, name, [x1, y1, x2, y2], stops) {
  const kids = out[0][2]
  const id = `wg-chrome-${name}-${kids.length}`
  kids.push(['linearGradient', { id, x1: fx(x1), y1: fy(y1), x2: fx(x2), y2: fy(y2), gradientUnits: 'userSpaceOnUse' },
    stops.map(([o, r]) => ['stop', { offset: o, 'stop-color': col(r) }])])
  return `url(#${id})`
}
// the slash: a polished rod in the style's accent, in front of the whole keyboard with a soft cast shadow; a light
// rim round it keeps it clear of the keys behind (the halo gap)
function rod(out, name, x1, y1, x2, y2) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = uy, ny = -ux
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const g = grad(out, name, [mx + nx * 1.05, my + ny * 1.05, mx - nx * 1.05, my - ny * 1.05],
    [[0, 'shine'], [0.3, 'accent'], [0.72, 'accent'], [1, 'c3']])
  const seg = (ax, ay, bx, by) => `M${fx(ax)} ${fy(ay)}L${fx(bx)} ${fy(by)}`
  const d = seg(x1, y1, x2, y2)
  const k = { fill: 'none', 'stroke-linecap': 'round', class: 'wm-s' }
  out.push(['path', { ...k, d: seg(x1 + 0.45, y1 + 0.65, x2 + 0.45, y2 + 0.65), stroke: col('shadow'), 'stroke-opacity': 0.25, 'stroke-width': W(3.4) }])
  out.push(['path', { ...k, d, stroke: col('edge'), 'stroke-width': W(4.3) }])
  out.push(['path', { ...k, d, stroke: col('shadow'), 'stroke-width': W(3.1) }])
  out.push(['path', { ...k, d, stroke: g, 'stroke-width': W(2.1) }])
  const s = 0.42, a = 0.18 * L, b = 0.45 * L
  out.push(['path', { ...k, d: seg(x1 + ux * a + nx * s, y1 + uy * a + ny * s, x1 + ux * b + nx * s, y1 + uy * b + ny * s), stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': W(0.55) }])
}

export default function render(icon) {
  const name = (icon && icon.name) || 'keyboard-off'
  const out = keyboard({ name })
  const gi = out.findIndex(n => n[0] === 'path' && n[1].class === 'wm-shine' && /Q/.test(n[1].d))
  const glint = gi >= 0 ? out.splice(gi, 1) : []
  rod(out, name, 3, 3, 21, 21)
  return [...out, ...glint]
}
