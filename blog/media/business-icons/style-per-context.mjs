import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// One growth icon, three jobs: a line icon beside the text of a report page, small solid icons in dashboard rows,
// and one big Soft 3D icon on a pitch deck cover. The label under each names the job and the style.
const B = C.line.text, W = 460, H = 640, Y = 100, X = i => 70 + i * 500
const bars = ws => ws.map(w => `<i style="width:${w}%"></i>`).join('')
const ROWS = [['trending-up', 'Growth', '+40%'], ['users', 'Clients', '12'], ['target', 'Goal', '96%'], ['calendar', 'Launch', 'Q3']]
const cap = (job, style) => `<div class="sc-cap"><b>${job}</b><span>${style}</span></div>`

export default {
  alt: 'Three mockups of the same growth icon: a thin blue line icon next to text on a report page, small solid icons in the rows of a dashboard, and one big Soft 3D icon on a dark pitch deck cover titled Growth plan',
  bg: 'linear-gradient(160deg, #F6F4EF 0%, #E9E5DB 100%)',
  art: () => [
    at(`<div class="sc-p"><div class="sc-rh">${icon('trending-up', 'line', 76, B)}<b>Growth</b></div><div class="sc-tx">${bars([100, 94, 98, 62])}</div>
      <div class="sc-ch">${[34, 46, 58, 76, 100].map((h, i) => `<i style="height:${h}%;background:${i === 4 ? B : rgba(B, 0.25)}"></i>`).join('')}</div><div class="sc-tx">${bars([100, 90, 48])}</div></div>`, { x: X(0), y: Y, w: W, h: H }),
    at(`<div class="sc-p is-dash"><b class="sc-dt">This month</b>${ROWS.map(([n, l, v]) => `<div class="sc-r">${icon(n, 'solid', 42, INK)}<span>${l}</span><b>${v}</b></div>`).join('')}</div>`, { x: X(1), y: Y, w: W, h: H }),
    at(`<div class="sc-p is-pitch">${icon('trending-up', 'soft3d', 330)}<b>Growth<br>plan</b></div>`, { x: X(2), y: Y, w: W, h: H }),
    at(cap('Report', 'Line'), { x: X(0), y: 786, w: W }),
    at(cap('Dashboard', 'Solid, small'), { x: X(1), y: 786, w: W }),
    at(cap('Pitch cover', 'Soft 3D, big'), { x: X(2), y: 786, w: W }),
  ].join(''),
  css: `
.sc-p { box-sizing: border-box; height: 100%; padding: 46px 42px; border-radius: 20px; background: #fff; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 44px 80px -44px rgba(70,55,20,.6); display: flex; flex-direction: column; color: ${INK}; }
.sc-rh { display: flex; align-items: center; gap: 20px; }
.sc-rh b { font: 800 56px/1 var(--font-display); letter-spacing: -.035em; }
.sc-tx { display: flex; flex-direction: column; gap: 17px; margin-top: 34px; }
.sc-tx i { height: 11px; border-radius: 6px; background: ${rgba(INK, 0.15)}; }
.sc-ch { flex: 1; margin-top: 36px; display: flex; align-items: flex-end; gap: 16px; border-bottom: 3px solid ${rgba(INK, 0.2)}; }
.sc-ch i { flex: 1; border-radius: 8px 8px 0 0; }
.sc-p.is-dash { padding: 46px 32px 24px; }
.sc-dt { font: 800 44px/1 var(--font-display); letter-spacing: -.03em; margin: 0 10px 22px; }
.sc-r { flex: 1; display: flex; align-items: center; gap: 18px; padding: 0 10px; border-top: 2px solid ${rgba(INK, 0.1)}; }
.sc-r span:not(.hk-icon) { flex: 1; font: 600 36px/1 var(--font-display); letter-spacing: -.02em; color: #4A505D; }
.sc-r b { font: 800 42px/1 var(--font-display); letter-spacing: -.03em; }
.sc-p.is-pitch { background: linear-gradient(160deg, #1D2A5C, #10162F); color: #fff; align-items: center; justify-content: space-between; }
.sc-p.is-pitch b { align-self: flex-start; font: 800 78px/.95 var(--font-display); letter-spacing: -.04em; }
.sc-cap { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.sc-cap b { font: 800 48px/1 var(--font-display); letter-spacing: -.03em; color: ${INK}; }
.sc-cap span { font: 600 36px/1 var(--font-display); letter-spacing: -.02em; color: #4A505D; }
`,
}
