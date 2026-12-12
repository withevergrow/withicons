// forge/hand/kawaii/dhak.mjs: a dhak barrel drum on its side: a peach barrel with a cream drumhead at each end, three
// clean X lacings across the shell, and one drumstick resting over the top (replaces a muddy drum with foliage).
const SHELL = 'var(--with-kawaii-fill-2, #FF9A66)'
const HEAD = 'var(--with-kawaii-fill-3, #FFD23A)'
const STICK = 'var(--with-kawaii-fill-6, #A98BFF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

const BARREL = 'M5.2 7.2Q12 5.4 19 7.2Q20.9 9.5 20.9 12.6Q20.9 15.7 19 18Q12 19.8 5.2 18Z'
const LEFT_HEAD = 'M5.2 7.2C3.2 7.2 2.2 9.8 2.2 12.6C2.2 15.4 3.2 18 5.2 18C7.2 18 8.2 15.4 8.2 12.6C8.2 9.8 7.2 7.2 5.2 7.2Z'
const LACE = 'M10.2 7L12 18.2M12 6.8L10.2 18.4M13.9 6.8L15.7 18.4M15.7 7L13.9 18.2M17.4 7.2L18.8 17.6M18.8 7.6L17.4 17.8'

export default function render() {
  return [
    ['path', { d: BARREL, fill: SHELL, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: LEFT_HEAD, fill: HEAD, 'fill-opacity': 0.9, stroke: 'none' }],
    ['path', { d: 'M3.6 11.4Q3.7 9.8 4.4 8.8', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: LACE, 'stroke-width': 0.85, class: 'wm-a' }],
    ['path', { d: BARREL.slice(0, -1) + LEFT_HEAD, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M13.6 5.6L20.6 2.2', 'stroke-width': 2.55, class: 'wm-k' }],
    ['path', { d: 'M13.6 5.6L20.6 2.2', stroke: STICK, 'stroke-width': 1.2 }],
    ['path', { d: disc(13.4, 5.7, 1.1), fill: STICK, 'stroke-width': 0.9, class: 'wm-k' }],
  ]
}
