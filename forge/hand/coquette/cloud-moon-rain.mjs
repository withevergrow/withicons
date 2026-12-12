// forge/hand/coquette/cloud-moon-rain.mjs — a big gold crescent moon up-left behind a plump blush cloud, three rose rain
// streaks below, and a small bow tied on the cloud's right shoulder.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const cloud = k.union(k.disc(9.6, 13.6, 3.4), k.disc(14.2, 10.8, 4.4), k.disc(18.4, 13.8, 3), k.pill(6.2, 12.8, 21.6, 17.6))
  const moon = k.cut(k.disc(7.4, 7.6, 5.2), k.disc(10.2, 5.4, 4.2))
  return paint([
    k.gold(k.moat(moon, cloud, 0.7), { plate: 'A' }),
    k.rose(k.tube('M9.6 19.6 L8.6 21.8 M13.8 19.6 L12.8 21.8 M18 19.6 L17 21.8', 1.9), { plate: 'S' }),
    k.body(cloud),
    k.bow(19.2, 10.8, 0.46, 18),
  ].flat(Infinity).filter(Boolean))
}
