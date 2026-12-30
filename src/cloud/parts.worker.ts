import { makeParts, type Part } from './formations'

self.onmessage = async (e: MessageEvent<{ n: number; phone: boolean }>) => {
  const post = (m: { part?: Part; error?: string }, t: Transferable[] = []) => (self as unknown as Worker).postMessage(m, t)
  try { for await (const part of makeParts(e.data.n, e.data.phone)) post({ part }, [part.set.p.buffer, part.set.h2.buffer, ...part.set.c.map((c) => c.buffer), ...new Set(part.heights.flatMap((h) => [h.v.buffer, h.half.buffer]))] as Transferable[]) } catch (x) { post({ error: String(x) }) }
}
