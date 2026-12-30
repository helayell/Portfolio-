// Cars drawn from side profiles. x points forward, 1.3 long, wheels on the ground. `kind` says what each part is made of.
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { clamp } from './data'

type Line = [number, number][]
type Shape = { deck: Line; roof: Line; belt: number }
const SHAPES: Shape[] = [
  { belt: 0.268, deck: [[-0.65, 0.19], [-0.635, 0.262], [-0.42, 0.284], [0.1, 0.28], [0.34, 0.262], [0.56, 0.222], [0.65, 0.15]], roof: [[-0.52, 0.27], [-0.27, 0.39], [-0.06, 0.408], [0.12, 0.386], [0.39, 0.262]] },
  { belt: 0.305, deck: [[-0.65, 0.22], [-0.64, 0.31], [-0.4, 0.322], [0.15, 0.318], [0.36, 0.305], [0.58, 0.272], [0.65, 0.18]], roof: [[-0.635, 0.3], [-0.55, 0.442], [-0.1, 0.468], [0.1, 0.45], [0.35, 0.305]] },
  { belt: 0.275, deck: [[-0.65, 0.2], [-0.64, 0.285], [-0.4, 0.29], [0.12, 0.286], [0.36, 0.268], [0.57, 0.23], [0.65, 0.15]], roof: [[-0.625, 0.275], [-0.42, 0.392], [-0.02, 0.414], [0.15, 0.39], [0.41, 0.268]] },
]
export const MODELS = SHAPES.length
const WHEEL = 0.385, R = 0.093
const on = (l: Line, x: number) => { let i = 0; while (i < l.length - 2 && x > l[i + 1][0]) i++; const p = l[Math.max(0, i - 1)], a = l[i], b = l[i + 1], n = l[Math.min(l.length - 1, i + 2)], h = b[0] - a[0], t = clamp((x - a[0]) / h), m = ((b[1] - p[1]) / (b[0] - p[0] || 1)) * h, k = ((n[1] - a[1]) / (n[0] - a[0] || 1)) * h; return (2 * t ** 3 - 3 * t * t + 1) * a[1] + (t ** 3 - 2 * t * t + t) * m + (3 * t * t - 2 * t ** 3) * b[1] + (t ** 3 - t * t) * k }
function loft(nx: number, nr: number, at: (s: number, r: number) => [number, number, number], kind: (x: number, y: number, z: number) => number) {
  const p: number[] = [], idx: number[] = []
  for (let i = 0; i <= nx; i++) for (let j = 0; j < nr; j++) p.push(...at(i / nx, (j / nr) * Math.PI * 2))
  for (let i = 0; i < nx; i++) for (let j = 0; j < nr; j++) { const a = i * nr + j, b = i * nr + ((j + 1) % nr), c = a + nr, d = b + nr; idx.push(a, b, c, b, d, c) }
  for (const [e, flip] of [[0, 0], [nx, 1]]) { const c = p.length / 3, m = [0, 0, 0]; for (let j = 0; j < nr; j++) for (let k = 0; k < 3; k++) m[k] += p[(e * nr + j) * 3 + k] / nr; p.push(...m); for (let j = 0; j < nr; j++) { const a = e * nr + j, b = e * nr + ((j + 1) % nr); if (flip) idx.push(a, b, c); else idx.push(b, a, c) } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals()
  const k = new Float32Array(p.length / 3); for (let i = 0; i < k.length; i++) k[i] = kind(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); g.setAttribute('kind', new THREE.BufferAttribute(k, 1)); return g
}
const sg = (v: number, e: number) => Math.sign(v) * Math.abs(v) ** e
const tag = (g: THREE.BufferGeometry, k: number) => { g.deleteAttribute('uv'); g.setAttribute('kind', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(k), 1)); return g }

/** kind: 0 paint, 1 glass, 2 tyre and trim, 3 wheel. The lights are painted on by the material. */
export function carGeometry(model: number) {
  const s = SHAPES[model], wide = (x: number) => 0.262 * (1 - 0.2 * Math.abs(x / 0.65) ** 5)
  const body = loft(110, 44, (t, r) => {
    const x = (t - 0.5) * 1.3, top = on(s.deck, x), low = 0.058 + 0.03 * Math.abs(x / 0.65) ** 8, mid = (top + low) / 2, half = (top - low) / 2
    let y = mid + half * sg(Math.sin(r), 0.62); const z = wide(x) * sg(Math.cos(r), 0.36) * (1 - 0.05 * clamp((y - mid) / half))
    for (const w of [-WHEEL, WHEEL]) { const d = R * 1.22, q = d * d - (x - w) ** 2; if (q > 0) y = Math.max(y, Math.min(R + Math.sqrt(q), top - 0.012)) }
    return [x, y, z]
  }, (_x, y) => (y < 0.082 ? 2 : 0))
  const x0 = s.roof[0][0], x1 = s.roof[s.roof.length - 1][0]
  const cabin = (inset: number, kind: number, lo: number, hi: number) => loft(48, 32, (t, r) => {
    const x = x0 + (x1 - x0) * t, top = Math.max(on(s.roof, x) - inset, s.belt - 0.02), base = s.belt - 0.03, v = sg(Math.sin(r), 0.6) * 0.5 + 0.5, u = lo + (hi - lo) * v, y = base + (top - base) * u
    return [x, y, (wide(x) - 0.012 - inset) * (1 - 0.27 * u ** 1.3) * sg(Math.cos(r), 0.42)]
  }, () => kind)
  const parts = [body, cabin(0.004, 1, 0, 0.94)]
  // The roof panel sits just above the glass.
  parts.push(loft(26, 28, (t, r) => { const a = x0 + (x1 - x0) * 0.3, b = x0 + (x1 - x0) * 0.72, x = a + (b - a) * t, y = on(s.roof, x) - 0.004 + 0.007 * Math.sin(r); return [x, y, wide(x) * 0.7 * sg(Math.cos(r), 0.5)] }, () => 0))
  for (const x of [-WHEEL, WHEEL]) for (const z of [-1, 1]) {
    const tyre = new THREE.TorusGeometry(R - 0.026, 0.028, 12, 32); tyre.scale(1, 1, 1.15); parts.push(tag(tyre.translate(x, R, z * 0.226), 2))
    const rim = new THREE.CylinderGeometry(R - 0.034, R - 0.034, 0.03, 28); rim.rotateX(Math.PI / 2); parts.push(tag(rim.translate(x, R, z * 0.234), 2))
    for (let k = 0; k < 5; k++) { const spoke = new THREE.BoxGeometry(0.017, R - 0.03, 0.012).translate(0, (R - 0.03) / 2, 0); spoke.rotateZ((k / 5) * Math.PI * 2); parts.push(tag(spoke.translate(x, R, z * 0.252), 3)) }
  }
  const m = mergeGeometries(parts.map((g) => { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'kind'].includes(k)) q.deleteAttribute(k); return q }))
  return m
}
export type Car = { x: number; z: number; dir: number; v: number; model: number; tint: number[]; stopped?: boolean }
const PAINT = [[232, 238, 240], [88, 132, 152], [205, 196, 178], [46, 60, 72], [150, 172, 180]]
const lane = (z: number, dir: number, v: number, xs: number[], k: number): Car[] => xs.map((x, j) => ({ x, z, dir, v: v * dir, model: (j + k) % MODELS, tint: PAINT[(j * 3 + k) % 5] }))
/** Traffic keeps right. The stopped car has the outer lane to itself. */
export const CARS: Car[] = [...lane(0.55, 1, 1.5, [-7.6, -4.6, -1.3, 1.9, 5.4], 1), ...lane(-0.55, -1, 1.7, [-6.4, -3, 0.2, 4.2, 7.4], 2), ...lane(-1.65, -1, 1.15, [-8, -3.9, 2.4, 6.1], 0), { x: 0.4, z: 1.65, dir: 1, v: 0, model: 0, tint: [255, 112, 48], stopped: true }]
