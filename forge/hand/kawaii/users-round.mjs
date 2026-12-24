// forge/hand/kawaii/users-round.mjs: two friends side by side, both with smiling faces, in mint and lilac tops.
const C6 = 'var(--with-kawaii-fill-6, #A98BFF)'
const C2 = 'var(--with-kawaii-fill-2, #FF9A66)'
const C4 = 'var(--with-kawaii-fill-4, #45D99A)'
const C2_2 = 'var(--with-kawaii-fill-2, #FFC49B)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, currentColor)'

export default function render() {
  return [
    ['path', { d: 'M22.21 18.71c-.42-1.49-1.08-2.8-2.48-3.59-.36-.2-.8-.43-1.2-.5l-.94-.18c-1.82-.33-3.55 .34-4.46 1.95 1.23 1.16 1.79 2.56 2.02 4.21h7.25c-.01-.3 0-.62-.04-.92l-.15-.97z', fill: C6, 'fill-opacity': 0.58, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M20.6 8.6c-.04-2.09-1.72-3.87-3.84-3.9-1.35-.02-2.5 .67-3.28 1.72-.12 .17-.38 .52-.4 .73-.02 .22 .13 .51 .17 .74 .07 .46 .07 .96 0 1.42-.03 .22-.2 .52-.17 .74 .05 .38 .62 1.07 .88 1.33 2.42 2.36 6.71 .67 6.64-2.78z', fill: C2, 'fill-opacity': 0.66, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M1.6 21.4C1.7 17.2 4.2 14.9 8.4 14.9C12.6 14.9 15.1 17.2 15.2 21.4Z', fill: C4, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M3.5 8.6A4.9 4.9 0 1 1 13.3 8.6A4.9 4.9 0 1 1 3.5 8.6Z', fill: C2_2, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M5.4 7.9Q6 6.2 7.4 5.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M13.15 16.35c.32-.52 .65-1 1.17-1.33 1.43-.92 3.77-.75 5.24-.01 .56 .28 1.08 .7 1.48 1.17 1.04 1.25 1.29 2.85 1.36 4.42h-7.25M13.08 7.14c.53-1.04 1.21-1.84 2.36-2.23 2.5-.84 5.16 1.04 5.16 3.69 0 2.64-2.66 4.54-5.16 3.69-1.15-.39-1.83-1.18-2.36-2.23', 'stroke-width': 1.5, class: 'wm-a' }],
    ['path', { d: 'M1.6 21.4C1.7 17.2 4.2 14.9 8.4 14.9C12.6 14.9 15.1 17.2 15.2 21.4ZM3.5 8.6A4.9 4.9 0 1 1 13.3 8.6A4.9 4.9 0 1 1 3.5 8.6Z', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M14.34 9.84A.76 .46 0 1 1 15.86 9.84A.76 .46 0 1 1 14.34 9.84ZM19.14 9.84A.76 .46 0 1 1 20.66 9.84A.76 .46 0 1 1 19.14 9.84ZM4.13 10.2A.9 .55 0 1 1 5.93 10.2A.9 .55 0 1 1 4.13 10.2ZM10.87 10.2A.9 .55 0 1 1 12.67 10.2A.9 .55 0 1 1 10.87 10.2Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M15.4 9A.7 .7 0 1 1 16.8 9A.7 .7 0 1 1 15.4 9ZM18.2 9A.7 .7 0 1 1 19.6 9A.7 .7 0 1 1 18.2 9ZM5.55 9.2A.86 .86 0 1 1 7.27 9.2A.86 .86 0 1 1 5.55 9.2ZM9.54 9.2A.86 .86 0 1 1 11.26 9.2A.86 .86 0 1 1 9.54 9.2Z', fill: FACE, stroke: 'none' }],
    ['path', { d: 'M17 9.68Q17.5 10.36 18 9.68', stroke: FACE, 'stroke-width': 0.5 }],
    ['path', { d: 'M15.66 8.78A.24 .24 0 1 1 16.14 8.78A.24 .24 0 1 1 15.66 8.78ZM18.46 8.78A.24 .24 0 1 1 18.94 8.78A.24 .24 0 1 1 18.46 8.78ZM5.87 8.92A.29 .29 0 1 1 6.45 8.92A.29 .29 0 1 1 5.87 8.92ZM9.86 8.92A.29 .29 0 1 1 10.44 8.92A.29 .29 0 1 1 9.86 8.92Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M7.81 10.01Q8.4 10.82 8.99 10.01', stroke: FACE, 'stroke-width': 0.59 }],
  ]
}
