// forge/hand/kawaii/panel-left.mjs: a sky panel layout with its left sidebar tinted.
export default function render() {
  return [
    ['path', { d: 'M9 21v-18h9.92c1.05 0 2.08 1.03 2.08 2.08v13.84c0 1.14-1.1 2.08-2.2 2.08h-9.8z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.36, stroke: 'none' }],
    ['path', { d: 'M3 5.2c.04-.35 .09-.71 .26-1.03 .36-.69 1.16-1.17 1.94-1.17h3.8v18h-3.8c-.95 0-1.72-.61-2.06-1.46-.06-.15-.13-.34-.13-.5v-13.84z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M5.2 3H18.8A2.2 2.2 0 0 1 21 5.2V18.8A2.2 2.2 0 0 1 18.8 21H5.2A2.2 2.2 0 0 1 3 18.8V5.2A2.2 2.2 0 0 1 5.2 3Z', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M9 3V21', 'stroke-width': 1.6, class: 'wm-a' }],
    ['path', { d: 'M11.1 5.2H13.4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
