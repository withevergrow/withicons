// forge/hand/kawaii/briefcase.mjs: a brown leather briefcase: flap, gold clasp, stitched handle and a smile
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M8.4 6.58v-1.98c.01-.18 .07-.38 .13-.54 .26-.69 .95-1.06 1.67-1.06h3.75c.12 0 .23 .05 .34 .07 .81 .14 1.31 .88 1.31 1.68v1.83', 'stroke-width': 1.6, class: 'wm-k'}],
  ['path', {d: 'M22.2 11.25l-2.16 .59-2.12 .44-2.13 .31-2.19 .17c0 .65 .15 1.64-.8 1.64h-1.68c-.87 0-.72-1.07-.72-1.64l-2.19-.17-2.13-.31-2.12-.44-2.16-.59v7.35c0 1.52 1.08 2.6 2.6 2.6h15.2c1.53 0 2.6-1.07 2.6-2.6v-7.35z', fill: 'var(--with-kawaii-fill-2, #B86A35)', 'fill-opacity': 0.68, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M22.19 8.96c-.05-.33-.09-.68-.24-.98-.45-.89-1.37-1.38-2.35-1.38h-15.2c-1.06 0-2.04 .55-2.42 1.57-.07 .19-.16 .43-.16 .64v2.44l1.53 .44 1.52 .35 1.52 .29 1.51 .22 1.22 .13 1.28 .08v-1.04c0-.37 .35-.72 .72-.72h1.76c.31 0 .7 .31 .71 .65v1.11l2.2-.17 2.13-.31 2.12-.44 2.16-.59v-2.29z', fill: 'var(--with-kawaii-fill-2, #D9A066)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M1.8 9.2C1.8 7.64 2.84 6.6 4.4 6.6L19.6 6.6C21.16 6.6 22.2 7.64 22.2 9.2L22.2 18.6C22.2 20.16 21.16 21.2 19.6 21.2L4.4 21.2C2.84 21.2 1.8 20.16 1.8 18.6Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M2 11.3l2.09 .62 2.08 .47 2.13 .33 2.09 .19M13.61 12.91l2.09-.19 2.08-.32 2.13-.48 2.09-.62', 'stroke-width': 1.25, class: 'wm-k'}],
  ['path', {d: 'M10.4 11.8C10.4 11.32 10.72 11 11.2 11L12.8 11C13.28 11 13.6 11.32 13.6 11.8L13.6 13.6C13.6 14.08 13.28 14.4 12.8 14.4L11.2 14.4C10.72 14.4 10.4 14.08 10.4 13.6Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.15, class: 'wm-k'}],
  ['path', {d: 'M4.4 8.8H7', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M6.6 17.9C6.6 17.59 7 17.34 7.5 17.34C8 17.34 8.4 17.59 8.4 17.9C8.4 18.21 8 18.46 7.5 18.46C7 18.46 6.6 18.21 6.6 17.9ZM15.6 17.9C15.6 17.59 16 17.34 16.5 17.34C17 17.34 17.4 17.59 17.4 17.9C17.4 18.21 17 18.46 16.5 18.46C16 18.46 15.6 18.21 15.6 17.9Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M11.38 17.38Q12 18.12 12.62 17.38', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M8.15 16.8C8.15 16.33 8.53 15.95 9 15.95C9.47 15.95 9.85 16.33 9.85 16.8C9.85 17.27 9.47 17.65 9 17.65C8.53 17.65 8.15 17.27 8.15 16.8ZM14.15 16.8C14.15 16.33 14.53 15.95 15 15.95C15.47 15.95 15.85 16.33 15.85 16.8C15.85 17.27 15.47 17.65 15 17.65C14.53 17.65 14.15 17.27 14.15 16.8Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M8.45 16.5C8.45 16.34 8.58 16.21 8.74 16.21C8.91 16.21 9.04 16.34 9.04 16.5C9.04 16.67 8.91 16.8 8.74 16.8C8.58 16.8 8.45 16.67 8.45 16.5ZM14.45 16.5C14.45 16.34 14.58 16.21 14.75 16.21C14.91 16.21 15.04 16.34 15.04 16.5C15.04 16.67 14.91 16.8 14.75 16.8C14.58 16.8 14.45 16.67 14.45 16.5Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
