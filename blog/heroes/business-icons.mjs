import { at, tile, icon, win, C, rgba, INK } from '../tools/hero-kit.mjs'

// Pure artwork: a results slide in a white window (three stat cards, each a duo icon + big number + short label, over a
// small rising bar chart), with a big Soft 3D growth arrow breaking out of its top-right corner and three dimensional
// business tiles (Luxe target, Soft 3D handshake, Soft 3D briefcase) floating on the left, all on a calm blue backdrop.
const B = C.luxe
const STATS = [['trending-up', '+40%', 'Revenue'], ['users', '12', 'Clients'], ['target', '96%', 'On target']]
const BARS = [38, 52, 48, 70, 84, 100]
const stat = ([n, num, label]) => `<div class="bz-stat"><span class="bz-ic">${icon(n, 'duo', 56, C.duo.text)}</span><b>${num}</b><span>${label}</span></div>`
const chart = () => `<div class="bz-chart">${BARS.map((h, i) => `<i style="height:${h}%;${i === BARS.length - 1 ? `background:${B.c}` : ''}"></i>`).join('')}</div>`

export default {
  alt: 'Artwork of a results slide in a white window with three stat cards for revenue, clients and target over a rising bar chart, a big green 3D growth arrow at its corner, and 3D target, handshake and briefcase icons floating on a blue background',
  bg: `radial-gradient(60% 70% at 72% 40%, ${rgba('#FFFFFF', 0.9)} 0%, transparent 70%), linear-gradient(150deg, #EEF2FF 0%, #DDE4FF 100%)`,
  art: () => [
    win('Q3 review', `<div class="bz-row">${STATS.map(stat).join('')}</div>${chart()}`, { x: 710, y: 210, w: 720, h: 540 }),
    at(icon('trending-up', 'soft3d', 210), { x: 1200, y: 125 }),
    tile('target', 'luxe', { x: 240, y: 150, size: 190, tone: 'card', rot: -6 }),
    tile('handshake', 'soft3d', { x: 460, y: 300, size: 170, tone: 'card', rot: 5 }),
    tile('briefcase', 'soft3d', { x: 230, y: 400, size: 160, tone: 'card', rot: -3 }),
  ].join(''),
  css: `
.bz-row { display: flex; gap: 22px; }
.bz-stat { flex: 1; box-sizing: border-box; padding: 24px 22px; border-radius: 24px; background: #F6F7FC; display: flex; flex-direction: column; gap: 10px; }
.bz-ic { width: 84px; height: 84px; border-radius: 50%; background: ${C.duo.soft}; display: grid; place-items: center; }
.bz-stat b { font: 800 60px/1 var(--font-display); letter-spacing: -.04em; color: ${INK}; margin-top: 6px; }
.bz-stat > span:last-child { font: 600 26px/1 var(--font-display); color: #5A606D; }
.bz-chart { display: flex; align-items: flex-end; gap: 18px; height: 150px; margin-top: 30px; padding: 0 6px; border-bottom: 3px solid ${rgba(INK, 0.12)}; }
.bz-chart i { flex: 1; border-radius: 10px 10px 0 0; background: ${rgba(B.c, 0.22)}; }
`,
}
