import { at, icon, card, INK } from '../../tools/hero-kit.mjs'
import { wx } from './_sky.mjs'

// A five-day forecast card. Every day has an icon, the condition in words, the high, the low and the chance of rain;
// a label column names each row. Example numbers only.
const DAYS = [['Mon', 'sun', 'Sunny', 21, 11, 5], ['Tue', 'cloud-sun', 'Partly cloudy', 19, 10, 10], ['Wed', 'cloud-sun-rain', 'Showers', 16, 9, 40], ['Thu', 'cloud-rain', 'Rain', 13, 8, 90], ['Fri', 'cloud-lightning', 'Thunder', 15, 9, 70]]
const day = ([d, n, w, hi, lo, r]) => `<div class="fd"><b class="fd-d">${d}</b><span class="fd-i">${wx(n, 172)}</span><span class="fd-w">${w}</span><b class="fd-hi">${hi}°</b><span class="fd-lo">${lo}°</span><span class="fd-r"><i style="height:${r}%"></i></span><b class="fd-p">${r}%</b></div>`

export default {
  alt: 'A five-day forecast card. Monday sunny, 21 and 11 degrees, 5% chance of rain. Tuesday partly cloudy, 19 and 10, 10%. Wednesday showers, 16 and 9, 40%. Thursday rain, 13 and 8, 90%. Friday thunder, 15 and 9, 70%',
  bg: 'linear-gradient(170deg, #BFE0FB 0%, #DDEFFD 55%, #EFF8FF 100%)',
  art: () => card(`<div class="f5">
    <div class="f5-l"><span style="grid-row:4">High</span><span style="grid-row:5">Low</span><span style="grid-row:6 / span 2" class="f5-u">${icon('umbrella', 'duo', 56, '#1F5FCC')}Chance<br>of rain</span></div>
    ${DAYS.map(day).join('')}
  </div>`, { x: 90, y: 90, w: 1420, h: 820, pad: '46px 44px 42px 48px', radius: 48 }),
  css: `
.f5 { height: 100%; display: grid; grid-template-columns: 170px repeat(5, 1fr); column-gap: 14px; grid-template-rows: 62px 200px 70px 104px 72px 158px 66px; color: ${INK}; }
.f5-l, .fd { display: grid; grid-row: 1 / -1; grid-template-rows: subgrid; align-items: center; }
.f5-l span { font: 700 34px/1.1 var(--font-display); color: #4B5363; }
.f5-l .f5-u { display: flex; flex-direction: column; gap: 10px; align-self: end; }
.fd { justify-items: center; }
.fd-d { font: 800 42px/1 var(--font-display); letter-spacing: -.02em; }
.fd-w { font: 700 34px/1 var(--font-display); letter-spacing: -.02em; white-space: nowrap; }
.fd-hi { font: 800 74px/1 var(--font-display); letter-spacing: -.045em; }
.fd-lo { font: 600 46px/1 var(--font-display); color: #4B5363; letter-spacing: -.03em; }
.fd-r { position: relative; width: 60px; height: 130px; border-radius: 16px; background: #E1ECF9; overflow: hidden; }
.fd-r i { position: absolute; left: 0; right: 0; bottom: 0; background: #2F7BF0; }
.fd-p { font: 800 42px/1 var(--font-display); color: #1F5FCC; letter-spacing: -.03em; }
`,
}
