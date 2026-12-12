// forge/hand/soft3d/sailboat.mjs: a soft3d sailboat: a tall white mainsail and a red jib either side of a slim mast, a clear
// gap above a thick navy hull with a white stripe, riding on a wavy light-blue water band; replaces a mushy sail/hull blob.
const N = 'sailboat'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#F7F4EC'), c2: v('c2', '#1E5AA8'), c3: v('c3', '#E2453C'), c4: v('c4', '#8EC5E8'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = `url(#wg-soft3d-${N}-0)`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, fill, cls, o) => ['path', o == null ? { d, fill, class: cls } : { d, fill, 'fill-opacity': o, class: cls }]
const ln = (d, c, w, o, cls = 'wm-shine') => ['path', { d, stroke: c, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round', fill: 'none', class: cls }]
const MAIN = 'M12.9 2.6Q13.2 2.4 13.5 2.7C16.4 5.6 18.4 9 19.2 12.4Q19.3 13 18.7 13H12.9Z'
const MAIN_LOW = 'M12.9 3.3Q13.2 3.1 13.5 3.4C16.4 6.3 18.4 9.7 19.2 13.1Q19.3 13.7 18.7 13.7H12.9Z'
const JIB = 'M10.9 5.4C9.1 7.5 7.4 9.9 6.4 12.3Q6.2 13 6.9 13H10.9Z'
const JIB_LOW = 'M10.9 6.1C9.1 8.2 7.4 10.6 6.4 13Q6.2 13.7 6.9 13.7H10.9Z'
const HULL = 'M3.2 14.4H20.8Q21.6 14.4 21.2 15.1L19.3 18.1Q18.8 18.9 17.8 18.9H6.2Q5.2 18.9 4.7 18.1L2.8 15.1Q2.4 14.4 3.2 14.4Z'
const HULL_LOW = 'M3.2 15.2H20.8Q21.6 15.2 21.2 15.9L19.3 18.9Q18.8 19.7 17.8 19.7H6.2Q5.2 19.7 4.7 18.9L2.8 15.9Q2.4 15.2 3.2 15.2Z'
const WATER = 'M1.6 20.2Q3.3 18.8 5 20.2T8.4 20.2T11.8 20.2T15.2 20.2T18.6 20.2T22 20.2V21.2Q22 22.2 21 22.2H2.6Q1.6 22.2 1.6 21.2Z'
export default function render() {
  return [
    ['defs', {}, [['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [
      stop(0, C.shine, 0.36), stop(0.42, C.shine, 0), stop(0.6, C.shadow, 0), stop(1, C.shadow, 0.26)]]]],
    // mast
    ['path', { d: 'M12.15 2.4V14', stroke: C.c2, 'stroke-width': 1.1, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: 'M12.4 3V13.6', stroke: C.shadow, 'stroke-width': 0.45, 'stroke-opacity': 0.35, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    // sails
    P(MAIN_LOW, C.c1, 'wm-k'), P(MAIN_LOW, C.shadow, 'wm-k', 0.32),
    P(MAIN, C.c1, 'wm-k'), P(MAIN, g, 'wm-k'),
    ['path', { d: MAIN, stroke: C.shadow, 'stroke-width': 0.35, 'stroke-opacity': 0.14, fill: 'none', class: 'wm-k' }],
    ln('M13.9 4.4C15.6 6.3 16.9 8.4 17.6 10.6', C.shine, 0.6, 0.9),
    P(JIB_LOW, C.c3, 'wm-k'), P(JIB_LOW, C.shadow, 'wm-k', 0.4),
    P(JIB, C.c3, 'wm-k'), P(JIB, g, 'wm-k'),
    // hull
    P(HULL_LOW, C.c2, 'wm-k'), P(HULL_LOW, C.shadow, 'wm-k', 0.42),
    P(HULL, C.c2, 'wm-k'), P(HULL, g, 'wm-k'),
    ln('M4.6 16.3H19.4', C.c1, 0.9, 0.9, 'wm-k'),
    ln('M4 15.1H20', C.shine, 0.5, 0.5),
    // water
    P(WATER, C.c4, 'wm-a'), P(WATER, g, 'wm-a'),
    ln('M2.6 20Q3.4 19.5 4.2 19.8M9.4 20Q10.2 19.5 11 19.8M16.2 20Q17 19.5 17.8 19.8', C.shine, 0.5, 0.75, 'wm-a'),
  ]
}
