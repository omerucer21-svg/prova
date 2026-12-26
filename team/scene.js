// 3D scene behind the first four steps. Prova's 3D logo turns toward the pointer, scroll brings in the devices, dragging turns the scene.
(() => {
const T = window.THREE, canvas = document.getElementById('c'), still = document.getElementById('still');
if (!T) return;
let gl;
try { gl = new T.WebGLRenderer({canvas, antialias: true, alpha: true}); } catch { return; } // the still picture stays
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
gl.outputEncoding = T.sRGBEncoding;
gl.shadowMap.enabled = true;
gl.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 60), world = new T.Group(), kit = new T.Group();
scene.add(world); world.add(kit); // kit: laptop, phone, certificate

// Soft studio light, also reflected in the metal
{
  const room = new T.Scene(); room.background = new T.Color('#868b96');
  for (const [x, y, z, w, h, i] of [[0, 6, 1, 8, 5, 4], [-7, 2, 3, 3, 5, 2.4], [7, 3, -2, 2, 6, 2.8]]) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({color: new T.Color(i, i, i), side: 2}));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  }
  scene.environment = new T.PMREMGenerator(gl).fromScene(room, .04).texture;
}
const sun = new T.DirectionalLight('#ffffff', 1.5);
sun.position.set(-4, 7, 5); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 9; sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
Object.assign(sun.shadow.camera, {left: -6, right: 6, top: 6, bottom: -5, near: 1, far: 20});
scene.add(sun);

const std = (color, roughness, metalness = 0) => new T.MeshStandardMaterial({color, roughness, metalness});
const metal = std('#c3c8d1', .34, .85), dark = std('#1b1b1d', .45, .2), keys = std('#2b2a2c', .7), frame = std('#dfe5f2', .5), paper = std('#fbfaf7', .8);
dark.envMapIntensity = .25; keys.envMapIntensity = .3; dark.metalness = 0;
const mesh = (g, m, p, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
// Rounded slab: w by h, thickness d, centred, facing +z
function slab(w, h, d, r, bevel = .012) {
  const s = new T.Shape(), a = w / 2 - bevel, b = h / 2 - bevel;
  s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b);
  s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
  const g = new T.ExtrudeGeometry(s, {depth: d - bevel * 2, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 28});
  g.translate(0, 0, -d / 2 + bevel); return g;
}
function face(w, h, r) { // flat rounded picture with 0..1 uv
  const s = new T.Shape(), a = w / 2, b = h / 2;
  s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b);
  s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
  const g = new T.ShapeGeometry(s, 8), p = g.attributes.position, u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  return g;
}
const manager = new T.LoadingManager(), loader = new T.TextureLoader(manager);
const tex = f => { const t = loader.load('img/' + f); t.encoding = T.sRGBEncoding; t.anisotropy = gl.capabilities.getMaxAnisotropy(); return t; };
const pic = (g, f, p, z) => { const o = new T.Mesh(g, new T.MeshBasicMaterial({map: tex(f), transparent: true})); o.position.z = z; p.add(o); return o; };

const ground = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({opacity: .5, color: '#02061a'}));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; kit.add(ground);

// Laptop
const laptop = new T.Group(); kit.add(laptop);
const base = mesh(slab(3.2, 2.15, .11, .13), metal, laptop, 0, .075, 0); base.rotation.x = -Math.PI / 2;
{
  const well = mesh(slab(2.82, 1.04, .012, .05, .004), dark, laptop, 0, .128, -.36); well.rotation.x = -Math.PI / 2;
  const pad = mesh(slab(1.12, .68, .01, .05, .004), std('#b4bac6', .4, .7), laptop, 0, .13, .62); pad.rotation.x = -Math.PI / 2;
  const kg = slab(.172, .15, .022, .025, .005); kg.rotateX(-Math.PI / 2);
  const rows = [14, 14, 13, 12], list = [];
  rows.forEach((n, r) => { for (let i = 0; i < n; i++) list.push([(i - (n - 1) / 2) * (2.7 / n), -.76 + r * .178, 2.7 / n / .193]); });
  for (const [x, w] of [[-1.13, 1.05], [-.92, 1.05], [-.71, 1.05], [0, 6.1], [.71, 1.05], [.92, 1.05], [1.13, 1.05]]) list.push([x, -.048, w]);
  const inst = new T.InstancedMesh(kg, keys, list.length), m = new T.Matrix4();
  list.forEach(([x, z, w], i) => inst.setMatrixAt(i, m.makeScale(w, 1, 1).setPosition(x, .143, z)));
  laptop.add(inst);
}
const lid = new T.Group(); lid.position.set(0, .13, -1.04); laptop.add(lid);
mesh(slab(3.2, 2.12, .06, .13), metal, lid, 0, 1.06, -.03);
mesh(slab(3.14, 2.06, .012, .11, .004), dark, lid, 0, 1.06, .003);
const screens = ['screen-home.jpg', 'screen-lesson.jpg', 'screen-result.jpg'].map((f, i) => { const s = pic(face(2.98, 1.8625, .05), f, lid, .0125 + i * .002); s.position.y = 1.08; return s; });

// Phone on a small stand
const phone = new T.Group(); phone.position.set(2.2, 0, .95); phone.rotation.y = -.34; kit.add(phone);
{
  const foot = mesh(slab(.62, .5, .07, .08), frame, phone, 0, .036, -.06); foot.rotation.x = -Math.PI / 2;
  const body = new T.Group(); body.position.set(0, .06, .04); body.rotation.x = -.2; phone.add(body);
  mesh(slab(.8, 1.7, .085, .13, .016), dark, body, 0, .85, 0);
  pic(face(.745, 1.612, .1), 'screen-phone.jpg', body, .0445).position.y = .85;
}
// Certificate in a pale frame
const cert = new T.Group(); cert.position.set(2.35, 0, -1.75); cert.rotation.y = -.3; kit.add(cert);
{
  const f = new T.Group(); f.rotation.x = -.12; cert.add(f);
  mesh(slab(2.62, 1.6, .09, .02), frame, f, 0, .8, 0);
  mesh(slab(2.46, 1.44, .02, .01, .004), paper, f, 0, .8, .04);
  pic(new T.PlaneGeometry(2.3, 1.2946), 'certificate.jpg', f, .0525).position.y = .8;
}
// Prova's logo in relief: blue frame, white face, four answer dots, a highlighter stroke across the last one
const logo = new T.Group(); world.add(logo);
{
  const u = 2.35 / 610, ink = (c, rough) => std(new T.Color(c).convertSRGBToLinear(), rough);
  const blue = ink('#1c3faa', .32), white = ink('#ffffff', .6), pen = ink('#ffd83d', .4);
  mesh(slab(610 * u, 610 * u, .56, .56, .07), blue, logo);
  mesh(slab(446 * u, 446 * u, .1, .3, .02), white, logo, 0, 0, .27);
  const disc = new T.CylinderGeometry(58 * u, 58 * u, .16, 56); disc.rotateX(Math.PI / 2);
  const ring = new T.TorusGeometry(48 * u, 11 * u, 20, 64);
  for (const [x, y, full] of [[-82, 76, 1], [78, 76, 0], [-82, -76, 0], [78, -76, 1]]) mesh(full ? disc : ring, blue, logo, x * u, y * u, full ? .37 : .33);
  mesh(slab(362 * u, 52 * u, .12, .04, .02), pen, logo, 6 * u, -110 * u, .53).rotation.z = .4;
}

// One camera view per step: position, target, width that must stay visible, screen shown
const views = [
  {p: [0, 1.9, 10], t: [0, 2.4, 0], w: 3, h: 5.2, s: 0},
  {p: [-1.7, 2.4, 8], t: [0, 1.62, -.6], w: 3.9, h: 4.5, s: 1},
  {p: [1.6, 2.5, 8], t: [.55, 1.6, -.4], w: 4.9, h: 4.5, s: 2},
  {p: [1.0, 2.5, 9], t: [.25, 1.6, 1.2], w: 3.9, h: 4.3, s: 2}
].map(v => ({...v, p: new T.Vector3(...v.p), t: new T.Vector3(...v.t)}));
const steps = [...document.querySelectorAll('.step')];
let W, H, wide, goal = 0, at = 0, yaw = 0, yawGoal = 0, open = calm ? 1 : 0, drag = null, need = true, ready = false, last = 0, clock = 0;
const face3 = {x: 0, y: 0}, aim = {x: 0, y: 0}; // where the logo turns, -1..1
let spin = calm ? 1 : 0; // the logo swings in once when the page opens
const ease = x => x * x * (3 - 2 * x), P = new T.Vector3(), A = new T.Vector3();

function size() {
  const r = canvas.parentElement.getBoundingClientRect(); W = r.width; H = r.height; wide = innerWidth > 860;
  gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setSize(W, H, false); cam.aspect = W / H; scroll();
}
function scroll() {
  const mark = wide ? innerHeight / 2 : innerHeight * .74;
  const c = steps.map(s => { const r = s.getBoundingClientRect(); return r.top + (wide ? r.height / 2 : innerHeight * .24); });
  goal = 0;
  for (let i = 0; i < c.length - 1; i++) if (c[i] <= mark) goal = i + Math.min(1, (mark - c[i]) / (c[i + 1] - c[i]));
  need = true;
}
function draw() {
  const i = Math.min(views.length - 2, Math.floor(at)), k = ease(at - i), a = views[i], b = views[i + 1];
  P.lerpVectors(a.p, b.p, k); A.lerpVectors(a.t, b.t, k); if (!wide) A.y += -.5 + .73 * Math.min(1, at);
  const w = a.w + (b.w - a.w) * k, room = wide ? .58 : .94; // share of the canvas free of text
  const dist = P.distanceTo(A), fit = w / (cam.aspect * room), tall = Math.max(fit, (a.h + (b.h - a.h) * k) * (wide ? 1 : 1.12 - .42 * (1 - Math.min(1, at))));
  cam.fov = 2 * Math.atan(tall / 2 / dist) * 180 / Math.PI;
  cam.position.copy(P); cam.lookAt(A);
  cam.setViewOffset(W, H, wide ? -W * .215 * ease(Math.min(1, at)) : 0, 0, W, H);
  world.rotation.y = yaw;
  lid.rotation.x = Math.PI / 2 - ease(open) * (Math.PI / 2 + .3);
  // First the logo alone; then it backs off above the laptop while the devices rise. The certificate comes forward last.
  const m = ease(T.MathUtils.clamp(at / .85, 0, 1)), q = ease(T.MathUtils.clamp((at - 2.1) / .9, 0, 1));
  kit.visible = m > .01; kit.position.y = -5.5 * (1 - m);
  const t = calm ? 0 : clock, bob = calm ? 0 : Math.sin(t * 1.3) * .035;
  logo.position.set(0, 1.5 + 1.36 * m + bob * 1.6, -.9 * m); logo.scale.setScalar(1 - .58 * m);
  logo.rotation.set(face3.y * .38 + .05 * m, face3.x * .6 + (calm ? -.35 : Math.sin(t * .6) * .3) - Math.pow(1 - spin, 3) * 3.6, Math.sin(t * .8) * .03);
  cert.position.set(2.35 - q * 2.25, Math.sin(q * Math.PI) * 2.1, -1.75 + q * 3.75); cert.rotation.y = -.3 + q * .38;
  const show = [1, T.MathUtils.clamp((at - .35) / .3, 0, 1), T.MathUtils.clamp((at - 1.35) / .3, 0, 1)];
  screens.forEach((s, j) => { s.material.opacity = show[j]; s.visible = show[j] > 0; });
  gl.render(scene, cam);
}
function tick(now) {
  requestAnimationFrame(tick);
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!ready || !need || canvas.getBoundingClientRect().bottom < 0) return;
  const f = calm ? 1 : 1 - Math.exp(-dt * 7);
  at += (goal - at) * f; yaw += (yawGoal - yaw) * f;
  face3.x += (aim.x - face3.x) * f; face3.y += (aim.y - face3.y) * f; clock += dt; if (spin < 1) spin = Math.min(1, spin + dt / 1.6);
  if (at > .3 && open < 1) open = Math.min(1, open + dt / 1.3);
  draw();
  need = !calm || open < 1 || drag !== null || Math.abs(goal - at) > .0005 || Math.abs(yawGoal - yaw) > .0005;
}
canvas.addEventListener('pointerdown', e => { drag = {x: e.clientX, y: yawGoal}; canvas.setPointerCapture(e.pointerId); need = true; });
canvas.addEventListener('pointermove', e => {
  if (drag) yawGoal = T.MathUtils.clamp(drag.y + (e.clientX - drag.x) * .006, -1.1, 1.1);
  need = true;
});
// The logo turns to the mouse, or at the last touch
const watch = e => { const r = canvas.getBoundingClientRect(), mid = r.left + r.width * (wide && at > .5 ? .715 : .5);
  aim.x = T.MathUtils.clamp((e.clientX - mid) / (innerWidth * .5), -1, 1); aim.y = T.MathUtils.clamp((e.clientY - (r.top + r.height * .55)) / (r.height * .55), -1, 1); need = true; };
addEventListener('pointermove', watch, {passive: true}); addEventListener('pointerdown', watch, {passive: true});
document.documentElement.addEventListener('pointerleave', () => { aim.x = aim.y = 0; need = true; });
const drop = () => { drag = null; yawGoal = 0; need = true; };
canvas.addEventListener('pointerup', drop); canvas.addEventListener('pointercancel', drop);
addEventListener('scroll', scroll, {passive: true});
const shade = () => { ground.material.opacity = document.documentElement.dataset.mode === 'light' ? .2 : .5; need = true; };
addEventListener('mode', shade); shade();
new ResizeObserver(size).observe(canvas.parentElement);
canvas.addEventListener('webglcontextlost', () => { canvas.classList.remove('on'); still.hidden = false; });
manager.onLoad = () => { ready = true; size(); at = goal; draw(); canvas.classList.add('on'); still.hidden = true; requestAnimationFrame(tick); };
})();
