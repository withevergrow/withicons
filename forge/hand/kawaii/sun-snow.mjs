// forge/hand/kawaii/sun-snow.mjs: a smiling sun and a frosty snowflake disc sharing the sky.
export default function render() {
  return [
    ['path', { d: 'M8 13.8L8 14.6M3.76 12.04L3.19 12.61M2 7.8L1.2 7.8M3.76 3.56L3.19 2.99M8 1.8L8 1M12.24 3.56L12.81 2.99', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M3.6 7.8a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M4.22 8.72a.78 .48 0 1 0 1.57 0a.78 .48 0 1 0 -1.57 0ZM10.22 8.72a.78 .48 0 1 0 1.57 0a.78 .48 0 1 0 -1.57 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: 'M7.52 8.53Q8 9.12 8.48 8.53', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.44 }],
    ['path', { d: 'M5.43 8a.69 .69 0 1 0 1.38 0a.69 .69 0 1 0 -1.38 0ZM9.19 8a.69 .69 0 1 0 1.38 0a.69 .69 0 1 0 -1.38 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none' }],
    ['path', { d: 'M5.68 7.77a.23 .23 0 1 0 .47 0a.23 .23 0 1 0 -.47 0ZM9.44 7.77a.23 .23 0 1 0 .47 0a.23 .23 0 1 0 -.47 0Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M10.4 16.2a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.45, 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: 'M16.4 12.4L16.4 20M19.69 14.3L13.11 18.1M19.69 18.1L13.11 14.3M15.3 12.8L16.4 13.8L17.5 12.8M18.79 13.55L18.48 15L19.89 15.45M19.89 16.95L18.48 17.4L18.79 18.85M17.5 19.6L16.4 18.6L15.3 19.6M14.01 18.85L14.32 17.4L12.91 16.95M12.91 15.45L14.32 15L14.01 13.55', 'stroke-width': 0.95, class: 'wm-a' }],
  ]
}
