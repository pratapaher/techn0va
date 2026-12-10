/* TECHN0VA — interactions + real-time liquid-glass sculpture (Three.js r170, vendored). */

// Social icons render only for URLs filled in here. Leave empty to hide.
const SOCIAL_LINKS = {
  github: '',
  linkedin: '',
  instagram: '',
  youtube: '',
};

const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const loaderBar = document.querySelector('.loader__bar span');
const setProgress = (p) => loaderBar && loaderBar.style.setProperty('--p', p);

/* ---------------- Theme ---------------- */
const toggle = document.getElementById('themeToggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const themeListeners = [];
function applyTheme(theme, persist) {
  root.dataset.theme = theme;
  const light = theme === 'light';
  themeMeta.content = light ? '#efeef3' : '#000000';
  toggle.setAttribute('aria-pressed', String(light));
  toggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  if (persist) { try { localStorage.setItem('technova-theme', theme); } catch (e) { /* private mode */ } }
  themeListeners.forEach((fn) => fn(theme));
}
applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark', false);
toggle.addEventListener('click', () => applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light', true));

/* ---------------- Mobile menu ---------------- */
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('mobileMenu');
function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  if (open) {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  } else {
    menu.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => { if (menuBtn.getAttribute('aria-expanded') === 'false') menu.hidden = true; }, 450);
  }
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

/* ---------------- Nav state + scroll spy ---------------- */
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const links = [...document.querySelectorAll('.nav__links a')];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    links.forEach((a) => (a.dataset.section === en.target.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['home', 'studio', 'work', 'contact'].forEach((id) => spy.observe(document.getElementById(id)));

const reveal = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); reveal.unobserve(en.target); } });
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));

/* ---------------- Social links ---------------- */
const ICONS = {
  github: 'M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z',
  linkedin: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.84v1.57h.05c.53-1.01 1.84-2.07 3.79-2.07 4.05 0 4.8 2.67 4.8 6.13v5.87h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4V9.75Z',
  instagram: 'M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16Zm0 4.65a5.15 5.15 0 1 0 0 10.3 5.15 5.15 0 0 0 0-10.3Zm0 8.5a3.35 3.35 0 1 1 0-6.7 3.35 3.35 0 0 1 0 6.7Zm5.35-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z',
  youtube: 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z',
};
const social = document.getElementById('social');
Object.entries(SOCIAL_LINKS).forEach(([name, url]) => {
  if (!/^https:\/\//.test(url) || !ICONS[name]) return;
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', `TECHN0VA on ${name[0].toUpperCase() + name.slice(1)}`);
  a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
  li.append(a); social.append(li);
});

/* ---------------- Entrance ---------------- */
let entered = false;
function enter() {
  if (entered) return;
  entered = true;
  setProgress(1);
  setTimeout(() => {
    root.classList.add('is-loaded');
    requestAnimationFrame(() => root.classList.add('is-entered'));
    setTimeout(() => root.classList.add('is-settled'), 1500);
  }, reducedMotion.matches ? 0 : 350);
}
setProgress(.3);
const fontReady = document.fonts ? document.fonts.load('850 100px Archivo').catch(() => {}) : Promise.resolve();
setTimeout(enter, 3500); // hard cap: never block the page on the loader

/* ---------------- Wordmark liquid hover ---------------- */
(() => {
  const wm = document.querySelector('.wordmark');
  if (!wm) return;
  const chars = [...wm.querySelectorAll('.ch')];
  const turb = document.getElementById('liquidTurb');
  const disp = document.getElementById('liquidDisp');
  const state = chars.map(() => ({ y: 0, sx: 1, sy: 1, sk: 0, r: 0, g: 0 }));
  let hovering = false, px = 0.5, vx = 0, lastX = 0, raf = 0, dispScale = 0;

  function step(now) {
    raf = 0;
    if (reducedMotion.matches) return;
    let moving = hovering;
    const rect = wm.getBoundingClientRect();
    const w = Math.max(rect.width, 1);

    if (disp && turb) {
      const targetScale = hovering ? Math.min(9, 4.5 + Math.abs(vx) * 140) : 0;
      dispScale += (targetScale - dispScale) * (hovering ? 0.18 : 0.12);
      if (dispScale > 0.08) {
        moving = true;
        wm.classList.add('is-hovering');
        disp.setAttribute('scale', dispScale.toFixed(2));
        const fx = (0.012 + Math.sin(now * 0.0025) * 0.003).toFixed(4);
        const fy = (0.032 + Math.cos(now * 0.003) * 0.006).toFixed(4);
        turb.setAttribute('baseFrequency', `${fx} ${fy}`);
      } else {
        dispScale = 0;
        disp.setAttribute('scale', '0');
        wm.classList.remove('is-hovering');
      }
    }

    chars.forEach((ch, i) => {
      const s = state[i];
      let ty = 0, tsx = 1, tsy = 1, tsk = 0, tr = 0, tg = 0;
      if (hovering && root.classList.contains('is-settled')) {
        const cr = ch.getBoundingClientRect();
        const cx = (cr.left + cr.width * 0.5 - rect.left) / w;
        const dist = (cx - px) * 2.8;
        const prox = Math.exp(-dist * dist);
        const wave = Math.sin(now * 0.006 - i * 0.65) * 0.35 + 0.65;
        const lift = prox * wave;
        ty = -lift * (cr.height * 0.14);
        tsy = 1 + lift * 0.18;
        tsx = 1 - lift * 0.06;
        tsk = Math.max(-10, Math.min(10, (cx - px) * -14 * prox + vx * 24 * prox));
        tr = Math.max(-3.5, Math.min(3.5, (cx - px) * 6 * prox));
        tg = prox;
      }
      const k = hovering ? 0.2 : 0.11;
      s.y += (ty - s.y) * k;
      s.sx += (tsx - s.sx) * k;
      s.sy += (tsy - s.sy) * k;
      s.sk += (tsk - s.sk) * k;
      s.r += (tr - s.r) * k;
      s.g += (tg - s.g) * k;

      if (Math.abs(s.y) > 0.05 || Math.abs(s.sy - 1) > 0.001 || Math.abs(s.sk) > 0.02 || Math.abs(s.r) > 0.01 || s.g > 0.005) moving = true;
      else { s.y = 0; s.sx = 1; s.sy = 1; s.sk = 0; s.r = 0; s.g = 0; }

      ch.style.setProperty('--ly', `${s.y.toFixed(2)}px`);
      ch.style.setProperty('--lsx', s.sx.toFixed(4));
      ch.style.setProperty('--lsy', s.sy.toFixed(4));
      ch.style.setProperty('--lsk', `${s.sk.toFixed(2)}deg`);
      ch.style.setProperty('--lr', `${s.r.toFixed(2)}deg`);
      ch.style.setProperty('--lg', s.g.toFixed(3));
    });

    vx *= 0.84;
    if (moving) raf = requestAnimationFrame(step);
  }

  wm.addEventListener('pointerenter', (e) => {
    hovering = true;
    const r = wm.getBoundingClientRect();
    px = (e.clientX - r.left) / Math.max(r.width, 1);
    lastX = px;
    if (!raf) raf = requestAnimationFrame(step);
  }, { passive: true });

  wm.addEventListener('pointermove', (e) => {
    const r = wm.getBoundingClientRect();
    const nx = (e.clientX - r.left) / Math.max(r.width, 1);
    vx = nx - lastX;
    lastX = nx;
    px = nx;
    if (!raf) raf = requestAnimationFrame(step);
  }, { passive: true });

  wm.addEventListener('pointerleave', () => {
    hovering = false;
    if (!raf) raf = requestAnimationFrame(step);
  }, { passive: true });
})();

/* ---------------- WebGL sculpture ---------------- */
function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}

const NOISE = /* glsl */`
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+10.)*x);}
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
  vec4 m=max(.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 105.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const VERT = /* glsl */`
uniform float uTime; uniform float uAmp; uniform vec3 uPointer;
varying vec3 vN; varying vec3 vW; varying vec3 vObj;
${NOISE}
float field(vec3 p){
  float t=uTime;
  vec3 q=p*.62+vec3(0.,0.,t*.05);
  vec3 w=vec3(snoise(q+vec3(0.,t*.04,0.)),snoise(q+vec3(5.2,1.3,-t*.035)),snoise(q+vec3(-3.1,7.7,t*.03)))*.42;
  float n=snoise(q+w)*.86+snoise(q*1.38-w+vec3(t*.06))*.14;
  float bulge=smoothstep(1.9,.0,distance(p,uPointer))*.09;
  n=n/(1.+abs(n)*.55);
  return n*uAmp*1.38+bulge;
}
vec3 displaced(vec3 p,vec3 n){return p+n*field(p);}
void main(){
  vec3 n=normalize(normal);
  vec3 t=normalize(cross(n,abs(n.y)<.98?vec3(0.,1.,0.):vec3(1.,0.,0.)));
  vec3 b=cross(n,t);
  float e=.012;
  vec3 p0=displaced(position,n);
  vec3 p1=displaced(position+t*e,n);
  vec3 p2=displaced(position+b*e,n);
  vec3 nn=normalize(cross(p1-p0,p2-p0));
  if(dot(nn,n)<0.)nn=-nn;
  vObj=p0;
  vec4 wp=modelMatrix*vec4(p0,1.);
  vW=wp.xyz;
  vN=normalize(mat3(modelMatrix)*nn);
  gl_Position=projectionMatrix*viewMatrix*wp;
}`;

const FRAG = /* glsl */`
uniform float uTime; uniform float uLight; uniform float uReveal; uniform vec2 uMouse;
varying vec3 vN; varying vec3 vW; varying vec3 vObj;
const vec3 VIOLET=vec3(.60,.12,1.);
const vec3 MAGENTA=vec3(.92,.16,1.);
const vec3 CYAN=vec3(.00,.90,1.);
const vec3 BLUE=vec3(.08,.36,1.);
vec3 env(vec3 d){
  vec3 lv=normalize(vec3(-1.,.28+uMouse.y*.22,.48));
  vec3 lc=normalize(vec3(1.,.12+uMouse.y*.2,.48));
  vec3 lm=normalize(vec3(-.55,-.85,.35));
  vec3 c=VIOLET*pow(max(dot(d,lv),0.),2.2)*2.35;
  c+=CYAN*pow(max(dot(d,lc),0.),2.2)*2.25;
  c+=MAGENTA*pow(max(dot(d,lm),0.),4.5)*1.4;
  c+=BLUE*pow(max(dot(d,normalize(vec3(.45,.88,.3))),0.),6.)*.7;
  float strip=smoothstep(.66,.96,d.y)*smoothstep(.88,.15,abs(d.x+uMouse.x*.28));
  c+=vec3(.92,.95,1.)*strip*1.6;
  float side=smoothstep(.76,.99,abs(d.x))*smoothstep(.65,0.,abs(d.y));
  c+=mix(VIOLET,CYAN,step(0.,d.x))*side*1.9;
  return c;
}
void main(){
  vec3 N=normalize(vN);
  vec3 V=normalize(cameraPosition-vW);
  float ndv=clamp(dot(N,V),0.,1.);
  float fres=pow(1.-ndv,2.1);
  float sideMix=smoothstep(-.85,.85,vW.x/max(1.,length(vW.xy)*.5)+N.x*.78);
  vec3 tint=mix(mix(VIOLET,MAGENTA,smoothstep(.2,-.85,N.y)*.58),mix(CYAN,BLUE,smoothstep(.3,-.8,N.y)*.32),sideMix);
  vec3 R=reflect(-V,N);
  vec3 T=refract(-V,N,.72);
  vec3 refl=env(R);
  vec3 refr=env(T)*tint*.55;
  vec3 iri=.82+.18*cos(6.2831*(fres*1.15+vec3(0.,.33,.67)+uTime*.015));
  vec3 L1=normalize(vec3(-.58+uMouse.x*.32,.82,.72));
  vec3 L2=normalize(vec3(.74,.42+uMouse.y*.26,.78));
  float spec=pow(max(dot(N,normalize(L1+V)),0.),190.)*1.9+pow(max(dot(N,normalize(L2+V)),0.),110.)*1.25;
  vec3 core=vec3(.012,.008,.025);
  vec3 dark=core
          +refl*iri*(.04+1.25*fres)*mix(vec3(1.),tint*1.5,.68)
          +refr*(1.-fres)*.22*(1.-ndv*.78)
          +tint*pow(fres,1.15)*1.15
          +vec3(spec);
  dark=1.-exp(-dark*1.35);
  float abs_=.06+fres*.78+length(refl)*.06;
  vec3 deep=mix(vec3(.42,.12,.86),vec3(0.,.55,.82),sideMix);
  vec3 light=vec3(1.)-(vec3(1.)-deep)*clamp(abs_,0.,.95);
  light=mix(light,light*vec3(.86,.84,.95),pow(1.-ndv,6.)*.6);
  vec3 col=mix(dark*uReveal,mix(vec3(1.),light,uReveal),uLight);
  float alpha=mix(uReveal,1.,uLight);
  gl_FragColor=vec4(col,alpha);
}`;

const HALO_FRAG = /* glsl */`
uniform float uLight; uniform float uReveal; uniform float uTime;
varying vec2 vUv;
void main(){
  vec2 p=vUv*2.-1.;
  float a=exp(-dot(p-vec2(-.34,.14+.04*sin(uTime*.3)),p-vec2(-.34,.14))*4.5);
  float b=exp(-dot(p-vec2(.36,-.1),p-vec2(.36,-.1+.04*cos(uTime*.27)))*4.5);
  float floorV=exp(-dot((p-vec2(-.16,-.56))*vec2(1.4,4.2),(p-vec2(-.16,-.56))*vec2(1.4,4.2)));
  float floorC=exp(-dot((p-vec2(.16,-.56))*vec2(1.4,4.2),(p-vec2(.16,-.56))*vec2(1.4,4.2)));
  vec3 c=vec3(.48,.1,.95)*a*.16+vec3(0.,.62,.92)*b*.14
        +vec3(.66,.16,1.)*floorV*.36+vec3(0.,.82,1.)*floorC*.32;
  vec3 dark=c*uReveal;
  float darkA=clamp(max(dark.r,max(dark.g,dark.b))*2.4,0.,1.);
  vec3 light=vec3(1.)-(vec3(1.)-vec3(.75,.62,1.))*a*.25*uReveal-(vec3(1.)-vec3(.6,.9,1.))*b*.22*uReveal;
  gl_FragColor=vec4(mix(dark,light,uLight),mix(darkA,1.,uLight));
}`;

async function initGlass() {
  const canvas = document.getElementById('glass');
  if (!webglAvailable()) throw new Error('WebGL unavailable');
  const THREE = await import('./assets/vendor/three-0.170.0.module.min.js');
  setProgress(.75);

  const small = Math.min(innerWidth, innerHeight) < 700;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 50);
  camera.position.set(0, 0, 7);

  const uniforms = {
    uTime: { value: 0 }, uAmp: { value: .3 }, uLight: { value: 0 }, uReveal: { value: 0 },
    uMouse: { value: new THREE.Vector2() }, uPointer: { value: new THREE.Vector3(0, 0, 9) }, // off-object until the pointer moves,
  };

  const geo = new THREE.SphereGeometry(1.16, small ? 96 : 160, small ? 96 : 160);
  const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, side: THREE.FrontSide, depthTest: true, depthWrite: true, transparent: true });
  const blob = new THREE.Mesh(geo, mat);
  const group = new THREE.Group();
  group.add(blob);
  scene.add(group);

  const halo = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.ShaderMaterial({
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: HALO_FRAG, uniforms, depthTest: false, depthWrite: false, transparent: true,
  }));
  halo.position.z = -1.5;
  halo.renderOrder = -1;
  scene.add(halo);

  // Additive light on black (dark theme, canvas uses screen blend) or
  // multiplicative tint on white (light theme, canvas uses multiply blend).
  // Both are order-independent, so no sorting is needed.
  function setBlend(light) {
    [mat, halo.material].forEach((m) => {
      if (light) {
        m.blending = THREE.CustomBlending;
        m.blendEquation = THREE.AddEquation;
        m.blendSrc = THREE.DstColorFactor;
        m.blendDst = THREE.ZeroFactor;
        m.blendSrcAlpha = THREE.ZeroFactor;
        m.blendDstAlpha = THREE.OneFactor;
      } else {
        m.blending = THREE.NormalBlending;
      }
      m.needsUpdate = true;
    });
    renderer.setClearColor(light ? 0xffffff : 0x000000, light ? 1 : 0);
    uniforms.uLight.value = light ? 1 : 0;
  }
  setBlend(root.dataset.theme === 'light');
  themeListeners.push((theme) => {
    canvas.classList.add('is-swapping');
    setTimeout(() => { setBlend(theme === 'light'); requestRender(); canvas.classList.remove('is-swapping'); }, 360);
  });

  // Resolution: cap DPR and total pixel count (4K at DPR 1 renders ~4.5MP max).
  let dprCap = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75);
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const dpr = Math.min(dprCap, Math.sqrt(4.5e6 / (w * h)));
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(15));
    const visW = visH * camera.aspect;
    const portrait = camera.aspect < .8;
    const s = portrait ? Math.min(.62 * visH, 1.12 * visW) / 3.3 : Math.min(.78 * visH, .46 * visW) / 3.3;
    group.scale.setScalar(s);
    group.position.y = portrait ? .02 * visH : 0;
    requestRender();
  }
  new ResizeObserver(resize).observe(canvas);

  // Pointer: eased, never snaps.
  const target = new THREE.Vector2(), mouse = new THREE.Vector2();
  addEventListener('pointermove', (e) => {
    target.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
  }, { passive: true });

  let pointerSeen = false;
  addEventListener('pointermove', () => { pointerSeen = true; }, { passive: true, once: true });
  let visible = true, running = false, last = performance.now(), t = 0, revealStart = 0;
  let slowFrames = 0;
  const still = () => reducedMotion.matches;
  function frame(now) {
    running = false;
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    if (!still()) t += dt;
    mouse.lerp(target, 1 - Math.pow(.04, dt));
    uniforms.uTime.value = 12 + t;
    uniforms.uMouse.value.copy(mouse);
    if (pointerSeen) uniforms.uPointer.value.set(mouse.x * 1.4, mouse.y * 1.1, 1.3);
    if (revealStart) uniforms.uReveal.value = still() ? 1 : Math.min(1, (now - revealStart) / 2400);
    const r = uniforms.uReveal.value, ease = 1 - Math.pow(1 - r, 3);
    group.rotation.set(.38 + Math.sin(t * .21) * .12 - mouse.y * .18, Math.sin(t * .17) * .38 + mouse.x * .28, t * .045);
    blob.position.y = Math.sin(t * .5) * .05;
    blob.scale.setScalar(.86 + .14 * ease);
    renderer.render(scene, camera);

    // Adaptive quality: drop resolution if the GPU struggles.
    if (dt > .028 && !still()) { if (++slowFrames > 40 && dprCap > .75) { dprCap = Math.max(.75, dprCap - .25); slowFrames = 0; resize(); } }
    else slowFrames = Math.max(0, slowFrames - 1);

    if (visible && !document.hidden && (!still() || r < 1 || mouse.distanceTo(target) > .001)) requestRender();
  }
  function requestRender() { if (!running) { running = true; requestAnimationFrame(frame); } }

  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) { last = performance.now(); requestRender(); } }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = performance.now(); requestRender(); } });
  addEventListener('pointermove', () => { if (still()) requestRender(); }, { passive: true });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); root.classList.add('no-webgl'); });

  resize();
  renderer.render(scene, camera); // compile shaders before reveal
  return () => { revealStart = performance.now(); canvas.classList.add('is-ready'); requestRender(); };
}

const glass = initGlass().catch((err) => {
  root.classList.add('no-webgl');
  console.info('TECHN0VA: using static artwork fallback.', err && err.message);
  return () => {};
});

Promise.all([glass, fontReady]).then(([start]) => { enter(); setTimeout(start, reducedMotion.matches ? 0 : 450); });
