// Turns the data into sets of points. All sets have the same number of points, so any set can fly into any other.
import * as THREE from 'three'
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js'
import { CARS, MODELS, carGeometry } from './cars'
import { clamp, heightAt, heights, json, pixels, rnd, type Heights, type Pixels } from './data'

/** p: x, y, z, speed. h2: change of height once the wave has passed. c: one set of colours per step of the wave (4th value: size). */
export type Set = { p: Float32Array; h2: Float32Array; c: Uint8Array[] }
type RGB = readonly number[]
const blank = (n: number, steps = 1): Set => ({ p: new Float32Array(n * 4), h2: new Float32Array(n), c: Array.from({ length: steps }, () => new Uint8Array(n * 4)) })
const put = (o: Set, i: number, x: number, y: number, z: number, col: RGB, size = 128, speed = 0) => {
  const k = i * 4; o.p[k] = x; o.p[k + 1] = y; o.p[k + 2] = z; o.p[k + 3] = speed
  for (const c of o.c) { c[k] = col[0]; c[k + 1] = col[1]; c[k + 2] = col[2]; c[k + 3] = size }
}
export const turbo = (x: number): RGB => [34.61 + x * (1172.33 - x * (10793.56 - x * (33300.12 - x * (38394.49 - x * 14825.05)))), 23.31 + x * (557.33 + x * (1225.33 - x * (3574.96 - x * (1073.77 + x * 707.56)))), 27.2 + x * (3211.1 - x * (15327.97 - x * (27814 - x * (22569.18 - x * 6838.66))))].map((v) => clamp(v, 0, 255))
const ramp = (s: RGB[], t: number): RGB => { const k = clamp(t) * (s.length - 1), i = Math.min(s.length - 2, k | 0), f = k - i; return s[i].map((v, j) => v + (s[i + 1][j] - v) * f) }

/** Points on the left of one set go to the left of the next, so the cloud streams instead of turning to noise. */
function arrange(set: Set, n: number, slot: Uint32Array): Set {
  const key = new Uint16Array(n), count = new Uint32Array(65537); let lo = 1e9, hi = -1e9
  for (let i = 0; i < n; i++) { const x = set.p[i * 4]; if (x < lo) lo = x; if (x > hi) hi = x }
  for (let i = 0; i < n; i++) { key[i] = clamp((set.p[i * 4] - lo) / (hi - lo) + (rnd() - 0.5) * 0.1) * 65535; count[key[i] + 1]++ }
  for (let i = 0; i < 65536; i++) count[i + 1] += count[i]
  const o = blank(n, set.c.length)
  for (let i = 0; i < n; i++) { const t = slot[count[key[i]]++] * 4, k = i * 4; for (let m = 0; m < 4; m++) o.p[t + m] = set.p[k + m]; for (let s = 0; s < o.c.length; s++) for (let m = 0; m < 4; m++) o.c[s][t + m] = set.c[s][k + m]; o.h2[t / 4] = set.h2[i] }
  return o
}
function grid(n: number, w: number, h: number, each: (i: number, u: number, v: number) => void) {
  const cols = Math.ceil(Math.sqrt((n * w) / h)), rows = Math.ceil(n / cols)
  for (let i = 0; i < n; i++) each(i, ((i % cols) + 0.5) / cols, (((i / cols) | 0) + 0.5) / rows)
}
const at = (p: Pixels, u: number, v: number) => (Math.min(p.h - 1, (v * p.h) | 0) * p.w + Math.min(p.w - 1, (u * p.w) | 0)) * 4
const flat = (o: Set, i: number, u: number, v: number, size: [number, number], a: Heights, b: Heights) => { const y = heightAt(a, u, v); o.p.set([(u - 0.5) * size[0], y, (v - 0.5) * size[1], 0], i * 4); o.h2[i] = a === b ? 0 : heightAt(b, u, v) - y }

/** Everything a scene needs besides its pictures. */
export type Part = { set: Set; heights: Heights[]; list: [number, number, number][] }
type Make = (n: number, phone: boolean) => Promise<{ set: Set; heights?: Heights[]; list?: [number, number, number][] }>

const shura: Make = async (n, phone) => {
  const [p17, p26, a, b] = await Promise.all([pixels('shura2017.webp', phone, 900), pixels('shura2026.webp', phone, 900), heights('shura2017_h.png', -0.6, 0.4, 0.34), heights('shura2026_h.png', -0.6, 0.4, 0.34)]), o = blank(n, 2), pic = [p17, p26]
  grid(n, 18, 11, (i, u, v) => { flat(o, i, u, v, [12, 7.333], a, b); for (const s of [0, 1]) { const k = at(pic[s], u, v); for (let m = 0; m < 3; m++) o.c[s][i * 4 + m] = pic[s].d[k + m]; o.c[s][i * 4 + 3] = 128 } })
  return { set: o, heights: [a, b] }
}
const lagoon: Make = async (n, phone) => {
  const [base, t, h] = await Promise.all([pixels('lagoon.webp', phone, 800), pixels('turbidity.webp', phone, 1750), heights('lagoon_h.png', -0.42, 0.28, 0.5)]), o = blank(n, 10), lut = Array.from({ length: 256 }, (_, i) => turbo(i / 255))
  grid(n, 67, 73, (i, u, v) => {
    flat(o, i, u, v, [11, 11.985], h, h); const k = at(base, u, v)
    for (let y = 0; y < 10; y++) {
      const U = ((y % 5) + u) / 5, V = ((y / 5) | 0) + v, on = t.d[at(t, U, (V + 2) / 4)] > 128, c = lut[t.d[at(t, U, V / 4)]]
      for (let m = 0; m < 3; m++) o.c[y][i * 4 + m] = on ? c[m] : base.d[k + m] * 0.62
      o.c[y][i * 4 + 3] = 128
    }
  })
  return { set: o, heights: [h] }
}
const jeddah: Make = async (n) => {
  const [m, st] = await Promise.all([pixels('jeddah.png', false, 600), json<[number, number, number][]>('stations.json')]), o = blank(n), line: number[] = [], fill: number[] = []
  for (let i = 0; i < m.w * m.h; i++) if (m.d[i * 4 + 1] > 118) line.push(i); else if (m.d[i * 4] > 128) fill.push(i)
  const cut = (n * 0.34) | 0, cut2 = (n * 0.64) | 0, col = [[255, 168, 104], [104, 255, 206], [110, 186, 255]]
  for (let i = 0; i < n; i++) {
    if (i < cut) { const [x, y, k] = st[i % st.length], up = Math.pow(rnd(), 1.3), a = rnd() * 6.283, r = 0.022 * (k ? 1.4 : 1); put(o, i, x * 5.7 + Math.cos(a) * r, up * (k ? 1.9 : 0.34), y * 5.7 + Math.sin(a) * r, col[k], 100) }
    else { const L = i < cut2, q = L ? line[(rnd() * line.length) | 0] : fill[(rnd() * fill.length) | 0]; put(o, i, (((q % m.w) + rnd()) / m.w - 0.5) * 6.84, 0, ((((q / m.w) | 0) + rnd()) / m.h - 0.5) * 12, L ? [96, 170, 186] : [20, 58, 74], 100) }
  }
  return { set: o, list: st }
}
const khulays: Make = async (n, phone) => {
  const [L, F, h, extra] = await Promise.all([pixels('khulays_lines.webp', phone, 1280), pixels('khulays_farm.webp', false, 512), heights('khulays_h.png', 0, 1.5), json<{ points: [number, number, number][] }>('khulays.json')]), o = blank(n, 2)
  grid(n, 12, 12.78, (i, u, v) => {
    flat(o, i, u, v, [12, 12.78], h, h); const y = o.p[i * 4 + 1] / 1.5, k = at(L, u, v), f = F.d[at(F, u, v)] / 255
    const g = ramp([[14, 44, 54], [30, 74, 82], [92, 104, 92], [176, 150, 112], [236, 214, 176]], y * 1.5), c = L.d[k] / 255
    for (const s of [0, 1]) { const r = L.d[k + 1 + s] / 255, rc = s ? [255, 122, 92] : [242, 211, 171]; for (let m = 0; m < 3; m++) o.c[s][i * 4 + m] = clamp((g[m] + c * 60) * (1 - f * 0.6) + [70, 150, 96][m] * f * 0.6 + (rc[m] - g[m]) * r, 0, 255); o.c[s][i * 4 + 3] = 118 }
  })
  return { set: o, heights: [h], list: extra.points }
}
const road: Make = async (n) => {
  const o = blank(n), geo = Array.from({ length: MODELS }, (_, m) => carGeometry(m)); let i = 0; const share = ((n * 0.42) / CARS.length) | 0, v = new THREE.Vector3(), skin = [1, 0.12, 0.08]
  for (const c of CARS) {
    const s = new MeshSurfaceSampler(new THREE.Mesh(geo[c.model])).build(), nrm = new THREE.Vector3()
    for (let k = 0; k < share; k++) { s.sample(v, nrm); const q = v.y > 0.29 && nrm.y < 0.8 ? 1 : v.y < 0.08 ? 2 : 0; put(o, i++, c.x + v.x * c.dir, v.y, c.z + v.z * c.dir, c.tint.map((p) => clamp(p * skin[q] * (0.55 + 0.45 * clamp(nrm.y + 0.4)), 0, 255)), 74, c.v) }
  }
  while (i < n) {
    const r = rnd(), x = (rnd() * 2 - 1) * 9
    if (r < 0.12) put(o, i++, x, 0.004, [-2.25, 2.25][i & 1] + (rnd() - 0.5) * 0.04, [190, 214, 218], 84)
    else if (r < 0.2) put(o, i++, Math.floor(x / 0.9) * 0.9 + rnd() * 0.45, 0.004, [-1.1, 0, 1.1][i % 3] + (rnd() - 0.5) * 0.04, [208, 226, 228], 84)
    else if (r < 0.68) put(o, i++, x, 0, rnd() * 4.5 - 2.25, [26, 48, 58], 110)
    else put(o, i++, x, -0.01, (rnd() < 0.5 ? -1 : 1) * (2.3 + rnd() * 4.7), [14, 42, 53], 110)
  }
  return { set: o }
}
const city: Make = async (n, phone) => {
  const f = await pixels('city.png', phone), o = blank(n), m = (f.w * f.h) / 2, stops = [[26, 66, 132], [34, 134, 176], [92, 214, 200], [246, 214, 150], [255, 150, 98], [255, 226, 206]]
  for (let i = 0; i < n; i++) { const k = (i % m) * 4, v = (c: number) => (f.d[k + c] * 256 + f.d[k + m * 4 + c]) / 65535, y = v(1) * 220 - 5; put(o, i, (v(0) - 0.5) * 13, (y * 13) / 380, (v(2) - 0.5) * 13, ramp(stops, Math.pow(clamp(y / 190), 0.62)), 88) }
  return { set: o }
}
const earth: Make = async (n, phone) => {
  const e = await pixels('earth.webp', phone, 1400), o = blank(n), R = 4, d = Math.PI / 180
  for (let i = 0; i < n; i++) {
    const lat = Math.asin(1 - (2 * (i + 0.5)) / n) / d, lon = ((i * 137.50776405) % 360) - 180, k = at(e, (lon + 180) / 360, (90 - lat) / 180), b = (lon - 39.2) * d, c = Math.cos(lat * d) * R
    const x = c * Math.sin(b), sea = e.d[k + 2] > e.d[k] * 1.25 && e.d[k] < 90, lit = clamp(0.62 - x * 0.12, 0.12, 1)
    put(o, i, x, Math.sin(lat * d) * R, c * Math.cos(b), (sea ? [10, 48, 78] : [e.d[k], e.d[k + 1], e.d[k + 2]]).map((q) => q * lit), 120)
  }
  return { set: o }
}
const ORDER = [earth, shura, lagoon, jeddah, khulays, road, city]
export const SCENES = ORDER.length

/** Hands over one scene at a time, in the order the page shows them. */
export async function* makeParts(n: number, phone: boolean): AsyncGenerator<Part> {
  const slot = new Uint32Array(n); for (let i = 0; i < n; i++) slot[i] = i
  for (let i = n - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0, t = slot[i]; slot[i] = slot[j]; slot[j] = t }
  for (const f of ORDER) { const p = await f(n, phone); yield { set: arrange(p.set, n, slot), heights: p.heights ?? [], list: p.list ?? [] }; await new Promise((r) => setTimeout(r)) }
}
