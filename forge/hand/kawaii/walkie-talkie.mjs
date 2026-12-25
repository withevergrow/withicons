// forge/hand/kawaii/walkie-talkie.mjs: a lemon walkie-talkie with a chunky aerial, a mint screen, a speaker grille and a talk button.
export default function render() {
  return [
    ['path', { d: 'M5.8 2.6c.06-.29-.03-.18 .09-.46 .18-.43 .64-.75 1.11-.74h1.03c.12 .03 .23 .09 .34 .14 .37 .2 .63 .63 .63 1.06v4h-2c-.42 0-.82 .12-1.2 .29v-4.29z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, stroke: 'none' }],
    ['path', { d: 'M14.01 4.58c.2-.46-.08-.02 .16-.37 .16-.24 .43-.41 .73-.41h1.32c.34 .01 .77 .44 .77 .78v2.02h-2.99v-2.02z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M16.8 10.3c-.06-.29 .03-.18-.1-.45-.17-.38-.58-.65-1-.65h-7.51c-.55 .01-.99 .6-.99 1.1v2.4c0 .59 .51 1.1 1.1 1.1h7.52c.55-.01 .98-.59 .98-1.1v-2.4zM6.88 22.4c-.31-.04-.61-.09-.9-.21-.94-.39-1.58-1.38-1.58-2.39v-10.72c0-1.35 1.29-2.48 2.6-2.48h10.12c1.16 0 2.47 1.17 2.47 2.37v10.95c.01 1.36-1.28 2.48-2.59 2.48h-10.12z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M5.8 6.84v-4.24c0-.52 .48-1.19 1.04-1.19h1.04c.62-.01 1.12 .6 1.12 1.19v3.92', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M14 6.59v-1.89c0-.48 .42-.9 .9-.9h1.36c.36 .02 .74 .48 .74 .82v1.97', 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M7 6.6H17A2.6 2.6 0 0 1 19.6 9.2V19.8A2.6 2.6 0 0 1 17 22.4H7A2.6 2.6 0 0 1 4.4 19.8V9.2A2.6 2.6 0 0 1 7 6.6Z', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M8.3 9.2H15.7A1.1 1.1 0 0 1 16.8 10.3V12.7A1.1 1.1 0 0 1 15.7 13.8H8.3A1.1 1.1 0 0 1 7.2 12.7V10.3A1.1 1.1 0 0 1 8.3 9.2Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'stroke-width': 1.25, class: 'wm-a' }],
    ['path', { d: 'M9.5 11.2a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0ZM13.5 11.2a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M11.4 11.7Q12 12.3 12.6 11.7', 'stroke-width': 0.65, class: 'wm-a' }],
    ['path', { d: 'M8.4 16.6H15.6M9.4 19.2H14.6', 'stroke-width': 1.3, class: 'wm-k' }],
  ]
}
