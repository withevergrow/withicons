// forge/hand/kawaii/lucky-coin.mjs: a round gold fortune coin with a square hole, a raised rim and four raised marks.
export default function render() {
  return [
    ['path', { d: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0ZM10.2 9.2H13.8A1 1 0 0 1 14.8 10.2V13.8A1 1 0 0 1 13.8 14.8H10.2A1 1 0 0 1 9.2 13.8V10.2A1 1 0 0 1 10.2 9.2Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: 'M19.4 12c0-1-.2-2.06-.63-2.97-2.75-5.9-10.79-5.9-13.54 0-.43 .91-.63 1.97-.63 2.97 0 1 .2 2.06 .63 2.97 2.75 5.89 10.78 5.9 13.54 0 .43-.91 .63-1.97 .63-2.97zM20.2 12.12c-.02 1.14-.28 2.3-.77 3.33-2.29 4.8-8.3 6.23-12.5 2.98-1.15-.89-2.13-2.17-2.6-3.55-.33-.97-.54-1.96-.53-3 .02-1.14 .28-2.3 .77-3.33 2.29-4.8 8.3-6.23 12.5-2.98 1.15 .89 2.13 2.17 2.6 3.55 .33 .97 .54 1.96 .53 3z', fill: 'var(--with-kawaii-fill-2, #B86A35)', 'fill-opacity': 0.5, stroke: 'none' }],
    ['path', { d: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0ZM10.2 9.2H13.8A1 1 0 0 1 14.8 10.2V13.8A1 1 0 0 1 13.8 14.8H10.2A1 1 0 0 1 9.2 13.8V10.2A1 1 0 0 1 10.2 9.2Z', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M10.2 6.9H13.8M12 6.9V7M10.2 17.1H13.8M6.9 10.2V13.8M17.1 10.2V13.8', stroke: 'var(--with-kawaii-fill-2, #B86A35)', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M4.2 9.2Q5.2 6 8.2 4.4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
