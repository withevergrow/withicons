import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// Three menu icons side by side, each with an arrow down to the thing it opens: hamburger -> a navigation drawer
// (places), vertical dots -> a short list of actions for one item, grid -> an app switcher.
const V = C.duo.text, SOFT = C.duo.soft
const W = 450, GAP = 45, X0 = (1600 - 3 * W - 2 * GAP) / 2
const row = (n, t, cls = '') => `<div class="r ${cls}">${icon(n, 'line', 44)}<b>${t}</b></div>`
const app = (n, t) => `<div class="ap"><span>${icon(n, 'line', 58, V)}</span><b>${t}</b></div>`
const COLS = [
  ['menu', 'Hamburger', 'Places to go', `<div class="drawer"><div class="dr">${row('home', 'Home', 'on')}${row('shopping-bag', 'Shop')}${row('package', 'Orders')}${row('user', 'Account')}</div><div class="page"><i style="width:80%"></i><i></i><i></i><i style="width:60%"></i></div></div>`],
  ['more-vertical', 'Three dots', 'Actions for one item', `<div class="item"><span class="item__i">${icon('file-text', 'line', 44, V)}</span><b>Invoice 42</b><span class="item__d">${icon('more-vertical', 'line', 44, V)}</span></div><div class="pop">${row('pencil', 'Edit')}${row('copy', 'Duplicate')}${row('trash', 'Delete')}</div>`],
  ['layout-grid', 'Grid', 'Apps to switch to', `<div class="apps">${app('mail', 'Mail')}${app('calendar', 'Calendar')}${app('folder', 'Files')}${app('image', 'Photos')}</div>`],
]

export default {
  alt: 'Three menu icons side by side with what each one opens. Hamburger: a navigation drawer with Home, Shop, Orders and Account. Three vertical dots: Edit, Duplicate and Delete for one invoice. Grid: a switcher with four apps, Mail, Calendar, Files and Photos.',
  bg: 'linear-gradient(160deg, #F7F5FF 0%, #ECE8FF 100%)',
  art: () => COLS.map(([n, name, job, body], i) => {
    const x = X0 + i * (W + GAP)
    return at(`<div class="hd"><span class="hd__i">${icon(n, 'line', 84, '#fff')}</span><span class="hd__t"><b>${name}</b></span></div>`, { x, y: 90, w: W })
      + at(icon('arrow-down', 'line', 64, V), { x: x + 38, y: 252 })
      + at(`<span class="job">${job}</span>`, { x: x + 112, y: 264 })
      + at(`<div class="pn">${body}</div>`, { x, y: 340, w: W, h: 570 })
  }).join(''),
  css: `
.hd { display: flex; align-items: center; gap: 26px; }
.hd__i { width: 140px; height: 140px; border-radius: 38px; background: ${V}; display: grid; place-items: center; box-shadow: 0 26px 44px -24px ${rgba('#3C288C', 0.8)}; }
.hd__t b { font: 800 48px/1 var(--font-display); letter-spacing: -.03em; color: ${INK}; white-space: nowrap; }
.job { font: 700 33px/1.2 var(--font-display); color: ${V}; letter-spacing: -.01em; white-space: nowrap; }
.pn { position: relative; box-sizing: border-box; height: 100%; border-radius: 36px; background: #fff; overflow: hidden; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 50px 90px -44px ${rgba('#3C288C', 0.55)}; }
.r { display: flex; align-items: center; gap: 22px; height: 96px; padding: 0 26px; border-radius: 22px; color: ${INK}; }
.r b { font: 700 38px/1 var(--font-display); letter-spacing: -.02em; }
.r.on { background: ${SOFT}; color: ${V}; }
.drawer { height: 100%; display: flex; background: #D9D6E6; }
.dr { box-sizing: border-box; width: 330px; padding: 40px 22px; background: #fff; display: flex; flex-direction: column; gap: 18px; box-shadow: 20px 0 40px -14px rgba(17,19,24,.35); }
.page { flex: 1; padding: 60px 0 0 30px; display: flex; flex-direction: column; gap: 32px; }
.page i { height: 22px; border-radius: 11px 0 0 11px; background: #BDB8D2; }
.item { display: flex; align-items: center; gap: 20px; margin: 30px 26px 0; padding: 16px 16px 16px 20px; border-radius: 24px; background: #F4F2FC; }
.item b { flex: 1; font: 700 36px/1 var(--font-display); letter-spacing: -.02em; }
.item > span { display: grid; place-items: center; }
.item__d { width: 72px; height: 72px; border-radius: 18px; background: #DAD2FF; }
.pop { position: absolute; right: 26px; top: 152px; width: 330px; box-sizing: border-box; padding: 20px 14px; border-radius: 28px; background: #fff; border: 2px solid ${rgba(INK, 0.1)}; box-shadow: 0 30px 50px -20px rgba(17,19,24,.4); }
.pop .r { height: 100px; }
.apps { box-sizing: border-box; height: 100%; padding: 46px 36px; display: grid; grid-template-columns: 1fr 1fr; align-content: space-evenly; gap: 26px; }
.ap { display: flex; flex-direction: column; align-items: center; gap: 18px; }
.ap span { width: 132px; height: 132px; border-radius: 36px; background: ${SOFT}; display: grid; place-items: center; }
.ap b { font: 700 36px/1 var(--font-display); letter-spacing: -.02em; }
`,
}
