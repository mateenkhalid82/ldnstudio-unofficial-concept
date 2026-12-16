// The one orb. A single fixed WebGL canvas draws a contour sphere that follows the page's
// [data-orb] anchors and loses its complexity as you scroll: tangled topography → one clean disc.
// main.js publishes window.ldnOrb = { boot, segments: [{ a, b, c0, c1, start, end }] }.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const stage = document.querySelector(".stage");
const anchors = Object.fromEntries([...document.querySelectorAll("[data-orb]")].map((el) => [el.dataset.orb, el]));
const orb = (window.ldnOrb ||= { boot: 1, segments: [] });

const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vert = /* glsl */ `
uniform float uTime; uniform float uComplex;
varying vec3 vN; varying vec3 vView; varying float vNoise;
${noise}
void main(){
  float n = snoise(normal*1.2 + uTime*.18);
  vNoise = n;
  vec3 p = position + normal * n * .07 * uComplex;
  vec4 mv = modelViewMatrix * vec4(p,1.);
  vN = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const frag = /* glsl */ `
uniform float uTime; uniform float uComplex;
varying vec3 vN; varying vec3 vView; varying float vNoise;
void main(){
  vec3 ink=vec3(.02,0.,.22), blue=vec3(.16,.37,.85), signal=vec3(.467,.89,.98), ice=vec3(.83,.96,1.);
  vec3 L = normalize(vec3(-.5,.7,.6));
  float facing = max(dot(vN,vView),0.);
  float fres = pow(1.-facing, 3.);
  float light = dot(vN,L)*.5+.5;
  float spec = pow(max(dot(reflect(-L,vN),vView),0.),24.);
  vec3 col = mix(ink, blue, smoothstep(.25,.85,light));
  col = mix(col, signal, smoothstep(.7,1.05,light+vNoise*.2));
  float f = fract(vNoise*4. + uTime*.08);
  float bands = smoothstep(.45,.5,f) - smoothstep(.5,.55,f);
  col = mix(col, ice, bands*.55);
  col += signal*fres*.55 + ice*spec*.6;
  // simple: a flat ink disc with a hairline signal rim
  float rim = smoothstep(.12,.0,facing) * .9;
  vec3 simple = mix(ink, signal, rim);
  gl_FragColor = vec4(mix(simple, col, uComplex), 1.);
}`;

let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }); }
catch { renderer = null; }

if (renderer && stage) {
  document.documentElement.classList.add("gl");
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  stage.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.z = 10;
  const H = 10 * Math.tan(THREE.MathUtils.degToRad(15)); // world half-height at the orb's depth
  const group = new THREE.Group();
  scene.add(group);
  const uniforms = { uTime: { value: 0 }, uComplex: { value: 0 } };
  group.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1, 64), new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms })));

  // Orbit rings carry the complexity; one "final" ring hugs the disc once it is simple
  const rings = [];
  for (let i = 0; i < 9; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.22 + i * 0.075, 0.005 + (i % 2) * 0.003, 8, 180),
      new THREE.MeshBasicMaterial({ color: i % 3 ? 0x77e3fa : 0xd3f5fe, transparent: true })
    );
    ring.userData.tilt = [Math.PI / 2 + 0.32 + i * 0.05, 0.22 - i * 0.04];
    rings.push(ring);
    group.add(ring);
  }
  const finalRing = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.006, 8, 220), new THREE.MeshBasicMaterial({ color: 0x77e3fa, transparent: true, opacity: 0 }));
  scene.add(finalRing); // not in the group: it stays face-on

  const resize = () => {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  };
  addEventListener("resize", resize);
  resize();

  const centre = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, d: r.width };
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  addEventListener("pointermove", (e) => { pointer.x = e.clientX / innerWidth - 0.5; pointer.y = e.clientY / innerHeight - 0.5; });

  const clock = new THREE.Clock();
  let skipped = false;
  const tick = () => {
    const t = reduce ? 0 : clock.getElapsedTime();
    const y = scrollY;

    // Find the segment we are in; before the first one the orb sits on the hero anchor
    let seg = { a: "hero", b: "hero", c0: 1, c1: 1, start: 0, end: 1 };
    for (const s of orb.segments) if (y >= s.start) seg = s;
    const p = Math.min(Math.max((y - seg.start) / (seg.end - seg.start || 1), 0), 1);
    const e = p * p * (3 - 2 * p); // smoothstep
    const A = centre(anchors[seg.a]), B = centre(anchors[seg.b]);
    const x = lerp(A.x, B.x, e), cy = lerp(A.y, B.y, e), d = lerp(A.d, B.d, e);
    const complex = lerp(seg.c0, seg.c1, e) * orb.boot;

    // Skip drawing while the orb is entirely off screen (it is covered by an opaque section)
    const off = (c) => c.y + c.d < -innerHeight * 0.2 || c.y - c.d > innerHeight * 1.2;
    if (off(A) && off(B)) {
      if (!skipped) { renderer.clear(); skipped = true; }
      return requestAnimationFrame(tick);
    }
    skipped = false;
    const k = (2 * H) / innerHeight; // px → world
    group.position.set((x - innerWidth / 2) * k, -(cy - innerHeight / 2) * k, 0);
    group.scale.setScalar((d / 2) * k);
    finalRing.position.copy(group.position);
    finalRing.scale.setScalar((d / 2) * k);
    finalRing.material.opacity = Math.max(0, 1 - complex * 3) * 0.9;

    pointer.sx += (pointer.x - pointer.sx) * 0.05;
    pointer.sy += (pointer.y - pointer.sy) * 0.05;
    group.rotation.y = (t * 0.15 + pointer.sx * 0.5) * complex;
    group.rotation.x = (Math.sin(t * 0.3) * 0.15 + pointer.sy * 0.3) * complex;
    uniforms.uTime.value = t;
    uniforms.uComplex.value = complex;
    rings.forEach((r, i) => {
      // rings unwind toward the equator and fade as complexity drops, outer ones first
      const keep = Math.min(Math.max(complex * 9 - i, 0), 1);
      r.material.opacity = keep * (0.6 - i * 0.04);
      r.visible = keep > 0.01;
      r.rotation.set(r.userData.tilt[0], r.userData.tilt[1], t * (0.1 + i * 0.03) * (i % 2 ? 1 : -1));
      r.scale.setScalar(lerp(0.9, 1, keep));
    });

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
