// forge/hand/kawaii/spider.mjs: a plump violet spider on its thread, eight curved legs and a smiling face.
const C6 = 'var(--with-kawaii-fill-6, #A98BFF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, currentColor)'

export default function render() {
  return [
    ['path', { d: 'M12 7.6C15.9 7.6 18.4 10.4 18.4 14C18.4 17.7 15.8 20.4 12 20.4C8.2 20.4 5.6 17.7 5.6 14C5.6 10.4 8.1 7.6 12 7.6Z', fill: C6, 'fill-opacity': 0.58, stroke: 'none' }],
    ['path', { d: 'M11.78 9.4Q12 9.2 12.22 9.4L13.08 10.2Q13.3 10.4 13.08 10.6L12.22 11.4Q12 11.6 11.78 11.4L10.92 10.6Q10.7 10.4 10.92 10.2Z', fill: SHINE, 'fill-opacity': 0.75, stroke: 'none' }],
    ['path', { d: 'M7.6 12.4Q8 10.8 9.2 9.9', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M12 1.5v6.1', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M6.47 10.57c-.72-.77-1.58-1.52-2.67-.91-.32 .18-.56 .47-.8 .74M5.64 13.05c-1.66-.51-2.58-.23-3.64 1.15M5.76 15.61c-1.63 .32-2.4 1.04-2.96 2.59M6.82 17.94c-1.04 .93-1.3 1.91-1.22 3.26M17.53 10.57c.72-.77 1.58-1.52 2.67-.91 .32 .18 .56 .47 .8 .74M18.36 13.05c1.66-.51 2.58-.23 3.64 1.15M18.24 15.61c1.63 .32 2.4 1.04 2.96 2.59M17.18 17.94c1.04 .93 1.3 1.91 1.22 3.26', 'stroke-width': 1.45, class: 'wm-a' }],
    ['path', { d: 'M12 7.6C15.9 7.6 18.4 10.4 18.4 14C18.4 17.7 15.8 20.4 12 20.4C8.2 20.4 5.6 17.7 5.6 14C5.6 10.4 8.1 7.6 12 7.6Z', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M6.85 15.7A1 .61 0 1 1 8.85 15.7A1 .61 0 1 1 6.85 15.7ZM15.15 15.7A1 .61 0 1 1 17.15 15.7A1 .61 0 1 1 15.15 15.7Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M8.32 14.6A1.05 1.05 0 1 1 10.43 14.6A1.05 1.05 0 1 1 8.32 14.6ZM13.58 14.6A1.05 1.05 0 1 1 15.68 14.6A1.05 1.05 0 1 1 13.58 14.6Z', fill: FACE, stroke: 'none' }],
    ['path', { d: 'M11.35 15.49Q12 16.39 12.65 15.49', stroke: FACE, 'stroke-width': 0.65 }],
    ['path', { d: 'M8.72 14.26A.36 .36 0 1 1 9.44 14.26A.36 .36 0 1 1 8.72 14.26ZM13.97 14.26A.36 .36 0 1 1 14.69 14.26A.36 .36 0 1 1 13.97 14.26Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
