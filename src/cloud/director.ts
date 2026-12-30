// Decides what the engine shows from how far the page is scrolled. One smooth camera path runs through the whole site.
import type { Engine } from './engine'
import { clamp, lerp, step } from './data'

type V3 = [number, number, number]
type Stop = [number, V3, V3]
type Act = { of: string[]; set: number; size: number; glow: number; bg: V3; shift: number; sun?: V3; cam: Stop[] }
export const FNU = [2.55, 1.33, 2.76, 2.2, 2.33, 2.93, 2.1, 2.86, 2.54, 2.78]
const HOLD = 0.68 // part of each act spent on its shape; the rest is the flight to the next one

const acts = (aspect: number, phone: boolean): Act[] => {
  const cover = Math.min(12 / (aspect * 0.728), 7.33 / 0.728) * 0.9, x = phone ? 3.1 : 0, z = phone ? 2.3 : 0
  return [
    { of: ['top', 'about'], set: 0, size: 1.5, glow: 0.08, bg: [5, 14, 22], shift: 0.2, sun: [-0.9, 0.35, 0.42], cam: [[0, [-5, 2.6, 14], [0, 0, 0]], [0.5, [-0.6, 2.8, 12.4], [0, 0, 0]], [1, [2.4, 3.2, 10.6], [0, 0.4, 0]]] },
    { of: ['islands'], set: 1, size: 1.3, glow: 0.05, bg: [11, 34, 45], shift: document.documentElement.dir === 'rtl' ? 0.27 : 0, cam: [[0, [x, cover, z + 1.1], [x, 0, z]], [0.5, [x, cover * 0.84, z + 2.2], [x + 0.1, 0, z + 0.1]], [1, [1.2, 2.9, 5.9], [2.3, 0, 1]]] },
    { of: ['lagoon'], set: 2, size: 1.35, glow: 0.07, bg: [8, 26, 38], shift: 0.2, cam: [[0, [-5.5, 8, 10.5], [0, 0, 0.4]], [0.5, [1.4, 5.6, 9.6], [0.4, 0, 0.5]], [1, [7, 4.4, 6.6], [0.4, 0, 0]]] },
    { of: ['jeddah'], set: 3, size: 1.05, glow: 0.2, bg: [6, 20, 29], shift: 0.2, cam: [[0, [-10, 6.5, 3], [0, 0, 0]], [0.55, [-6.4, 3.4, 3.2], [0.1, 0.1, -0.4]], [1, [-4, 1.7, 1.4], [0.4, 0.25, -0.9]]] },
    { of: ['khulays'], set: 4, size: 1.2, glow: 0.13, bg: [7, 22, 31], shift: 0.2, cam: [[0, [-6.5, 7.5, 10], [0, 0, 0.3]], [0.5, [0.5, 4.8, 9.6], [0.2, 0.2, 0.4]], [1, [5.6, 3, 6.6], [0.2, 0.3, 0]]] },
    { of: ['road'], set: 5, size: 1.25, glow: 0.2, bg: [5, 19, 27], shift: 0.2, cam: [[0, [-5.5, 4.2, 7.5], [0, 0, 0.6]], [0.5, [-0.8, 2.7, 6.8], [0.2, 0.2, 1]], [1, [3.2, 1.7, 5.6], [0.4, 0.3, 1.2]]] },
    { of: ['workings'], set: 6, size: 1.45, glow: 0.3, bg: [5, 15, 25], shift: 0.18, cam: [[0, [10, 7.5, 10], [0, 1.4, 0]], [0.5, [0, 4.4, 9.8], [0, 1.6, 0]], [1, [-5.4, 2.4, 5], [0, 1.5, -0.5]]] },
    { of: ['skills', 'contact'], set: 0, size: 1.5, glow: 0.3, bg: [4, 11, 18], shift: 0.22, sun: [-0.72, 0.12, -0.7], cam: [[0, [-5, 2, 15], [0, 0, 0]], [0.5, [-1, 3, 12.6], [0, 0, 0]], [1, [1.2, 3.4, 11.4], [0, 0.2, 0]]] },
  ]
}
type Key = { at: number; v: number[]; rest?: boolean } // rest: the camera comes to a stop here
function path(list: Act[], phone: boolean): Key[] {
  const keys: Key[] = [], pull = (i: number, s: Stop) => { const k = phone && i !== 1 ? 1.34 : 1; return [...s[1].map((e, j) => s[2][j] + (e - s[2][j]) * k), ...s[2]] }
  list.forEach((a, i) => {
    for (const s of a.cam) keys.push({ at: i + s[0] * HOLD, v: pull(i, s), rest: i === 1 && s[0] === 0 })
    const next = list[i + 1]; if (!next) return
    const p = pull(i, a.cam[a.cam.length - 1]), q = pull(i + 1, next.cam[0]), m = p.map((v, k) => (v + q[k]) / 2)
    keys.push({ at: i + HOLD + (1 - HOLD) / 2, v: [m[0] * 1.15, m[1] * 1.12 + 0.8, m[2] * 1.15, m[3], m[4], m[5]] })
  })
  return keys
}
/** Passes through every stop without a sudden change of speed. */
function along(k: Key[], t: number) {
  let i = 0; while (i < k.length - 2 && t > k[i + 1].at) i++
  const a = k[i], b = k[i + 1], h = b.at - a.at, s = clamp((t - a.at) / h), s2 = s * s, s3 = s2 * s
  const slope = (n: number, c: number) => { const p = k[n - 1], m = k[n], q = k[n + 1]; if (!p || !q || m.rest) return 0; const x = m.at - p.at, y = q.at - m.at; return (((q.v[c] - m.v[c]) / y) * x + ((m.v[c] - p.v[c]) / x) * y) / (x + y) }
  return a.v.map((v, c) => (2 * s3 - 3 * s2 + 1) * v + (s3 - 2 * s2 + s) * h * slope(i, c) + (3 * s2 - 2 * s3) * b.v[c] + (s3 - s2) * h * slope(i + 1, c))
}

type Options = { calm: MediaQueryList; paused: () => boolean; onWaiting: (v: boolean) => void; onWave: (act: 'islands' | 'khulays', v: number) => void }
export function direct(E: Engine, o: Options) {
  const $ = (q: string) => document.querySelector<HTMLElement>(q)!, phone = () => innerWidth < 760
  const year = $('#year'), fnu = $('#fnu'), secs = $('#secs'), labels = ([['islands', 1, 0.72, 0.99, [3.3, 0.12, 1.5]], ['stop', 5, 0.3, 1, [0.4, 0.74, 1.65]], ['home', 7, 0.5, 2, [0, 1.47, 3.74]], ['here', 0, 0.55, 0.99, [0, 1.47, 3.74]]] as [string, number, number, number, V3][]).map(([k, act, a, b, at]) => ({ el: $(`[data-label=${k}]`), act, a, b, at, on: false }))
  const pins = [...document.querySelectorAll<HTMLElement>('main > section')].map((s) => ({ s, p: s.firstElementChild as HTMLElement, top: 0, h: 0, o: -1 }))
  let list: Act[] = [], keys: Key[] = [], spots: { top: number; hold: number; end: number }[] = [], cam: number[] | null = null, vh = 1, limit = 1, side = 1
  let last = 0, start = 0, rush = 0, seenY = scrollY, push = 0, pointer: [number, number] | null = null, slow = 0, ticks = 0, stopAt = 0, raf = 0, gate = HOLD, waiting = false
  const held: Record<string, number | null> = { islands: null, khulays: null }, sent: Record<string, number> = {}
  function measure() {
    side = document.documentElement.dir === 'rtl' ? -1 : 1; vh = innerHeight; list = acts(E.aspect, phone()); keys = path(list, phone()); limit = document.documentElement.scrollHeight - vh
    spots = list.map((a, i) => { const f = document.getElementById(a.of[0])!, l = document.getElementById(a.of[a.of.length - 1])!, end = l.offsetTop + l.offsetHeight; return { top: f.offsetTop, hold: Math.max(1, end - f.offsetTop - vh), end: i === list.length - 1 ? limit + vh : end } })
    for (const p of pins) { p.top = p.s.offsetTop; p.h = p.s.offsetHeight; p.o = -1 }
  }
  const wave = (i: number, q: number) => { if (i === 2) return clamp((q - 0.05) / 0.87); const k = i === 1 ? 'islands' : i === 4 ? 'khulays' : null; return k ? (held[k] ?? step(0.1, 0.55, q)) : 0 }
  function frame(now: number) {
    raf = requestAnimationFrame(frame); if (o.paused()) { last = 0; return }
    const raw = (now - last) / 1000, dt = Math.min(0.05, last ? raw : 0.016), t = now / 1000, still = o.calm.matches, y = scrollY; last = now
    if (!start) start = now
    const age = (now - start) / 1000, intro = still ? 1 : clamp(age / 3)
    rush = lerp(rush, still ? 0 : clamp(Math.abs(y - seenY) / dt / vh / 4), 1 - Math.exp(-dt * 4)); seenY = y
    // `want` is where the page is; `at` is how far we may go, because later scenes may still be loading.
    let n = 0; while (n < spots.length - 1 && y >= spots[n].end) n++
    const s = spots[n], q0 = clamp((y - s.top) / s.hold), o0 = n === spots.length - 1 ? 0 : clamp((y - s.top - s.hold) / (s.end - s.top - s.hold)), want = n + (o0 ? HOLD + o0 * (1 - HOLD) : q0 * HOLD)
    const open = E.ready() >= E.total ? list.length : E.ready() - 1 + HOLD; gate = Math.max(gate, Math.min(open, still ? open : gate + dt * 3)); if (want < gate) gate = Math.max(want, Math.min(gate, open)); if (E.ready() >= E.total && want <= gate) gate = list.length
    const at = Math.min(want, gate), wait = want > at + 0.02 && open < want; if (wait !== waiting) { waiting = wait; o.onWaiting(wait) }
    const i = Math.min(list.length - 1, Math.floor(at)), frac = at - i, q = Math.min(1, frac / HOLD), over = i === list.length - 1 ? 0 : clamp((frac - HOLD) / (1 - HOLD)), j = Math.min(i + 1, list.length - 1, over ? 99 : i), a = list[i], b = list[j], e = still ? +(over > 0.5) : step(0, 1, over)
    const goal = along(keys, still && over > 0.5 ? j : at)
    const k = 1 - Math.exp(-dt * 9); cam = cam && !still ? cam.map((v, n) => lerp(v, goal[n], k)) : goal
    const eye = cam.slice(0, 3) as V3, look = cam.slice(3) as V3, free = i === 1 ? q : 1
    if (!still) { eye[0] += Math.sin(t * 0.21) * 0.2 * free; eye[1] += Math.sin(t * 0.29) * 0.08 * free }
    push = lerp(push, pointer && !still && over === 0 && i !== 5 && i !== 6 && intro === 1 ? (i === 0 || i === 7 ? 0.7 : 0.9) : 0, 1 - Math.exp(-dt * 5))
    const wa = wave(i, q), wb = wave(j, 0), shift = lerp(a.shift, b.shift, e), sunA = a.sun ?? b.sun ?? [0, 0, 1], sunB = b.sun ?? sunA
    E.draw({ from: a.set, to: b.set, mix: over, waveA: wa, waveB: wb, intro, time: still ? 4 : t, rush, eye, look, fov: 40 + rush * 7, shift: phone() ? [0, i === 1 && !over ? -0.02 - q * 0.12 : -0.17] : [shift * side, 0], sizeA: a.size, sizeB: b.size, glow: lerp(a.glow, b.glow, e) + (still ? 0 : Math.sin(Math.PI * over) * 0.14 + (1 - intro) * 0.4), bg: a.bg.map((v, n) => lerp(v, b.bg[n], e)) as V3, sun: (over > 0.5 ? sunB : sunA) as V3, pointer, push })
    for (const [m, name] of [[1, 'islands'], [4, 'khulays']] as const) { if (i === m) { const v = Math.round(wa * 200) / 2; if (sent[name] !== v) { sent[name] = v; o.onWave(name, v) } } else if (held[name] !== null && i !== m) held[name] = null }
    if (i === 2) { const n = Math.min(9, Math.floor(wa * 9 + 0.35)), text = String(2017 + n); if (year.textContent !== text) { year.textContent = text; fnu.textContent = FNU[n].toFixed(2) } }
    for (const l of labels) {
      const on = l.act === i && q >= l.a && q <= l.b && over < 0.04 && intro === 1, p = on ? E.project(l.at) : null, show = !!p && p[2]
      if (l.act === 5) { if (on && !stopAt) stopAt = t; if (!on) stopAt = 0; const n = String(on ? (still ? 5 : Math.min(5, Math.floor(t - stopAt))) : 0); if (secs.textContent !== n) secs.textContent = n }
      if (show !== l.on) { l.on = show; l.el.style.opacity = show ? '1' : '0' }
      if (p) l.el.style.transform = `translate3d(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px,0) translateY(calc(-100% - 34px))`
    }
    for (const p of pins) {
      const top = p.top - y, bottom = top + p.h; if (top > vh * 1.2 || bottom < -vh * 0.2) { if (p.o !== 0) { p.o = 0; p.p.style.opacity = '0' } continue }
      const v = Math.round(1000 * Math.min(p.top === 0 ? 1 : step(0.62, 0.08, top / vh), p.s.id === 'contact' ? 1 : step(0.5, 0.92, bottom / vh))) / 1000; if (v !== p.o) { p.o = v; p.p.style.opacity = String(v) }
    }
    if (age > 5 && !document.hidden && raw < 0.25) { slow += raw; if (++ticks === 60) { if (slow / ticks > 0.0195) E.lighter(); slow = ticks = 0 } }
  }
  const move = (e: PointerEvent) => { if (e.pointerType === 'mouse') pointer = [(e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2] }, leave = () => { pointer = null }
  let wide = innerWidth; const size = () => { if (innerWidth === wide && phone()) return; wide = innerWidth; E.resize(); measure() } // phones change height when the address bar hides
  addEventListener('pointermove', move, { passive: true }); document.documentElement.addEventListener('pointerleave', leave); addEventListener('resize', size)
  measure(); document.fonts?.ready.then(measure); raf = requestAnimationFrame(frame)
  return { measure, hold(act: 'islands' | 'khulays', v: number) { held[act] = v / 100 }, stop() { cancelAnimationFrame(raf); removeEventListener('pointermove', move); removeEventListener('resize', size); document.documentElement.removeEventListener('pointerleave', leave) } }
}
