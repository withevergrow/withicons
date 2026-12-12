// forge/hand/duo/peacock-feather.mjs: a peacock feather tilted 40 degrees: a tinted teardrop plume with a bold concentric eye (accent ring + solid heart pupil), the quill running up into it and a ragged barb skirt where the plume tapers into the quill.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
// drawn upright and baked through a 40 degree rotation about (12,12.5)
const A = 40 * Math.PI / 180, C = Math.cos(A), S = Math.sin(A)
const r2 = v => Math.round(v * 100) / 100
const rp = ([x, y]) => { const dx = x - 12, dy = y - 12.5; return `${r2(12 + dx * C - dy * S)} ${r2(12.5 + dx * S + dy * C)}` }
const path = segs => segs.map(([c, ...p]) => c + (p.length ? ' ' + p.map(rp).join(' ') : '')).join(' ')
const PLUME = path([['M', [12, 19]], ['C', [10.75, 17.25], [9.5, 16], [8.5, 15.75]], ['C', [9, 15], [9.25, 14.5], [9.25, 14]], ['C', [7.5, 12.5], [6.75, 10.5], [6.75, 8.25]], ['C', [6.75, 4.75], [9, 2], [12, 2]], ['C', [15, 2], [17.25, 4.75], [17.25, 8.25]], ['C', [17.25, 10.5], [16.5, 12.5], [14.75, 14]], ['C', [14.75, 14.5], [15, 15], [15.5, 15.75]], ['C', [14.5, 16], [13.25, 17.25], [12, 19]], ['Z']])
const EYE = path([['M', [12, 4.5]], ['C', [13.75, 4.5], [15, 6], [15, 7.75]], ['C', [15, 9.75], [13.5, 11.25], [12, 11.75]], ['C', [10.5, 11.25], [9, 9.75], [9, 7.75]], ['C', [9, 6], [10.25, 4.5], [12, 4.5]], ['Z']])
const PUPIL = path([['M', [12, 10]], ['C', [11, 9.5], [10.5, 8.75], [10.5, 7.75]], ['C', [10.5, 6.75], [11.25, 6.25], [12, 6.75]], ['C', [12.75, 6.25], [13.5, 6.75], [13.5, 7.75]], ['C', [13.5, 8.75], [13, 9.5], [12, 10]], ['Z']])
export default function render() {
  return [
    ['path', { d: PLUME, ...TONE, class: 'wm-k' }],
    ['path', { d: EYE, stroke: ACC, class: 'wm-a' }],
    ['path', { d: PLUME, class: 'wm-k' }],
    ['path', { d: PUPIL, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
    ['path', { d: path([['M', [12, 12.5]], ['L', [12, 23]]]), class: 'wm-k' }],
  ]
}
