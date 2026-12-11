// forge/hand/duo/bath.mjs: a clawfoot bathtub: a deep tinted tub under a rim, a short hooked faucet, two curled feet and accent bubbles rising above the water.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const TUB = 'M3.5 11.5 V13.5 A5 5 0 0 0 8.5 18.5 H15.5 A5 5 0 0 0 20.5 13.5 V11.5 Z'
export default function render() {
  return [
    ['path', { d: TUB, ...TONE }],
    ['path', { d: TUB.replace(' Z', '') }],
    ['path', { d: 'M2.5 11.5 H21.5' }],
    ['path', { d: 'M5.5 11.5 V7.25 A1.75 1.75 0 0 1 9 7.25 V8' }],
    ['path', { d: 'M7.25 18.25 C7.25 19.75 6.5 20.75 5.5 21 M16.75 18.25 C16.75 19.75 17.5 20.75 18.5 21' }],
    ['circle', { cx: 14.25, cy: 8, r: 1.5, stroke: ACC, class: 'wm-deco' }],
    ['circle', { cx: 19, cy: 5.25, r: 1.25, stroke: ACC, class: 'wm-deco' }],
  ]
}
