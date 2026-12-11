// forge/hand/christmas/bluetooth-off.mjs — the bluetooth rune in pine, cut cleanly by one crimson slash: the slash runs
// along the rune's lower diagonal (so the two never tangle) and leaves a clear gap where it crosses the spine and the
// upper arm, like bell-off and wifi-off. Replaces a tangled red cluster.
import { C, num } from '../../styles/_christmas-core.mjs'
import { setD } from '../../kernel/geom.mjs'
import { unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'

const N = 'bluetooth-off'
const id = k => `wg-christmas-${N}-${k}`, url = k => `url(#${id(k)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (a, b) => `${num(a)} ${num(b)}`
const sparkle = (x, y, r) => { const q = r * 0.22; return `M${P(x, y - r)}Q${P(x + q, y - q)} ${P(x + r, y)}Q${P(x + q, y + q)} ${P(x, y + r)}Q${P(x - q, y + q)} ${P(x - r, y)}Q${P(x - q, y - q)} ${P(x, y - r)}z` }
function capsule(x1, y1, x2, y2, h) {
  const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L * h, ny = (x2 - x1) / L * h
  return `M${P(x1 + nx, y1 + ny)}L${P(x2 + nx, y2 + ny)}A${num(h)} ${num(h)} 0 0 0 ${P(x2 - nx, y2 - ny)}L${P(x1 - nx, y1 - ny)}A${num(h)} ${num(h)} 0 0 0 ${P(x1 + nx, y1 + ny)}Z`
}

// the rune: spine x=12 from 2.5 to 21.5, arms to (16.75,7.25) and (16.75,16.75); its lower diagonal lies on
// the slash, so the slash stands in for it
const SEGS = [[[12, 21.5], [16.75, 16.75]], [[12, 21.5], [12, 2.5]], [[12, 2.5], [16.75, 7.25]], [[16.75, 7.25], [6.8, 17.2]]]
const SL = [3.6, 3.6, 20.4, 20.4], HW = 1.2, GAP = 0.85, W = 2.1

export default function render() {
  const rune = unionSets(SEGS.map(s => roundStrokeSet(s, W)))
  const band = roundStrokeSet([[SL[0], SL[1]], [SL[2], SL[3]]], 2 * (HW + GAP))
  const R = setD(differenceSets(rune, band), 0.02)
  const S = capsule(...SL, HW)
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 3, y1: 3, x2: 13, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]],
    ]],
    ['path', { d: R, fill: C.c2, ...INK, class: 'wm-k' }],
    ['path', { d: R, fill: url(0), class: 'wm-shine' }],
    ['path', { d: S, fill: C.c1, ...INK, class: 'wm-s' }],
    ['path', { d: S, fill: url(0), class: 'wm-s' }],
    ['path', { d: sparkle(19.6, 4.2, 1.55), fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ]
}
