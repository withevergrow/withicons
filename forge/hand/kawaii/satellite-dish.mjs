// forge/hand/kawaii/satellite-dish.mjs: a sky-blue satellite dish on an orange stand catching a signal wave.
const C2 = 'var(--with-kawaii-fill-2, #FF8A2B)'
const C5 = 'var(--with-kawaii-fill-5, #5AB4FF)'
const C5_2 = 'var(--with-kawaii-fill-5, #8FD3FF)'
const C3 = 'var(--with-kawaii-fill-3, #FFB92E)'

export default function render() {
  return [
    ['path', { d: 'M6.8 21.6c-.47-.05-.71-.26-.53-.75l1.15-3.15c.25 .19 .49 .41 .75 .58l.82 .52 .88 .46c.96 .5 2.18 .85 3.26 .92l1.02 .06c.14 .43 .56 1.36-.24 1.36h-7.11z', fill: C2, 'fill-opacity': 0.75, stroke: 'none' }],
    ['path', { d: 'M4.5 8.61l.73 1.07 .89 1.14 1.01 1.18 1.13 1.19 1.19 1.17 1.25 1.11 1.25 1.03 1.22 .92 1.18 .79 1.08 .63 .91 .43c.51 .24 1.1 .37 1.67 .37-6.4 2.08-12.72-1.58-14.39-8.05-.47-1.8-.48-3.63-.22-5.46 .14 .53 .29 1.08 .57 1.57l.53 .91z', fill: C5, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M3.62 5.22A10.3 2.6 43.4 1 1 18.58 19.38A10.3 2.6 43.4 1 1 3.62 5.22Z', fill: C5_2, 'fill-opacity': 0.36, stroke: 'none' }],
    ['path', { d: 'M14.3 7.6A1.7 1.7 0 1 1 17.7 7.6A1.7 1.7 0 1 1 14.3 7.6Z', fill: C3, 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: 'M14.16 20.28c.09 .27 .42 .97 .12 1.19-.08 .06-.17 .11-.27 .11h-7.21c-.34 .02-.73-.16-.58-.57l1.19-3.29M3.4 6.13c-.22 1.57-.26 3.12 .04 4.68 .94 4.95 4.95 9.02 10.07 9.4 1.53 .12 3.02-.11 4.48-.57M3.62 5.22A10.3 2.6 43.4 1 1 18.58 19.38A10.3 2.6 43.4 1 1 3.62 5.22Z', 'stroke-width': 1.55, class: 'wm-k' }],
    ['path', { d: 'M11.6 12l3.18-3.18', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M14.3 7.6A1.7 1.7 0 1 1 17.7 7.6A1.7 1.7 0 1 1 14.3 7.6Z', 'stroke-width': 1.25, class: 'wm-k' }],
    ['path', { d: 'M17 2.6C19.6 2.9 21.3 4.6 21.6 7.2', 'stroke-width': 1.55, class: 'wm-s' }],
  ]
}
