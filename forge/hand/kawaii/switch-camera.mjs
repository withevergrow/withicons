// forge/hand/kawaii/switch-camera.mjs: a grey camera with a pink shutter button and two sky arrows circling where the lens sits.
export default function render() {
  return [
    ['path', { d: 'M18.8 4.4c-.08-.65-.38-1.11-1.1-1.1h-1.2c-.78 .02-.89 .83-.9 1.41 0 .11-.03 .23 0 .34 .04 .13 .14 .23 .22 .35h2.98v-1z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M17.3 13.5c-.03 1.04-.41 2.12-1.04 2.94-3.15 4.11-9.7 1.87-9.56-3.34 .03-1.04 .41-2.12 1.04-2.94 3.15-4.11 9.7-1.87 9.56 3.34zM22 9.2c-.06-.37-.08-.73-.21-1.08-.38-.97-1.37-1.5-2.39-1.52h-2.2c-.44-.03-.87-.36-1.09-.72l-1.14-1.82c-.29-.47-.95-.66-1.47-.66h-3c-.52 0-1.18 .18-1.47 .66l-1.14 1.82c-.22 .36-.65 .69-1.09 .7h-2.2c-1.47 .04-2.6 1.14-2.6 2.62v8.8c.02 .17 .09 .37 .12 .54 .25 1.28 1.47 1.86 2.68 1.86h14.4c1.75 0 2.8-1.05 2.8-2.8v-8.4z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'fill-rule': 'evenodd', stroke: 'none' }],
    ['path', { d: 'M6.7 13.3a5.3 5.3 0 1 0 10.6 0a5.3 5.3 0 1 0 -10.6 0Z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.36, stroke: 'none' }],
    ['path', { d: 'M15.87 5.4L18.8 5.4L18.8 4.4C18.8 3.7 18.4 3.3 17.7 3.3L16.7 3.3C16 3.3 15.6 3.7 15.6 4.4L15.6 4.95', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M4.8 6.6H6.4C7.2 6.6 7.6 6.4 8 5.7L8.8 4.4C9.2 3.7 9.7 3.4 10.5 3.4H13.5C14.3 3.4 14.8 3.7 15.2 4.4L16 5.7C16.4 6.4 16.8 6.6 17.6 6.6H19.2C21 6.6 22 7.6 22 9.4V17.6C22 19.4 21 20.4 19.2 20.4H4.8C3 20.4 2 19.4 2 17.6V9.4C2 7.6 3 6.6 4.8 6.6Z', 'stroke-width': 1.45, class: 'wm-k' }],
    ['path', { d: 'M6.7 13.3a5.3 5.3 0 1 0 10.6 0a5.3 5.3 0 1 0 -10.6 0Z', 'stroke-width': 1.25, class: 'wm-k' }],
    ['path', { d: 'M9.2 12.6A2.95 2.95 0 0 1 14.6 11.9M14.8 14A2.95 2.95 0 0 1 9.4 14.7M14.9 10.1V12.1H12.9M9.1 16.5V14.5H11.1', 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: 'M4 9.8Q4 8.7 5.2 8.6', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
