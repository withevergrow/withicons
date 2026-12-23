import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// The same small travel screen twice: once with every icon from one style (Line), once with a different style in every
// spot. Only the icons change, so the clash is the icons' doing.
const ROWS = [['plane', 'Flights', 'solid'], ['bed', 'Hotel', 'pixel'], ['map-pin', 'Map', 'kawaii'], ['camera', 'Photos', 'engrave']]
const NAV = [['home', 'gloss'], ['search', 'line'], ['heart', 'sticker'], ['user', 'retro']]
const screen = mixed => `<div class="s"><b class="s-t">My trip</b>
  <div class="s-l">${ROWS.map(([n, t, st]) => `<div class="s-r"><span class="s-i">${icon(n, mixed ? st : 'line', 76, INK)}</span><span>${t}</span></div>`).join('')}</div>
  <div class="s-n">${NAV.map(([n, st]) => icon(n, mixed ? st : 'line', 68, mixed && st === 'gloss' ? C.gloss.text : INK)).join('')}</div></div>`
const col = (mixed, ic, text) => `<div class="c">${screen(mixed)}<span class="v ${mixed ? 'v--no' : 'v--ok'}">${icon(ic, 'line', 52, '#fff')}${text}</span></div>`

export default {
  alt: 'The same travel app screen shown twice. On the left every icon is in one thin outline style, marked with a tick and the words One style. On the right each icon comes from a different style, from pixel to glossy, marked with a cross and the words Mixed styles',
  bg: `linear-gradient(90deg, #E6F3EB 0 50%, #F3E9E4 50% 100%)`,
  art: () => at(col(false, 'check', 'One style'), { x: 0, y: 64, w: 800, h: 872 }) + at(col(true, 'close', 'Mixed styles'), { x: 800, y: 64, w: 800, h: 872 }),
  css: `
.c { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: space-between; }
.s { box-sizing: border-box; width: 580px; height: 752px; border-radius: 52px; background: #fff; padding: 44px 44px 0; display: flex; flex-direction: column; box-shadow: 0 2px 0 rgba(17,19,24,.05), 0 44px 70px -40px rgba(17,19,24,.55); }
.s-t { font: 800 56px/1 var(--font-display); letter-spacing: -.035em; }
.s-l { flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; padding: 14px 0; }
.s-r { display: flex; align-items: center; gap: 30px; font: 600 42px/1 var(--font-display); letter-spacing: -.02em; }
.s-i { display: grid; place-items: center; width: 104px; height: 104px; border-radius: 28px; background: #F4F5F8; }
.s-n { margin: 0 -44px; padding: 26px 48px 30px; display: flex; justify-content: space-between; border-top: 2px solid ${rgba(INK, 0.1)}; }
.v { display: flex; align-items: center; gap: 16px; padding: 18px 40px 18px 30px; border-radius: 999px; color: #fff; font: 800 44px/1 var(--font-display); letter-spacing: -.02em; }
.v--ok { background: #17693F; } .v--no { background: #8F2F14; }
`,
}
