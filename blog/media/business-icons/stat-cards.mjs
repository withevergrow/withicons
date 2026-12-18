import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// Four stat cards in a row on a slide: a duo icon in a tinted circle, a big number and a short label each,
// under a small slide heading. Example numbers only.
const CARDS = [['trending-up', '+40%', 'Revenue'], ['users', '12', 'New clients'], ['target', '96%', 'On target'], ['calendar', 'Q3', 'Launch']]
const W = 300, GAP = 36, X0 = (1600 - (4 * W + 3 * GAP)) / 2

export default {
  alt: 'A slide with four white stat cards in a row, each with a violet icon in a soft circle, a big number and a short label: +40% revenue, 12 new clients, 96% on target and Q3 launch',
  bg: `linear-gradient(160deg, #F7F5FF 0%, #ECE8FF 100%)`,
  art: () => [
    at(`<div class="sl"></div>`, { x: 110, y: 110, w: 1380, h: 780 }),
    at(`<div class="sl-h"><span>Results</span><b>Our year in numbers</b></div>`, { x: X0, y: 190 }),
    ...CARDS.map(([n, num, label], i) => at(`<div class="st"><span class="st-ic">${icon(n, 'duo', 84, C.duo.text)}</span><b>${num}</b><span class="st-l">${label}</span></div>`, { x: X0 + i * (W + GAP), y: 390, w: W })),
  ].join(''),
  css: `
.sl { height: 100%; border-radius: 28px; background: #fff; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 50px 100px -40px rgba(60,40,140,.45); }
.sl-h { display: flex; flex-direction: column; gap: 14px; }
.sl-h span { font: 700 28px/1 var(--font-mono); color: ${C.duo.text}; text-transform: uppercase; letter-spacing: .08em; }
.sl-h b { font: 800 64px/1 var(--font-display); color: ${INK}; letter-spacing: -.035em; }
.st { box-sizing: border-box; height: 380px; padding: 40px 34px; border-radius: 28px; background: #F7F7FB; border: 2px solid ${rgba(INK, 0.06)}; display: flex; flex-direction: column; gap: 16px; }
.st-ic { width: 128px; height: 128px; border-radius: 50%; background: ${C.duo.soft}; display: grid; place-items: center; }
.st b { font: 800 84px/1 var(--font-display); color: ${INK}; letter-spacing: -.045em; margin-top: 14px; }
.st-l { font: 600 32px/1.1 var(--font-display); color: #5A606D; }
`,
}
