import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { step } from './data'
import { SCENES } from './formations'
import { requestParts } from './parts'
import { pointsFragment, pointsVertex } from './shaders'
import { loadPictures, makeSolid, type Look, type Solid } from './solids'

type V3 = [number, number, number]
export type Shot = { from: number; to: number; mix: number; waveA: number; waveB: number; intro: number; time: number; rush: number; eye: V3; look: V3; fov: number; shift: [number, number]; sizeA: number; sizeB: number; glow: number; bg: V3; sun: V3; pointer: [number, number] | null; push: number }
type Points = { p: THREE.BufferAttribute; h: THREE.BufferAttribute; c: THREE.BufferAttribute[] }
const nextFrame = () => new Promise<void>((r) => { const t = setTimeout(r, 60); requestAnimationFrame(() => { clearTimeout(t); r() }) })

/** Resolves once the first scene can be shown. The others arrive one by one: `ready()` says how many there are. */
export async function createEngine(canvas: HTMLCanvasElement, o: { count: number; phone: boolean; still: boolean; progress: (p: number) => void }) {
  const gl = new THREE.WebGLRenderer({ canvas, antialias: o.phone, powerPreference: 'high-performance' }), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 0.1, 90), bg = new THREE.Color()
  scene.background = bg
  const lamp = new THREE.DirectionalLight(0xffffff, 2.6); lamp.position.set(-4, 7, 5); scene.add(lamp, new THREE.HemisphereLight(0x9fd8e6, 0x0b222d, 1.1))
  const parts = requestParts(o.count, o.phone), points: Points[] = [], solids: (Solid | null)[] = []
  const geo = new THREE.BufferGeometry(), seed = new Float32Array(o.count * 4); for (let i = 0; i < seed.length; i++) seed[i] = Math.random()
  geo.setAttribute('seed', new THREE.BufferAttribute(seed, 4))
  const f = () => ({ value: 0 }), u = { uMix: f(), uWaveA: f(), uWaveB: f(), uIntro: f(), uTime: f(), uPx: f(), uSizeA: f(), uSizeB: f(), uRush: f(), uPush: f(), uShow: f(), uPtr: { value: new THREE.Vector3(0, -50, 0) } }
  const pts = new THREE.Points(geo, new THREE.ShaderMaterial({ vertexShader: pointsVertex, fragmentShader: pointsFragment, uniforms: u, alphaToCoverage: true })); pts.frustumCulled = false; scene.add(pts)
  let shown: Record<string, THREE.BufferAttribute> = {}
  const attach = (g: THREE.BufferGeometry, k: string, a: THREE.BufferAttribute) => { if (g !== geo) g.setAttribute(k, a); else if (shown[k] !== a) geo.setAttribute(k, (shown[k] = a)) }
  const pair = (side: 'a' | 'b', i: number, wave: number, g = geo) => { const b = points[i], n = b.c.length - 1, w = Math.min(wave * n, n - 1e-4), k = n ? Math.floor(w) : 0; attach(g, side + 'P', b.p); attach(g, side + 'H', b.h); attach(g, side + 'C', b.c[k]); attach(g, side + 'D', b.c[Math.min(k + 1, n)]); return { year: k, wave: n ? w - k : 0 } }

  let W = 1, H = 1, comp = null as EffectComposer | null, bloom = null as UnrealBloomPass | null, level = 0, share = 1, count = 0
  const caps = o.phone ? [2, 1.5, 1.25, 1] : [1.75, 1.4, 1.15, 0.9]
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; const dpr = Math.min(devicePixelRatio || 1, caps[level]); gl.setPixelRatio(dpr); gl.setSize(W, H, false); cam.aspect = W / H
    if (!o.phone && !comp) { comp = new EffectComposer(gl, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })); comp.addPass(new RenderPass(scene, cam)); bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.3, 0.45, 0.4); comp.addPass(bloom); comp.addPass(new OutputPass()) }
    if (comp) { comp.setPixelRatio(dpr); comp.setSize(W, H) }
  }
  resize()
  // New scenes are drawn once in a small hidden picture, a little per frame, so nothing has to be prepared while you scroll.
  const spare = new THREE.WebGLRenderTarget(64, 64, { type: THREE.HalfFloatType, samples: o.phone ? 0 : 4 }), away = new THREE.Scene(), awayCam = new THREE.PerspectiveCamera(50, 1, 0.1, 90); awayCam.position.set(0, 9, 14); awayCam.lookAt(0, 0, 0); awayCam.updateMatrixWorld()
  away.add(lamp.clone(), new THREE.HemisphereLight(0x9fd8e6, 0x0b222d, 1.1))
  const rehearse = () => {
    if (o.phone) { gl.setScissor(0, 0, 1, 1); gl.setScissorTest(true); gl.render(away, awayCam); gl.setScissorTest(false) } // phones draw straight to the page: one pixel in the corner is enough
    else { gl.setRenderTarget(spare); gl.render(away, awayCam); gl.setRenderTarget(null) }
  }
  const prepare = () => { if (!o.phone) gl.setRenderTarget(spare); const done = gl.compileAsync(away, awayCam); gl.setRenderTarget(null); return done }
  const still: Look = { solid: 0.5, time: 0, wave: 0.5, year: 0, ptr: new THREE.Vector3(), push: 0, sun: new THREE.Vector3(0, 0, 1), still: o.still }
  // What the cars reflect: a dark evening sky with a bright band and two soft lamps, painted by hand.
  const makeSky = () => {
    const w = 128, h = 64, d = new Float32Array(w * h * 4)
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = 0.5 - y / h, lampA = Math.exp(-((x - 30) ** 2) / 60 - ((y - 14) ** 2) / 14) * 9, lampB = Math.exp(-((x - 92) ** 2) / 160 - ((y - 17) ** 2) / 10) * 6, band = Math.exp(-((e - 0.04) ** 2) / 0.003) * 0.9, up = Math.max(0, e) * 0.7; d.set([0.03 + up * 0.35 + band * 0.75 + lampA + lampB, 0.05 + up * 0.7 + band * 0.9 + lampA + lampB, 0.07 + up + band + lampA + lampB * 1.1, 1], (y * w + x) * 4) }
    const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.FloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.flipY = true; t.needsUpdate = true
    const pm = new THREE.PMREMGenerator(gl), out = pm.fromEquirectangular(t).texture; t.dispose(); pm.dispose(); return out
  }
  const sky = makeSky()

  async function add(i: number) {
    const [part, tex] = await Promise.all([parts[i], loadPictures(i, o.phone)]), first = i === 0, pause = first ? async () => {} : nextFrame
    const P: Points = { p: new THREE.BufferAttribute(part.set.p, 4), h: new THREE.BufferAttribute(part.set.h2, 1), c: part.set.c.map((c) => new THREE.BufferAttribute(c, 4, true)) }
    points[i] = P; if (first) geo.setAttribute('position', P.p)
    const g = new THREE.BufferGeometry(); g.setAttribute('seed', geo.attributes.seed); g.setAttribute('position', points[0].p); g.setDrawRange(0, 1); const probe = new THREE.Points(g, pts.material); probe.frustumCulled = false; away.add(probe)
    for (const c of P.c) { for (const s of ['a', 'b']) { g.setAttribute(s + 'P', P.p); g.setAttribute(s + 'H', P.h); g.setAttribute(s + 'C', c); g.setAttribute(s + 'D', c) } rehearse(); await pause() }
    away.remove(probe)
    for (const t of tex) { gl.initTexture(t); await pause() }
    const solid = makeSolid(i, part, tex, sky); solids[i] = solid; await pause()
    if (solid) { away.add(solid.root); solid.update(still); await prepare(); await pause(); rehearse(); await pause(); solid.update({ ...still, solid: 1, push: 1 }); rehearse(); solid.root.visible = false; scene.add(solid.root) }
    count = i + 1; await pause()
  }
  o.progress(0.15); void parts[0].then(() => o.progress(0.6)); await add(0)
  if (comp && solids[0]) { solids[0].root.visible = true; pair('a', 0, 0); pair('b', 0, 0); geo.setDrawRange(0, o.count); u.uShow.value = 1; u.uSizeA.value = u.uSizeB.value = 0.001; u.uPx.value = H; comp.render() } // the first real frame is the slowest one: take it now
  o.progress(1)
  const rest = async () => { for (let i = 1; i < SCENES; i++) await add(i) }

  const ray = new THREE.Raycaster(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0)), ball = new THREE.Sphere(new THREE.Vector3(), 4), hit = new THREE.Vector3(), v = new THREE.Vector3(), aim = new THREE.Vector2(), look: Look = { ...still, sun: new THREE.Vector3() }
  shown = {}
  return {
    resize, rest, ready: () => count, total: SCENES, get aspect() { return W / H }, stats: () => ({ points: Math.round(o.count * share), dpr: gl.getPixelRatio(), scenes: count }),
    /** One step down in detail. Returns false when there is nothing left to drop. */
    lighter() { if (level < 3) level++; else if (share > 0.4) share *= 0.75; else return false; resize(); return true },
    project(p: V3): [number, number, boolean] { v.set(...p).project(cam); return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H, v.z < 1] },
    draw(s: Shot) {
      const a = pair('a', s.from, s.waveA), b = pair('b', s.to, s.waveB), m = o.still ? (s.mix > 0.5 ? 1 : 0) : s.mix, solidA = solids[s.from], solidB = solids[s.to]
      const vA = (1 - step(0, 0.2, m)) * step(0.8, 1, s.intro), vB = step(0.8, 1, m)
      for (const q of solids) if (q && q.root.parent === scene) q.root.visible = false
      cam.position.set(...s.eye); cam.lookAt(...s.look); cam.fov = s.fov; cam.setViewOffset(W, H, -s.shift[0] * W, -s.shift[1] * H, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld()
      if (s.pointer) { ray.setFromCamera(aim.set(...s.pointer), cam); if (s.from === 0 ? ray.ray.intersectSphere(ball, hit) : ray.ray.intersectPlane(ground, hit)) u.uPtr.value.lerp(hit, 0.16) }
      const paint = (q: Solid | null, solid: number, w: { year: number; wave: number }) => { if (!q || solid <= 0) return; q.root.visible = true; look.solid = solid; look.time = s.time; look.wave = w.wave; look.year = w.year; look.push = s.push; look.ptr = u.uPtr.value; look.sun.set(...s.sun).normalize(); q.update(look) }
      paint(solidA, vA, a); if (s.to !== s.from) paint(solidB, vB, b)
      u.uMix.value = m; u.uWaveA.value = a.wave; u.uWaveB.value = b.wave; u.uIntro.value = s.intro; u.uTime.value = s.time; u.uRush.value = s.rush; u.uPush.value = s.push
      u.uShow.value = 1 - Math.max(solidA ? step(0.9, 1, vA) : 0, solidB && s.to !== s.from ? step(0.9, 1, vB) : 0)
      const size = (0.0185 * Math.sqrt(420000 / o.count)) / Math.sqrt(share); u.uSizeA.value = size * s.sizeA; u.uSizeB.value = size * s.sizeB; u.uPx.value = (H * gl.getPixelRatio()) / (2 * Math.tan((s.fov * Math.PI) / 360))
      pts.visible = u.uShow.value > 0.01 || s.push > 0.02; geo.setDrawRange(0, (o.count * share) | 0)
      bg.setRGB(s.bg[0] / 255, s.bg[1] / 255, s.bg[2] / 255, THREE.SRGBColorSpace)
      if (comp && bloom) { bloom.strength = s.glow; comp.render() } else gl.render(scene, cam)
    },
  }
}
export type Engine = Awaited<ReturnType<typeof createEngine>>
