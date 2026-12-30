/** Shared by the points and the surfaces, so both show the same wave and crumble in the same places. */
export const common = /* glsl */ `
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float front(float x, float f){ return smoothstep(0., 1., (f * 1.08 - (x / 13. + .5)) / .05); }
float near(vec3 p, vec3 q){ vec3 d = p - q; return exp(-dot(d, d) * 1.7); }
`
/** Throws away grains of a surface: all of them at solid 0, none at solid 1, and some under the pointer and at the edges. */
export const crumble = /* glsl */ `
void crumble(vec2 cell, float solid, float touch, float edge){
  float g = mix(hash(floor(cell * 90.)), noise(cell * 1.7), .55);
  if (g > solid * 1.15 - .05 || hash(floor(cell * 90.) + 7.) < touch * 1.5 - .25 || hash(floor(cell * 90.) + 3.) > edge) discard;
}`

export const pointsVertex = /* glsl */ `
attribute vec4 aP, bP, seed; attribute float aH, bH; attribute vec4 aC, aD, bC, bD;
uniform float uMix, uWaveA, uWaveB, uIntro, uTime, uPx, uSizeA, uSizeB, uRush, uPush, uShow; uniform vec3 uPtr;
varying vec3 vC;
${common}
vec3 flowed(vec4 p){ vec3 q = p.xyz; if (p.w != 0.) q.x = mod(q.x + p.w * uTime + 9., 18.) - 9.; return q; }
vec3 curl(vec3 p){ return vec3(sin(p.y*1.3+uTime*.5)+cos(p.z*1.1-uTime*.3), sin(p.z*1.2+uTime*.4)+cos(p.x*.9), sin(p.x*1.1-uTime*.35)+cos(p.y*1.4)); }
void main(){
  float wa = front(aP.x, uWaveA), wb = front(bP.x, uWaveB);
  vec3 A = flowed(aP), B = flowed(bP); A.y += aH * wa; B.y += bH * wb;
  float t = clamp(uMix * 1.65 - seed.x * .65, 0., 1.); t = t*t*t*(t*(t*6.-15.)+10.);
  float mid = 4. * t * (1. - t);
  vec3 p = mix(A, B, t);
  float a = mid * (.35 + seed.y * 1.1); p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz;
  p += curl(p * .5 + seed.xyz * .6) * mid * (.55 + seed.z * .8);
  p.y += mid * (.9 + seed.w * 2.2);
  float g = clamp(uIntro * 1.6 - seed.y * .6, 0., 1.); g = 1. - pow(1. - g, 4.);
  vec3 s = normalize(seed.xzw - .5) * (8. + seed.y * 14.); float b = (1. - g) * (1.5 + seed.x * 2.5);
  p = mix(s, p, g); p.xz = mat2(cos(b), -sin(b), sin(b), cos(b)) * p.xz;
  p += curl(p * 1.2) * uRush * .035;
  float n = near(p, uPtr) * uPush; vec3 d = p - uPtr;
  p += (normalize(d + 1e-4) * .2 + vec3(0., .35 + seed.w * .5, 0.) + curl(p * 2.) * .06) * n * .7;
  vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;
  vec4 c = mix(mix(aC, aD, wa), mix(bC, bD, wb), t);
  float glow = wa*(1.-wa)*4.*(1.-t) + wb*(1.-wb)*4.*t;
  float ends = (aP.w != 0. ? mix(smoothstep(9., 7.8, abs(A.x)), 1., t) : 1.) * (bP.w != 0. ? mix(1., smoothstep(9., 7.8, abs(B.x)), t) : 1.);
  vC = pow(c.rgb, vec3(2.2)) * (1. + mid * .6 + n * .5) + vec3(.5, .9, .85) * glow * .4;
  float show = max(uShow, smoothstep(.12, .4, n));
  gl_PointSize = clamp(uPx * mix(uSizeA, uSizeB, t) * (c.a * 2.) * (1. - mid * .4) * ends * mix(.5, 1., g) / -mv.z, 0., 40.);
  if (show < .02) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; } else gl_PointSize *= mix(.4, 1., show);
}`
export const pointsFragment = /* glsl */ `
varying vec3 vC;
void main(){ float r = length(gl_PointCoord - .5), w = fwidth(r); float a = 1. - smoothstep(.5 - w * 1.4, .5, r); if (a < .02) discard; gl_FragColor = vec4(vC, a);
#include <colorspace_fragment>
}`

/** A flat sheet lifted by a height picture. What it is painted with comes from the scene that uses it. */
export const sheetVertex = /* glsl */ `
uniform sampler2D hA, hB; uniform float uWave; varying vec2 vUv; varying vec3 vP; varying float vW;
${common}
void main(){ vUv = vec2(uv.x, 1. - uv.y); vec3 p = position; vW = front(p.x, uWave); p.y = mix(texture2D(hA, vUv).r, texture2D(hB, vUv).r, vW); vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`
export const sheetFragment = (head: string, paint: string) => /* glsl */ `
uniform sampler2D hA, hB; uniform vec2 uSize, uTexel; uniform float uSolid, uTime, uPush, uWave, uRelief, uFade; uniform vec3 uPtr;
varying vec2 vUv; varying vec3 vP; varying float vW;
${common}${crumble}
float H(vec2 u){ return mix(texture2D(hA, u).r, texture2D(hB, u).r, vW); }
${head}
void main(){
  vec2 e = min(vUv, 1. - vUv) * uSize; float edge = smoothstep(0., uFade, min(e.x, e.y));
  crumble(vP.xz, uSolid, near(vP, uPtr) * uPush, edge);
  vec3 n = normalize(vec3((H(vUv - vec2(uTexel.x, 0.)) - H(vUv + vec2(uTexel.x, 0.))) / (2. * uTexel.x * uSize.x), 1., (H(vUv - vec2(0., uTexel.y)) - H(vUv + vec2(0., uTexel.y))) / (2. * uTexel.y * uSize.y)));
  float light = dot(n, normalize(vec3(-.55, .75, -.4))) / .75; vec3 view = normalize(cameraPosition - vP);
  vec3 c; ${paint}
  c *= mix(1., clamp(light, .25, 1.7), uRelief);
  c += vec3(.5, .9, .85) * vW * (1. - vW) * 4. * .26;
  c += vec3(.4, .8, .8) * (1. - smoothstep(.0, .16, uSolid - noise(vP.xz * 1.7) * .55)) * .25 * step(uSolid, .999);
  gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`
