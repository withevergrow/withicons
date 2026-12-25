// forge/hand/kawaii/cursor.mjs: a plump peach pointer with a proper tail, one smooth shape.
export default function render() {
  return [
    ['path', { d: 'M8.69 18.6c.48 .8 1.12 1.15 2.02 .68 .17-.09 .42-.3 .5-.48l1.39-3.18c.16-.36 .6-.19 .8 .02l4 4.05c1.02 1.04 2.84 .46 2.73-1.09-.01-.25-.08-.61-.27-.8l-4.51-4.6c-.22-.23-.32-.65 .05-.8l3.4-1.39c1.16-.47 1.16-2.15 0-2.62l-13.4-5.4c-.95-.38-2.23 .61-1.87 1.61l5.16 14z', fill: 'var(--with-kawaii-fill-2, #FF9A66)', 'fill-opacity': 0.66, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M5.8 6.9L7.9 12.6', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
