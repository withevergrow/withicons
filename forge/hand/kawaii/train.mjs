// forge/hand/kawaii/train.mjs: a cheerful blue metro train from the front: windscreen face, red band, two headlights and track.
const C5 = 'var(--with-kawaii-fill-5, #5AB4FF)'
const C1 = 'var(--with-kawaii-fill-1, #FF4F5E)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const C3 = 'var(--with-kawaii-fill-3, #FFD23A)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, #34231E)'

export default function render() {
  return [
    ['path', { d: 'M17.8 6.58c-.1-1.17-.69-1.78-1.9-1.78h-8.14c-1.04 .02-1.56 .98-1.56 1.9v2.32c0 1.12 .82 1.78 1.9 1.78h7.8c1.18 0 1.9-.72 1.9-1.9v-2.32zM19.8 7.18c-.05-.63-.1-1.26-.32-1.86-.65-1.78-2.45-2.73-4.25-2.98l-1.02-.14-1.13-.08h-1.4h-1.2l-1.08 .13c-2.61 .24-5.17 1.68-5.18 4.6v5.75h15.58v-5.42z', fill: C5, 'fill-opacity': 0.55, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M8.89 15.52c-.15 1.56-2.54 1.33-2.38-.24 .15-1.56 2.54-1.33 2.38 .24zM17.49 15.52c-.15 1.56-2.54 1.33-2.38-.24 .15-1.56 2.54-1.33 2.38 .24zM19.8 12.6h-15.6v2.77c.02 1.78 1.54 2.83 3.2 2.83h9.2c1.95 0 3.2-1.24 3.2-3.2v-2.4z', fill: C1, 'fill-opacity': 0.72, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M6.2 6.7Q6.2 4.8 8.1 4.8L15.9 4.8Q17.8 4.8 17.8 6.7L17.8 8.9Q17.8 10.8 15.9 10.8L8.1 10.8Q6.2 10.8 6.2 8.9Z', fill: SHINE, 'fill-opacity': 0.92, stroke: 'none' }],
    ['path', { d: 'M6.5 15.4A1.2 1.2 0 1 1 8.9 15.4A1.2 1.2 0 1 1 6.5 15.4ZM17.5 15.4A1.2 1.2 180 1 0 15.1 15.4A1.2 1.2 180 1 0 17.5 15.4Z', fill: C3, 'fill-opacity': 1, stroke: 'none' }],
    ['path', { d: 'M7.11 18.2l-2.71 3.8M16.89 18.2l2.71 3.8M6 20.2h12', 'stroke-width': 1.45, class: 'wm-k' }],
    ['path', { d: 'M12 2.1C17.4 2.1 19.8 3.6 19.8 7.4V15C19.8 17 18.6 18.2 16.6 18.2H7.4C5.4 18.2 4.2 17 4.2 15V7.4C4.2 3.6 6.6 2.1 12 2.1ZM12 2.1C17.4 2.1 19.8 3.6 19.8 7.4V15C19.8 17 18.6 18.2 16.6 18.2H7.4C5.4 18.2 4.2 17 4.2 15V7.4C4.2 3.6 6.6 2.1 12 2.1Z', 'stroke-width': 1.55, class: 'wm-k' }],
    ['path', { d: 'M4.2 12.6H19.8', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M6.2 6.7Q6.2 4.8 8.1 4.8L15.9 4.8Q17.8 4.8 17.8 6.7L17.8 8.9Q17.8 10.8 15.9 10.8L8.1 10.8Q6.2 10.8 6.2 8.9Z', 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: 'M10.8 15.4H13.2', 'stroke-width': 1, class: 'wm-k' }],
    ['path', { d: 'M7.35 8.3A.9 .55 0 1 1 9.15 8.3A.9 .55 0 1 1 7.35 8.3ZM14.85 8.3A.9 .55 0 1 1 16.65 8.3A.9 .55 0 1 1 14.85 8.3Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M8.68 7.3A.95 .95 0 1 1 10.58 7.3A.95 .95 0 1 1 8.68 7.3ZM13.43 7.3A.95 .95 0 1 1 15.33 7.3A.95 .95 0 1 1 13.43 7.3Z', fill: FACE, stroke: 'none' }],
    ['path', { d: 'M11.41 8.11Q12 8.92 12.59 8.11', stroke: FACE, 'stroke-width': 0.59 }],
    ['path', { d: 'M9.04 7A.32 .32 0 1 1 9.68 7A.32 .32 0 1 1 9.04 7ZM13.79 7A.32 .32 0 1 1 14.43 7A.32 .32 0 1 1 13.79 7Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
