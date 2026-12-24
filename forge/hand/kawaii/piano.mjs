// forge/hand/kawaii/piano.mjs: a lavender upright keyboard: white keys with rounded feet, three charcoal keys and a happy face on the case.
export default function render() {
  return [
    ['path', { d: 'M20 10.6h-16v6.59c.01 .87 .81 1.41 1.6 1.41h12.99c.87-.01 1.41-.8 1.41-1.6v-6.4zM22.19 6c-.26-1.47-1.19-2.6-2.79-2.6h-15c-1.44 .01-2.6 1.44-2.6 2.8v11.8c.01 1.44 1.44 2.6 2.8 2.6h14.8c1.51 0 2.8-1.29 2.8-2.8v-11.8z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, 'fill-rule': 'evenodd', stroke: 'none' }],
    ['path', { d: 'M20 10.6h-2.8v4.34c-.02 .89-2.38 .89-2.39 0v-4.34h-5.61v4.34c-.02 .89-2.38 .89-2.39 0v-4.34h-2.81v6.59c.01 .87 .81 1.41 1.6 1.41h12.99c.87-.01 1.41-.8 1.41-1.6v-6.4z', fill: 'var(--with-kawaii-fill-5, #C4D4EC)', 'fill-opacity': 0.32, stroke: 'none' }],
    ['path', { d: 'M6.8 10.6H9.2V14.8C9.2 15.9 6.8 15.9 6.8 14.8ZM14.8 10.6H17.2V14.8C17.2 15.9 14.8 15.9 14.8 14.8Z', fill: 'var(--with-kawaii-fill-6, #4A4560)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M4.6 3.4H19.4A2.8 2.8 0 0 1 22.2 6.199999999999999V17.799999999999997A2.8 2.8 0 0 1 19.4 20.599999999999998H4.6A2.8 2.8 0 0 1 1.8 17.799999999999997V6.199999999999999A2.8 2.8 0 0 1 4.6 3.4Z', 'stroke-width': 1.45, class: 'wm-k' }],
    ['path', { d: 'M17.25 10.6L20 10.6L20 17C20 18 19.4 18.6 18.4 18.6L5.6 18.6C4.6 18.6 4 18 4 17L4 10.6L6.75 10.6M9.25 10.6L14.75 10.6', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M8 15.67L8 18.4M12 10.8L12 18.4M16 15.67L16 18.4', 'stroke-width': 1.05, class: 'wm-k' }],
    ['path', { d: 'M6.8 10.6H9.2V14.8C9.2 15.9 6.8 15.9 6.8 14.8ZM14.8 10.6H17.2V14.8C17.2 15.9 14.8 15.9 14.8 14.8Z', 'stroke-width': 1.05, class: 'wm-a' }],
    ['path', { d: 'M7.98 7.36a.83 .51 0 1 0 1.67 0a.83 .51 0 1 0 -1.67 0ZM14.35 7.36a.83 .51 0 1 0 1.67 0a.83 .51 0 1 0 -1.67 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M9.27 6.6a.73 .73 0 1 0 1.46 0a.73 .73 0 1 0 -1.46 0ZM13.27 6.6a.73 .73 0 1 0 1.46 0a.73 .73 0 1 0 -1.46 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none' }],
    ['path', { d: 'M11.49 7.16Q12 7.79 12.51 7.16', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.47 }],
    ['path', { d: 'M9.53 6.35a.25 .25 0 1 0 .5 0a.25 .25 0 1 0 -.5 0ZM13.53 6.35a.25 .25 0 1 0 .5 0a.25 .25 0 1 0 -.5 0Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M4 5.6H5.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
