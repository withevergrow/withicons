// forge/hand/duo/lunar-drum.mjs: a Chinese festival drum: a tinted barrel with gently bulging sides, a visible drum skin on top, an accent zigzag of tension ropes round the body and a mallet raised over the skin.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const r2 = v => Math.round(v * 100) / 100
const CX = 11, TOP = 12, BOT = 19, RX = 7.5, RY = 2.5
const rim = (x, cy) => r2(cy + RY * Math.sqrt(Math.max(0, 1 - ((x - CX) / RX) ** 2)))
const BODY = `M3.5 ${TOP} C2.75 14.5 2.75 16.5 3.5 ${BOT} A${RX} ${RY} 0 0 0 18.5 ${BOT} C19.25 16.5 19.25 14.5 18.5 ${TOP} A${RX} ${RY} 0 0 0 3.5 ${TOP} Z`
const SKIN = `M3.5 ${TOP} A${RX} ${RY} 0 0 1 18.5 ${TOP} A${RX} ${RY} 0 0 1 3.5 ${TOP} Z`
// ropes: zigzag between the front of the top rim and the front of the bottom rim
const XS = [5.5, 8.25, 11, 13.75, 16.5]
const ROPES = 'M' + XS.map((x, i) => `${x} ${i % 2 ? rim(x, BOT) : rim(x, TOP)}`).join(' L')
const HEAD = 'M17.25 6.25 A1.75 1.75 0 1 1 13.75 6.25 A1.75 1.75 0 1 1 17.25 6.25 Z'
export default function render() {
  return [
    ['path', { d: BODY, ...TONE }],
    ['path', { d: SKIN, ...TONE }],
    ['path', { d: BODY }],
    ['path', { d: SKIN }],
    ['path', { d: ROPES, stroke: ACC }],
    ['path', { d: 'M16.75 5 L20.25 2.25', class: 'wm-a' }],
    ['path', { d: HEAD, ...TONE, class: 'wm-a' }],
    ['path', { d: HEAD, class: 'wm-a' }],
  ]
}
