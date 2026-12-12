// forge/hand/blueprint/roller-coaster.mjs — the drafted coaster: one track that leaves a high crest, plunges and runs
// through a full loop, carried on a braced lattice tower and posts, with a small car waiting on the crest (the generated drawing was a
// wavy rail on four legs with an unreadable cart).
const ACCENT = 'var(--with-accent, currentColor)'
const con = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': 0.5, class: 'wm-deco' }
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const dim = (a, b) => [
  ['path', { d: `M${a} 23H${b}M${a} 21.7V23.3M${b} 21.7V23.3`, ...con }],
  ['path', { d: `M${a - 0.65} 23.65L${a + 0.65} 22.35M${b - 0.65} 23.65L${b + 0.65} 22.35`, ...tick }],
]

export default function render() {
  return [
    ...dim(1.5, 22.5),
    // track: high crest, steep drop, full loop, run-out
    ['path', { d: 'M1.5 7.5H3.5C7 7.5 7.5 18 11 18H22.5', class: 'wm-k' }],
    ['circle', { cx: 16.25, cy: 13.5, r: 4.5, class: 'wm-k' }],
    // lattice tower under the crest, posts under the run
    ['path', { d: 'M2.25 8.1V21M5.25 8.55V21M2.25 11L5.25 14L2.25 17L5.25 20M8 14.65V21M13 18V21M19.5 18V21', 'stroke-width': 0.9, class: 'wm-k' }],
    // car on the crest
    ['path', { d: 'M1.75 5.75V4H3.5L4 2.75H5.75V5.75Z', class: 'wm-s' }],
  ]
}
