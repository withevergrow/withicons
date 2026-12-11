// forge/hand/sticker/cable.mjs — a die-cut cable: one bold S-curved candy cord between a big USB plug (top left, sky body, paper tip) and a big wall plug (bottom right, peach body, ink prongs); replaces the generated drawing, a thin yellow squiggle between two tiny connectors that could be a worm.
import { sparkleD, heartD, starD } from '../../styles/_sticker-path.mjs'
import { VAR, EDGE, INK, SHINE, SHADOW } from '../../styles/_sticker-tune.mjs'

const f = v => +(+v).toFixed(2)
// move and scale an absolute path (M L C Q A Z) about (cx, cy)
function tf(d, dx = 0, dy = 0, s = 1, cx = 12, cy = 12) {
  const X = v => f(cx + (v - cx) * s + dx), Y = v => f(cy + (v - cy) * s + dy)
  return d.replace(/([MLCQAZ])([^MLCQAZ]*)/g, (_, c, a) => {
    const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
    const o = []
    if (c === 'A') for (let i = 0; i < n.length; i += 7) o.push(f(n[i] * s), f(n[i + 1] * s), n[i + 2], n[i + 3], n[i + 4], X(n[i + 5]), Y(n[i + 6]))
    else for (let i = 0; i < n.length; i += 2) o.push(X(n[i]), Y(n[i + 1]))
    return c + o.join(' ')
  })
}
const circ = (cx, cy, r) => {
  const R = f(r), P = (x, y) => `${f(x)} ${f(y)}`
  return `M${P(cx - r, cy)}A${R} ${R} 0 0 1 ${P(cx, cy - r)}A${R} ${R} 0 0 1 ${P(cx + r, cy)}A${R} ${R} 0 0 1 ${P(cx, cy + r)}A${R} ${R} 0 0 1 ${P(cx - r, cy)}Z`
}
// the die-cut: soft offset shadow, the currentColor hairline, the paper. `shut` is filled, `open` are [d, extra width] strokes
function paper(shut, open = []) {
  const out = []
  const layer = (dx, dy, paint, w, attrs) => {
    if (shut) out.push(['path', { d: tf(shut, dx, dy), fill: paint, stroke: paint, 'stroke-width': w, ...attrs }])
    for (const [d, x] of open) out.push(['path', { d: tf(d, dx, dy), stroke: paint, 'stroke-width': f(w + x), ...attrs }])
  }
  layer(0.55, 0.8, SHADOW, 4.4, { opacity: 0.22, class: 'wm-shadow' })
  layer(0, 0, 'currentColor', 5.04, { opacity: 0.3 })
  layer(0, 0, EDGE, 4.4, {})
  return out
}
// a candy tube: ink outline under a colour core
const tube = (d, fill, core = 2, attrs = {}) => [
  ['path', { d, stroke: INK, 'stroke-width': f(core + 1.1), ...attrs }],
  ['path', { d, stroke: fill, 'stroke-width': core, ...attrs }],
]
const W = 1.5

const CORD = VAR('grape')
const USB = VAR('sky')
const PLUG = VAR('peach')

const CORD_D = 'M7.3 13Q7.3 18.6 10.2 18.2Q12.3 17.9 12.2 12Q12.1 6.2 14.2 5.8Q16.9 5.4 16.8 10.6'
const USB_TIP = 'M5.2 3.2L9.4 3.2L9.4 7L5.2 7Z'
const USB_BODY = 'M5.2 6.6L9.4 6.6Q10.3 6.6 10.3 7.5L10.3 12.1Q10.3 13.4 9 13.4L5.6 13.4Q4.3 13.4 4.3 12.1L4.3 7.5Q4.3 6.6 5.2 6.6Z'
const PLUG_BODY = 'M14.8 10.4L18.8 10.4Q19.8 10.4 19.8 11.4L19.8 14.4Q19.8 16.6 17.6 16.6L16 16.6Q13.8 16.6 13.8 14.4L13.8 11.4Q13.8 10.4 14.8 10.4Z'
const PRONGS = 'M15.6 16.8L15.6 19.6M18 16.8L18 19.6'

export default function render() {
  return [
    ...paper(USB_TIP + USB_BODY + PLUG_BODY, [[CORD_D, 2.4], [PRONGS, 1.3]]),
    ...tube(CORD_D, CORD, 2.4),
    ['path', { d: 'M12.95 10.6Q12.9 7.6 13.7 6.6', stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.85, class: 'wm-shine' }],
    // USB plug
    ['path', { d: USB_TIP, fill: EDGE, stroke: INK, 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: 'M6.4 4.6L6.9 4.6M7.7 4.6L8.2 4.6', stroke: INK, 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: USB_BODY, fill: USB, stroke: INK, 'stroke-width': W, class: 'wm-a' }],
    ['path', { d: 'M5.6 11.6L5.6 8.4', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-a' }],
    // wall plug
    ['path', { d: PRONGS, stroke: INK, 'stroke-width': 1.7, class: 'wm-a' }],
    ['path', { d: PLUG_BODY, fill: PLUG, stroke: INK, 'stroke-width': W, class: 'wm-a' }],
    ['path', { d: 'M15.1 14.4L15.1 12', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-a' }],
    ['path', { d: sparkleD(21.6, 2.6, 1.4), fill: VAR('lemon'), class: 'wm-deco' }],
    ['path', { d: heartD(2.6, 20.6, 1), fill: VAR('bubblegum'), class: 'wm-deco' }],
  ]
}
