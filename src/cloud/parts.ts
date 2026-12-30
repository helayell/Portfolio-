import { SCENES, makeParts, type Part } from './formations'

/** One promise per scene. The work happens beside the page, so the first scene stays smooth; if that isn't allowed, it happens on the page. */
export function requestParts(n: number, phone: boolean): Promise<Part>[] {
  const waiting = Array.from({ length: SCENES }, () => Promise.withResolvers<Part>()); let k = 0
  const here = async () => { let i = 0; try { for await (const p of makeParts(n, phone)) { if (i >= k) { waiting[i].resolve(p); k = i + 1 } i++ } } catch (e) { waiting.slice(k).forEach((w) => w.reject(e)) } }
  try {
    const w = new Worker(new URL('./parts.worker.ts', import.meta.url), { type: 'module' })
    w.onmessage = (e: MessageEvent<{ part?: Part; error?: string }>) => { if (e.data.part) { waiting[k++].resolve(e.data.part); if (k === SCENES) w.terminate() } else { w.terminate(); void here() } }
    w.onerror = (e) => { e.preventDefault(); w.terminate(); void here() }
    w.postMessage({ n, phone })
  } catch { void here() }
  waiting.forEach((w) => w.promise.catch(() => {}))
  return waiting.map((w) => w.promise)
}
