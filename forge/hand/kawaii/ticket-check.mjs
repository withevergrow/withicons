// forge/hand/kawaii/ticket-check.mjs: a pink ticket with a perforated stub and a mint check seal.
export default function render() {
  return [
    ['path', { d: 'M14.8 12c0-2.92-2.9-5.06-5.69-4.21-.93 .29-1.81 .93-2.35 1.74-.12 .18-.22 .39-.32 .59-.31 .55-.44 1.25-.44 1.88 0 2.92 2.9 5.06 5.69 4.21 .93-.29 1.81-.93 2.35-1.74 .12-.18 .22-.39 .32-.59 .31-.55 .44-1.25 .44-1.88zM3.68 19c-.2-.03-.43-.03-.63-.08-.95-.24-1.45-1.05-1.45-2v-1.92c.65-.07 1.24-.19 1.78-.59 1.71-1.26 1.56-3.82-.19-4.96-.48-.31-1.03-.39-1.59-.45v-2.14c.02-1.16 1-1.86 2.08-1.86h16.64c1.26 0 2.08 .81 2.08 2.08v1.92c-.65 .07-1.24 .19-1.78 .59-1.71 1.26-1.56 3.82 .19 4.96 .48 .31 1.03 .39 1.59 .45v1.92c0 1.09-.69 2.06-1.86 2.07h-16.86z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M3.8 5H20.2Q22.4 5 22.4 7.2V9A3 3 0 0 0 22.4 15V16.8Q22.4 19 20.2 19H3.8Q1.6 19 1.6 16.8V15A3 3 0 0 0 1.6 9V7.2Q1.6 5 3.8 5Z', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M17.8 7V7.6M17.8 10.4V11M17.8 13.4V14M17.8 16.6V17.2', 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M6 12a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'stroke-width': 1.4, class: 'wm-s' }],
    ['path', { d: 'M8.4 12.1L9.9 13.6L12.6 10.7', 'stroke-width': 1.5, class: 'wm-s' }],
    ['path', { d: 'M4 7.4H6.2', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
