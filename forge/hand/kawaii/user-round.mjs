// forge/hand/kawaii/user-round.mjs: a friendly person bust: round smiling head over soft lilac shoulders.
const C6 = 'var(--with-kawaii-fill-6, #A98BFF)'
const C2 = 'var(--with-kawaii-fill-2, #FFC49B)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, currentColor)'

export default function render() {
  return [
    ['path', { d: 'M3.4 21.4C3.5 17.2 7 14.8 12 14.8C17 14.8 20.5 17.2 20.6 21.4Z', fill: C6, 'fill-opacity': 0.58, stroke: 'none' }],
    ['path', { d: 'M6.6 8.2A5.4 5.4 0 1 1 17.4 8.2A5.4 5.4 0 1 1 6.6 8.2Z', fill: C2, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M8.6 7.4Q9.2 5.6 10.9 4.9M6 19.2Q6.8 17.8 8.2 17.2', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M3.4 21.4C3.5 17.2 7 14.8 12 14.8C17 14.8 20.5 17.2 20.6 21.4ZM6.6 8.2A5.4 5.4 0 1 1 17.4 8.2A5.4 5.4 0 1 1 6.6 8.2Z', 'stroke-width': 1.65, class: 'wm-k' }],
    ['path', { d: 'M7.3 9.85A.95 .58 0 1 1 9.2 9.85A.95 .58 0 1 1 7.3 9.85ZM14.8 9.85A.95 .58 0 1 1 16.7 9.85A.95 .58 0 1 1 14.8 9.85Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M8.8 8.8A.9 .9 0 1 1 10.6 8.8A.9 .9 0 1 1 8.8 8.8ZM13.4 8.8A.9 .9 0 1 1 15.2 8.8A.9 .9 0 1 1 13.4 8.8Z', fill: FACE, stroke: 'none' }],
    ['path', { d: 'M11.38 9.65Q12 10.5 12.62 9.65', stroke: FACE, 'stroke-width': 0.62 }],
    ['path', { d: 'M9.14 8.51A.31 .31 0 1 1 9.76 8.51A.31 .31 0 1 1 9.14 8.51ZM13.74 8.51A.31 .31 0 1 1 14.36 8.51A.31 .31 0 1 1 13.74 8.51Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
