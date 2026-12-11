// forge/hand/kawaii/avatar-person-wheelchair.mjs: a chibi person seated side-on in a wheelchair: big round skin head
// with hair, dot eyes, smile and blush, sky shirt, lavender trousers, a baby-blue wheel with hub and spokes, push handle
// and footrest. Filled like the other kawaii avatars instead of a bare ink pictogram.
const SKIN = 'var(--with-kawaii-c1, #F9E2D0)'
const HAIR = 'var(--with-kawaii-c2, #655046)'
const SHIRT = 'var(--with-kawaii-c4, #95B9EE)'
const PANTS = 'var(--with-kawaii-fill-6, #A98BFF)'
const WHEEL = 'var(--with-kawaii-fill-5, #5AB4FF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, #34231E)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

const HEAD = disc(9.75, 5, 3.5)
const HAIRD = 'M6.3 5.5A3.5 3.5 0 0 1 13.25 5C13.1 4.5 12.5 4 11.5 3.9C10.5 4.6 8.75 4.6 7.5 4.2C7 4.5 6.5 5 6.3 5.5Z'
const TORSO = 'M6.5 14.5V11.75C6.5 10.1 7.75 9.25 9.5 9.25C11.25 9.25 12.5 10.1 12.5 11.75V14.5Z'
const LEGS = 'M8.5 11.75H16.25C17.25 11.75 18 12.5 18 13.5V17.25H19.25C20 17.25 20.5 17.75 20.5 18.4C20.5 19 20 19.5 19.25 19.5H16.75C16.25 19.5 15.75 19.1 15.75 18.5V15H8.5Z'
const WC = [9, 16.75], WR = 4.75

export default function render() {
  return [
    ['path', { d: 'M4.25 9.5H5.75V15', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: disc(WC[0], WC[1], WR), fill: WHEEL, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M9 13.5V20M5.75 16.75H12.25', 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: disc(WC[0], WC[1], WR) + 'M14.75 20.75H20', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: LEGS, fill: PANTS, 'fill-opacity': 0.9, 'stroke-width': 1.15, class: 'wm-k' }],
    ['path', { d: TORSO, fill: SHIRT, 'fill-opacity': 0.95, 'stroke-width': 1.15, class: 'wm-k' }],
    ['path', { d: HEAD, fill: SKIN, 'fill-opacity': 0.97, stroke: 'none' }],
    ['path', { d: HAIRD, fill: HAIR, 'fill-opacity': 0.95, stroke: 'none' }],
    ['path', { d: HEAD + HAIRD, 'stroke-width': 1.15, class: 'wm-k' }],
    ['path', { d: disc(WC[0], WC[1], 1), fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M7.2 6.95a.72 .44 0 1 0 1.44 0a.72 .44 0 1 0 -1.44 0ZM10.86 6.95a.72 .44 0 1 0 1.44 0a.72 .44 0 1 0 -1.44 0Z', fill: BLUSH, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: disc(8.5, 5.9, 0.66) + disc(11, 5.9, 0.66), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M9.2 7.15Q9.75 7.75 10.3 7.15', stroke: FACE, 'stroke-width': 0.55 }],
    ['path', { d: disc(8.28, 5.68, 0.23) + disc(10.78, 5.68, 0.23), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M7.6 12.25Q7.75 11.2 8.6 10.9', stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
