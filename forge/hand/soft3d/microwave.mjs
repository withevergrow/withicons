// forge/hand/soft3d/microwave.mjs: a front-on soft 3D microwave: a rounded cool-white box with little feet, a large dark glass door with a handle on the left and a control panel on the right (green display and round buttons).
const N = 'microwave'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: lit at the upper left, shaded toward the lower right
const GLOSS = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.24, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// shift absolute path data (M L H V C Q A Z)
const mv = (d, dx, dy) => d.replace(/([MLCQAHVZ])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// soft contact shadow on the floor
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall dropped below, then the face with the curvature light
const body = (d, c, { dy = 0.8, cls = 'wm-k', g = G } = {}) => [
  ...(dy ? [P(mv(d, 0, dy), { fill: c }, cls), tone(mv(d, 0, dy), SH, 0.34, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: g }, cls),
]
const BODY = v('c1', '#E6EEF6'), GLASS = v('c2', '#2B2F3A'), DISPLAY = v('c3', '#6FD08C'), EDGE = v('c4', '#9FB0C4')
const BOX = 'M4.5 4.6H19.5A2.5 2.5 0 0 1 22 7.1V16.9A2.5 2.5 0 0 1 19.5 19.4H4.5A2.5 2.5 0 0 1 2 16.9V7.1A2.5 2.5 0 0 1 4.5 4.6Z'
export default function render() {
  const btn = (cx, cy) => [
    P(oval(cx, cy + 0.35, 0.95, 0.95), { fill: GLASS }, 'wm-a'),
    P(oval(cx, cy, 0.95, 0.95), { fill: EDGE }, 'wm-a'), P(oval(cx, cy, 0.95, 0.95), { fill: G }, 'wm-a'),
  ]
  return [
    ['defs', {}, [['radialGradient', { id: gid(0), cx: 0.3, cy: 0.2, r: 1 }, [stop(0, SN, 0.6), stop(0.4, SN, 0.06), stop(0.72, SH, 0), stop(1, SH, 0.26)]],
      ['linearGradient', { id: gid(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.2), stop(0.5, SN, 0.02), stop(1, SH, 0.3)]]]],
    ...ground(12, 21.4, 10, 1.1),
    // feet
    P('M4.6 19H7V20.4H5.2A0.6 0.6 0 0 1 4.6 19.8ZM17 19H19.4V19.8A0.6 0.6 0 0 1 18.8 20.4H17Z', { fill: EDGE }),
    // body with its lower wall and edge
    P(mv(BOX, 0, 0.8), { fill: BODY }), tone(mv(BOX, 0, 0.8), SH, 0.3),
    P(BOX, { fill: BODY }), P(BOX, { fill: G }),
    P(BOX, { fill: 'none', stroke: EDGE, 'stroke-width': 0.8, 'stroke-linejoin': 'round' }),
    // the door: dark glass in a slightly recessed frame
    tone(rr(3.6, 6.2, 11.6, 11.6, 1.4), SH, 0.22),
    P(rr(3.8, 6.4, 11.2, 11.2, 1.3), { fill: GLASS }, 'wm-a'),
    P(rr(3.8, 6.4, 11.2, 11.2, 1.3), { fill: `url(#${gid(1)})` }, 'wm-a'),
    P('M5.4 15.4L10.4 8H12.6L7.6 15.4Z', { fill: SN, 'fill-opacity': 0.18 }, 'wm-shine'),
    // handle on the door's right edge
    ln('M13.6 8.6V15.4', EDGE, 1.4),
    ln('M13.3 8.9V12', SN, 0.4, 0.75, 'wm-shine'),
    // control panel: display and buttons
    P(rr(16.3, 6.6, 3.9, 1.9, 0.5), { fill: GLASS }, 'wm-a'),
    P(rr(16.75, 7.05, 3, 1, 0.3), { fill: DISPLAY }, 'wm-a'),
    ...btn(17.3, 10.6), ...btn(19.3, 10.6), ...btn(17.3, 13.2), ...btn(19.3, 13.2),
    ln('M16.6 16H19.9', GLASS, 0.9, 0.7),
    // lit top-left edge
    ln('M4.6 5.5H19.2', SN, 0.6, 0.85, 'wm-shine'),
  ]
}
