// forge/hand/soft3d/image-sparkles.mjs: the clean framed landscape photo with a gold four-point sparkle (and a small twin) floating at its lower right corner: a picture made with AI. Replaces the brown blob with a red smear.
const N = 'image-sparkles'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#E9EEF5'), c2: v('c2', '#5BB8E8'), c3: v('c3', '#4FB463'), c4: v('c4', '#FFC93C'), accent: v('accent', '#FFB21E'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = i => `url(#wg-soft3d-${N}-${i})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-opacity': op, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const E = (cx, cy, rx, ry = rx) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`
const R = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const FRAME = dy => R(2.2, 4 + dy, 21.8, 18.8 + dy, 2.2)
const WIN = R(4, 5.8, 20, 17, 1.2)
// a big hill at the left and a lower one to its right, both standing on the window's bottom edge
const HILLS = 'M4 15.4L8.1 9.6Q8.7 8.8 9.3 9.6L13.4 15.4L14.9 13.3Q15.4 12.6 15.9 13.3L20 17H5.2A1.2 1.2 0 0 1 4 15.8Z'
const defs = () => ['defs', {}, [
  ['radialGradient', { id: `wg-soft3d-${N}-0`, cx: 0.3, cy: 0.2, r: 0.95 }, [stop(0, C.shine, 0.5), stop(0.4, C.shine, 0.05), stop(0.7, C.shadow, 0), stop(1, C.shadow, 0.28)]],
  ['linearGradient', { id: `wg-soft3d-${N}-1`, x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, C.shine, 0.45), stop(0.6, C.shine, 0), stop(1, C.shine, 0.18)]],
]]
// the shared photo: a pale frame with real thickness, a sunken sky window, a sun and two green hills
const photo = () => [
  P(E(12, 21.8, 9.8, 1.1), { fill: C.shadow, 'fill-opacity': 0.07 }, 'wm-shadow'),
  P(E(12, 21.8, 7.4, 0.8), { fill: C.shadow, 'fill-opacity': 0.1 }, 'wm-shadow'),
  P(FRAME(0.9), { fill: C.c1 }),
  P(FRAME(0.9), { fill: C.shadow, 'fill-opacity': 0.4 }),
  P(FRAME(0), { fill: C.c1 }),
  P(FRAME(0), { fill: g(0) }),
  P(FRAME(0), { fill: 'none', stroke: C.shadow, 'stroke-opacity': 0.18, 'stroke-width': 0.4 }),
  P(R(4, 5.5, 20, 17, 1.2), { fill: C.shadow, 'fill-opacity': 0.3 }),
  P(WIN, { fill: C.c2 }, 'wm-a'),
  P(WIN, { fill: g(1) }, 'wm-a'),
  P(E(SUN[0], SUN[1], 1.7), { fill: C.c4 }, 'wm-a'),
  P(E(SUN[0], SUN[1], 1.7), { fill: g(0) }, 'wm-a'),
  P(HILLS, { fill: C.c3 }, 'wm-a'),
  P(HILLS, { fill: g(0) }, 'wm-a'),
  P('M13.4 15.4L14.9 13.3Q15.4 12.6 15.9 13.3L20 17H16.2Z', { fill: C.shadow, 'fill-opacity': 0.16 }, 'wm-a'),
  ln('M8.4 10L5.2 14.6', C.shine, 0.5, 0.4, 'wm-shine'),
  ln('M3.4 6.2C3.7 5.2 4.4 4.7 5.4 4.7', C.shine, 0.6, 0.55, 'wm-shine'),
]
// a round badge floating in front of the lower right corner: soft shadow, a frame-coloured ring, a lit disc
const BX = 17.6, BY = 17.4, BR = 4.4
const disc = () => [
  P(E(BX + 0.35, BY + 0.75, BR + 0.7), { fill: C.shadow, 'fill-opacity': 0.24 }, 'wm-s'),
  P(E(BX, BY, BR + 0.7), { fill: C.c1 }, 'wm-s'),
  P(E(BX, BY, BR), { fill: C.accent }, 'wm-s'),
  P(E(BX, BY, BR), { fill: g(0) }, 'wm-s'),
  ln(`M${BX - 3.1} ${BY - 1.6}A3.5 3.5 0 0 1 ${BX - 0.8} ${BY - 3.3}`, C.shine, 0.6, 0.6, 'wm-shine'),
]
const SUN = [16.2,9.4]
// a four-point sparkle: long tips on the axes, pinched waist (dx, dy offset it for the shadow)
const STAR = (x, y, r, w, dx = 0, dy = 0) => { x += dx; y += dy; const k = w * 0.35; return `M${x} ${y - r}Q${x + k} ${y - k} ${x + r} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r} ${y}Q${x - k} ${y - k} ${x} ${y - r}Z` }

export default function render() {
  return [defs(), ...photo(),
    P(STAR(17.6, 17.2, 5.4, 1.35, 0.5, 0.75), { fill: C.shadow, 'fill-opacity': 0.26 }, 'wm-s'),
    P(STAR(17.6, 17.2, 5.4, 1.35), { fill: 'none', stroke: C.c1, 'stroke-width': 1.3, 'stroke-linejoin': 'round' }, 'wm-s'),
    P(STAR(17.6, 17.2, 5.4, 1.35), { fill: C.accent }, 'wm-s'),
    P(STAR(17.6, 17.2, 5.4, 1.35), { fill: g(0) }, 'wm-s'),
    ln('M16.9 14.1L16.5 15.8', C.shine, 0.55, 0.7, 'wm-shine'),
    P(STAR(21.3, 11.7, 2.1, 0.55), { fill: 'none', stroke: C.c1, 'stroke-width': 0.9, 'stroke-linejoin': 'round' }, 'wm-deco'),
    P(STAR(21.3, 11.7, 2.1, 0.55), { fill: C.accent }, 'wm-deco'),
    P(STAR(21.3, 11.7, 2.1, 0.55), { fill: g(0) }, 'wm-deco'),
  ]
}
