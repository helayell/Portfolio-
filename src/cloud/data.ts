import * as THREE from 'three'
import { dataUrl } from './data-url'

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const step = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }
let seed = 7
export const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }

export type Pixels = { d: Uint8ClampedArray; w: number; h: number }
export type Heights = { v: Float32Array; half: Uint16Array; w: number; h: number }

async function get(f: string, phone: boolean) { const r = await fetch(dataUrl(f, phone)); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r }
const bitmap = async (f: string, phone: boolean) => createImageBitmap(await (await get(f, phone)).blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })
export const json = async <T,>(f: string): Promise<T> => (await get(f, false)).json()

/** Reads a picture's colours, made smaller first if a width is given. */
export async function pixels(f: string, phone = false, width = 0): Promise<Pixels> {
  const b = await bitmap(f, phone), w = width || b.width, h = width ? Math.round((width * b.height) / b.width) : b.height
  const c = typeof OffscreenCanvas === 'undefined' ? Object.assign(document.createElement('canvas'), { width: w, height: h }) : new OffscreenCanvas(w, h)
  const x = c.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D; x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, w, h); b.close()
  return { d: x.getImageData(0, 0, w, h).data, w, h }
}
/** A picture for the graphics card. Row 0 is north. */
export async function picture(f: string, phone: boolean, colour = true, mips = true) {
  const t = new THREE.Texture((await bitmap(f, phone)) as unknown as HTMLImageElement)
  t.flipY = false; t.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace
  t.anisotropy = 16; t.generateMipmaps = mips; t.minFilter = mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.needsUpdate = true
  return t
}
/** Heights are stored as two bytes in the red and green channels, then smoothed. */
export async function heights(f: string, low: number, high: number, land = 1): Promise<Heights> {
  const p = await pixels(f), { w, h } = p, n = w * h; let v = new Float32Array(n)
  for (let i = 0; i < n; i++) { const q = low + ((p.d[i * 4] * 256 + p.d[i * 4 + 1]) / 65535) * (high - low); v[i] = q > 0 ? q * land : q }
  for (const dx of [1, 0]) { const o = new Float32Array(n); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, a = dx ? (x ? i - 1 : i) : y ? i - w : i, b = dx ? (x < w - 1 ? i + 1 : i) : y < h - 1 ? i + w : i; o[i] = (v[a] + 2 * v[i] + v[b]) / 4 } v = o }
  const half = new Uint16Array(n); for (let i = 0; i < n; i++) half[i] = THREE.DataUtils.toHalfFloat(v[i])
  return { v, half, w, h }
}
export function heightTexture(m: Heights) { const t = new THREE.DataTexture(m.half as Uint16Array<ArrayBuffer>, m.w, m.h, THREE.RedFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t }
export function heightAt(m: Heights, u: number, v: number) {
  const x = clamp(u * m.w - 0.5, 0, m.w - 1.001), y = clamp(v * m.h - 0.5, 0, m.h - 1.001), i = x | 0, j = y | 0, a = x - i, b = y - j, k = j * m.w + i
  return lerp(lerp(m.v[k], m.v[k + 1], a), lerp(m.v[k + m.w], m.v[k + m.w + 1], a), b)
}
