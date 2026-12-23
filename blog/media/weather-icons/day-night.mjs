import { at, INK } from '../../tools/hero-kit.mjs'
import { wx } from './_sky.mjs'

// The same three conditions at 2 pm (a light sky panel) and at 11 pm (a dark one). In each column only the sun turns
// into a moon; the cloud and the rain stay as they are.
const ROWS = [
  ['day', 'Day', '2 pm', [['sun', 'Sunny'], ['cloud-sun', 'Partly cloudy'], ['cloud-sun-rain', 'Showers']]],
  ['night', 'Night', '11 pm', [['moon', 'Clear'], ['cloud-moon', 'Partly cloudy'], ['cloud-moon-rain', 'Showers']]],
]
const row = ([cls, name, time, list], i) => at(`<div class="dn dn--${cls}"><div class="dn-t"><b>${name}</b><span>${time}</span></div>${list.map(([n, w]) => `<div class="dn-c">${wx(n, 220)}<b>${w}</b></div>`).join('')}</div>`, { x: 80, y: 80 + i * 435, w: 1440, h: 405 })

export default {
  alt: 'Two rows of weather icons. Day, 2 pm: a sun for sunny, a sun behind a cloud for partly cloudy, a sun, cloud and rain for showers. Night, 11 pm: the same three with a moon in place of the sun, labelled clear, partly cloudy and showers',
  bg: '#EEF3FA',
  art: () => ROWS.map(row).join(''),
  css: `
.dn { box-sizing: border-box; height: 100%; padding: 0 40px 0 64px; border-radius: 48px; display: grid; grid-template-columns: 240px repeat(3, 1fr); align-items: center; }
.dn--day { background: linear-gradient(165deg, #A9D6FA 0%, #DDF0FF 100%); color: ${INK}; }
.dn--night { background: linear-gradient(165deg, #141B3C 0%, #2C3A74 100%); color: #fff; }
.dn-t { display: flex; flex-direction: column; gap: 16px; }
.dn-t b { font: 800 76px/1 var(--font-display); letter-spacing: -.04em; }
.dn-t span { font: 700 40px/1 var(--font-display); }
.dn-c { display: flex; flex-direction: column; align-items: center; gap: 20px; }
.dn-c b { font: 700 42px/1 var(--font-display); letter-spacing: -.02em; }
`,
}
