// forge/hand/kawaii/hotel.mjs: a chubby lavender hotel block with a lemon "H" sign on two posts on the flat roof, a 2x2
// grid of baby-blue windows and a strawberry arched door on a ground line (replaces a tile that read as a fridge).
const WALL = 'var(--with-kawaii-fill-6, #A98BFF)'
const GLASS = 'var(--with-kawaii-fill-5, #5AB4FF)'
const SIGN = 'var(--with-kawaii-fill-3, #FFD23A)'
const DOOR = 'var(--with-kawaii-fill-1, #FF6FA5)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`

const BODY = 'M5.5 21V9.5Q5.5 7.5 7.5 7.5H16.5Q18.5 7.5 18.5 9.5V21'
const WINS = rr(7.7, 10, 3, 2.4, 0.6) + rr(13.3, 10, 3, 2.4, 0.6) + rr(7.7, 14, 3, 2.4, 0.6) + rr(13.3, 14, 3, 2.4, 0.6)
const SIGN_D = rr(8, 1.8, 8, 3.6, 1.2)
const DOOR_D = 'M10.4 21V19.1A1.6 1.6 0 0 1 13.6 19.1V21Z'

export default function render() {
  return [
    ['path', { d: BODY + 'Z', fill: WALL, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: SIGN_D, fill: SIGN, 'fill-opacity': 0.9, stroke: 'none' }],
    ['path', { d: WINS, fill: GLASS, 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: DOOR_D, fill: DOOR, 'fill-opacity': 0.85, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M7 11.4V9.8Q7 9 7.8 9', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: BODY + 'M3 21H21M10 5.4V7.5M14 5.4V7.5', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: SIGN_D, 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M10.6 2.8V4.4M13.4 2.8V4.4M10.6 3.6H13.4', 'stroke-width': 0.85, class: 'wm-k' }],
    ['path', { d: WINS, 'stroke-width': 1, class: 'wm-k' }],
    ['path', { d: DOOR_D, 'stroke-width': 1.05, class: 'wm-a' }],
  ]
}
