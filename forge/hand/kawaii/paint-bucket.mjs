// forge/hand/kawaii/paint-bucket.mjs: a tipped grey paint bucket with a wire handle, sky paint pouring from its rim and one drip.
export default function render() {
  return [
    ['path', { d: 'M4.91 10.32l2.07-3.46 7.96 6.22-2.78 2.9-7.25-5.66zM3.59 14.61c-.64-.65-.95-1.5-.42-2.34l5.1-8.12c.09 1.34 1.08 2.59 2.02 3.49l.72 .68 .79 .66 .83 .61 .83 .52c1.1 .71 2.55 1.36 3.87 1.12l-6.49 6.77c-.78 .82-1.79 .89-2.68 .19l-4.57-3.58z', fill: 'var(--with-kawaii-fill-5, #9FB2CC)', 'fill-opacity': 0.34, 'fill-rule': 'evenodd', stroke: 'none' }],
    ['path', { d: 'M6.98 6.86L14.94 13.08L12.16 15.98L4.91 10.32L6.98 6.86Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M8.44 3.69C7.73 4.6 9.23 6.97 11.8 8.98C14.37 10.98 17.03 11.87 17.74 10.95C18.46 10.04 16.95 7.67 14.39 5.67C11.82 3.66 9.16 2.77 8.44 3.69Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M20.2 13.6C21.4 15.4 22.6 16.8 22.6 18.5C22.6 20.1 21.6 21.1 20.2 21.1S17.8 20.1 17.8 18.5C17.8 16.8 19 15.4 20.2 13.6Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, stroke: 'none', class: 'wm-s' }],
    ['path', { d: 'M8.87 3.35C12.85-.76 20.99 5.6 17.97 10.45', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M17.26 11.31L10.84 18C10.02 18.88 9.1 18.92 8.16 18.19L3.75 14.74C2.8 14 2.62 13.1 3.28 12.09L8.21 4.24', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M6.74 6.68L15.26 13.32M4.6 10.07L12.48 16.23', 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: 'M8.44 3.69C7.73 4.6 9.23 6.97 11.8 8.98C14.37 10.98 17.03 11.87 17.74 10.95C18.46 10.04 16.95 7.67 14.39 5.67C11.82 3.66 9.16 2.77 8.44 3.69Z', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M20.2 13.6C21.4 15.4 22.6 16.8 22.6 18.5C22.6 20.1 21.6 21.1 20.2 21.1S17.8 20.1 17.8 18.5C17.8 16.8 19 15.4 20.2 13.6Z', 'stroke-width': 1.3, class: 'wm-s' }],
    ['path', { d: 'M10.66 4.91Q12.13 5.3 13.24 6.16', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
