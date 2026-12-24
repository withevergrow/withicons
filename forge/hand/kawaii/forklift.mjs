// forge/hand/kawaii/forklift.mjs: a lemon forklift with a driver cage, chunky wheels and a parcel on its forks.
export default function render() {
  return [
    ['path', { d: 'M5 9.49v-5.09h6l2 6.6', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M8.69 11.3l.71-2.5', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M7.57 18.4c-.08-.33-.15-.67-.33-.97-.94-1.61-3.29-1.96-4.54-.48-.37 .44-.54 .91-.67 1.45h-.23v-7.11c0-1.11 .73-1.69 1.8-1.69h3.61c.5 .01 .97 .46 1.14 .89l.45 1.11h3.92c.7 0 1.46 .49 1.46 1.26v4.9c-.13-.29-.27-.57-.48-.81-1.15-1.32-3.32-1.21-4.35 .19-.28 .37-.42 .81-.52 1.26h-1.26z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M1.96 18.4h-.16v-7c0-1.03 .55-1.8 1.65-1.8h3.55c.61 0 1.14 .36 1.37 .92l.43 1.08h3.96c.76 0 1.43 .58 1.43 1.37v4.79M8.76 18.4h-1.12', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M18.8 8.8H21.8A1 1 0 0 1 22.8 9.8V15A1 1 0 0 1 21.8 16H18.8A1 1 0 0 1 17.8 15V9.8A1 1 0 0 1 18.8 8.8Z', fill: 'var(--with-kawaii-fill-2, #D9A066)', 'fill-opacity': 0.66, 'stroke-width': 1.35, class: 'wm-a' }],
    ['path', { d: 'M20.3 9V11.6', 'stroke-width': 1, class: 'wm-a' }],
    ['path', { d: 'M16.2 3V18.6H22.8', 'stroke-width': 1.8, class: 'wm-a' }],
    ['path', { d: 'M2 18.8a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0Z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M8.8 18.8a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0Z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M4 18.8a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0ZM10.8 18.8a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none', class: 'wm-k' }],
  ]
}
