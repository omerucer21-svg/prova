// Small 3D figures beside the background entries. One hidden renderer draws them all and copies each picture into its own canvas.
(() => {
const T = window.THREE, spots = [...document.querySelectorAll('canvas[data-fig]')];
if (!T || !spots.length) return;
let gl;
try { gl = new T.WebGLRenderer({antialias: true, alpha: true, preserveDrawingBuffer: true}); } catch { spots.forEach(c => c.remove()); return; }
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, PX = 360;
gl.setSize(PX, PX, false); gl.outputEncoding = T.sRGBEncoding;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 30);
cam.position.set(0, .55, 6.4); cam.lookAt(0, 0, 0);
scene.add(new T.HemisphereLight('#f2f5ff', '#7d88a8', .95));
const key = new T.DirectionalLight('#ffffff', 1.3); key.position.set(-3, 4, 5); scene.add(key);
const rim = new T.DirectionalLight('#8fb0ff', 1.1); rim.position.set(4, 2, -3); scene.add(rim);

const std = (color, roughness = .55) => new T.MeshStandardMaterial({color: new T.Color(color).convertSRGBToLinear(), roughness, side: 2});
const C = {navy: '#2b55c8', pen: '#ffd43b', white: '#f7f3ec', skin: '#e2a276', hair: '#1d1917', box: '#c99257', tape: '#ead2ad', dark: '#55648f', yellow: '#ffd43b', blue: '#1f45ad'};
const add = (p, g, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new T.Mesh(g, std(color)); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); p.add(o); return o; };
const ball = r => new T.SphereGeometry(r, 32, 24), tube = (a, b, h) => new T.CylinderGeometry(a, b, h, 40), box = (w, h, d) => new T.BoxGeometry(w, h, d);
function slab(w, h, d, r, b = .03) {
  const s = new T.Shape(), x = w / 2 - b, y = h / 2 - b;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
  const g = new T.ExtrudeGeometry(s, {depth: d - 2 * b, bevelThickness: b, bevelSize: b, bevelSegments: 4, curveSegments: 14}); g.translate(0, 0, -d / 2 + b); return g;
}
const limb = (p, r, color, pts) => add(p, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a => new T.Vector3(...a))), 24, r, 14), color);

// Bust of a staff member: shirt or jacket, face, hair
function person(p, coat) {
  const body = add(p, new T.LatheGeometry([[0, -1.25], [.66, -1.25], [.7, -.9], [.72, -.55], [.6, -.3], [.3, -.16], [.2, -.1], [0, -.1]].map(a => new T.Vector2(...a)), 40), coat); body.scale.z = .68;
  add(p, tube(.17, .19, .3), C.skin, 0, -.02);
  add(p, ball(.46), C.skin, 0, .48).scale.set(.94, 1.08, .94);
  add(p, new T.SphereGeometry(.5, 32, 20, 0, 6.3, 0, 1.45), C.hair, 0, .56, -.05, -.32);
  for (const [x, y, z, r] of [[-.22, .98, .2, .2], [.02, 1.04, .22, .23], [.24, .98, .18, .19]]) add(p, ball(r), C.hair, x, y, z);
  for (const s of [-1, 1]) {
    add(p, ball(.055), '#1a1411', s * .16, .5, .415); add(p, ball(.1), C.skin, s * .43, .47, 0);
    add(p, box(.17, .035, .03), C.hair, s * .16, .64, .425, 0, s * .3, -s * .08);
  }
  add(p, ball(.06), '#d18f64', 0, .4, .455);
  add(p, new T.TorusGeometry(.13, .02, 8, 20, 2.2), '#9b4a35', 0, .33, .405, .1, 0, -Math.PI / 2 - 1.1);
}
const make = {
  prova(p) { // Prova's own mark
    const u = 1.9 / 610;
    add(p, slab(1.9, 1.9, .42, .46, .06), C.blue); add(p, slab(446 * u, 446 * u, .1, .22), C.white, 0, 0, .21);
    for (const [x, y, full] of [[-82, 76, 1], [78, 76, 0], [-82, -76, 0], [78, -76, 1]]) full ? add(p, tube(58 * u, 58 * u, .1), C.blue, x * u, y * u, .28, Math.PI / 2) : add(p, new T.TorusGeometry(48 * u, 11 * u, 12, 36), C.blue, x * u, y * u, .28);
    add(p, box(362 * u, 52 * u, .08), C.yellow, 6 * u, -110 * u, .39, 0, 0, .4);
  },
  office(p) { // staff member with a lanyard and a parcel
    p.position.y = .12; person(p, C.navy);
    limb(p, .025, C.pen, [[-.2, -.14, .22], [-.12, -.4, .47], [0, -.6, .5]]); limb(p, .025, C.pen, [[.2, -.14, .22], [.12, -.4, .47], [0, -.6, .5]]);
    add(p, box(1.02, .62, .56), C.box, 0, -1.0, .78); add(p, box(.16, .63, .57), C.tape, 0, -1.0, .78);
    for (const s of [-1, 1]) { limb(p, .15, C.navy, [[s * .6, -.42, 0], [s * .78, -.8, .3], [s * .6, -1.02, .74]]); add(p, ball(.15), C.skin, s * .55, -1.02, .84); }
  },
  airport(p) { // passenger services: jacket, tie, and a plane going round
    p.scale.setScalar(.88); person(p, C.dark);
    add(p, new T.ConeGeometry(.2, .5, 3), C.white, 0, -.32, .36, Math.PI - .35, 0, 0); add(p, box(.1, .5, .04), C.pen, 0, -.42, .47, -.2);
    for (const s of [-1, 1]) limb(p, .16, C.dark, [[s * .58, -.42, 0], [s * .74, -.85, .05], [s * .68, -1.25, .1]]);
    const orbit = new T.Group(), a = new T.Group(); orbit.position.y = 1.02; orbit.rotation.z = .16; a.position.set(1.12, 0, 0); orbit.add(a); p.add(orbit);
    add(a, ball(.12), C.white).scale.z = 2.9; add(a, box(.86, .03, .17), C.white, 0, 0, .02); add(a, box(.34, .03, .1), C.white, 0, .03, -.29); add(a, box(.03, .22, .13), C.pen, 0, .13, -.29);
    p.userData.spin = orbit;
  },
  cap(p) { // graduation cap
    p.rotation.x = .3; p.position.y = -.05;
    add(p, tube(.66, .72, .55), C.navy, 0, -.3); add(p, box(1.75, .09, 1.75), C.navy, 0, .03, 0, 0, Math.PI / 4); add(p, tube(.08, .08, .06), C.pen, 0, .1);
    limb(p, .028, C.pen, [[0, .11, 0], [.5, .13, .3], [.92, .09, .5], [.98, -.15, .53], [.98, -.5, .53]]); add(p, tube(.05, .11, .3), C.pen, .98, -.64, .53);
  },
  medal(p) {
    for (const s of [-1, 1]) add(p, box(.42, 1.2, .06), s < 0 ? C.navy : C.blue, s * .27, -.62, -.08, 0, 0, s * .3);
    const g = tube(.74, .74, .2); g.rotateX(Math.PI / 2); add(p, g, C.pen, 0, .28);
    add(p, new T.TorusGeometry(.6, .05, 12, 48), '#fff0b0', 0, .28, .1);
    const s = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .17 : .4, t = Math.PI / 2 + i * Math.PI / 5; s[i ? 'lineTo' : 'moveTo'](Math.cos(t) * r, Math.sin(t) * r); }
    add(p, new T.ExtrudeGeometry(s, {depth: .08, bevelSize: .02, bevelThickness: .02}), C.white, 0, .28, .1);
  }
};
const items = spots.map((c, i) => { const g = new T.Group(), hold = new T.Group(); make[c.dataset.fig](g); hold.add(g); hold.visible = false; scene.add(hold); c.width = c.height = PX; return {c, g, hold, x: c.getContext('2d'), on: false, i}; });
let aim = 0, turn = 0;
function paint(t) {
  for (const o of items) {
    if (!o.on) continue;
    o.hold.visible = true; o.hold.rotation.y = calm ? -.35 : turn * .6 + Math.sin(t * .8 + o.i) * .32; o.hold.position.y = calm ? 0 : Math.sin(t * 1.3 + o.i * 2) * .04;
    if (o.g.userData.spin) o.g.userData.spin.rotation.y = calm ? -.5 : -t * .9;
    gl.render(scene, cam); o.hold.visible = false; o.x.clearRect(0, 0, PX, PX); o.x.drawImage(gl.domElement, 0, 0);
  }
}
const seen = new IntersectionObserver(l => { for (const e of l) items.find(o => o.c === e.target).on = e.isIntersecting; if (calm) paint(0); }, {rootMargin: '80px'});
spots.forEach(c => seen.observe(c));
addEventListener('pointermove', e => { aim = e.clientX / innerWidth * 2 - 1; }, {passive: true});
if (!calm) requestAnimationFrame(function loop(now) { requestAnimationFrame(loop); turn += (aim - turn) * .08; if (items.some(o => o.on)) paint(now / 1000); });
})();
