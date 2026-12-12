// forge/hand/kawaii/bat.mjs: a round lavender bat with pointy ears, a smiling face with one tiny fang and blush,
// spreading two scalloped wings with finger ribs; replaces the flat moustache-like wing shape.
const BODY = 'var(--with-kawaii-fill-6, #A98BFF)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const mx = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${Math.round((24 - +x) * 100) / 100} ${y}`)

const WING_L = 'M9.5 10.5C7.5 8 4.75 6.25 1.75 6.25C1.5 9 2.25 11.75 3.5 13.75Q4.5 12.25 6.25 13.25Q7.5 12.5 8.75 14.75Z'
const WING_R = mx(WING_L)
const RIBS_L = 'M8.4 11.4L4.25 8.75M8.5 12.75L6.25 13.25'
const HEAD = 'M12 17C9.75 17 8.25 15.25 8.25 12.9C8.25 11.25 8.75 10 9.4 9.3L9.4 6.4L11.25 8.75Q12 8.6 12.75 8.75L14.6 6.4L14.6 9.3C15.25 10 15.75 11.25 15.75 12.9C15.75 15.25 14.25 17 12 17Z'

export default function render() {
  return [
    ['path', { d: WING_L + WING_R, fill: BODY, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: HEAD, fill: BODY, 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: 'M9.8 14.2a.85 .5 0 1 0 1.7 0a.85 .5 0 1 0 -1.7 0ZM12.5 14.2a.85 .5 0 1 0 1.7 0a.85 .5 0 1 0 -1.7 0Z', fill: BLUSH, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: RIBS_L + mx(RIBS_L), 'stroke-width': 0.95, class: 'wm-k' }],
    ['path', { d: WING_L + WING_R + HEAD, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: disc(10.6, 12.6, 0.68) + disc(13.4, 12.6, 0.68), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M11.35 14.35Q12 14.95 12.65 14.35', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: 'M12.25 14.7L12.45 15.35L12.65 14.55Z', fill: SHINE, stroke: FACE, 'stroke-width': 0.35 }],
    ['path', { d: disc(10.38, 12.36, 0.24) + disc(13.18, 12.36, 0.24), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M9.9 11.2Q10.1 10.4 10.7 10.1', stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
