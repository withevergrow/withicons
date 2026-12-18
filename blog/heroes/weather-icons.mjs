import { at, icon, card, glow, INK } from '../tools/hero-kit.mjs'

// Pure artwork: a soft blue sky with a big Soft 3D sun and cloud floating on the left, and a frosted forecast widget on
// the right: "Now" with a large partly-cloudy icon and the temperature, then an hourly strip that turns to night icons.
const HOURS = [['cloud-sun', '14', '19°'], ['cloud-sun-rain', '16', '17°'], ['cloud-rain', '18', '15°'], ['cloud-moon', '20', '13°'], ['moon', '22', '11°']]
const hour = ([n, h, t]) => `<div class="wx-h"><span>${h}</span>${icon(n, 'soft3d', 84)}<b>${t}</b></div>`

export default {
  alt: 'Artwork of a soft blue sky with a large 3D sun and cloud, and a frosted forecast widget showing a partly cloudy icon at 19 degrees and an hourly strip from sunny spells to showers to a clear night',
  bg: 'radial-gradient(60% 70% at 20% 20%, #FFF4CF 0%, transparent 60%), linear-gradient(170deg, #BFE3FF 0%, #E4F2FF 55%, #F6FBFF 100%)',
  art: () => [
    glow({ cx: 360, cy: 330, r: 220, color: '#FFD95A', blur: 90, opacity: 0.55 }),
    at(icon('sun', 'soft3d', 330), { x: 190, y: 140 }),
    at(icon('cloud', 'soft3d', 280), { x: 330, y: 300 }),
    at(icon('snowflake', 'soft3d', 110), { x: 560, y: 150, rot: 12 }),
    at(icon('cloud-lightning', 'soft3d', 110), { x: 612, y: 330, rot: -6 }),
    card(`<div class="wx">
      <div class="wx-now">${icon('cloud-sun', 'soft3d', 190)}<div><span>Now</span><b>19°</b></div></div>
      <div class="wx-row">${HOURS.map(hour).join('')}</div>
    </div>`, { tone: 'glass', x: 740, y: 205, w: 660, pad: 44, radius: 48 }),
  ].join(''),
  css: `
.wx { display: flex; flex-direction: column; gap: 36px; color: ${INK}; }
.wx-now { display: flex; align-items: center; gap: 28px; }
.wx-now span { display: block; font: 700 34px/1 var(--font-display); opacity: .65; }
.wx-now b { display: block; font: 800 150px/1 var(--font-display); letter-spacing: -.05em; }
.wx-row { display: flex; justify-content: space-between; padding-top: 30px; border-top: 2px solid rgba(17,19,24,.1); }
.wx-h { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.wx-h span { font: 600 26px/1 var(--font-mono); opacity: .6; }
.wx-h b { font: 800 34px/1 var(--font-display); letter-spacing: -.02em; }
`,
}
