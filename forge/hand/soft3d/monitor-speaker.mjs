// forge/hand/soft3d/monitor-speaker.mjs: a silver desktop monitor with dark glass on the left and, standing in front of its right
// side with a clear gap, a coral speaker cabinet with a tweeter and a big woofer cone. Replaces the overlapped jagged mass.
// Motion: the speaker is wm-s (it beats).
const N = 'monitor-speaker'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#C9CFD8'), c2: v('c2', '#9AA3B0'), c3: v('c3', '#5BB8E8'), ink: v('ink', '#262A36'), accent: v('accent', '#FF6A4D'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = i => `url(#wg-soft3d-${N}-${i})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-opacity': op, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const E = (cx, cy, rx, ry = rx) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`
const R = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const FRAME = R(1.2, 4, 14.8, 14.6, 2)
  const NECK = 'M6.7 14.2h2.6l.5 4.4h-3.6z'
  const SPK = R(16, 7, 22.8, 20.8, 1.8)
  return [
    ['defs', {}, [
      ['radialGradient', { id: `wg-soft3d-${N}-0`, cx: 0.32, cy: 0.22, r: 0.95 }, [stop(0, C.shine, 0.6), stop(0.4, C.shine, 0.06), stop(0.7, C.shadow, 0), stop(1, C.shadow, 0.28)]],
      ['radialGradient', { id: `wg-soft3d-${N}-1`, cx: 0.35, cy: 0.3, r: 0.8 }, [stop(0, C.shine, 0.35), stop(0.55, C.shine, 0), stop(1, C.shadow, 0.35)]],
    ]],
    P(E(12, 21.9, 10.2, 1), { fill: C.shadow, 'fill-opacity': 0.07 }, 'wm-shadow'),
    P(E(12, 21.9, 7.6, 0.75), { fill: C.shadow, 'fill-opacity': 0.1 }, 'wm-shadow'),
    // monitor: neck, foot, frame, glass
    P(NECK, { fill: C.c2 }),
    P(NECK, { fill: C.shadow, 'fill-opacity': 0.18 }),
    P(E(8, 19.4, 4.4, 1.1), { fill: C.c1 }),
    P(E(8, 19.4, 4.4, 1.1), { fill: g(0) }),
    P(FRAME, { fill: C.c1 }),
    P(FRAME, { fill: g(0) }),
    P(FRAME, { fill: 'none', stroke: C.shadow, 'stroke-opacity': 0.2, 'stroke-width': 0.4 }),
    P(R(2.7, 5.5, 13.3, 13.1, 0.9), { fill: C.ink }),
    P('M3.9 12L8.5 6.5h2.6L6.5 12z', { fill: C.c3, 'fill-opacity': 0.35 }, 'wm-shine'),
    ln('M3.2 4.8H12.8', C.shine, 0.6, 0.7, 'wm-shine'),
    // speaker: its own cabinet with thickness, standing clear of the monitor
    P(R(16.4, 7.6, 23.2, 21.4, 1.8), { fill: C.shadow, 'fill-opacity': 0.28 }, 'wm-s'),
    P(R(16, 7.8, 22.8, 21.6, 1.8), { fill: C.accent }, 'wm-s'),
    P(R(16, 7.8, 22.8, 21.6, 1.8), { fill: C.shadow, 'fill-opacity': 0.4 }, 'wm-s'),
    P(SPK, { fill: C.accent }, 'wm-s'),
    P(SPK, { fill: g(0) }, 'wm-s'),
    P(SPK, { fill: 'none', stroke: C.shadow, 'stroke-opacity': 0.3, 'stroke-width': 0.4 }, 'wm-s'),
    // tweeter
    P(E(19.4, 10.2, 1.5), { fill: C.c1 }, 'wm-s'),
    P(E(19.4, 10.2, 1), { fill: C.ink }, 'wm-s'),
    P(E(19.4, 10.2, 1), { fill: g(1) }, 'wm-s'),
    // woofer
    P(E(19.4, 16.4, 3), { fill: C.c1 }, 'wm-s'),
    P(E(19.4, 16.4, 2.45), { fill: C.ink }, 'wm-s'),
    P(E(19.4, 16.4, 2.45), { fill: g(1) }, 'wm-s'),
    P(E(19.4, 16.4, 1), { fill: C.c2 }, 'wm-s'),
    P(E(19.4, 16.4, 1), { fill: g(0) }, 'wm-s'),
    ln('M17.2 8.6Q17.2 8 17.9 7.9', C.shine, 0.55, 0.6, 'wm-shine'),
  ]
}
