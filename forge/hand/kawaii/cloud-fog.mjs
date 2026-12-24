// forge/hand/kawaii/cloud-fog.mjs: a sleepy soft cloud over two drifting bands of fog.
const C5 = 'var(--with-kawaii-fill-5, #8FD3FF)'
const C5_2 = 'var(--with-kawaii-fill-5, #9FB2CC)'
const C5_3 = 'var(--with-kawaii-fill-5, #5AB4FF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, currentColor)'

export default function render() {
  return [
    ['path', { d: 'M7 14.4C4.2 14.4 2.4 12.6 2.4 10.2C2.4 7.9 4 6.3 6.2 6.1C7 3.6 9.2 2.1 12 2.1C15 2.1 17.4 4 17.9 6.7C20.2 6.8 21.8 8.3 21.8 10.5C21.8 12.8 20 14.4 17.6 14.4Z', fill: C5, 'fill-opacity': 0.36, stroke: 'none' }],
    ['path', { d: 'M3.89 16.36c-.29 .08-.56 .15-.77 .39-.61 .73-.06 1.9 .88 1.9h14.04c.22 0 .43-.1 .61-.22 .9-.64 .46-2.08-.65-2.08h-14.11z', fill: C5_2, 'fill-opacity': 0.34, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M6.89 20.26c-.29 .08-.56 .15-.77 .39-.61 .73-.06 1.9 .88 1.9h13.44c.22 0 .43-.1 .61-.22 .9-.64 .46-2.08-.65-2.08h-13.51z', fill: C5_3, 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M5 9.6Q5.3 8.4 6.6 8.1', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M7 14.4C4.2 14.4 2.4 12.6 2.4 10.2C2.4 7.9 4 6.3 6.2 6.1C7 3.6 9.2 2.1 12 2.1C15 2.1 17.4 4 17.9 6.7C20.2 6.8 21.8 8.3 21.8 10.5C21.8 12.8 20 14.4 17.6 14.4Z', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M3.89 16.36c-.29 .08-.56 .15-.77 .39-.61 .73-.06 1.9 .88 1.9h14.04c.22 0 .43-.1 .61-.22 .9-.64 .46-2.08-.65-2.08h-14.11zM6.89 20.26c-.29 .08-.56 .15-.77 .39-.61 .73-.06 1.9 .88 1.9h13.44c.22 0 .43-.1 .61-.22 .9-.64 .46-2.08-.65-2.08h-13.51z', 'stroke-width': 1.35, class: 'wm-a' }],
    ['path', { d: 'M6.25 10.61A1.09 .67 0 1 1 8.43 10.61A1.09 .67 0 1 1 6.25 10.61ZM15.57 10.61A1.09 .67 0 1 1 17.75 10.61A1.09 .67 0 1 1 15.57 10.61Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M8.15 9.29Q9.01 10.32 9.87 9.29M14.13 9.29Q14.99 10.32 15.85 9.29M11.29 10.38Q12 11.36 12.71 10.38', stroke: FACE, 'stroke-width': 0.71 }],
  ]
}
