// forge/hand/kawaii/speaker.mjs: a peach speaker box with a tweeter and a happy woofer cone.
export default function render() {
  return [
    ['path', { d: 'M9.4 21.8c0 .27 0 .53 0 .8h-2.4c0-.27 0-.53 0-.8h2.4zM17 21.8c0 .27 0 .53 0 .8h-2.4c0-.27 0-.53 0-.8h2.4z', fill: 'var(--with-kawaii-fill-6, #4A4560)', 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M13.7 5.8c0-2.23-3.4-2.23-3.4 0 0 2.23 3.4 2.23 3.4 0zM17.5 14.4c0-.76-.16-1.56-.49-2.25-1.42-3.05-5.01-4.13-7.89-2.42-.73 .42-1.37 1.06-1.79 1.79-.52 .87-.83 1.85-.83 2.88 0 .76 .16 1.56 .49 2.25 1.42 3.05 5.01 4.13 7.89 2.42 .73-.42 1.37-1.06 1.79-1.79 .52-.87 .83-1.85 .83-2.88zM6.76 21.79c-.39-.07-.76-.14-1.12-.32-.92-.44-1.64-1.52-1.64-2.55v-14.32c0-1.23 .82-2.44 2-2.82 .24-.08 .51-.17 .76-.17h10.24c1.53-.01 3 1.3 3 2.87v14.44c0 1.57-1.47 2.88-3 2.88h-10.24z', fill: 'var(--with-kawaii-fill-2, #FF9A66)', 'fill-opacity': 0.66, stroke: 'none' }],
    ['path', { d: 'M9.4 21.85c0 .25 0 .5 0 .75h-2.4c0-.25 0-.5 0-.75M17 21.85c0 .25 0 .5 0 .75h-2.4c0-.25 0-.5 0-.75', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M7 1.6H17A3 3 0 0 1 20 4.6V18.8A3 3 0 0 1 17 21.8H7A3 3 0 0 1 4 18.8V4.6A3 3 0 0 1 7 1.6Z', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M10.3 5.8a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0Z', fill: 'var(--with-kawaii-fill-6, #4A4560)', 'fill-opacity': 0.72, 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M15.7 14.4c0-.84-.31-1.67-.84-2.32-2.17-2.68-6.56-1.14-6.56 2.32 0 .84 .31 1.67 .84 2.32 2.17 2.68 6.56 1.14 6.56-2.32zM17.5 14.52c-.01 1.02-.35 2-.89 2.86-.53 .85-1.34 1.57-2.25 1.98-2.88 1.31-6.1 .09-7.4-2.78-.33-.72-.47-1.52-.46-2.3 .01-1.02 .35-2 .89-2.86 .53-.85 1.34-1.57 2.25-1.98 2.88-1.31 6.1-.09 7.4 2.78 .33 .72 .47 1.52 .46 2.3z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M6.5 14.4a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0Z', 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: 'M8.3 14.4a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0 -7.4 0Z', fill: 'var(--with-kawaii-fill-5, #C4D4EC)', 'fill-opacity': 0.32, 'stroke-width': 1, class: 'wm-a' }],
    ['path', { d: 'M8.59 14.55a.71 .43 0 1 0 1.41 0a.71 .43 0 1 0 -1.41 0ZM13.99 14.55a.71 .43 0 1 0 1.41 0a.71 .43 0 1 0 -1.41 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: 'M11.57 14.38Q12 14.91 12.43 14.38', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.42 }],
    ['path', { d: 'M9.69 13.9a.62 .62 0 1 0 1.24 0a.62 .62 0 1 0 -1.24 0ZM13.07 13.9a.62 .62 0 1 0 1.24 0a.62 .62 0 1 0 -1.24 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none' }],
    ['path', { d: 'M9.91 13.69a.21 .21 0 1 0 .42 0a.21 .21 0 1 0 -.42 0ZM13.3 13.69a.21 .21 0 1 0 .42 0a.21 .21 0 1 0 -.42 0Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M6.2 6.2V4.8Q6.2 3.8 7.2 3.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
