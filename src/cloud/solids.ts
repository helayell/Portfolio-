// The sharp surfaces. Each one crumbles into points when the page moves on.
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { CARS, MODELS, carGeometry } from './cars'
import { heightAt, heightTexture, picture, step, type Heights } from './data'
import type { Part } from './formations'
import { common, crumble, sheetFragment, sheetVertex } from './shaders'

export type Look = { solid: number; time: number; wave: number; year: number; ptr: THREE.Vector3; push: number; sun: THREE.Vector3; still: boolean }
export type Solid = { root: THREE.Object3D; update: (l: Look) => void }
/** What a scene is made from: its pictures, its heights and lists, and the light that shiny things reflect. */
type Kit = { t: THREE.Texture[]; h: Heights[]; list: Part['list']; sky: THREE.Texture }
const val = <T,>(value: T) => ({ value })

function sheet(size: [number, number], cells: [number, number], a: Heights, b: Heights, o: { relief: number; fade: number; head: string; paint: string; uniforms: Record<string, THREE.IUniform> }): Solid {
  const geo = new THREE.PlaneGeometry(size[0], size[1], cells[0], cells[1]); geo.rotateX(-Math.PI / 2)
  const texA = heightTexture(a), u = { hA: val(texA), hB: val(a === b ? texA : heightTexture(b)), uSize: val(new THREE.Vector2(...size)), uTexel: val(new THREE.Vector2(1.5 / a.w, 1.5 / a.h)), uSolid: val(1), uTime: val(0), uPush: val(0), uWave: val(0), uRelief: val(o.relief), uFade: val(o.fade), uPtr: val(new THREE.Vector3()), uYear: val(0), ...o.uniforms }
  const mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: sheetVertex, fragmentShader: sheetFragment(o.head, o.paint), uniforms: u, side: THREE.DoubleSide })); mesh.frustumCulled = false
  return { root: mesh, update: (l) => { u.uSolid.value = l.solid; u.uTime.value = l.time; u.uPush.value = l.push; u.uWave.value = l.wave; u.uYear.value = l.year; u.uPtr.value.copy(l.ptr) } }
}
const glint = `float h = H(vUv); float wet = smoothstep(-.004, -.03, h);
  vec2 r = vec2(noise(vP.xz * 70. + uTime * .9) - .5, noise(vP.xz * 70. - uTime * .8 + 9.) - .5) + vec2(noise(vP.xz * 7. - uTime * .3) - .5, noise(vP.xz * 7. + uTime * .25 + 4.) - .5);
  vec3 hv = normalize(view + normalize(vec3(-.5, .55, -.75))); float spark = pow(max(dot(normalize(vec3(r.x * .5, 1., r.y * .5)), hv), 0.), 260.) * wet;`

const shura = (A: Kit) => sheet([12, 7.333], [600, 366], A.h[0], A.h[1], { relief: 0.45, fade: 0.35, uniforms: { tA: val(A.t[0]), tB: val(A.t[1]) }, head: 'uniform sampler2D tA, tB;', paint: `${glint} c = mix(texture2D(tA, vUv).rgb, texture2D(tB, vUv).rgb, vW); c += vec3(.75, .95, .95) * spark * .22;` })

const lagoon = (A: Kit) => sheet([11, 11.985], [500, 545], A.h[0], A.h[0], { relief: 0.6, fade: 0.5, uniforms: { tA: val(A.t[0]), tT: val(A.t[1]) },
  head: `uniform sampler2D tA, tT; uniform float uYear;
vec3 turbo(float x){ const vec4 r4 = vec4(.13572138, 4.6153926, -42.66032258, 132.13108234), g4 = vec4(.09140261, 2.19418839, 4.84296658, -14.18503333), b4 = vec4(.1066733, 12.64194608, -60.58204836, 110.36276771); const vec2 r2 = vec2(-152.94239396, 59.28637943), g2 = vec2(4.27729857, 2.82956604), b2 = vec2(-89.90310912, 27.34824973); x = clamp(x, 0., 1.); vec4 v4 = vec4(1., x, x*x, x*x*x); vec2 v2 = v4.zw * v4.z; return vec3(dot(v4, r4) + dot(v2, r2), dot(v4, g4) + dot(v2, g2), dot(v4, b4) + dot(v2, b2)); }
vec2 tile(float y, float row, vec2 u){ u = clamp(u, vec2(.002), vec2(.998)); return vec2((mod(y, 5.) + u.x) / 5., (floor(y / 5.) + row + u.y) / 4.); }`,
  paint: `vec3 base = texture2D(tA, vUv).rgb * .42; float y2 = min(uYear + 1., 9.);
  float v = mix(texture2D(tT, tile(uYear, 0., vUv)).r, texture2D(tT, tile(y2, 0., vUv)).r, vW), m = mix(texture2D(tT, tile(uYear, 2., vUv)).r, texture2D(tT, tile(y2, 2., vUv)).r, vW);
  vec3 tc = pow(max(turbo(v), 0.), vec3(2.2)); c = mix(base, tc * .92, smoothstep(.4, .6, m));` })

const khulays = (A: Kit): Solid => {
  const land = sheet([12, 12.78], [500, 532], A.h[0], A.h[0], { relief: 1, fade: 0.6, uniforms: { tL: val(A.t[0]), tF: val(A.t[1]) }, head: 'uniform sampler2D tL, tF;',
    paint: `float h = H(vUv) / 1.5; vec3 L = texture2D(tL, vUv).rgb; float farm = texture2D(tF, vUv).r;
  c = mix(vec3(.006, .03, .042), vec3(.02, .075, .09), smoothstep(.1, .3, h)); c = mix(c, vec3(.17, .13, .085), smoothstep(.25, .6, h)); c = mix(c, vec3(.6, .47, .31), smoothstep(.55, 1., h));
  c = mix(c, vec3(.045, .2, .11), farm * .85); c += vec3(.16, .27, .29) * L.r * .75 * smoothstep(.1, .34, h);
  float pulse = .75 + .25 * sin(uTime * 2.2 - (vP.x + vP.z) * 1.6);
  c = mix(c, vec3(.88, .66, .42), smoothstep(.25, .6, L.g) * mix(1., .3, vW)); c = mix(c, vec3(1.5, .34, .17) * pulse, smoothstep(.25, .6, L.b) * vW);` })
  // Buildings, trees and wells from the 1970 map, standing on the ground.
  const root = new THREE.Group(); root.add(land.root); const dummy = new THREE.Object3D(), mats: THREE.MeshStandardMaterial[] = []
  const kinds = [[new THREE.BoxGeometry(0.05, 0.07, 0.05).translate(0, 0.035, 0), 0xf6dcb6], [new THREE.ConeGeometry(0.026, 0.085, 5).translate(0, 0.042, 0), 0x4fbf86], [new THREE.CylinderGeometry(0.022, 0.022, 0.13, 8).translate(0, 0.065, 0), 0x62d6ff]] as const
  kinds.forEach(([geo, color], k) => {
    const list = A.list.filter((p) => p[2] === k), mat = new THREE.MeshStandardMaterial({ color, roughness: 0.8, emissive: color, emissiveIntensity: k === 2 ? 0.8 : 0.14 }), m = new THREE.InstancedMesh(geo, mat, list.length)
    list.forEach(([u, v], i) => { dummy.position.set((u - 0.5) * 12, heightAt(A.h[0], u, v) - 0.004, (v - 0.5) * 12.78); dummy.rotation.y = i * 2.4; dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix) }); m.frustumCulled = false; mats.push(mat); root.add(m)
  })
  const things = root.children.slice(1) as THREE.InstancedMesh[]
  return { root, update: (l) => { land.update(l); const g = step(0.7, 1, l.solid); for (const t of things) { t.visible = g > 0.01 } for (const m of mats) { m.opacity = g; m.transparent = g < 1 } } }
}

const jeddah = (A: Kit): Solid => {
  const root = new THREE.Group(), u = { tM: val(A.t[0]), uSolid: val(1), uPush: val(0), uTime: val(0), uPtr: val(new THREE.Vector3()) }
  const plane = new THREE.PlaneGeometry(6.84, 12); plane.rotateX(-Math.PI / 2)
  root.add(new THREE.Mesh(plane, new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, vertexShader: 'varying vec2 vUv; varying vec3 vP; void main(){ vUv = vec2(uv.x, 1. - uv.y); vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform sampler2D tM; uniform float uSolid, uPush, uTime; uniform vec3 uPtr; varying vec2 vUv; varying vec3 vP; ${common}${crumble}
void main(){ vec2 s = texture2D(tM, vUv).rg - .5; vec2 w = max(fwidth(s), 1e-4); float land = clamp(s.x / w.x + .5, 0., 1.), line = clamp((s.y + .03) / w.y + .5, 0., 1.);
 if (land + line < .5) discard; crumble(vP.xz, uSolid, near(vP, uPtr) * uPush, 1.);
 vec3 c = mix(vec3(.009, .042, .06), vec3(.016, .062, .083), noise(vP.xz * .8)); c = mix(c, vec3(.12, .42, .5), line);
 float coast = smoothstep(.22, .0, s.x) * land; c += vec3(.05, .3, .36) * coast * .5;
 float sweep = fract(uTime * .07) * 16. - 8.; c += vec3(.1, .4, .42) * exp(-pow((vP.z - sweep) * 3., 2.)) * .28;
 gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}` })))
  const beam = new THREE.CylinderGeometry(0.026, 0.034, 1, 10, 1, true).translate(0, 0.5, 0), b = { uTime: u.uTime, uSolid: u.uSolid }
  const mesh = new THREE.InstancedMesh(beam, new THREE.ShaderMaterial({ uniforms: b, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'uniform float uSolid; varying float vY; varying vec3 vC, vN, vV; void main(){ vY = position.y; vC = instanceColor; vec4 w = instanceMatrix * vec4(position * vec3(1., smoothstep(.55, 1., uSolid), 1.), 1.); vN = normalize(vec3(position.x, 0., position.z)); vV = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'uniform float uTime, uSolid; varying float vY; varying vec3 vC, vN, vV; void main(){ float f = abs(dot(normalize(vN), normalize(vec3(vV.x, 0., vV.z)))); float a = pow(f, 1.6) * mix(1., .28, vY) * smoothstep(1., .9, vY) * .34; a += exp(-pow((vY - fract(uTime * .35 + vC.g * 3.)) * 12., 2.)) * .3 * f; gl_FragColor = vec4(vC * a * smoothstep(.5, 1., uSolid), 1.); }' }), A.list.length)
  const d = new THREE.Object3D(), col = [0xff9a52, 0x4dffc0, 0x5aaeff].map((c) => new THREE.Color(c))
  A.list.forEach(([x, y, k], i) => { d.position.set(x * 5.7, 0, y * 5.7); d.scale.set(k ? 1.35 : 1, k ? 1.9 : 0.34, k ? 1.35 : 1); d.updateMatrix(); mesh.setMatrixAt(i, d.matrix); mesh.setColorAt(i, col[k]) }); mesh.frustumCulled = false; root.add(mesh)
  return { root, update: (l) => { u.uSolid.value = l.solid; u.uPush.value = l.push; u.uTime.value = l.time; u.uPtr.value.copy(l.ptr) } }
}

const road = (A: Kit): Solid => {
  const root = new THREE.Group(), u = { uSolid: val(1), uTime: val(0) }
  const g = new THREE.PlaneGeometry(18, 14); g.rotateX(-Math.PI / 2)
  const floor = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform float uSolid, uTime; varying vec3 vP; ${common}${crumble}
float bar(float d, float w){ float f = fwidth(d); return 1. - smoothstep(w - f, w + f, abs(d)); }
void main(){ float ends = 1. - smoothstep(6.5, 9., abs(vP.x)), side = 1. - smoothstep(4., 7., abs(vP.z)); crumble(vP.xz, uSolid, 0., 1.);
 float tar = step(abs(vP.z), 2.35); vec3 c = mix(vec3(.007, .031, .043), vec3(.019, .03, .037) * (.85 + .3 * noise(vP.xz * 40.)), tar);
 vec2 gr = abs(fract(vP.xz + .5) - .5) / fwidth(vP.xz); c += (1. - tar) * vec3(.015, .07, .085) * (1. - min(min(gr.x, gr.y), 1.));
 float dash = smoothstep(.02, .0, abs(fract(vP.x / .9) - .25) - .22), lines = bar(abs(vP.z) - 2.2, .022) + (bar(abs(vP.z) - 1.1, .016)) * dash; c += vec3(.62, .72, .74) * lines; c += vec3(.75, .5, .18) * (bar(vP.z - .035, .012) + bar(vP.z + .035, .012));
 c = mix(vec3(.004, .018, .026), c, ends * side); float wet = smoothstep(.35, .7, noise(vP.xz * vec2(.9, 1.6) + 3.)) * tar;
 vec3 vw = normalize(cameraPosition - vP); float fr = pow(1. - max(vw.y, 0.), 2.5); gl_FragColor = vec4(c, 1. - (.1 + .5 * wet) * (.35 + .65 * fr) * tar * ends * step(lines, .2));
#include <colorspace_fragment>
}` })); floor.renderOrder = 1; root.add(floor)
  // One material for every part of a car; `kind` says which part it is. Drawn a second time upside down, it is the reflection in the wet road.
  const carMat = (mirror: boolean) => {
    const m = new THREE.MeshPhysicalMaterial({ roughness: 0.34, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.12, envMap: A.sky, envMapIntensity: mirror ? 0.3 : 0.62, side: THREE.DoubleSide })
    m.onBeforeCompile = (q) => {
      q.uniforms.uSolid = u.uSolid
      q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute float kind; varying float vK; varying vec3 vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL = position; vK = kind;')
      q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK; varying vec3 vL; uniform float uSolid; float hh(vec3 p){ return fract(sin(dot(floor(p * 60.), vec3(12.99, 78.23, 37.7))) * 43758.5); }')
        .replace('#include <color_fragment>', `if (hh(vL) > uSolid * 1.05) discard; float k = floor(vK + .5); float az = abs(vL.z), paint = step(k, .5);
          float hl = paint * step(.4, vL.x) * smoothstep(1., .86, length(vec2((vL.y - .186) / .024, (az - .178) / .068))), tl = paint * step(vL.x, -.55) * smoothstep(1., .86, length(vec2((vL.y - .226) / .017, (az - .165) / .085)));
          if (k < .5) { diffuseColor.rgb *= vColor.rgb; float seam = min(abs(vL.x - .13), min(abs(vL.x + .145), abs(vL.x + .4))); if (abs(vL.z) > .2 && vL.y > .1 && vL.y < .262) diffuseColor.rgb *= smoothstep(.0008, .003, seam) * .75 + .25; }
          else if (k < 1.5) diffuseColor.rgb = vec3(.012, .02, .026); else if (k < 2.5) diffuseColor.rgb = vec3(.016); else diffuseColor.rgb = vec3(.3, .33, .35); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.05), max(hl, tl));`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif (k > .5 && k < 1.5) roughnessFactor = .06; else if (k > 1.5 && k < 2.5) roughnessFactor = .85;')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(2.2, .06, .035) * tl + vec3(1.6, 1.52, 1.35) * hl; ${mirror ? 'totalEmissiveRadiance *= .5;' : ''}`)
    }
    m.customProgramCacheKey = () => (mirror ? 'mirror' : 'car')
    return m
  }
  const geos = Array.from({ length: MODELS }, (_, m) => carGeometry(m)), mats = [carMat(false), carMat(true)]
  const meshes = [1, -1].flatMap((flip, f) => geos.map((g, m) => { const list = CARS.filter((c) => c.model === m), i = new THREE.InstancedMesh(g, mats[f], list.length); list.forEach((c, k) => i.setColorAt(k, new THREE.Color().setRGB(c.tint[0] / 255, c.tint[1] / 255, c.tint[2] / 255, THREE.SRGBColorSpace))); i.frustumCulled = false; root.add(i); return { i, list, flip } }))
  // What the tracker draws: a box round every car, a trail behind the moving ones.
  const bits: THREE.BufferGeometry[] = [], X = 0.76, Y = 0.5, Z = 0.38, T = 0.012, S = 0.17
  for (const x of [-1, 1]) for (const y of [0, 1]) for (const z of [-1, 1]) { const p: [number, number, number] = [x * X, 0.03 + y * Y, z * Z]; const b = (w: number, h: number, d: number, a: number, e: number, f: number) => bits.push(new THREE.BoxGeometry(w, h, d).translate(p[0] + a, p[1] + e, p[2] + f)); b(S, T, T, (-x * S) / 2, 0, 0); b(T, S, T, 0, ((y ? -1 : 1) * S) / 2, 0); b(T, T, S, 0, 0, (-z * S) / 2) }
  const glow = (o: number) => new THREE.MeshBasicMaterial({ transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending }), boxMat = glow(1), boxes = new THREE.InstancedMesh(mergeGeometries(bits), boxMat, CARS.length)
  const tg = new THREE.PlaneGeometry(1, 0.05); tg.rotateX(-Math.PI / 2); tg.translate(-0.5, 0.012, 0); const tc = new Float32Array(tg.attributes.position.count * 3); for (let i = 0; i < tc.length / 3; i++) tc.fill(tg.attributes.position.getX(i) > -0.5 ? 1 : 0, i * 3, i * 3 + 3); tg.setAttribute('color', new THREE.BufferAttribute(tc, 3))
  const trailMat = glow(0.8); trailMat.vertexColors = true; const trails = new THREE.InstancedMesh(tg, trailMat, CARS.length)
  const lg = new THREE.PlaneGeometry(1.7, 0.75); lg.rotateX(-Math.PI / 2); lg.translate(1.45, 0.008, 0)
  const lampMat = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float uSolid; varying vec2 vUv; void main(){ float y = abs(vUv.y - .5) * 2.; float a = pow(1. - vUv.x, 1.7) * smoothstep(.25 + vUv.x * .75, 0., y) * smoothstep(0., .06, vUv.x); gl_FragColor = vec4(vec3(1., .86, .62) * a * .3 * uSolid, 1.); }' })
  const lamps = new THREE.InstancedMesh(lg, lampMat, CARS.length)
  CARS.forEach((c, i) => { boxes.setColorAt(i, c.stopped ? new THREE.Color(2.4, 0.75, 0.22) : new THREE.Color(0.08, 0.36, 0.4)); trails.setColorAt(i, new THREE.Color(c.stopped ? 0 : 0.12, c.stopped ? 0 : 0.6, c.stopped ? 0 : 0.62)) })
  for (const m of [boxes, trails, lamps]) { m.frustumCulled = false; m.renderOrder = 2; root.add(m) }
  const d = new THREE.Object3D(), size = (x: number) => step(9, 7.8, Math.abs(x)), pos = (c: Car, t: number) => { if (!c.v) return c.x; const q = (((c.x + c.v * t + 9) % 18) + 18) % 18; return q - 9 }
  type Car = (typeof CARS)[number]
  return { root, update: (l) => {
    u.uSolid.value = l.solid; u.uTime.value = l.time; const on = step(0.75, 1, l.solid); boxMat.opacity = on; trailMat.opacity = on * 0.8
    const place = (c: Car, sx = 1, flip = 1) => { const x = pos(c, l.time), s = Math.max(0.001, size(x)); d.position.set(x, 0, c.z); d.rotation.set(0, c.dir > 0 ? 0 : Math.PI, 0); d.scale.set(s * sx, s * flip, s); d.updateMatrix(); return d.matrix }
    for (const { i, list, flip } of meshes) { list.forEach((c, k) => i.setMatrixAt(k, place(c, 1, flip))); i.instanceMatrix.needsUpdate = true }
    CARS.forEach((c, k) => { boxes.setMatrixAt(k, place(c)); lamps.setMatrixAt(k, d.matrix); trails.setMatrixAt(k, place(c, 3.4)) }); for (const m of [boxes, trails, lamps]) m.instanceMatrix.needsUpdate = true
  } }
}

const earth = (A: Kit): Solid => {
  const root = new THREE.Group(), u = { tD: val(A.t[0]), tN: val(A.t[1]), uSun: val(new THREE.Vector3(0, 0, 1)), uSolid: val(1), uPush: val(0), uTime: val(0), uPtr: val(new THREE.Vector3()) }
  const g = new THREE.SphereGeometry(4, 160, 96); g.rotateY((-129.2 * Math.PI) / 180)
  root.add(new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec2 vUv; varying vec3 vP; void main(){ vUv = vec2(uv.x, 1. - uv.y); vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform sampler2D tD, tN; uniform vec3 uSun, uPtr; uniform float uSolid, uPush, uTime; varying vec2 vUv; varying vec3 vP; ${common}${crumble}
void main(){ vec3 n = normalize(vP), v = normalize(cameraPosition - vP); crumble(vec2(atan(n.x, n.z) * 4., n.y * 4.), uSolid, near(vP, uPtr) * uPush, 1.);
 vec3 d = texture2D(tD, vUv).rgb, l = texture2D(tN, vUv).rgb; float s = dot(n, uSun), day = smoothstep(-.12, .3, s); float sea = smoothstep(.0, .035, d.b - d.r * 1.35) * (1. - smoothstep(.12, .3, d.r));
 vec3 c = mix(d * .8, vec3(.005, .035, .075) + d * .55, sea) * (day * 1.05 + .012); float sp = pow(max(dot(reflect(-uSun, n), v), 0.), 38.); c += vec3(1., .82, .6) * sp * sea * day * .55;
 c += pow(l, vec3(1.25)) * vec3(1.5, 1.05, .6) * 2.1 * (1. - day); c += vec3(.55, .2, .06) * exp(-pow(s * 12., 2.)) * .09;
 float rim = pow(1. - max(dot(n, v), 0.), 3.2); c += vec3(.12, .42, .62) * rim * (.1 + day * .8);
 gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}` })))
  const air = new THREE.Mesh(new THREE.SphereGeometry(4.25, 96, 64), new THREE.ShaderMaterial({ uniforms: u, side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: 'uniform vec3 uSun; uniform float uSolid; varying vec3 vP; void main(){ vec3 r = normalize(vP - cameraPosition); float b = length(cross(cameraPosition, r)); float a = smoothstep(4.25, 3.98, b); vec3 q = normalize(cameraPosition + r * -dot(cameraPosition, r)); float day = smoothstep(-.35, .5, dot(q, uSun)); gl_FragColor = vec4(vec3(.1, .38, .62) * a * a * (.06 + day) * uSolid * .7, 1.); }' })); root.add(air)
  return { root, update: (l) => { u.uSolid.value = l.solid; u.uPush.value = l.push; u.uTime.value = l.time; u.uSun.value.copy(l.sun); u.uPtr.value.copy(l.ptr) } }
}
/** Same order as the sets of points. The laser scan has no surface: it really is points. */
const SCENES: { files: [name: string, colour?: boolean, mips?: boolean][]; make: ((A: Kit) => Solid) | null }[] = [
  { files: [['earth.webp'], ['night.webp']], make: earth }, { files: [['shura2017.webp'], ['shura2026.webp']], make: shura }, { files: [['lagoon.webp'], ['turbidity.webp', false, false]], make: lagoon },
  { files: [['jeddah.png', false]], make: jeddah }, { files: [['khulays_lines.webp', false], ['khulays_farm.webp', false]], make: khulays }, { files: [], make: road }, { files: [], make: null },
]
export const loadPictures = (i: number, phone: boolean) => Promise.all(SCENES[i].files.map(([f, c, m]) => picture(f, phone, c, m)))
export const makeSolid = (i: number, part: Part, t: THREE.Texture[], sky: THREE.Texture) => SCENES[i].make?.({ t, h: part.heights, list: part.list, sky }) ?? null
