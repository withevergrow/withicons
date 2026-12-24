// forge/hand/brutal/bell-ring.mjs: the bell swinging sound to both sides
import { brutal, a, p, t, l, s, sc, ci } from '../../styles/_brutal-hand-1.mjs'

const b = d => sc(d, 0.86, 12, 14)

export default function render() {
  return brutal('YOP', [a(p(b(ci(12, 19.4, 2.5)), 'O', 1.4)), p(b(ci(12, 4, 1.6)), 'O', 1.3), p(b('M12 4.4C15.8 4.4 18 7 18 10.6C18 14.4 18.8 15.6 20.4 17.2Q20.9 18.9 19.4 18.9L4.6 18.9Q3.1 18.9 3.6 17.2C5.2 15.6 6 14.4 6 10.6C6 7 8.2 4.4 12 4.4Z'), 'Y'), l(b('M6.8 15.6H17.2'), 1.2), s(t('M5.6 3.6C4 5 3.2 6.8 3.2 9.2M18.4 3.6C20 5 20.8 6.8 20.8 9.2', 'P', 1.9, 1.15))])
}
