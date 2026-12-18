import { at, tile, icon, C, rgba, INK } from '../tools/hero-kit.mjs'

// Pure artwork: on soft violet paper, a big hamburger tile turns into a close (X) tile (top left), and a phone-sized
// app card on the right shows the two jobs: a header with the menu button labelled "Menu" (navigation), and list rows
// with kebab dots, one of them open as a small actions popover (Edit, Share, Delete).
const V = C.duo
const row = (w, open) => `<div class="mi-row${open ? ' is-open' : ''}"><i class="mi-dot"></i><span style="width:${w}px"></span><em>${icon('more-vertical', 'line', 40, open ? V.text : '#6B7080')}</em></div>`
const pop = () => `<div class="mi-pop">
  <div>${icon('pencil', 'line', 34, INK)}<b>Edit</b></div>
  <div>${icon('share', 'line', 34, INK)}<b>Share</b></div>
  <div class="is-red">${icon('trash', 'line', 34, '#D9363E')}<b>Delete</b></div>
</div>`
const phone = () => `<div class="mi-app">
  <div class="mi-bar"><span class="mi-btn">${icon('menu', 'line', 44, INK)}<b>Menu</b></span><span class="mi-logo"></span>${icon('search', 'line', 40, INK)}</div>
  ${row(250)}${row(300, true)}${row(210)}${row(270)}
</div>`

export default {
  alt: 'Artwork: a hamburger menu tile turning into a close X tile, beside an app card with a labelled Menu button and list rows with vertical three-dot menus, one open showing Edit, Share and Delete',
  bg: `radial-gradient(${rgba(INK, 0.08)} 2px, transparent 2.5px) 0 0 / 36px 36px, radial-gradient(90% 80% at 75% 40%, ${V.soft} 0%, #F7F4FF 60%, #FBF8F3 100%)`,
  art: () => [
    tile('menu', 'solid', { x: 190, y: 190, size: 210, tone: 'color', label: '' }),
    at(`<svg width="150" height="60" viewBox="0 0 150 60" fill="none"><path d="M8 30 H128" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M110 12 L134 30 L110 48" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`, { x: 420, y: 265 }),
    tile('close', 'solid', { x: 590, y: 190, size: 210, tone: 'card' }),
    at(`<span class="mi-tag">open</span>`, { cx: 295, cy: 450 }),
    at(`<span class="mi-tag">close</span>`, { cx: 695, cy: 450 }),
    at(phone(), { x: 880, y: 150 }),
    at(pop(), { x: 1040, y: 470 }),
  ].join(''),
  css: `
.mi-tag { font: 700 40px/1 var(--font-display); letter-spacing: -.02em; color: ${V.text}; }
.mi-app { width: 520px; box-sizing: border-box; padding: 0 0 26px; border-radius: 44px; background: #fff; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 60px 110px -40px rgba(40,20,90,.55); overflow: hidden; }
.mi-bar { display: flex; align-items: center; gap: 22px; padding: 30px 34px; border-bottom: 2px solid rgba(17,19,24,.07); }
.mi-btn { display: inline-flex; align-items: center; gap: 12px; padding: 12px 22px 12px 16px; border-radius: 18px; background: ${V.soft}; font: 800 34px/1 var(--font-display); letter-spacing: -.02em; }
.mi-logo { flex: 1; }
.mi-row { display: flex; align-items: center; gap: 22px; margin: 18px 22px 0; padding: 22px 18px; border-radius: 22px; }
.mi-row.is-open { background: ${V.soft}; }
.mi-row span { height: 22px; border-radius: 11px; background: rgba(17,19,24,.12); }
.mi-row em { margin-left: auto; display: grid; }
.mi-dot { width: 54px; height: 54px; border-radius: 16px; background: ${rgba(V.c, 0.22)}; }
.mi-pop { width: 300px; box-sizing: border-box; padding: 14px; border-radius: 28px; background: #fff; box-shadow: 0 2px 0 rgba(17,19,24,.05), 0 40px 80px -24px rgba(17,19,24,.5); border: 1.5px solid rgba(17,19,24,.06); }
.mi-pop div { display: flex; align-items: center; gap: 18px; padding: 18px 20px; border-radius: 16px; font: 700 34px/1 var(--font-display); color: ${INK}; letter-spacing: -.02em; }
.mi-pop div:first-child { background: rgba(17,19,24,.05); }
.mi-pop .is-red { color: #D9363E; }
`,
}
