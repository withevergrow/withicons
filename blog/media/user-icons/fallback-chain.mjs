import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// The fallback chain as three questions, left to right: a photo (a drawn avatar in a photo frame stands in for it), then
// initials on a colour, then the neutral user-circle. Each arrow between the cards says "No".
const B = C.line
const W = 390, GAP = 116, X0 = (1600 - 3 * W - 2 * GAP) / 2, Y = 190, H = 620
const step = (i, q, pic, out, sub) => at(`<div class="fc"><span class="fc__q">${q}</span>${pic}<div class="fc__out"><b>${out}</b><span>${sub}</span></div></div>`, { x: X0 + i * (W + GAP), y: Y, w: W, h: H })
const no = i => at(`<div class="no"><b>No</b><svg width="84" height="48" viewBox="0 0 84 48" fill="none"><path d="M6 24 H74 M56 6 L76 24 L56 42" stroke="${B.text}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`, { cx: X0 + (i + 1) * W + i * GAP + GAP / 2, cy: Y + 262 })

export default {
  alt: 'Three cards in a row showing what to put in an avatar circle. Is there a photo? Show the photo, drawn here as an avatar with braids. If not, is there a name? Show the initials AK on violet. If not, show the neutral user-circle icon.',
  bg: `linear-gradient(155deg, #F7F9FF 0%, #E3EAFF 100%)`,
  art: () => [
    step(0, 'Got a photo?', `<span class="pic pic--photo">${icon('avatar-woman-braids', 'soft3d', 262)}</span>`, 'Photo', 'The real person'),
    no(0),
    step(1, 'Got a name?', `<span class="pic pic--ini">AK</span>`, 'Initials', 'Same colour each time'),
    no(1),
    step(2, 'Neither yet?', `<span class="pic pic--ph">${icon('user-circle', 'line', 322, '#7A8190')}</span>`, 'User icon', 'Neutral placeholder'),
  ].join(''),
  css: `
.fc { box-sizing: border-box; height: 100%; padding: 40px 20px 44px; border-radius: 44px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 50px 90px -44px rgba(20,40,120,.5); }
.fc__q { padding: 16px 30px; border-radius: 999px; background: ${B.soft}; color: ${B.text}; font: 700 38px/1 var(--font-display); letter-spacing: -.02em; white-space: nowrap; }
.pic { box-sizing: border-box; width: 270px; height: 270px; border-radius: 50%; display: grid; place-items: center; overflow: hidden; }
.pic--photo { background: linear-gradient(180deg, #BFE3FF 0%, #E9F6FF 58%, #BFE6C4 58%, #A6D9AE 100%); box-shadow: inset 0 0 0 6px ${rgba(INK, 0.08)}; }
.pic--ini { background: #6A4BF0; color: #fff; font: 800 116px/1 var(--font-display); letter-spacing: -.03em; }
.pic--ph { background: #EEF0F5; overflow: visible; }
.pic--ph .hk-icon { margin: -26px; }
.pic--photo .hk-icon { align-self: end; margin-bottom: -22px; }
.fc__out { display: grid; gap: 14px; }
.fc__out b { font: 800 56px/1 var(--font-display); color: ${INK}; letter-spacing: -.035em; }
.fc__out span { font: 600 32px/1.1 var(--font-display); color: #5A606D; white-space: nowrap; }
.no { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.no b { font: 800 40px/1 var(--font-display); color: ${B.text}; }
`,
}
