// forge/hand/soft3d/cauldron.mjs: a soft3d witch's cauldron: a round pot-bellied charcoal iron pot with a thick rolled rim, ring handles, three stubby feet and a glowing green brew with round bubbles rising, replacing the generated drawing that read as a lumpy blob.
const N = 'cauldron'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const POT = v('c1', '#3A3F4C'), EDGE = v('c4', '#8C95A8'), BREW = v('c2', '#5EE07A'), GLOW = v('c3', '#C8FF8A')
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const url = n => `url(#${gid(n)})`
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const circ = (cx, cy, r) => oval(cx, cy, r, r)
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
const ground = (cx, cy, rx, ry) => [[1, 0.07], [0.8, 0.09], [0.58, 0.12]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// curvature light: lit upper left, shaded lower right
const GLOSS = ['radialGradient', { id: gid(0), cx: 0.3, cy: 0.24, r: 0.95 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.4)]]
// brew glow: bright centre fading to the pot's rim
const BREWG = ['radialGradient', { id: gid(1), cx: 0.42, cy: 0.4, r: 0.65 }, [stop(0, GLOW, 1), stop(0.55, BREW, 1), stop(1, BREW, 1)]]
// halo above the brew
const HALO = ['radialGradient', { id: gid(2), cx: 0.5, cy: 0.75, r: 0.5 }, [stop(0, BREW, 0.38), stop(1, BREW, 0)]]
const soft = (d, c, cls = 'wm-k') => [P(d, { fill: c }, cls), P(d, { fill: url(0) }, cls)]
const BELLY = 'M5.2 9.6C3.5 11 3.1 13.4 3.6 15.4C4.5 18.7 7.9 20.4 12 20.4C16.1 20.4 19.5 18.7 20.4 15.4C20.9 13.4 20.5 11 18.8 9.6Z'
const RIM = oval(12, 9.4, 8.4, 2.5)
const MOUTH = oval(12, 9.2, 6.6, 1.45)
const bubble = (cx, cy, r) => [
  P(circ(cx, cy, r), { fill: BREW }, 'wm-s'), P(circ(cx, cy, r), { fill: url(0) }, 'wm-s'),
  P(circ(cx - r * 0.35, cy - r * 0.35, r * 0.3), { fill: SN, 'fill-opacity': 0.85 }, 'wm-s'),
]
export default function render() {
  return [
    ['defs', {}, [GLOSS, BREWG, HALO]],
    ...ground(12, 21.4, 9.2, 1.3),
    // ring handles behind the belly
    ln(circ(3.7, 12.4, 1.35), POT, 1.1), ln('M2.6 11.6A1.35 1.35 0 0 1 4.4 11.2', EDGE, 0.5, 0.8, 'wm-shine'),
    ln(circ(20.3, 12.4, 1.35), POT, 1.1), ln('M19.2 11.6A1.35 1.35 0 0 1 21 11.2', EDGE, 0.5, 0.6, 'wm-shine'),
    // three stubby feet
    ...soft(rr(5.4, 17.6, 2.6, 3.4, 1.2), POT), ...soft(rr(16, 17.6, 2.6, 3.4, 1.2), POT), ...soft(rr(10.7, 18.8, 2.6, 2.8, 1.2), POT),
    // the pot-bellied body
    ...soft(BELLY, POT),
    ln('M4.3 13.2C4.4 15.2 5.4 16.8 7 17.8', SN, 0.7, 0.35, 'wm-shine'),
    ln('M6.8 19.2C8.3 19.9 10 20.2 12 20.2C14 20.2 15.7 19.9 17.2 19.2', SH, 0.6, 0.35),
    // glow halo rising out of the pot
    P(oval(12, 7.2, 7.4, 4.4), { fill: url(2) }, 'wm-k'),
    // thick rolled rim with a lit top edge
    tone(oval(12, 10.2, 8.4, 2.5), SH, 0.45),
    ...soft(RIM, POT),
    ln('M4 9.1C4.6 7.8 8 6.9 12 6.9C14.6 6.9 16.9 7.3 18.4 7.9', EDGE, 0.7, 0.95, 'wm-shine'),
    ln('M5.6 7.9C6.6 7.4 8 7.1 9.4 7', SN, 0.6, 0.8, 'wm-shine'),
    // the glowing brew inside the mouth
    P(MOUTH, { fill: url(1) }, 'wm-k'),
    ln('M5.6 9.5C6.6 10.3 9 10.65 12 10.65C15 10.65 17.4 10.3 18.4 9.5', SH, 0.45, 0.35),
    P(circ(9.4, 9.1, 0.55), { fill: GLOW }, 'wm-k'), P(circ(14.6, 9.4, 0.45), { fill: GLOW }, 'wm-k'),
    // bubbles rising above
    ...bubble(9.8, 5.4, 1.2), ...bubble(13.4, 3.4, 1.6), ...bubble(16, 6, 0.9),
  ]
}
