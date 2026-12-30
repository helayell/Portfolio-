/** Files that also exist in a smaller size for phones. */
const SMALL = new Set(['earth.webp', 'night.webp', 'shura2017.webp', 'shura2026.webp', 'lagoon.webp', 'turbidity.webp', 'khulays_lines.webp', 'city.png'])
/** Set while the pages are being written to disk, when there is no page address to work from. */
let root = ''
export const setRoot = (r: string) => { root = r }
const up = '../data/'
/** Works from any page of the site, however deep, and inside the worker. */
export const dataUrl = (f: string, phone = false) => { const n = (phone && SMALL.has(f) ? 's/' : '') + f; if (import.meta.env.SSR) return `${root}data/${n}`; return import.meta.env.DEV ? `/data/${n}` : new URL(up + n, import.meta.url).href }
