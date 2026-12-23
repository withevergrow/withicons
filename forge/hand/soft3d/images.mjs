// forge/hand/soft3d/images.mjs: two pale photo frames in the image family's look: an upright back photo peeking out at the top
// right and a front photo (sky window, sun, two green hills) tilted slightly, with real thickness. Replaces the muddy brown pair.
const N = 'images'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#E9EEF5'), c2: v('c2', '#5BB8E8'), c3: v('c3', '#4FB463'), c4: v('c4', '#FFC93C'), tint: v('tint', '#A9D8F2'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = i => `url(#wg-soft3d-${N}-${i})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-opacity': op, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const E = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)}a${rx} ${ry} 0 1 0 ${f(2 * rx)} 0a${rx} ${ry} 0 1 0 ${f(-2 * rx)} 0z`
// rotation about the front photo's centre, baked into the coordinates
const A = -6 * Math.PI / 180, OX = 10, OY = 14.2
const rot = (x, y) => [OX + (x - OX) * Math.cos(A) - (y - OY) * Math.sin(A), OY + (x - OX) * Math.sin(A) + (y - OY) * Math.cos(A)]
const pt = (x, y, dy = 0) => { const [a, b] = rot(x, y); return `${f(a)} ${f(b + dy)}` }
// a rounded rectangle, rotated (circular corner arcs stay valid under rotation)
const RR = (x0, y0, x1, y1, r, dy = 0, turn = true) => {
  const p = turn ? (x, y) => pt(x, y, dy) : (x, y) => `${f(x)} ${f(y + dy)}`
  const a = `A${r} ${r} 0 0 1 `
  return `M${p(x0 + r, y0)}L${p(x1 - r, y0)}${a}${p(x1, y0 + r)}L${p(x1, y1 - r)}${a}${p(x1 - r, y1)}L${p(x0 + r, y1)}${a}${p(x0, y1 - r)}L${p(x0, y0 + r)}${a}${p(x0 + r, y0)}Z`
}
const FRONT = dy => RR(1.8, 7.6, 18.2, 20.8, 2.2, dy)
const WIN = RR(3.6, 9.4, 16.4, 18.8, 1.1)
const HILLS = `M${pt(3.6, 17.4)}L${pt(7, 12.6)}Q${pt(7.55, 11.9)} ${pt(8.1, 12.6)}L${pt(11.4, 17.3)}L${pt(12.7, 15.5)}Q${pt(13.15, 14.9)} ${pt(13.6, 15.5)}L${pt(16.4, 18.8)}L${pt(4.7, 18.8)}Q${pt(3.6, 18.8)} ${pt(3.6, 17.7)}Z`
const SUN = rot(13.4, 11.9)

export default function render() {
  const back = dy => RR(6.2, 2.6, 22, 15.6, 2.2, dy, false)
  return [
    ['defs', {}, [
      ['radialGradient', { id: `wg-soft3d-${N}-0`, cx: 0.3, cy: 0.2, r: 0.95 }, [stop(0, C.shine, 0.5), stop(0.4, C.shine, 0.05), stop(0.7, C.shadow, 0), stop(1, C.shadow, 0.28)]],
      ['linearGradient', { id: `wg-soft3d-${N}-1`, x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, C.shine, 0.45), stop(0.6, C.shine, 0), stop(1, C.shine, 0.18)]],
    ]],
    P(E(11.5, 22, 9.6, 1.1), { fill: C.shadow, 'fill-opacity': 0.07 }, 'wm-shadow'),
    P(E(11.5, 22, 7, 0.8), { fill: C.shadow, 'fill-opacity': 0.1 }, 'wm-shadow'),
    // back photo: frame, a pale sky window and a hint of hill
    P(back(0.9), { fill: C.c1 }),
    P(back(0.9), { fill: C.shadow, 'fill-opacity': 0.4 }),
    P(back(0), { fill: C.c1 }),
    P(back(0), { fill: C.shadow, 'fill-opacity': 0.1 }),
    P(back(0), { fill: g(0) }),
    P(back(0), { fill: 'none', stroke: C.shadow, 'stroke-opacity': 0.18, 'stroke-width': 0.4 }),
    P('M9.1 4.1H19Q20.2 4.1 20.2 5.3V13.4H9.1Z', { fill: C.shadow, 'fill-opacity': 0.3 }),
    P('M9.1 4.4H19Q20.2 4.4 20.2 5.6V13.4H9.1Z', { fill: C.tint }),
    P('M9.1 4.4H19Q20.2 4.4 20.2 5.6V13.4H9.1Z', { fill: g(1) }),
    ln('M8 3.6H19.6', C.shine, 0.6, 0.5, 'wm-shine'),
    P(FRONT(1.3), { fill: C.shadow, 'fill-opacity': 0.18 }),
    // front photo, tilted
    P(FRONT(0.9), { fill: C.c1 }),
    P(FRONT(0.9), { fill: C.shadow, 'fill-opacity': 0.4 }),
    P(FRONT(0), { fill: C.c1 }),
    P(FRONT(0), { fill: g(0) }),
    P(FRONT(0), { fill: 'none', stroke: C.shadow, 'stroke-opacity': 0.18, 'stroke-width': 0.4 }),
    P(RR(3.6, 9.1, 16.4, 18.8, 1.1), { fill: C.shadow, 'fill-opacity': 0.3 }),
    P(WIN, { fill: C.c2 }, 'wm-a'),
    P(WIN, { fill: g(1) }, 'wm-a'),
    P(E(SUN[0], SUN[1], 1.5), { fill: C.c4 }, 'wm-a'),
    P(E(SUN[0], SUN[1], 1.5), { fill: g(0) }, 'wm-a'),
    P(HILLS, { fill: C.c3 }, 'wm-a'),
    P(HILLS, { fill: g(0) }, 'wm-a'),
    ln(`M${pt(3, 10.6)}Q${pt(3.2, 9.1)} ${pt(4.6, 8.9)}`, C.shine, 0.6, 0.55, 'wm-shine'),
  ]
}
