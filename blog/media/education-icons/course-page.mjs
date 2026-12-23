import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// A made-up online course page: the lesson list on the left has one line icon per type of content plus a word and a detail
// (length, questions, due date), the open video lesson sits on the right, with a progress bar and its percentage below.
const G = C.sketch.text, GS = C.sketch.soft
const ITEMS = [['file-text', 'Reading', 'Done', 'done'], ['circle-play', 'Video lesson', '8 min', 'now'], ['file-question', 'Quiz', '5 questions'], ['clipboard-check', 'Assignment', 'Due Friday'], ['certificate', 'Certificate', 'At the end']]

export default {
  alt: 'An online course page called How plants grow: a list with one icon per content type, reading marked done, video lesson 8 min open, quiz with 5 questions, assignment due Friday and certificate at the end, next to a video player and a progress bar at 20 percent',
  bg: 'linear-gradient(160deg, #EEF6F1 0%, #D9EADF 100%)',
  art: () => at(`<div class="cp">
    <div class="cp-l"><b class="cp-t">How plants grow</b>${ITEMS.map(([n, l, d, st = '']) => `<div class="cp-i ${st}"><span class="cp-ic">${icon(n, 'line', 58, st === 'now' ? '#fff' : G)}</span><div><b>${l}</b><em>${d}</em></div>${st === 'done' ? icon('check', 'line', 48, G) : ''}</div>`).join('')}</div>
    <div class="cp-r">
      <div class="cp-v"><span class="cp-art">${icon('sprout', 'duo', 230, '#BFE8CF')}</span><span class="cp-play">${icon('play', 'solid', 74, G)}</span><div class="cp-s"><i><u></u></i><span>8:00</span></div></div>
      <div class="cp-p"><span class="cp-ic">${icon('chart-bar-increasing', 'line', 58, G)}</span><div><div class="cp-pt"><b>Progress</b><b>20%</b></div><div class="cp-bar"><i></i></div></div></div>
    </div></div>`, { x: 72, y: 72, w: 1456, h: 856 }),
  css: `
.cp { height: 100%; display: grid; grid-template-columns: 590px 1fr; border-radius: 32px; overflow: hidden; background: #fff; color: ${INK}; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 50px 90px -46px rgba(20,70,45,.6); }
.cp-l { padding: 46px 34px 34px; background: #F7FAF8; border-right: 2px solid ${rgba(INK, 0.08)}; display: flex; flex-direction: column; gap: 10px; }
.cp-t { font: 800 54px/1 var(--font-display); letter-spacing: -.035em; margin: 0 14px 22px; }
.cp-i { flex: 1; display: flex; align-items: center; gap: 24px; padding: 0 24px 0 14px; border-radius: 24px; }
.cp-i > div { flex: 1; display: flex; flex-direction: column; gap: 10px; }
.cp-i b { font: 700 38px/1 var(--font-display); letter-spacing: -.025em; }
.cp-i em { font: 600 31px/1 var(--font-display); font-style: normal; letter-spacing: -.01em; color: #4A505D; }
.cp-ic { flex: none; width: 92px; height: 92px; border-radius: 24px; background: ${GS}; display: grid; place-items: center; }
.cp-i.now { background: ${G}; color: #fff; } .cp-i.now em { color: #fff; } .cp-i.now .cp-ic { background: rgba(255,255,255,.16); }
.cp-r { padding: 46px; display: flex; flex-direction: column; gap: 40px; }
.cp-v { position: relative; flex: 1; border-radius: 28px; background: linear-gradient(160deg, #1C5A3A, #0E3422); overflow: hidden; }
.cp-art { position: absolute; left: 0; right: 0; top: 48px; display: grid; place-items: center; }
.cp-play { position: absolute; left: 50%; top: 420px; translate: -50% -50%; width: 150px; height: 150px; border-radius: 50%; background: #fff; display: grid; place-items: center; box-shadow: 0 20px 40px -16px rgba(0,0,0,.6); }
.cp-s { position: absolute; left: 36px; right: 36px; bottom: 32px; display: flex; align-items: center; gap: 24px; color: #fff; font: 700 32px/1 var(--font-display); }
.cp-s i { flex: 1; height: 12px; border-radius: 6px; background: rgba(255,255,255,.3); } .cp-s u { display: block; width: 30%; height: 100%; border-radius: 6px; background: #fff; }
.cp-p { display: flex; align-items: center; gap: 26px; }
.cp-p > div { flex: 1; }
.cp-pt { display: flex; justify-content: space-between; font: 700 40px/1 var(--font-display); letter-spacing: -.025em; } .cp-pt b { font-weight: 700; }
.cp-bar { margin-top: 20px; height: 22px; border-radius: 11px; background: ${GS}; } .cp-bar i { display: block; width: 20%; height: 100%; border-radius: 11px; background: ${G}; }
`,
}
