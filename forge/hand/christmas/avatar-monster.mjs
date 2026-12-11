// forge/hand/christmas/avatar-monster.mjs — a friendly monster bust: a clean round pine head with a fuzzy hem, two gold
// horns, two big cream eyes (they blink), rosy cheeks and a wide grin with cream fangs; snow on the crown between the
// horns and a holly sprig, like the sibling avatars. Replaces a lumpy green cyclops blob.
import { C, num } from '../../styles/_christmas-core.mjs'

const N = 'avatar-monster'
const id = k => `wg-christmas-${N}-${k}`, url = k => `url(#${id(k)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (a, b) => `${num(a)} ${num(b)}`
const disc = (cx, cy, r) => `M${num(cx - r)} ${num(cy)}a${num(r)} ${num(r)} 0 1 0 ${num(2 * r)} 0a${num(r)} ${num(r)} 0 1 0 ${num(-2 * r)} 0z`
const poly = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L') + 'Z'
function snow(xa, xb, top, { up = 1.2, dn = 0.8, drips = [] } = {}) {
  const n = 28, U = [], L = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = xa + (xb - xa) * t, e = Math.pow(Math.sin(Math.PI * t), 0.45)
    let d = dn * e * (1 + 0.14 * Math.sin(x * 2.3))
    for (const [cx, w, l] of drips) { const u = (x - cx) / w; if (Math.abs(u) < 1) d = Math.max(d, (dn + l * Math.sqrt(1 - u * u)) * e) }
    U.push([x, top(x) - up * e * (1 + 0.08 * Math.sin(x * 1.5))]); L.push([x, top(x) + Math.min(d, 2)])
  }
  return [...U, ...L.reverse().slice(1, -1)]
}

// head: a round dome (centre 12,12.4, 8 wide, 7.4 tall above the centre) on straight sides, fuzzy scalloped hem
const HEAD = 'M4 20.6V12.4C4 7.9 7.6 5 12 5C16.4 5 20 7.9 20 12.4V20.6Q19 19.4 18 20.6Q17 19.4 16 20.6Q15 19.4 14 20.6Q13 19.4 12 20.6Q11 19.4 10 20.6Q9 19.4 8 20.6Q7 19.4 6 20.6Q5 19.4 4 20.6Z'
const HORNS = 'M6.1 8.2C4.6 7.2 3.7 5.3 3.9 2.6C5.1 3.9 6.6 4.6 8.6 5.9ZM17.9 8.2C19.4 7.2 20.3 5.3 20.1 2.6C18.9 3.9 17.4 4.6 15.4 5.9Z'
const MOUTH = 'M7.6 14.2Q12 15.4 16.4 14.2Q16 18.4 12 18.4Q8 18.4 7.6 14.2Z'
const FANGS = 'M8.9 14.62L9.55 16.1L10.2 14.84ZM13.8 14.84L14.45 16.1L15.1 14.62Z'
const domeTop = x => 12.4 - 7.4 * Math.sqrt(Math.max(0, 1 - ((x - 12) / 8) ** 2))

export default function render() {
  const cap = snow(8.7, 15.3, domeTop, { up: 1.25, dn: 0.75, drips: [[10.4, 0.5, 0.5]] })
  const leaf = 'M15.3 4.6q-1.2-1-2.4-.1q1.1 1 2.4 .1zM15.3 4.6q1.2-1 2.4-.1q-1.1 1-2.4 .1z'
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 4, y1: 3, x2: 14, y2: 22, gradientUnits: 'userSpaceOnUse' },
        [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]],
      ['linearGradient', { id: id(1), x1: 0, y1: 2.6, x2: 0, y2: 6.6, gradientUnits: 'userSpaceOnUse' }, [st(0.25, C.shine), st(1, C.tint)]],
    ]],
    ['path', { d: HORNS, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: HEAD, fill: C.c2, ...INK, 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: HEAD + HORNS, fill: url(0), class: 'wm-shine' }],
    // cheeks, mouth and fangs
    ['path', { d: 'M5.4 13.6a1.1 .7 0 1 0 2.2 0a1.1 .7 0 1 0 -2.2 0zM16.4 13.6a1.1 .7 0 1 0 2.2 0a1.1 .7 0 1 0 -2.2 0z', fill: C.c1, 'fill-opacity': 0.75, class: 'wm-k' }],
    ['path', { d: MOUTH, fill: C.ink, ...INK, class: 'wm-k' }],
    ['path', { d: 'M10.3 17.7Q12 16.6 13.7 17.7Q12.9 18.4 12 18.4Q11.1 18.4 10.3 17.7Z', fill: C.c1, class: 'wm-k' }],
    ['path', { d: FANGS, fill: C.c4, stroke: C.ink, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-k' }],
    // eyes (blink about 12,10.25)
    ['path', { d: disc(9, 10.25, 1.9) + disc(15, 10.25, 1.9), fill: C.c4, ...INK, class: 'wm-a' }],
    ['path', { d: disc(9.35, 10.5, 0.95) + disc(15.35, 10.5, 0.95), fill: C.ink, class: 'wm-a' }],
    ['path', { d: disc(9.7, 10.1, 0.32) + disc(15.7, 10.1, 0.32), fill: C.shine, class: 'wm-a' }],
    // snow on the crown between the horns, holly on the snow
    ['path', { d: poly(cap.map(([x, y]) => [x, y + 0.36])), fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-deco' }],
    ['path', { d: poly(cap), fill: url(1), stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: leaf, fill: C.c2, stroke: C.ink, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: disc(14.8, 4.4, 0.5) + disc(15.8, 4.4, 0.5) + disc(15.3, 3.75, 0.5), fill: C.c1, stroke: C.ink, 'stroke-width': 0.28, class: 'wm-deco' }],
  ]
}
