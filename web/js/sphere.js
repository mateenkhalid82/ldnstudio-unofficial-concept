// Hero particle sphere: thousands of points on a breathing, noise-displaced sphere in LDN cyan/blue.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const host = document.querySelector(".hero__sphere");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

let renderer;
try { renderer = host && new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { renderer = null; }

if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  host.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);
  camera.position.z = 3.6;

  // Fibonacci sphere: even point spread
  const N = innerWidth < 768 ? 5000 : 11000;
  const pos = new Float32Array(N * 3);
  const rnd = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996;
    pos.set([Math.cos(th) * r, y, Math.sin(th) * r], i * 3);
    rnd[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 1));

  const uniforms = { uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() } };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float uTime; uniform float uPx; attribute float aRnd; varying float vA; varying vec3 vC;
      void main(){
        vec3 p = position;
        // layered waves travelling over the surface
        float w = sin(p.y*6. + uTime*1.2)*.5 + sin(p.x*5. - uTime*.9)*.35 + sin(p.z*7. + uTime*.7)*.25;
        p *= 1. + w*.1;
        vec4 mv = modelViewMatrix * vec4(p,1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (2.4 + aRnd*2.4) * uPx * (3.2 / -mv.z);
        vA = .55 + .45*(w*.5+.5);
        vC = mix(vec3(.16,.37,.85), vec3(.47,.89,.98), smoothstep(-.6,.9,p.y + w*.4));
        vC = mix(vC, vec3(.83,.96,1.), step(.985, aRnd));
      }`,
    fragmentShader: /* glsl */ `
      varying float vA; varying vec3 vC;
      void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor = vec4(vC, vA*(1.-d*2.)); }`,
  });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  const size = () => {
    const s = host.clientWidth;
    renderer.setSize(s, s, false);
    camera.aspect = 1;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(size).observe(host);
  size();

  let visible = true, tx = 0, ty = 0;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(host);
  addEventListener("pointermove", (e) => { tx = (e.clientX / innerWidth - 0.5) * 0.6; ty = (e.clientY / innerHeight - 0.5) * 0.4; });

  const clock = new THREE.Clock();
  const tick = () => {
    if (visible) {
      const t = reduce ? 0 : clock.getElapsedTime();
      uniforms.uTime.value = t;
      points.rotation.y += ((t * 0.12 + tx) - points.rotation.y) * 0.05;
      points.rotation.x += (ty - points.rotation.x) * 0.05;
      renderer.render(scene, camera);
    }
    if (!reduce) requestAnimationFrame(tick);
  };
  tick();
}
