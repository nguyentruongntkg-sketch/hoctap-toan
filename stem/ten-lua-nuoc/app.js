/* Dự án STEM Tên lửa nước – Toán 10 (KNTT). Mô phỏng 3D + 5 trạm học tập. Biên soạn: Nguyễn Minh Trường. */
(function () {
"use strict";
const $ = (id) => document.getElementById(id);
const G = 9.8, H0 = 0.3, VB = 1500, EYE = 1.5;
const f = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(".", ",").replace("-", "−");
const fr = (x, d = 2) => Number((Math.round(x * 10 ** d) / 10 ** d).toFixed(d));
const num = (s) => { const v = parseFloat(String(s).trim().replace("−", "-").replace(",", ".")); return isNaN(v) ? null : v; };
const T = (s, dm) => { try { return katex.renderToString(s, { throwOnError: false, displayMode: !!dm }); } catch (e) { return s; } };
const Tx = (x, d = 2) => f(x, d).replace(",", "{,}").replace("−", "-");
const deg = Math.PI / 180;

/* ---------- mô hình ---------- */
function v0of(p, w) {
  const fr_ = w / VB;
  const k = fr_ <= 0.33 ? 0.35 + 0.65 * Math.pow(fr_ / 0.33, 0.6) : 1 - 0.65 * Math.pow((fr_ - 0.33) / 0.67, 1.5);
  return 9 * Math.sqrt(p) * k;
}
function flight(p, w, al) {
  const v0 = v0of(p, w), vx = v0 * Math.cos(al * deg), vy = v0 * Math.sin(al * deg);
  const Tf = (vy + Math.sqrt(vy * vy + 2 * G * H0)) / G, tA = vy / G, hA = H0 + vy * vy / (2 * G);
  return { p, w, al, v0, vx, vy, T: Tf, tA, hA, R: vx * Tf, xA: vx * tA };
}
const hAt = (L, t) => H0 + L.vy * t - 0.5 * G * t * t;
let L = null; const LOG = [];
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());

/* ---------- điều khiển ---------- */
const sP = $("sP"), sW = $("sW"), sA = $("sA");
function showCtl() { $("vP").textContent = f(+sP.value, 1) + " bar"; $("vW").textContent = sW.value + " ml"; $("vA").textContent = sA.value + "°"; const pe = $("par"); if (pe) pe.textContent = `${f(+sP.value, 1)} bar · ${sW.value} ml · ${sA.value}°`; }
[sP, sW, sA].forEach((s) => s.addEventListener("input", () => { showCtl(); drawArrows(flight(+sP.value, +sW.value, +sA.value), true); }));
showCtl();

/* ---------- cảnh 3D ---------- */
const view = $("view");
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
view.prepend(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xbfe6ff);
scene.fog = new THREE.Fog(0xbfe6ff, 110, 230);
const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d2c4, 0.85));
const sun = new THREE.DirectionalLight(0xfff3d6, 0.9);
sun.position.set(-20, 40, 30); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -40, right: 80, top: 40, bottom: -40, near: 1, far: 150 });
scene.add(sun);
// mặt sân
const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 160), new THREE.MeshLambertMaterial({ color: 0xbdb5a3 }));
ground.rotation.x = -Math.PI / 2; ground.position.set(40, 0, 0); ground.receiveShadow = true; scene.add(ground);
const lane = new THREE.Mesh(new THREE.PlaneGeometry(66, 9), new THREE.MeshLambertMaterial({ color: 0x7ccf5a }));
lane.rotation.x = -Math.PI / 2; lane.position.set(30, 0.005, 0); lane.receiveShadow = true; scene.add(lane);
const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
for (let x = 0; x <= 60; x += 5) {
  const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, 0.02, -4), new THREE.Vector3(x, 0.02, 4)]);
  scene.add(new THREE.Line(g, lineMat));
}
{ const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.02, 0), new THREE.Vector3(62, 0.02, 0)]); scene.add(new THREE.Line(g, new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: 0.6, gapSize: 0.4 }))); }
// sân trường: dãy lớp học, cột cờ, ghế đá, bồn hoa (không che đường bay)
{
  const box = (w, h, d, col, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
  const Z = -30;
  box(86, 9, 8, 0xfff1c9, 28, 4.5, Z);                       // tường dãy lớp
  box(88, 0.6, 9.4, 0xc0392b, 28, 9.3, Z);                    // mái
  box(86, 0.5, 2.4, 0xf3d9a4, 28, 4.6, Z + 5);                 // hành lang tầng 2
  for (let x = -12; x <= 68; x += 5.5) { box(0.5, 9, 0.5, 0xe8c98a, x, 4.5, Z + 6); }
  for (let fl = 0; fl < 2; fl++) for (let x = -11; x <= 67; x += 5.5) box(2.6, 1.8, 0.2, 0x8fd3ff, x + 2.2, 2.2 + fl * 4.4, Z + 4.05);
  box(12, 2.2, 0.3, 0x7d1d3f, 28, 7.6, Z + 4.2);               // bảng tên
  const pole = box(0.25, 12, 0.25, 0xf5f5f5, 74, 6, -14);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.7), new THREE.MeshLambertMaterial({ color: 0xda251d, side: THREE.DoubleSide })); fl.position.set(75.3, 11, -14); scene.add(fl);
  [[6, 10], [26, 10], [46, 10]].forEach(([x, z]) => { box(3, 0.45, 0.9, 0xb9b3a7, x, 0.45, z); box(0.4, 0.45, 0.8, 0x9c968b, x - 1.2, 0.22, z); box(0.4, 0.45, 0.8, 0x9c968b, x + 1.2, 0.22, z); });
  [[16, -12], [40, -12], [62, 12]].forEach(([x, z]) => { box(4, 0.6, 4, 0xd9cdb4, x, 0.3, z); const fw = new THREE.Mesh(new THREE.SphereGeometry(1.5, 14, 10), new THREE.MeshLambertMaterial({ color: 0xf06fa0 })); fw.position.set(x, 1.1, z); fw.scale.y = 0.5; scene.add(fw); });
}
// bệ phóng
const pad = new THREE.Group();
const base = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.15, 1.4), new THREE.MeshLambertMaterial({ color: 0x8a8f98 }));
base.position.y = 0.075; base.castShadow = true; pad.add(base);
const arc = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.03, 6, 24, Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0xf6cf5b }));
arc.position.set(0, 0.16, -0.72); pad.add(arc);
scene.add(pad);
// tên lửa (phóng to ×4 cho dễ thấy)
const rocket = new THREE.Group();
{
  const k = 6, body = new THREE.MeshPhongMaterial({ color: 0xcfe9f7, transparent: true, opacity: 0.85, shininess: 90 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.045 * k, 0.045 * k, 0.24 * k, 16), body); b.castShadow = true; rocket.add(b);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.043 * k, 0.043 * k, 0.08 * k, 16), new THREE.MeshPhongMaterial({ color: 0x2d8bd6, transparent: true, opacity: 0.8 }));
  water.position.y = -0.08 * k; rocket.add(water); rocket.userData.water = water;
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.045 * k, 0.1 * k, 16), new THREE.MeshPhongMaterial({ color: 0x9b2448 }));
  nose.position.y = 0.17 * k; nose.castShadow = true; rocket.add(nose);
  for (let i = 0; i < 3; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.004 * k, 0.07 * k, 0.06 * k), new THREE.MeshPhongMaterial({ color: 0xf6cf5b }));
    const a = i * 2 * Math.PI / 3; fin.position.set(Math.cos(a) * 0.065 * k, -0.1 * k, Math.sin(a) * 0.065 * k); fin.rotation.y = -a; fin.castShadow = true; rocket.add(fin);
  }
}
scene.add(rocket);
function placeRocketOnPad(al) { rocket.position.set(0, H0 + 0.2, 0); rocket.rotation.set(0, 0, -(90 - al) * deg); }
placeRocketOnPad(+sA.value);
// quỹ đạo, đỉnh, cờ
const trailMat = new THREE.LineBasicMaterial({ color: 0xf6cf5b, linewidth: 2 });
let trail = null, pred = null;
const apex = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 12), new THREE.MeshPhongMaterial({ color: 0x9b2448, emissive: 0x3a0716 }));
apex.visible = false; scene.add(apex);
let apexLine = null;
const flag = new THREE.Group();
{ const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 6), new THREE.MeshLambertMaterial({ color: 0xffffff })); pole.position.y = 0.8; flag.add(pole);
  const cl = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5), new THREE.MeshLambertMaterial({ color: 0x9b2448, side: THREE.DoubleSide })); cl.position.set(0.4, 1.35, 0); flag.add(cl); }
flag.visible = false; scene.add(flag);
// mũi tên vận tốc
let arrows = [];
function drawArrows(F, show) {
  arrows.forEach((a) => scene.remove(a)); arrows = [];
  if (!show || !F) return;
  const o = new THREE.Vector3(0, H0 + 0.2, 0), s = 0.35;
  const mk = (dir, len, col) => { const a = new THREE.ArrowHelper(dir.clone().normalize(), o, Math.max(len, 0.01), col, 0.9, 0.5); scene.add(a); arrows.push(a); };
  mk(new THREE.Vector3(F.vx, F.vy, 0), F.v0 * s, 0xf6cf5b);
  mk(new THREE.Vector3(1, 0, 0), F.vx * s, 0xd6402e);
  mk(new THREE.Vector3(0, 1, 0), F.vy * s, 0x2d6fd6);
  ARR = F;
}
let ARR = null;
// mặt phẳng độ cao (Trạm 3)
const hPlane = new THREE.Mesh(new THREE.PlaneGeometry(70, 10), new THREE.MeshBasicMaterial({ color: 0x9b2448, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
hPlane.rotation.x = -Math.PI / 2; hPlane.visible = false; scene.add(hPlane);
let hiSeg = null;
// người quan sát (Trạm 4)
function person(col) {
  const p = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 1.2, 10), new THREE.MeshLambertMaterial({ color: col })); b.position.y = 0.6; b.castShadow = true; p.add(b);
  const h = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), new THREE.MeshLambertMaterial({ color: 0xf2c9a0 })); h.position.y = 1.4; p.add(h);
  p.visible = false; scene.add(p); return p;
}
const obsA = person(0x2d6fd6), obsB = person(0x0b7a3a);
let sight = [];
// điểm rơi (Trạm 5)
let drops = [];
// nhãn HTML
const LB = [];
function label(text, pos, cls) { const e = document.createElement("div"); e.className = "lbl " + (cls || ""); e.textContent = text; $("labels").appendChild(e); const o = { e, pos }; LB.push(o); return o; }
function clearLabels(filter) { for (let i = LB.length - 1; i >= 0; i--) if (!filter || filter(LB[i])) { LB[i].e.remove(); LB.splice(i, 1); } }
for (let x = 0; x <= 60; x += 10) { const o = label(x + " m", new THREE.Vector3(x, 0, 4.6), "m"); o.fixed = true; o.mx = x; }
let dyn = [];
function dynLabel(t, p, c) { const o = label(t, p, c); dyn.push(o); return o; }
function clearDyn() { dyn.forEach((o) => { o.e.remove(); LB.splice(LB.indexOf(o), 1); }); dyn = []; }

/* ---------- thước đo độ cao (trục đứng) ---------- */
const RUL = { pole: null, ticks: [] };
function fitRuler(m) { if (!RUL.pole) return; RUL.pole.scale.y = (m + 0.6) / 16; RUL.pole.position.y = (m + 0.6) / 2; RUL.ticks.forEach(([y, t]) => (t.visible = y <= m)); }
{
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 16, 8), new THREE.MeshLambertMaterial({ color: 0xffffff }));
  pole.position.set(-2, 8, 0); scene.add(pole); RUL.pole = pole;
  for (let y = 2; y <= 16; y += 2) {
    const tk = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 0.06), new THREE.MeshBasicMaterial({ color: y % 4 ? 0xffffff : 0xf6cf5b }));
    tk.position.set(-2, y, 0); scene.add(tk); RUL.ticks.push([y, tk]);
    { const o = label(y + " m", new THREE.Vector3(-1.9, y, 0), "r"); o.fixed = true; o.ry = y; }
  }
}
const shadowDot = new THREE.Mesh(new THREE.CircleGeometry(0.6, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false }));
shadowDot.rotation.x = -Math.PI / 2; shadowDot.position.y = 0.03; shadowDot.visible = false; scene.add(shadowDot);

/* ---------- hạt nước phụt ra, bụi khi chạm đất ---------- */
const NP = 260, pPos = new Float32Array(NP * 3), pVel = new Float32Array(NP * 3), pLife = new Float32Array(NP);
const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
const pMat = new THREE.PointsMaterial({ color: 0xbfe6ff, size: 0.35, transparent: true, opacity: 0.9, depthWrite: false });
scene.add(new THREE.Points(pGeo, pMat)); let pNext = 0;
for (let i = 0; i < NP; i++) pPos[i * 3 + 1] = -99;
function emit(pos, dir, n, spd, spread) {
  for (let k = 0; k < n; k++) {
    const i = pNext++ % NP;
    pPos[i * 3] = pos.x; pPos[i * 3 + 1] = pos.y; pPos[i * 3 + 2] = pos.z;
    pVel[i * 3] = dir.x * spd + (Math.random() - 0.5) * spread; pVel[i * 3 + 1] = dir.y * spd + (Math.random() - 0.5) * spread; pVel[i * 3 + 2] = (Math.random() - 0.5) * spread;
    pLife[i] = 0.6 + Math.random() * 0.5;
  }
}
function stepParticles(dt) {
  for (let i = 0; i < NP; i++) {
    if (pLife[i] <= 0) continue;
    pLife[i] -= dt; pVel[i * 3 + 1] -= G * dt;
    pPos[i * 3] += pVel[i * 3] * dt; pPos[i * 3 + 1] += pVel[i * 3 + 1] * dt; pPos[i * 3 + 2] += pVel[i * 3 + 2] * dt;
    if (pPos[i * 3 + 1] < 0.02 || pLife[i] <= 0) { pLife[i] = 0; pPos[i * 3 + 1] = -99; }
  }
  pGeo.attributes.position.needsUpdate = true;
}

/* ---------- camera: luôn đóng khung toàn bộ đường bay ---------- */
let rulerMax = 8;
const camS = { tx: 18, ty: 5, tz: 0, r: 46, th: 0, ph: 6 * deg };
let camMode = "side";
function extent() { const F = L || flight(+sP.value, +sW.value, +sA.value); return { R: Math.max(F.R, 8), H: Math.max(F.hA, 3) }; }
function fitDist(w, h) {
  const vf = cam.fov * deg / 2, hf = Math.atan(Math.tan(vf) * cam.aspect);
  return Math.max((w / 2) / Math.tan(hf), (h / 2) / Math.tan(vf));
}
function setCam(m) {
  camMode = m;
  document.querySelectorAll("[data-cam]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cam === m));
  const { R, H } = extent(), W = R + 9, Hh = H + 3.5; rulerMax = Math.max(4, Math.ceil((H + 1.5) / 2) * 2); fitRuler(rulerMax);
  if (m === "side") Object.assign(camS, { tx: R / 2 - 1.2, ty: Hh / 2 - 0.4, tz: 0, r: fitDist(W, Hh) * 1.04, th: 0, ph: 3 * deg });
  if (m === "3d") Object.assign(camS, { tx: R / 2, ty: Hh / 2.6, tz: 0, r: fitDist(W, Hh) * 1.18, th: -36 * deg, ph: 20 * deg });
}
document.querySelectorAll("[data-cam]").forEach((b) => b.addEventListener("click", () => setCam(b.dataset.cam)));
const camNow = { x: 0, y: 5, z: 40, tx: 0, ty: 3, tz: 0 };
function applyCam(dt) {
  let tx = camS.tx, ty = camS.ty, tz = camS.tz, r = camS.r, th = camS.th, ph = camS.ph;
  if (camMode === "follow" && (flying || phase)) { tx = rocket.position.x; ty = Math.max(rocket.position.y, 2); r = 13; th = -28 * deg; ph = 10 * deg; }
  const want = { x: tx + r * Math.sin(th) * Math.cos(ph), y: ty + r * Math.sin(ph), z: tz + r * Math.cos(th) * Math.cos(ph), tx, ty, tz };
  const k = Math.min(1, dt * 5);
  for (const key in want) camNow[key] += (want[key] - camNow[key]) * k;
  cam.position.set(camNow.x, camNow.y, camNow.z); cam.lookAt(camNow.tx, camNow.ty, camNow.tz);
}
{ // chuột: kéo xoay; cảm ứng: vuốt ngang để xoay, vuốt dọc để cuộn trang, chụm để phóng to
  const pts = new Map(); let d0 = 0, lock = null;
  view.addEventListener("pointerdown", (e) => { if (e.target.closest("button,.dock")) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }); lock = null; });
  view.addEventListener("pointermove", (e) => {
    if (!pts.has(e.pointerId)) return;
    const p = pts.get(e.pointerId), dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (pts.size === 1) {
      if (e.pointerType !== "mouse") { if (!lock) { const ax = Math.abs(e.clientX - p.x0), ay = Math.abs(e.clientY - p.y0); if (ax + ay > 8) lock = ax > ay ? "h" : "v"; } if (lock !== "h") return; }
      camS.th -= dx * 0.006; if (e.pointerType === "mouse") camS.ph = Math.min(75 * deg, Math.max(1 * deg, camS.ph + dy * 0.005)); markCustom();
    } else if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (d0) camS.r = Math.min(170, Math.max(6, camS.r * d0 / d)); d0 = d; markCustom(); }
  });
  const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) d0 = 0; };
  view.addEventListener("pointerup", up); view.addEventListener("pointercancel", up);
  view.addEventListener("wheel", (e) => { e.preventDefault(); camS.r = Math.min(170, Math.max(6, camS.r * (1 + Math.sign(e.deltaY) * 0.1))); markCustom(); }, { passive: false });
}
function markCustom() { if (camMode === "free") return; document.querySelectorAll("[data-cam]").forEach((b) => b.setAttribute("aria-pressed", "false")); camMode = "free"; }
function resize() { const w = view.clientWidth, h = view.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (camMode === "side" || camMode === "3d") setCam(camMode); }
new ResizeObserver(resize).observe(view); resize(); setCam("side"); Object.assign(camNow, { x: camS.tx, y: camS.ty + camS.r * Math.sin(camS.ph), z: camS.r, tx: camS.tx, ty: camS.ty });
[sP, sW, sA].forEach((s) => s.addEventListener("input", () => { if (!flying && !phase) { placeRocketOnPad(+sA.value); if (!L && (camMode === "side" || camMode === "3d")) setCam(camMode); } }));

/* ---------- quy trình phóng: bơm khí → đếm ngược → phóng → bay → chạm đất ---------- */
let flying = false, phase = "", phT = 0, t0 = 0, speed = 1, tPrev = performance.now(), trailPts = [], lastT = 0;
const trailGeo = new THREE.BufferGeometry(); const trailDots = new THREE.Points(trailGeo, new THREE.PointsMaterial({ color: 0xf6cf5b, size: 0.28 }));
scene.add(trailDots);
$("slow").addEventListener("click", () => { speed = speed === 1 ? 0.5 : 1; $("slow").setAttribute("aria-pressed", speed !== 1); });
$("clr").addEventListener("click", reset);
function reset() { clearTrails(); clearDyn(); apex.visible = flag.visible = shadowDot.visible = false; if (apexLine) scene.remove(apexLine); trailPts = []; trailGeo.setFromPoints([]); placeRocketOnPad(+sA.value); }
function clearTrails() { [trail, pred, hiSeg].forEach((o) => o && scene.remove(o)); trail = pred = hiSeg = null; }
function lineOf(points, mat) { const g = new THREE.BufferGeometry().setFromPoints(points); const l = new THREE.Line(g, mat); if (mat.isLineDashedMaterial) l.computeLineDistances(); scene.add(l); return l; }
function tubeOf(points, col, r = 0.09) { const c = new THREE.CatmullRomCurve3(points); const m = new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(20, points.length * 2), r, 8, false), new THREE.MeshLambertMaterial({ color: col, transparent: true, opacity: 0.85 })); scene.add(m); return m; }
function pathPts(F, t1 = 0, t2 = F.T, n = 80) { const a = []; for (let i = 0; i <= n; i++) { const t = t1 + (t2 - t1) * i / n; a.push(new THREE.Vector3(F.vx * t, hAt(F, t), 0)); } return a; }
function fire() {
  if (flying || phase) return;
  L = flight(+sP.value, +sW.value, +sA.value);
  seed = Math.round(L.p * 1000 + L.w * 7 + L.al * 131);
  LOG.push(L);
  reset();
  rocket.userData.water.scale.y = Math.max(0.05, L.w / 500);
  drawArrows(L, true);
  if (camMode === "free") setCam("side"); else if (camMode !== "follow") setCam(camMode);
  phase = "pump"; phT = 0; setFireBtn(true);
}
$("fire").addEventListener("click", fire); $("fire2").addEventListener("click", fire);
$("par").addEventListener("click", () => document.querySelector(".ctl").scrollIntoView({ behavior: "smooth", block: "start" }));
function setFireBtn(busy) { $("fire2").disabled = busy; $("fire2").innerHTML = busy ? "…" : (L ? "↺ Phóng lại" : "🚀 PHÓNG"); }
function land() {
  flying = false; phase = "";
  pred = tubeOf(pathPts(L, 0, L.T, 60), 0x9b2448, 0.07);
  apex.position.set(L.xA, L.hA, 0); apex.visible = true;
  apexLine = lineOf([new THREE.Vector3(L.xA, 0, 0), new THREE.Vector3(L.xA, L.hA, 0)], new THREE.LineDashedMaterial({ color: 0x4f0f26, dashSize: 0.3, gapSize: 0.25 }));
  flag.position.set(L.R, 0, 0); flag.visible = true; shadowDot.visible = false;
  emit(new THREE.Vector3(L.R, 0.1, 0), new THREE.Vector3(0, 1, 0), 40, 2.5, 3);
  dynLabel(`Đỉnh ${f(L.hA)} m · t = ${f(L.tA)} s`, new THREE.Vector3(L.xA, L.hA + 1.1, 0), "g");
  dynLabel(`Chạm đất ${f(L.R, 1)} m · t = ${f(L.T)} s`, new THREE.Vector3(L.R, 0, 0), "d");
  $("rV").textContent = f(L.v0) + " m/s"; $("rT").textContent = f(L.T) + " s"; $("rH").textContent = f(L.hA) + " m"; $("rR").textContent = f(L.R, 1) + " m";
  stage("land"); hud(L.T, L.R, 0); setFireBtn(false); learn();
  renderStation(cur);
}
const STG = [["pump", "Bơm khí"], ["count", "Đếm ngược"], ["fly", "Bay"], ["land", "Chạm đất"]];
function stage(k) { $("stg").innerHTML = STG.map(([id, t], i) => `<span class="${id === k ? "on" : STG.findIndex((x) => x[0] === k) > i ? "done" : ""}">${i + 1}. ${t}</span>`).join(""); }
stage("");
function hud(t, x, h) { $("hud").innerHTML = `<span>t = ${f(t)} s</span><span>x = ${f(x, 1)} m</span><span>h = ${f(Math.max(h, 0))} m</span>`; }
function big(txt) { const e = $("big"); e.textContent = txt; e.classList.remove("pop"); void e.offsetWidth; if (txt) e.classList.add("pop"); }


/* ---------- sau mỗi lần phóng: em học được gì ---------- */
function learn() {
  const P = LOG.length > 1 ? LOG[LOG.length - 2] : null, n = LOG.length;
  const ch = P ? [["p", "áp suất", (v) => f(v, 1) + " bar"], ["w", "lượng nước", (v) => v + " ml"], ["al", "góc phóng", (v) => v + "°"]].filter(([k]) => P[k] !== L[k]) : [];
  const arrow = (a, b, d = 2, u = " m") => { const dd = fr(b, d) - fr(a, d); return `${f(a, d)} → <b>${f(b, d)}</b>${u} <span class="${dd >= 0 ? "up" : "dn"}">(${dd >= 0 ? "+" : "−"}${f(Math.abs(dd), d)})</span>`; };
  let cmp = "";
  if (!P) cmp = `<p>Đây là lần phóng đầu tiên. Hãy đổi <b>một</b> thông số rồi phóng lại để so sánh: đó là cách làm thí nghiệm khoa học.</p>`;
  else if (!ch.length) cmp = `<p>Lần này giữ nguyên mọi thông số nên kết quả giống lần trước: mô hình Toán cho cùng một đáp số. Ngoài thực tế, các lần phóng vẫn lệch nhau một chút (gió, rò khí), vì vậy cần phóng nhiều lần và tính số trung bình (Trạm 5).</p>`;
  else {
    const why = [];
    if (ch.length > 1) why.push(`Lần này đổi cùng lúc ${ch.map((c) => c[1]).join(" và ")}, nên khó biết yếu tố nào gây ra thay đổi. Lần sau chỉ nên đổi một yếu tố.`);
    else if (ch[0][0] === "al") why.push(`Chỉ đổi góc phóng: ${T("v_0")} giữ nguyên. Độ cao tăng khi góc lớn hơn vì ${T("h_{\\max} \\approx \\dfrac{v_0^2\\sin^2\\alpha}{2g}")}; tầm xa phụ thuộc ${T("\\sin 2\\alpha")} nên lớn nhất gần ${T("45^\\circ")}, và hai góc phụ nhau (ví dụ ${T("30^\\circ")} và ${T("60^\\circ")}) cho tầm xa gần bằng nhau.`);
    else if (ch[0][0] === "p") why.push(`Chỉ đổi áp suất: ${T("v_0")} thay đổi từ ${f(P.v0)} thành ${f(L.v0)} m/s. Vì độ cao và tầm xa tỉ lệ với ${T("v_0^2")}, tăng áp suất làm cả hai tăng theo (với cùng góc).`);
    else why.push(`Chỉ đổi lượng nước: ít nước thì lực đẩy yếu, nhiều nước thì tên lửa nặng và còn ít khí nén. Mô hình cho ${T("v_0")} lớn nhất khi nước khoảng một phần ba chai (khoảng 500 ml).`);
    cmp = `<p>Thay đổi: ${ch.map(([k, t, fm]) => `${t} ${fm(P[k])} → <b>${fm(L[k])}</b>`).join("; ")}.</p>
      <p>Độ cao lớn nhất: ${arrow(P.hA, L.hA)}. Tầm xa: ${arrow(P.R, L.R, 1)}. Thời gian bay: ${arrow(P.T, L.T, 2, " s")}.</p><p>${why.join(" ")}</p>`;
  }
  const bestR = LOG.reduce((a, b) => (b.R > a.R ? b : a)), bestH = LOG.reduce((a, b) => (b.hA > a.hA ? b : a));
  const tip = L.al !== 45 && (!P || P.al === L.al) ? `Giữ áp suất và lượng nước, đổi góc sang 45° rồi phóng lại: tầm xa sẽ thế nào?`
    : L.w < 350 || L.w > 700 ? `Thử lượng nước 500 ml (khoảng một phần ba chai) với cùng áp suất, góc: vận tốc đầu thay đổi ra sao?`
    : L.al === 45 ? `Thử lần lượt 30° và 60°: tầm xa hai lần có gần bằng nhau không? Vì sao? (gợi ý: ${T("\\sin 60^\\circ = \\sin 120^\\circ")})` : `Vào Trạm 2 để tự lập hàm độ cao từ số đo của lần phóng này.`;
  $("learn").innerHTML = `<div class="lrn"><h2>Lần phóng ${n}: em học được gì?</h2><div class="lg">
    <div class="lc"><h3><b>1</b>Vectơ vận tốc đầu</h3><p>${T(`v_0 = ${Tx(L.v0)}\\ \\text{m/s},\\ \\alpha = ${L.al}^\\circ`)}</p><p>${T(`v_x = v_0\\cos\\alpha \\approx ${Tx(L.vx)}`)}, ${T(`v_y = v_0\\sin\\alpha \\approx ${Tx(L.vy)}`)} (m/s).</p><p>Thành phần ngang đưa tên lửa đi xa, thành phần đứng đưa tên lửa lên cao.</p></div>
    <div class="lc"><h3><b>2</b>Hàm số bậc hai của độ cao</h3><p>${T(`h(t) = 0{,}3 + ${Tx(L.vy)}t - 4{,}9t^2`)}</p><p>Đỉnh parabol: ${T(`t_0 = \\dfrac{${Tx(L.vy)}}{9{,}8} \\approx ${Tx(L.tA)}`)} s, ${T(`h_{\\max} \\approx ${Tx(L.hA)}`)} m.</p><p>Chạm đất khi ${T("h(t) = 0")}: ${T(`t \\approx ${Tx(L.T)}`)} s; tầm xa ${T(`x = v_x t \\approx ${Tx(L.R, 1)}`)} m.</p></div>
    <div class="lc cmp"><h3><b>3</b>So với lần trước</h3>${cmp}</div>
    <div class="lc try"><h3><b>4</b>Thử tiếp</h3><p>${tip}</p><p>Xa nhất đến giờ: lần ${LOG.indexOf(bestR) + 1} (${f(bestR.R, 1)} m); cao nhất: lần ${LOG.indexOf(bestH) + 1} (${f(bestH.hA)} m).</p></div>
  </div>
  <div class="lgh"><h3>Nhật kí phóng</h3><button id="logclr">Xoá nhật kí</button></div>
  <div class="scroll"><table class="data logt"><thead><tr><th>Lần</th><th>Áp suất</th><th>Nước</th><th>Góc</th><th>v₀ (m/s)</th><th>Độ cao lớn nhất (m)</th><th>Thời gian bay (s)</th><th>Tầm xa (m)</th></tr></thead><tbody>
  ${LOG.map((F, i) => `<tr class="${F === bestR ? "best" : ""}"><td>${i + 1}</td><td>${f(F.p, 1)} bar</td><td>${F.w} ml</td><td>${F.al}°</td><td>${f(F.v0)}</td><td>${f(F.hA)}</td><td>${f(F.T)}</td><td>${f(F.R, 1)}</td></tr>`).reverse().join("")}</tbody></table></div>
  <p class="note">Dòng tô vàng là lần bay xa nhất. Khi phóng thật, các nhóm ghi bảng này vào Phiếu 4 (nhật kí phóng) và so sánh với mô phỏng ở Phiếu 7.</p></div>`;
  $("logclr").addEventListener("click", () => { LOG.splice(0, LOG.length - 1); learn(); });
}

/* ---------- vòng vẽ ---------- */
const v3 = new THREE.Vector3(), tail = new THREE.Vector3(), dirV = new THREE.Vector3();
function loop(now) {
  const dt = Math.min(0.05, (now - tPrev) / 1000); tPrev = now;
  if (phase === "pump") {
    phT += dt; const k = Math.min(1, phT / 1.4);
    $("gauge").style.setProperty("--g", (k * L.p / 5 * 100).toFixed(1) + "%"); $("gaugeV").textContent = f(k * L.p, 1) + " bar";
    rocket.position.x = Math.sin(now / 25) * 0.02 * k; stage("pump"); $("hud").innerHTML = `<span>Đang bơm khí… ${f(k * L.p, 1)} / ${f(L.p, 1)} bar</span>`;
    if (phT >= 1.4) { phase = "count"; phT = 0; }
  } else if (phase === "count") {
    const n = 3 - Math.floor(phT / 0.6); if ($("big").textContent !== String(n) && n > 0) big(String(n));
    phT += dt; stage("count");
    if (phT >= 1.8) { big("Phóng!"); phase = ""; flying = true; t0 = now; lastT = 0; stage("fly"); setTimeout(() => big(""), 700); }
  }
  if (flying) {
    let t = (now - t0) / 1000 * speed; if (t >= L.T) t = L.T;
    const x = L.vx * t, h = hAt(L, t), vy = L.vy - G * t, ang = Math.atan2(vy, L.vx);
    rocket.position.set(x, Math.max(h, 0) + 0.2, 0); rocket.rotation.z = ang - Math.PI / 2;
    if (t < 0.3) { dirV.set(-Math.cos(ang), -Math.sin(ang), 0); tail.copy(rocket.position).addScaledVector(dirV, 0.7); emit(tail, dirV, 8, 9, 1.6); }
    shadowDot.visible = true; shadowDot.position.x = x; shadowDot.scale.setScalar(1 + h * 0.08); shadowDot.material.opacity = Math.max(0.08, 0.3 - h * 0.02);
    if (t - lastT > 0.04 || t === L.T) { trailPts.push(new THREE.Vector3(x, Math.max(h, 0), 0)); trailGeo.setFromPoints(trailPts); lastT = t; }
    hud(t, x, h);
    if (t >= L.T) land();
  }
  stepParticles(dt);
  applyCam(dt);
  renderer.render(scene, cam);
  const w = view.clientWidth, hh = view.clientHeight;
  for (const o of LB) {
    v3.copy(o.pos).project(cam);
    const vis = v3.z < 1 && Math.abs(v3.x) < 1.05 && Math.abs(v3.y) < 1.05 && !(o.ry && o.ry > rulerMax) && !(o.mx !== undefined && L && !flying && !phase && Math.abs(o.mx - L.R) < 6);
    o.e.style.display = vis ? "" : "none";
    if (vis) { let X = (v3.x + 1) / 2 * w; if (!o.fixed) { const half = o.e.offsetWidth / 2; X = Math.min(w - half - 6, Math.max(half + 6, X)); } o.e.style.left = X + "px"; o.e.style.top = ((1 - v3.y) / 2 * hh) + "px"; }
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ---------- trạm học tập ---------- */
let cur = 0;
document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => go(+b.dataset.t)));
$("map").addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) { go(+b.dataset.go); document.querySelector(".tabs").scrollIntoView({ behavior: "smooth" }); } });
function go(i) {
  cur = i;
  document.querySelectorAll(".tabs button").forEach((b) => b.setAttribute("aria-selected", +b.dataset.t === i));
  for (let k = 0; k <= 6; k++) { $("t" + k).hidden = k !== i; if (k && k !== i) $("t" + k).innerHTML = ""; }
  renderStation(i);
  try { history.replaceState(null, "", i ? "#tram-" + i : location.pathname + location.search); } catch (e) {}
}
const NEED = `<div class="need">Thầy/cô và các em hãy chọn áp suất, lượng nước, góc phóng rồi bấm 🚀 Phóng ở phía trên. Số liệu của trạm lấy từ lần phóng vừa thực hiện.</div>`;
function scene3dFor(i) {
  hPlane.visible = i === 3 && !!L; if (hiSeg) { scene.remove(hiSeg); hiSeg = null; }
  obsA.visible = obsB.visible = (i === 4 || i === 6) && !!L; sight.forEach((s) => scene.remove(s)); sight = [];
  drops.forEach((d) => scene.remove(d)); if (i !== 5) drops = [];
  drawArrows(L || ARR, i === 1 || i === 0 || !L);
  clearLabels((o) => o.st);
}
function check(id, pairs) {
  const box = $("fb" + id); let ok = true, bad = [];
  pairs.forEach(([inp, val, tol, name]) => { const v = num($(inp).value); if (v === null || Math.abs(v - val) > tol) { ok = false; bad.push(name); } });
  box.className = "fb " + (ok ? "ok" : "no");
  box.textContent = ok ? "Chính xác! Các em đã làm đúng." : "Chưa đúng ở: " + bad.join(", ") + ". Xem lại gợi ý rồi thử lại.";
  return ok;
}
function bindChecks(root, map) { root.querySelectorAll("[data-ck]").forEach((b) => b.addEventListener("click", () => map[b.dataset.ck]())); }
function renderStation(i) {
  scene3dFor(i);
  if (i === 0) return;
  const el = $("t" + i);
  if (!L && !((i === 2 || i === 3) && GRP.mode === "nhom")) { el.innerHTML = STN[i].head + (i === 2 || i === 3 ? srcPick() : "") + NEED; if (i === 2 || i === 3) bindSrc(el); return; }
  el.innerHTML = STN[i].head + (i === 2 || i === 3 ? srcPick() : "") + STN[i].body();
  STN[i].after && STN[i].after(el);
}

/* đồ thị h(t) */
function graph(F, opt = {}) {
  const W = 560, H = 320, m = { l: 46, r: 16, t: 16, b: 38 };
  const tM = Math.ceil(F.T * 2) / 2 + 0.25, hM = Math.ceil((F.hA + 1) / 2) * 2;
  const X = (t) => m.l + t / tM * (W - m.l - m.r), Y = (h) => H - m.b - h / hM * (H - m.t - m.b);
  let s = `<svg class="gr" viewBox="0 0 ${W} ${H}" role="img" aria-label="Đồ thị độ cao theo thời gian">`;
  for (let t = 0; t <= tM + 1e-9; t += 0.5) s += `<line x1="${X(t)}" y1="${Y(0)}" x2="${X(t)}" y2="${Y(hM)}" stroke="#f1e4c3"/><text x="${X(t)}" y="${H - m.b + 18}" font-size="12" text-anchor="middle" fill="#7a5b3e">${f(t, 1)}</text>`;
  for (let h = 0; h <= hM; h += hM > 12 ? 2 : 1) s += `<line x1="${X(0)}" y1="${Y(h)}" x2="${X(tM)}" y2="${Y(h)}" stroke="#f1e4c3"/><text x="${m.l - 6}" y="${Y(h) + 4}" font-size="12" text-anchor="end" fill="#7a5b3e">${h}</text>`;
  s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(tM)}" y2="${Y(0)}" stroke="#3b2412" stroke-width="1.5"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(hM)}" stroke="#3b2412" stroke-width="1.5"/>`;
  s += `<text x="${X(tM) - 2}" y="${Y(0) - 6}" font-size="13" text-anchor="end" fill="#3b2412" font-style="italic">t (s)</text><text x="${X(0) + 6}" y="${Y(hM) + 12}" font-size="13" fill="#3b2412" font-style="italic">h (m)</text>`;
  if (opt.band) { const [a, b, c, Hh] = opt.band; const D = b * b - 4 * a * (c - Hh); if (D > 0) { const t1 = (-b + Math.sqrt(D)) / (2 * a), t2 = (-b - Math.sqrt(D)) / (2 * a), lo = Math.min(t1, t2), hi = Math.max(t1, t2);
    s += `<rect x="${X(lo)}" y="${Y(hM)}" width="${X(hi) - X(lo)}" height="${Y(0) - Y(hM)}" fill="#9b2448" opacity=".09"/>`; }
    s += `<line x1="${X(0)}" y1="${Y(Hh)}" x2="${X(tM)}" y2="${Y(Hh)}" stroke="#9b2448" stroke-dasharray="6 4" stroke-width="1.5"/><text x="${X(tM) - 4}" y="${Y(Hh) - 5}" font-size="12" text-anchor="end" fill="#9b2448" font-weight="700">h = ${f(Hh, 1)} m</text>`; }
  if (opt.fit) { const [a, b, c] = opt.fit; let d = ""; for (let i = 0; i <= 80; i++) { const t = tM * i / 80, h = a * t * t + b * t + c; if (h < -0.5) continue; d += (d ? "L" : "M") + X(t).toFixed(1) + " " + Y(Math.max(h, 0)).toFixed(1); } s += `<path d="${d}" fill="none" stroke="#9b2448" stroke-width="2.5"/>`;
    if (opt.vertex) { const tv = -b / (2 * a), hv = c - b * b / (4 * a); s += `<circle cx="${X(tv)}" cy="${Y(hv)}" r="6" fill="#f6cf5b" stroke="#9b2448" stroke-width="2"/><text x="${X(tv)}" y="${Y(hv) - 10}" font-size="12" text-anchor="middle" fill="#9b2448" font-weight="700">đỉnh (${f(tv)}; ${f(hv)})</text>`; } }
  (opt.pts || []).forEach((p) => { s += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${p[2] ? 6 : 4}" fill="${p[2] ? "#9b2448" : "#2d8bd6"}" stroke="#fff" stroke-width="1.5"/>`; });
  return s + "</svg>";
}
/* số đo từ lần phóng: bấm giờ 0,5 s một lần, độ cao làm tròn 0,1 m (đo từ video) */
function measures(F) {
  seed = Math.round(F.p * 1000 + F.w * 7 + F.al * 131);
  const a = []; for (let t = 0; t <= F.T - 0.05; t += 0.5) a.push([fr(t, 1), fr(hAt(F, t) + (t ? gauss() * 0.04 : 0), 1)]);
  return a;
}
function pick3(M) {
  // chọn 3 thời điểm cách đều: t = 0, giữa, gần cuối
  const n = M.length; if (n < 3) return null;
  return [M[0], M[Math.floor((n - 1) / 2)], M[n - 1]];
}
function solve3(P) {
  const [[t1, h1], [t2, h2], [t3, h3]] = P;
  const a = ((h3 - h1) / (t3 - t1) - (h2 - h1) / (t2 - t1)) / (t3 - t2);
  const b = (h2 - h1) / (t2 - t1) - a * (t1 + t2);
  return [a, b, h1 - a * t1 * t1 - b * t1];
}

const STN = [null,
/* ---------- Trạm 1: Vectơ ---------- */
{ head: `<h2>Trạm 1 · Phân tích vectơ vận tốc đầu</h2><div class="yc"><b>Chương IV – Vectơ.</b> Biểu diễn vận tốc đầu bằng vectơ; phân tích một vectơ theo hai vectơ vuông góc; dùng giá trị lượng giác để tính độ dài các thành phần.</div>`,
  body() {
    return `<div class="two"><div>
      <div class="task"><p>Lần phóng vừa rồi: vận tốc đầu ${T(`|\\vec v_0| = ${Tx(L.v0)}\\ \\text{m/s}`)}, góc phóng ${T(`\\alpha = ${L.al}^\\circ`)}. Trên cảnh 3D: mũi tên <b style="color:#b8862b">vàng</b> là ${T("\\vec v_0")}, <b style="color:#d6402e">đỏ</b> là thành phần ngang ${T("\\vec v_x")}, <b style="color:#2d6fd6">xanh</b> là thành phần đứng ${T("\\vec v_y")}.</p>
      <p>Ta có ${T("\\vec v_0 = \\vec v_x + \\vec v_y")} với ${T("\\vec v_x \\perp \\vec v_y")}. Tính độ lớn hai thành phần (làm tròn đến hàng phần trăm).</p>
      <div class="q"><label>${T("v_x =")}<input id="i1a" inputmode="decimal"></label><label>${T("v_y =")}<input id="i1b" inputmode="decimal"></label><span>m/s</span><button class="ck" data-ck="a">Kiểm tra</button></div><p class="fb" id="fba"></p>
      <details class="sol"><summary>Gợi ý và lời giải</summary><div>Trong tam giác vuông tạo bởi ${T("\\vec v_0")} và hai thành phần: ${T(`v_x = v_0\\cos\\alpha = ${Tx(L.v0)}\\cdot\\cos ${L.al}^\\circ \\approx ${Tx(L.vx)}`)} (m/s); ${T(`v_y = v_0\\sin\\alpha = ${Tx(L.v0)}\\cdot\\sin ${L.al}^\\circ \\approx ${Tx(L.vy)}`)} (m/s). Kiểm tra: ${T(`v_x^2 + v_y^2 = v_0^2`)}.<br>Bấm máy (chế độ Độ): ${Tx(L.v0)} × cos ${L.al} = ; ${Tx(L.v0)} × sin ${L.al} =.</div></details></div>
      <div class="task"><p><b>Vận dụng.</b> Thành phần ngang không đổi khi bay (bỏ qua sức cản), nên tầm xa ${T("x = v_x\\cdot t")}. Với thời gian bay ${T(`t = ${Tx(L.T)}`)} s, tầm xa bằng bao nhiêu mét? (làm tròn đến hàng phần mười)</p>
      <div class="q"><label>${T("x \\approx")}<input id="i1c" inputmode="decimal"></label><span>m</span><button class="ck" data-ck="b">Kiểm tra</button></div><p class="fb" id="fbb"></p>
      <details class="sol"><summary>Lời giải</summary><div>${T(`x = v_x\\cdot t \\approx ${Tx(L.vx)}\\cdot ${Tx(L.T)} \\approx ${Tx(L.R, 1)}`)} (m), khớp với cờ chạm đất trên cảnh 3D.</div></details></div>
    </div><div>
      <div class="task"><p><b>Khám phá.</b> Giữ nguyên áp suất và lượng nước, kéo thanh góc phóng: mũi tên đỏ và xanh thay đổi thế nào? Góc nào làm ${T("v_x")} và ${T("v_y")} bằng nhau?</p>
      <div class="chips" id="c1">${[30, 45, 60].map((a) => `<button data-v="${a}" aria-pressed="false">${a}°</button>`).join("")}</div><p class="fb" id="fbc"></p>
      <details class="sol"><summary>Giải thích</summary><div>${T("v_x = v_y \\iff \\cos\\alpha = \\sin\\alpha \\iff \\alpha = 45^\\circ")}. Khi không có sức cản và bệ thấp, góc ${T("45^\\circ")} cho tầm xa gần lớn nhất vì ${T("x \\approx \\dfrac{v_0^2\\sin 2\\alpha}{g}")} đạt lớn nhất khi ${T("\\sin 2\\alpha = 1")}. Các em kiểm chứng ở Trạm 5.</div></details></div>
      <div class="task"><p><b>Ghi nhớ.</b> ${T("\\vec v_0 = \\vec v_x + \\vec v_y")}; ${T("v_x = v_0\\cos\\alpha")}; ${T("v_y = v_0\\sin\\alpha")}. Thành phần đứng quyết định độ cao và thời gian bay, thành phần ngang quyết định tầm xa.</p></div>
    </div></div>`;
  },
  after(el) {
    bindChecks(el, { a: () => check("a", [["i1a", L.vx, 0.02, "vₓ"], ["i1b", L.vy, 0.02, "v_y"]]), b: () => check("b", [["i1c", L.R, 0.15, "tầm xa"]]) });
    $("c1").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $("c1").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b)); const ok = b.dataset.v === "45"; $("fbc").className = "fb " + (ok ? "ok" : "no"); $("fbc").textContent = ok ? "Đúng: 45° thì cos α = sin α nên vₓ = v_y." : "Chưa đúng. Thử kéo thanh góc phóng tới góc này và so sánh hai mũi tên."; });
  } },
/* ---------- Trạm 2: Hàm số bậc hai ---------- */
{ head: `<h2>Trạm 2 · Lập hàm độ cao từ số đo</h2><div class="yc"><b>Bài 16 – Hàm số bậc hai.</b> Lập hàm số bậc hai mô tả một quá trình thực tế; xác định đỉnh, trục đối xứng; tìm giá trị lớn nhất và giao điểm với trục hoành.</div>`,
  body() { return GRP.mode === "nhom" ? bodyGroup() : bodySim(); },
  after(el) { bindSrc(el); if (GRP.mode === "nhom") afterGroup(el); else afterSim(el); } },
/* ---------- Trạm 3: Dấu tam thức ---------- */
{ head: `<h2>Trạm 3 · Khi nào tên lửa bay cao hơn mức cho trước?</h2><div class="yc"><b>Bài 17 – Dấu của tam thức bậc hai.</b> Xét dấu tam thức bậc hai; giải bất phương trình bậc hai một ẩn và vận dụng vào bài toán thực tế.</div>`,
  body() {
    const F = currentFit();
    if (!F) return GRP.mode === "nhom" ? `<div class="need">Nhóm hãy nhập ít nhất 3 số đo ở Trạm 2 để có hàm độ cao.</div>` : `<div class="need">Lần phóng quá ngắn. Hãy phóng lại với áp suất lớn hơn.</div>`;
    const { a, b, c, hv } = F;
    GRP.H = GRP.H && GRP.H < hv ? GRP.H : Math.max(0.5, Math.floor(hv * 0.6 * 2) / 2);
    return `<div class="two"><div>
      <div class="task"><p>Hàm độ cao ${GRP.mode === "nhom" ? "lập từ số đo của nhóm" : "ở Trạm 2"}: ${T(`h(t) = ${Tx(a)}t^2 + ${Tx(b)}t + ${Tx(c)}`)}. Camera trên sân chỉ chụp được tên lửa khi nó bay cao hơn mức ${T("H")}${L && GRP.mode !== "nhom" ? " (mặt phẳng hồng trên cảnh 3D)" : ""}.</p>
      <div class="sl"><label for="sH">Mức độ cao H <b id="vH">${f(GRP.H, 1)} m</b></label><input type="range" id="sH" min="0.5" max="${Math.max(1, Math.floor(hv * 2) / 2 - 0.5)}" step="0.5" value="${GRP.H}"></div>
      <p>Giải bất phương trình ${T("h(t) > H")} để tìm khoảng thời gian đó (làm tròn hàng phần trăm).</p>
      <div class="q"><label>${T("t_1 =")}<input id="i3a" inputmode="decimal"></label><label>${T("t_2 =")}<input id="i3b" inputmode="decimal"></label><span>s</span><button class="ck" data-ck="a">Kiểm tra</button></div><p class="fb" id="fba"></p>
      <details class="sol"><summary>Gợi ý và lời giải</summary><div id="sol3"></div></details></div>
      <div class="task"><p><b>Câu hỏi thêm.</b> Nếu chọn ${T("H")} lớn hơn độ cao lớn nhất thì bất phương trình có nghiệm không? Vì sao?</p></div>
    </div><div><div id="g3"></div>
      <div class="task"><p><b>Ghi nhớ.</b> Với ${T("f(t) = at^2 + bt + c - H")}, ${T("a < 0")}, ${T("\\Delta > 0")} và hai nghiệm ${T("t_1 < t_2")}: ${T("f(t) > 0 \\iff t_1 < t < t_2")} ("trong trái, ngoài cùng"). Thời gian bay cao hơn ${T("H")} là ${T("t_2 - t_1")}.</p></div></div></div>`;
  },
  after(el) {
    bindSrc(el);
    const F = currentFit(); if (!F) return; const { a, b, c } = F;
    const upd = () => {
      const H = GRP.H, D = b * b - 4 * a * (c - H), t1 = (-b + Math.sqrt(D)) / (2 * a), t2 = (-b - Math.sqrt(D)) / (2 * a);
      GRP.I = [Math.min(t1, t2), Math.max(t1, t2)]; if (L) L._I = GRP.I;
      $("vH").textContent = f(H, 1) + " m";
      $("g3").innerHTML = graph(F.F, { band: [a, b, c, H], fit: [a, b, c], pts: F.pts });
      $("sol3").innerHTML = `${T(`h(t) > ${Tx(H, 1)} \\iff ${Tx(a)}t^2 + ${Tx(b)}t + ${Tx(c - H)} > 0`)}. Tam thức có ${T(`a < 0`)}, ${T(`\\Delta \\approx ${Tx(D)} > 0`)}, hai nghiệm ${T(`t_1 \\approx ${Tx(GRP.I[0])},\\ t_2 \\approx ${Tx(GRP.I[1])}`)}. Tam thức dương trong khoảng hai nghiệm nên ${T(`${Tx(GRP.I[0])} < t < ${Tx(GRP.I[1])}`)}: tên lửa bay cao hơn ${Tx(H, 1)} m trong khoảng ${Tx(GRP.I[1] - GRP.I[0])} giây.`;
      if (L && GRP.mode !== "nhom") {
        hPlane.position.set(30, H, 0); hPlane.visible = true;
        if (hiSeg) scene.remove(hiSeg);
        const tt1 = Math.max(0, GRP.I[0]), tt2 = Math.min(L.T, GRP.I[1]);
        hiSeg = tubeOf(pathPts(L, tt1, tt2, 30).map((p) => p.setY(p.y + 0.05)), 0xd6402e, 0.12);
      }
      $("fba").textContent = "";
    };
    $("sH").addEventListener("input", (e) => { GRP.H = +e.target.value; upd(); });
    upd();
    bindChecks(el, { a: () => check("a", [["i3a", GRP.I[0], 0.03, "t₁"], ["i3b", GRP.I[1], 0.03, "t₂"]]) });
  } },
/* ---------- Trạm 4: Thước ngắm ---------- */
{ head: `<h2>Trạm 4 · Đo độ cao bằng thước ngắm</h2><div class="yc"><b>Bài 5 – Giá trị lượng giác; Bài 6 – Hệ thức lượng trong tam giác.</b> Dùng tỉ số lượng giác của góc nhọn và định lí sin để tính khoảng cách, độ cao không đo trực tiếp được.</div>`,
  body() {
    seed = Math.round(L.p * 977 + L.w * 3 + L.al * 71);
    const d = 8 + Math.round(rnd() * 6), AB = 6;
    const hE = L.hA - EYE, b1 = Math.round(Math.atan(hE / d) / deg);
    const bA = Math.round(Math.atan(hE / (d + AB)) / deg * 10) / 10, bB = Math.round(Math.atan(hE / d) / deg * 10) / 10;
    const h1 = EYE + d * Math.tan(b1 * deg), TE = AB * Math.sin(bA * deg) * Math.sin(bB * deg) / Math.sin((bB - bA) * deg), h2 = EYE + TE;
    L._S = { d, AB, b1, bA, bB, h1, h2, TE };
    return `<div class="two"><div>
      <div class="task"><p><b>Cách 1 – Một vị trí (Bài 5).</b> Bạn An (áo xanh) đứng cách chân đường thẳng đứng qua đỉnh quỹ đạo ${T(`d = ${d}`)} m, mắt cao ${T("1{,}5")} m. Khi tên lửa lên cao nhất, thước ngắm chỉ góc nâng ${T(`\\beta = ${b1}^\\circ`)}. Tính độ cao lớn nhất (làm tròn hàng phần trăm).</p>
      <div class="q"><label>${T("h \\approx")}<input id="i4a" inputmode="decimal"></label><span>m</span><button class="ck" data-ck="a">Kiểm tra</button></div><p class="fb" id="fba"></p>
      <details class="sol"><summary>Lời giải</summary><div>Tam giác vuông tại chân đường thẳng đứng (ngang tầm mắt): ${T(`\\tan\\beta = \\dfrac{h - 1{,}5}{d}`)} nên ${T(`h = 1{,}5 + ${d}\\tan ${b1}^\\circ \\approx ${Tx(h1)}`)} (m). Mô phỏng cho ${Tx(L.hA)} m: chênh lệch do góc chỉ đọc đến độ.</div></details></div>
      <div class="task"><p><b>Cách 2 – Hai vị trí (Bài 6).</b> Khi không đến được chân đường thẳng đứng: Bình (áo xanh lá) đứng ở ${T("B")}, An lùi ra ${T("A")} cách ${T(`AB = ${AB}`)} m trên cùng một đường thẳng. Góc nâng đo được: tại ${T("A")} là ${T(`${Tx(bA, 1)}^\\circ`)}, tại ${T("B")} là ${T(`${Tx(bB, 1)}^\\circ`)}. Tính độ cao (làm tròn hàng phần trăm).</p>
      <div class="q"><label>${T("h \\approx")}<input id="i4b" inputmode="decimal"></label><span>m</span><button class="ck" data-ck="b">Kiểm tra</button></div><p class="fb" id="fbb"></p>
      <details class="sol"><summary>Lời giải</summary><div>Gọi ${T("T")} là đỉnh quỹ đạo, ${T("A', B'")} là vị trí mắt. Trong tam giác ${T("A'B'T")}: ${T(`\\widehat{A'TB'} = ${Tx(bB, 1)}^\\circ - ${Tx(bA, 1)}^\\circ = ${Tx(bB - bA, 1)}^\\circ`)}. Định lí sin: ${T(`B'T = \\dfrac{A'B'\\cdot\\sin ${Tx(bA, 1)}^\\circ}{\\sin ${Tx(bB - bA, 1)}^\\circ}`)}. Độ cao trên tầm mắt ${T(`= B'T\\cdot\\sin ${Tx(bB, 1)}^\\circ \\approx ${Tx(TE)}`)} m, nên ${T(`h \\approx ${Tx(TE)} + 1{,}5 = ${Tx(h2)}`)} (m).</div></details></div>
    </div><div>
      <div class="task"><p><b>Tự làm thước ngắm.</b> Dán thước đo góc lên bìa cứng, buộc quả dọi ở tâm, gắn ống hút dọc đường kính để ngắm. Góc nâng bằng 90° trừ góc dây dọi chỉ trên thước.</p>
      <p><b>Thảo luận.</b> Cách nào chính xác hơn khi góc đọc lệch 1°? Vì sao nên đo nhiều lần rồi lấy trung bình (Trạm 5)?</p></div>
      <div class="task"><p><b>Ghi nhớ.</b> ${T("\\tan\\beta = \\dfrac{\\text{cạnh đối}}{\\text{cạnh kề}}")}; định lí sin ${T("\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}")}. Nhớ cộng chiều cao tầm mắt.</p></div>
    </div></div>`;
  },
  after(el) {
    const S = L._S;
    obsB.position.set(L.xA, 0, S.d); obsA.position.set(L.xA, 0, S.d + S.AB); obsA.visible = obsB.visible = true;
    const top = new THREE.Vector3(L.xA, L.hA, 0);
    [obsA, obsB].forEach((o, k) => { sight.push(lineOf([new THREE.Vector3(o.position.x, EYE, o.position.z), top], new THREE.LineDashedMaterial({ color: k ? 0x0b7a3a : 0x2d6fd6, dashSize: 0.4, gapSize: 0.25 }))); });
    sight.push(lineOf([new THREE.Vector3(L.xA, EYE, 0), new THREE.Vector3(L.xA, EYE, S.d + S.AB)], new THREE.LineDashedMaterial({ color: 0x4f0f26, dashSize: 0.3, gapSize: 0.3 })));
    label("A", new THREE.Vector3(L.xA, 2.2, S.d + S.AB), "g").st = true; label("B", new THREE.Vector3(L.xA, 2.2, S.d), "g").st = true;
    label(`d = ${S.d} m`, new THREE.Vector3(L.xA, 0.4, S.d / 2)).st = true;
    Object.assign(camS, { tx: L.xA, ty: L.hA / 2, tz: S.d / 2 + 2, r: 30, th: -70 * deg, ph: 18 * deg }); markCustom();
    bindChecks(el, { a: () => check("a", [["i4a", S.h1, 0.05, "độ cao (cách 1)"]]), b: () => check("b", [["i4b", S.h2, 0.06, "độ cao (cách 2)"]]) });
  } },
/* ---------- Trạm 5: Thống kê ---------- */
{ head: `<h2>Trạm 5 · Thí nghiệm nào cho tầm xa tốt và ổn định?</h2><div class="yc"><b>Chương V – Các số đặc trưng của mẫu số liệu.</b> Tính số trung bình, độ lệch chuẩn; dùng chúng để so sánh, rút ra kết luận từ số liệu thực nghiệm.</div>`,
  body() {
    const F5 = L._f5 || "al";
    return `<div class="task"><p>Mỗi nhóm thay đổi <b>một</b> yếu tố, giữ nguyên các yếu tố khác (hiện tại: ${f(L.p, 1)} bar, ${L.w} ml, ${L.al}°), mỗi mức phóng 5 lần và đo tầm xa.</p>
      <div class="chips" id="c5">${[["al", "Góc phóng"], ["w", "Lượng nước"], ["p", "Áp suất"]].map(([k, t]) => `<button data-v="${k}" aria-pressed="${k === F5}">${t}</button>`).join("")}<button class="ck" id="run5">▶ Làm thí nghiệm</button></div></div>
      <div id="out5"></div>`;
  },
  after(el) {
    $("c5").addEventListener("click", (e) => { const b = e.target.closest("[data-v]"); if (!b) return; L._f5 = b.dataset.v; L._E = null; renderStation(5); });
    $("run5").addEventListener("click", () => { runExp(); });
    if (L._E) showExp();
  } },
/* ---------- Trạm 6: Phương trình quy về bậc hai ---------- */
{ head: `<h2>Trạm 6 · Ai nhặt được tên lửa trước?</h2><div class="yc"><b>Bài 18 – Phương trình quy về phương trình bậc hai.</b> Giải phương trình dạng ${T("\\sqrt{ax^2+bx+c} = dx+e")} bằng cách bình phương hai vế, rồi thử lại để loại nghiệm ngoại lai; vận dụng vào bài toán thực tế.</div>`,
  body() {
    const a = 20, s = 5, vA = 6, vB = 5;
    const A2 = vB * vB - vA * vA, B2 = -2 * vA * vA * s, C2 = vB * vB * a * a - vA * vA * s * s; // 25(x²+400) = 36(x+5)²  ⇔  −11x² − 360x + 9100 = 0
    const qa = -A2, qb = -B2, qc = -C2, D = qb * qb - 4 * qa * qc, x1 = (-qb + Math.sqrt(D)) / (2 * qa), x2 = (-qb - Math.sqrt(D)) / (2 * qa);
    const R = L.R, tA = Math.sqrt(R * R + a * a) / vA, tB = (R + s) / vB, first = tA < tB ? "An" : "Bình";
    L._Q = { x1, x2, tA, tB, first, a, s, vA, vB, D, qa, qb, qc };
    return `<div class="two"><div>
      <div class="task"><p>Khi tên lửa chạm đất, hai bạn cùng chạy đi nhặt. <b>An</b> (áo xanh) đứng ở vị trí ngắm ${T("A")}, cách bệ phóng ${T("O")} ${T(`OA = ${a}`)} m theo phương vuông góc với đường bay, chạy thẳng tới điểm rơi trên thảm cỏ với tốc độ ${T(`${vA}`)} m/s. <b>Bình</b> (áo xanh lá) đứng sau bệ ${T(`${s}`)} m (đúng quy định an toàn), chạy dọc đường chạy với tốc độ ${T(`${vB}`)} m/s. Tên lửa rơi trên đường bay, cách bệ ${T("x")} mét.</p>
      <p><b>a)</b> Quãng đường An chạy là ${T(`\\sqrt{x^2 + ${a * a}}`)} (định lí Pythagore), của Bình là ${T(`x + ${s}`)}. Hai bạn đến cùng lúc khi ${T(`\\dfrac{\\sqrt{x^2+${a * a}}}{${vA}} = \\dfrac{x+${s}}{${vB}}`)}, tức ${T(`${vB}\\sqrt{x^2+${a * a}} = ${vA}(x+${s})`)}.</p>
      <p>Bình phương hai vế và rút gọn được phương trình bậc hai ${T("px^2 + qx + r = 0")} với ${T("p > 0")}. Nhập các hệ số (số nguyên, chia cho ước chung nếu có):</p>
      <div class="q"><label>${T("p =")}<input id="i6a" inputmode="decimal"></label><label>${T("q =")}<input id="i6b" inputmode="decimal"></label><label>${T("r =")}<input id="i6c" inputmode="decimal"></label><button class="ck" data-ck="a">Kiểm tra</button></div><p class="fb" id="fba"></p>
      <details class="sol"><summary>Lời giải</summary><div>${T(`${vB * vB}(x^2 + ${a * a}) = ${vA * vA}(x + ${s})^2 \\iff ${vB * vB}x^2 + ${vB * vB * a * a} = ${vA * vA}x^2 + ${2 * vA * vA * s}x + ${vA * vA * s * s}`)} ${T(`\\iff ${qa}x^2 + ${qb}x - ${-qc} = 0`)}.</div></details></div>
      <div class="task"><p><b>b)</b> Giải phương trình bậc hai, <b>thử lại</b> hai nghiệm với phương trình ban đầu. Tên lửa rơi cách bệ bao nhiêu mét thì hai bạn đến cùng lúc? (làm tròn hàng phần trăm)</p>
      <div class="q"><label>${T("x \\approx")}<input id="i6d" inputmode="decimal"></label><span>m</span><button class="ck" data-ck="b">Kiểm tra</button></div><p class="fb" id="fbb"></p>
      <details class="sol"><summary>Lời giải</summary><div>${T(`\\Delta = ${qb}^2 - 4\\cdot ${qa}\\cdot(${qc}) = ${Math.round(D)}`)}; ${T(`x_1 = \\dfrac{-${qb} + \\sqrt{\\Delta}}{${2 * qa}} \\approx ${Tx(x1)}`)}, ${T(`x_2 \\approx ${Tx(x2)}`)}.<br><b>Thử lại:</b> với ${T(`x_2 \\approx ${Tx(x2)}`)}, vế phải ${T(`${vA}(x+${s}) < 0`)} còn vế trái là căn bậc hai không âm, nên ${T("x_2")} là <b>nghiệm ngoại lai</b> (sinh ra khi bình phương), loại; hơn nữa ${T("x")} là khoảng cách nên ${T("x \\ge 0")}. Với ${T(`x_1`)}: hai vế cùng bằng khoảng ${Tx(vA * (x1 + s), 1)}, thoả mãn.<br>Kết luận: tên lửa rơi cách bệ khoảng ${Tx(x1)} m thì hai bạn đến cùng lúc.</div></details></div>
    </div><div>
      <div class="task"><p><b>c)</b> Lần phóng vừa rồi tên lửa rơi cách bệ ${T(`x = ${Tx(R, 1)}`)} m. Ai đến trước?</p>
      <div class="chips" id="c6"><button data-v="An" aria-pressed="false">An</button><button data-v="Bình" aria-pressed="false">Bình</button></div><p class="fb" id="fbc"></p>
      <details class="sol"><summary>Lời giải</summary><div>Thời gian An: ${T(`\\dfrac{\\sqrt{${Tx(R, 1)}^2 + ${a * a}}}{${vA}} \\approx ${Tx(tA)}`)} s; thời gian Bình: ${T(`\\dfrac{${Tx(R, 1)} + ${s}}{${vB}} \\approx ${Tx(tB)}`)} s. Vậy <b>${first}</b> đến trước.<br>Nhận xét: khi ${T(`x < ${Tx(x1)}`)} Bình (đứng gần) đến trước; khi ${T(`x > ${Tx(x1)}`)} An (chạy nhanh hơn) đến trước, dù phải chạy chéo. Đây là bài toán so sánh hai đại lượng, nối Bài 18 với dấu tam thức (Bài 17).</div></details></div>
      <div class="task"><p><b>Ghi nhớ.</b> Giải ${T("\\sqrt{f(x)} = g(x)")}: bình phương hai vế được ${T("f(x) = g(x)^2")}, giải phương trình bậc hai, rồi <b>thử lại</b> (hoặc đặt điều kiện ${T("g(x) \\ge 0")}) để loại nghiệm ngoại lai.</p></div>
    </div></div>`;
  },
  after(el) {
    const Q = L._Q;
    obsA.position.set(0, 0, Q.a); obsB.position.set(-Q.s, 0, 0); obsA.visible = obsB.visible = true;
    const land_ = new THREE.Vector3(L.R, 0.05, 0);
    sight.push(lineOf([new THREE.Vector3(0, 0.05, Q.a), land_], new THREE.LineDashedMaterial({ color: 0x2d6fd6, dashSize: 0.5, gapSize: 0.3 })));
    sight.push(lineOf([new THREE.Vector3(-Q.s, 0.08, 0.3), new THREE.Vector3(L.R, 0.08, 0.3)], new THREE.LineDashedMaterial({ color: 0x0b7a3a, dashSize: 0.5, gapSize: 0.3 })));
    label("An", new THREE.Vector3(0, 2.2, Q.a), "g").st = true; label("Bình", new THREE.Vector3(-Q.s, 2.2, 0), "g").st = true;
    Object.assign(camS, { tx: L.R / 2, ty: 0, tz: Q.a / 2, r: Math.max(L.R, Q.a) * 1.6 + 8, th: -20 * deg, ph: 55 * deg }); markCustom();
    bindChecks(el, { a: () => check("a", [["i6a", 11, 0, "p"], ["i6b", 360, 0, "q"], ["i6c", -9100, 0, "r"]]), b: () => check("b", [["i6d", Q.x1, 0.02, "x"]]) });
    $("c6").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $("c6").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b)); const ok = b.dataset.v === Q.first; $("fbc").className = "fb " + (ok ? "ok" : "no"); $("fbc").textContent = ok ? `Đúng: An mất khoảng ${f(Q.tA)} s, Bình mất khoảng ${f(Q.tB)} s.` : "Chưa đúng: hãy tính thời gian mỗi bạn (quãng đường : tốc độ) rồi so sánh."; });
  } }];

{ const m = /#tram-([1-6])/.exec(location.hash); if (m) setTimeout(() => go(+m[1]), 0); }

/* ---------- nguồn số liệu: mô phỏng hoặc số đo thật của nhóm ---------- */
const GRP = (() => { let g = null; try { g = JSON.parse(localStorage.getItem("tln.nhom.v1")); } catch (e) {} return Object.assign({ mode: "sim", rows: [[0, ""], [0.5, ""], [1, ""], [1.5, ""], [2, ""], [2.5, ""]], sel: [0, 2, 4], name: "" }, g || {}); })();
function saveGrp() { try { localStorage.setItem("tln.nhom.v1", JSON.stringify({ mode: GRP.mode, rows: GRP.rows, sel: GRP.sel, name: GRP.name })); } catch (e) {} }
function srcPick() { return `<div class="chips srcp" style="margin:0 0 14px"><span style="font-weight:800;color:var(--mr);align-self:center">Số liệu:</span><button data-src="sim" aria-pressed="${GRP.mode !== "nhom"}">Từ mô phỏng</button><button data-src="nhom" aria-pressed="${GRP.mode === "nhom"}">Số đo thật của nhóm</button></div>`; }
function bindSrc(el) { el.querySelectorAll("[data-src]").forEach((b) => b.addEventListener("click", () => { GRP.mode = b.dataset.src; saveGrp(); renderStation(cur); })); }
function lsq(P) { // bình phương tối thiểu bậc hai
  let S = [0, 0, 0, 0, 0], Y = [0, 0, 0];
  P.forEach(([t, h]) => { for (let k = 0; k <= 4; k++) S[k] += t ** k; Y[0] += h; Y[1] += h * t; Y[2] += h * t * t; });
  const M = [[S[4], S[3], S[2], Y[2]], [S[3], S[2], S[1], Y[1]], [S[2], S[1], S[0], Y[0]]];
  for (let i = 0; i < 3; i++) { let p = i; for (let r = i + 1; r < 3; r++) if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r; [M[i], M[p]] = [M[p], M[i]]; for (let r = 0; r < 3; r++) if (r !== i) { const k = M[r][i] / M[i][i]; for (let c = i; c < 4; c++) M[r][c] -= k * M[i][c]; } }
  return [M[0][3] / M[0][0], M[1][3] / M[1][1], M[2][3] / M[2][2]];
}
function mkFit(a, b, c, pts) {
  if (!(a < 0)) return null;
  const tv = -b / (2 * a), hv = c - b * b / (4 * a), D = b * b - 4 * a * c; if (D <= 0) return null;
  const tg = (-b - Math.sqrt(D)) / (2 * a);
  return { a, b, c, tv, hv, tg, D, pts, F: { T: Math.max(tg, ...pts.map((p) => p[0])), hA: Math.max(hv, ...pts.map((p) => p[1])) } };
}
function grpPts() { return GRP.rows.map(([t, h]) => [num(t), num(h)]).filter(([t, h]) => t !== null && h !== null && t >= 0); }
function currentFit() {
  if (GRP.mode === "nhom") {
    const P = grpPts(); if (P.length < 3) return null;
    const S = GRP.sel.map((i) => GRP.rows[i]).map(([t, h]) => [num(t), num(h)]).filter(([t, h]) => t !== null && h !== null);
    const [a, b, c] = S.length === 3 && new Set(S.map((p) => p[0])).size === 3 ? solve3(S) : lsq(P);
    return mkFit(a, b, c, P.map((p) => [p[0], p[1], S.some((q) => q[0] === p[0])]));
  }
  if (!L) return null;
  if (!L._fit) { const M = measures(L), P = pick3(M); if (!P) return null; L._fit = solve3(P); L._P = P; L._M = M; }
  const [a, b, c] = L._fit; return mkFit(a, b, c, L._M.map((p) => [p[0], p[1], L._P.some((q) => q[0] === p[0])]));
}
function bodySim() {
  if (!L) return NEED;
  const M = measures(L), P = pick3(M);
  if (!P) return `<div class="need">Lần phóng quá ngắn để đo. Hãy tăng áp suất hoặc chỉnh lượng nước rồi phóng lại.</div>`;
  const [a, b, c] = solve3(P); L._fit = [a, b, c]; L._P = P; L._M = M;
  const tv = -b / (2 * a), hv = c - b * b / (4 * a), D = b * b - 4 * a * c, tg = (-b - Math.sqrt(D)) / (2 * a);
  L._v = [tv, hv, tg];
  const rows = M.map((p) => `<tr class="${P.some((q) => q[0] === p[0]) ? "pick" : ""}"><td>${f(p[0], 1)}</td><td>${f(p[1], 1)}</td></tr>`).join("");
  return `<div class="two"><div>
    <div class="task"><p>Nhóm quay video lần phóng, cứ 0,5 giây đọc độ cao một lần (làm tròn 0,1 m). Chọn ba hàng tô vàng để lập hàm ${T("h(t) = at^2 + bt + c")}.</p>
    <div class="scroll"><table class="data"><thead><tr><th>t (s)</th><th>h (m)</th></tr></thead><tbody>${rows}</tbody></table></div></div>
    ${taskA(P, a, b, c)}
  </div><div>
    <div id="g2">${graph(L, { pts: M.map((p) => [p[0], p[1], P.some((q) => q[0] === p[0])]) })}</div>
    ${taskBC(a, b, c, tv, hv, D, tg, `Mô phỏng cho ${T(`${Tx(L.hA)}`)} m tại ${T(`${Tx(L.tA)}`)} s; sai khác nhỏ do làm tròn số đo.`)}
  </div></div>`;
}
function taskA(P, a, b, c) {
  return `<div class="task"><p><b>a)</b> Thay ba điểm ${P.map((p) => T(`(${Tx(p[0], 1)};\\ ${Tx(p[1], 1)})`)).join(", ")} vào ${T("h(t)")}, giải hệ ba ẩn tìm ${T("a, b, c")} (làm tròn đến hàng phần trăm).</p>
    <div class="q"><label>${T("a =")}<input id="i2a" inputmode="decimal"></label><label>${T("b =")}<input id="i2b" inputmode="decimal"></label><label>${T("c =")}<input id="i2c" inputmode="decimal"></label><button class="ck" data-ck="a">Kiểm tra</button></div><p class="fb" id="fba"></p>
    <details class="sol"><summary>Gợi ý và lời giải</summary><div>Hệ phương trình: ${T(`\\begin{cases} ${P.map((p) => `${Tx(p[0] * p[0], 2)}a + ${Tx(p[0], 2)}b + c = ${Tx(p[1], 2)}`).join("\\\\ ")} \\end{cases}`, true)}Giải hệ (thế hoặc cộng đại số) được ${T(`a \\approx ${Tx(a)},\\ b \\approx ${Tx(b)},\\ c \\approx ${Tx(c)}`)}.<br>Bấm máy: MENU → Phương trình/Hệ → 3 ẩn, nhập từng hàng hệ số.<br><b>Nhận xét:</b> ${T(`a \\approx ${Tx(a)}`)} so với ${T("-\\dfrac{g}{2} = -4{,}9")}: hệ số của ${T("t^2")} do trọng lực quyết định; nếu lệch nhiều là do sức cản không khí hoặc sai số khi đọc video.</div></details></div>`;
}
function taskBC(a, b, c, tv, hv, D, tg, note) {
  return `<div class="task"><p><b>b)</b> Tìm thời điểm tên lửa đạt độ cao lớn nhất và độ cao lớn nhất (dùng hàm vừa lập, làm tròn hàng phần trăm).</p>
    <div class="q"><label>${T("t_0 =")}<input id="i2d" inputmode="decimal"></label><span>s</span><label>${T("h_{\\max} =")}<input id="i2e" inputmode="decimal"></label><span>m</span><button class="ck" data-ck="b">Kiểm tra</button></div><p class="fb" id="fbb"></p>
    <details class="sol"><summary>Lời giải</summary><div>Vì ${T("a < 0")}, hàm đạt giá trị lớn nhất tại đỉnh: ${T(`t_0 = -\\dfrac{b}{2a} \\approx ${Tx(tv)}`)} (s); ${T(`h_{\\max} = -\\dfrac{\\Delta}{4a} \\approx ${Tx(hv)}`)} (m). ${note}</div></details></div>
    <div class="task"><p><b>c)</b> Tên lửa chạm đất sau bao nhiêu giây kể từ lúc phóng? (nghiệm dương của ${T("h(t) = 0")}, làm tròn hàng phần trăm)</p>
    <div class="q"><label>${T("t =")}<input id="i2f" inputmode="decimal"></label><span>s</span><button class="ck" data-ck="c">Kiểm tra</button></div><p class="fb" id="fbc"></p>
    <details class="sol"><summary>Lời giải</summary><div>${T(`${Tx(a)}t^2 + ${Tx(b)}t + ${Tx(c)} = 0`)} có ${T(`\\Delta = b^2 - 4ac \\approx ${Tx(D)} > 0`)}; nghiệm dương ${T(`t = \\dfrac{-b - \\sqrt{\\Delta}}{2a} \\approx ${Tx(tg)}`)} (s). Nghiệm còn lại âm, loại vì ${T("t \\ge 0")}.</div></details></div>`;
}
function afterSim(el) {
  if (!L || !L._fit) return; const [a, b, c] = L._fit, [tv, hv, tg] = L._v;
  const show = (v) => { $("g2").innerHTML = graph(L, { pts: L._M.map((p) => [p[0], p[1], L._P.some((q) => q[0] === p[0])]), fit: L._fit, vertex: v }); };
  bindChecks(el, { a: () => { if (check("a", [["i2a", a, 0.03, "a"], ["i2b", b, 0.03, "b"], ["i2c", c, 0.03, "c"]])) show(false); },
    b: () => { if (check("b", [["i2d", tv, 0.03, "t₀"], ["i2e", hv, 0.05, "h max"]])) show(true); },
    c: () => check("c", [["i2f", tg, 0.03, "thời điểm chạm đất"]]) });
}
function bodyGroup() {
  const rows = GRP.rows.map(([t, h], i) => `<tr><td><input type="checkbox" data-sel="${i}" ${GRP.sel.includes(i) ? "checked" : ""} aria-label="Chọn hàng ${i + 1}"></td><td><input class="gt" data-r="${i}" data-c="0" value="${t === "" ? "" : String(t).replace(".", ",")}" inputmode="decimal" aria-label="t hàng ${i + 1}"></td><td><input class="gt" data-r="${i}" data-c="1" value="${h === "" ? "" : String(h).replace(".", ",")}" inputmode="decimal" aria-label="h hàng ${i + 1}"></td><td><button class="rm" data-rm="${i}" aria-label="Xoá hàng ${i + 1}">✕</button></td></tr>`).join("");
  return `<div class="two"><div>
    <div class="task"><p><b>Nhập số đo thật.</b> Quay video lần phóng có đặt cọc mốc độ cao (ví dụ cột 5 m, vạch mỗi 1 m). Tua từng khung hình, cứ 0,5 giây đọc độ cao tên lửa một lần. Hàng đầu là lúc rời bệ (${T("t = 0")}, ${T("h")} là độ cao miệng bệ).</p>
    <div class="q" style="margin-bottom:8px"><label>Tên nhóm <input id="gname" value="${GRP.name.replace(/"/g, "&quot;")}" style="width:170px;text-align:left"></label></div>
    <div class="scroll"><table class="data gtab"><thead><tr><th>Dùng lập hệ</th><th>t (s)</th><th>h (m)</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
    <div class="chips" style="margin-top:10px"><button id="gadd">+ Thêm hàng</button><button id="gupd" class="ck">Lập hàm từ số đo</button><button id="gdemo">Điền số mẫu</button></div>
    <p class="fb" id="gfb"></p>
    <p class="note">Số đo lưu trong máy này. Đánh dấu đúng 3 hàng để lập hệ ba ẩn; nếu không, máy lập hàm gần đúng nhất (bình phương tối thiểu) từ mọi hàng.</p></div>
    <div id="gA"></div>
  </div><div><div id="g2"></div><div id="gBC"></div><div id="gcmp"></div></div></div>`;
}
function afterGroup(el) {
  const upd = () => {
    const F = currentFit(), P = grpPts();
    if (!F) { $("gfb").className = "fb no"; $("gfb").textContent = P.length < 3 ? "Cần ít nhất 3 hàng có đủ t và h." : "Số đo chưa tạo thành parabol úp xuống (a < 0). Kiểm tra lại các số đo."; $("g2").innerHTML = ""; $("gA").innerHTML = $("gBC").innerHTML = $("gcmp").innerHTML = ""; return; }
    const S = GRP.sel.map((i) => GRP.rows[i]).map(([t, h]) => [num(t), num(h)]).filter(([t, h]) => t !== null && h !== null);
    const three = S.length === 3 && new Set(S.map((p) => p[0])).size === 3;
    $("gfb").className = "fb ok"; $("gfb").textContent = three ? "Đã lập hàm qua 3 hàng được chọn." : "Đã lập hàm gần đúng từ " + P.length + " hàng (chọn đúng 3 hàng để giải hệ).";
    $("g2").innerHTML = graph(F.F, { pts: F.pts, fit: [F.a, F.b, F.c], vertex: false });
    $("gA").innerHTML = three ? taskA(S, F.a, F.b, F.c) : `<div class="task"><p>Hàm gần đúng: ${T(`h(t) \\approx ${Tx(F.a)}t^2 + ${Tx(F.b)}t + ${Tx(F.c)}`)}. Chọn đúng 3 hàng để tự giải hệ và kiểm tra.</p></div>`;
    $("gBC").innerHTML = taskBC(F.a, F.b, F.c, F.tv, F.hv, F.D, F.tg, "So sánh với độ cao đo bằng thước ngắm (Trạm 4) của nhóm.");
    const ea = Math.abs(F.a + 4.9) / 4.9 * 100;
    $("gcmp").innerHTML = `<div class="task"><p><b>So sánh với mô hình không sức cản:</b> ${T(`a \\approx ${Tx(F.a)}`)} so với ${T("-4{,}9")}: lệch khoảng ${f(ea, 0)}%. ${ea < 10 ? "Số đo của nhóm khớp tốt với mô hình." : "Lệch đáng kể: hãy tìm nguyên nhân (sức cản không khí, đọc video sai khung hình, cọc mốc không cùng mặt phẳng với đường bay)."}</p>
      <div class="q"><label>Tầm xa đo bằng thước dây <input id="gR" inputmode="decimal"> m</label></div><p class="fb" id="gRf"></p></div>`;
    const gR = $("gR"); gR.addEventListener("input", () => { const R = num(gR.value); if (R === null) { $("gRf").textContent = ""; return; } const vx = R / F.tg; $("gRf").className = "fb ok"; $("gRf").textContent = `Vận tốc ngang trung bình ≈ ${f(vx)} m/s; vận tốc đứng ban đầu ≈ ${f(F.b)} m/s; góc phóng ước tính ≈ ${f(Math.atan2(F.b, vx) / deg, 0)}° (so với góc đặt trên bệ).`; });
    if (three) bindChecks($("gA"), { a: () => check("a", [["i2a", F.a, 0.03, "a"], ["i2b", F.b, 0.03, "b"], ["i2c", F.c, 0.03, "c"]]) });
    bindChecks($("gBC"), { b: () => { if (check("b", [["i2d", F.tv, 0.03, "t₀"], ["i2e", F.hv, 0.05, "h max"]])) $("g2").innerHTML = graph(F.F, { pts: F.pts, fit: [F.a, F.b, F.c], vertex: true }); }, c: () => check("c", [["i2f", F.tg, 0.03, "thời điểm chạm đất"]]) });
  };
  el.querySelectorAll(".gt").forEach((inp) => inp.addEventListener("change", () => { const v = inp.value.trim(); GRP.rows[+inp.dataset.r][+inp.dataset.c] = v === "" ? "" : (num(v) ?? v); saveGrp(); }));
  el.querySelectorAll("[data-sel]").forEach((c) => c.addEventListener("change", () => { const i = +c.dataset.sel; GRP.sel = c.checked ? [...GRP.sel, i] : GRP.sel.filter((x) => x !== i); saveGrp(); upd(); }));
  el.querySelectorAll("[data-rm]").forEach((b) => b.addEventListener("click", () => { const i = +b.dataset.rm; GRP.rows.splice(i, 1); GRP.sel = GRP.sel.filter((x) => x !== i).map((x) => (x > i ? x - 1 : x)); saveGrp(); renderStation(cur); }));
  $("gname").addEventListener("change", (e) => { GRP.name = e.target.value; saveGrp(); });
  $("gadd").addEventListener("click", () => { const last = GRP.rows.length ? num(GRP.rows[GRP.rows.length - 1][0]) || 0 : -0.5; GRP.rows.push([fr(last + 0.5, 1), ""]); saveGrp(); renderStation(cur); });
  $("gdemo").addEventListener("click", () => { GRP.rows = [[0, 0.4], [0.5, 4.6], [1, 6.6], [1.5, 6.2], [2, 3.1]]; GRP.sel = [0, 2, 4]; saveGrp(); renderStation(cur); });
  $("gupd").addEventListener("click", () => { el.querySelectorAll(".gt").forEach((inp) => { const v = inp.value.trim(); GRP.rows[+inp.dataset.r][+inp.dataset.c] = v === "" ? "" : (num(v) ?? v); }); saveGrp(); upd(); });
  upd();
}

if (/[?&]kiemthu\b/.test(location.search)) window.__tln = { get L() { return L; } };
function runExp() {
  const k = L._f5 || "al";
  const lv = k === "al" ? [30, 45, 60] : k === "w" ? [300, 500, 800] : [2, 3, 4];
  seed = (Date.now() % 100000) + 17;
  const E = lv.map((v) => { const F = flight(k === "p" ? v : L.p, k === "w" ? v : L.w, k === "al" ? v : L.al); const sg = k === "al" && v === 60 ? 0.035 : k === "al" && v === 30 ? 0.06 : 0.045; return { v, R: F.R, xs: [0, 1, 2, 3, 4].map(() => fr(F.R * (1 + gauss() * sg), 1)) }; });
  E.forEach((g) => { g.m = g.xs.reduce((a, b) => a + b, 0) / 5; g.s = Math.sqrt(g.xs.reduce((a, b) => a + (b - g.m) ** 2, 0) / 5); });
  L._E = { k, E };
  drops.forEach((d) => scene.remove(d)); drops = [];
  const cols = [0x2d6fd6, 0xd6402e, 0x0b7a3a];
  E.forEach((g, i) => g.xs.forEach((x, j) => { const c = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.9, 10), new THREE.MeshLambertMaterial({ color: cols[i] })); c.position.set(x, 0.45, (i - 1) * 2.2 + (j - 2) * 0.25); c.castShadow = true; scene.add(c); drops.push(c); }));
  setCam("3d");
  showExp();
}
function showExp() {
  const { k, E } = L._E, unit = k === "al" ? "°" : k === "w" ? " ml" : " bar", nm = { al: "Góc phóng", w: "Lượng nước", p: "Áp suất" }[k];
  const colsC = ["#2d6fd6", "#d6402e", "#0b7a3a"];
  const mx = Math.max(...E.flatMap((g) => g.xs)) * 1.08, mn = Math.min(...E.flatMap((g) => g.xs)) * 0.9;
  const W = 560, H = 96 + E.length * 56, X = (x) => 120 + (x - mn) / (mx - mn) * (W - 140);
  let svg = `<svg class="gr" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ tầm xa các lần phóng">`;
  E.forEach((g, i) => { const y = 40 + i * 56; svg += `<text x="12" y="${y + 5}" font-size="14" font-weight="700" fill="${colsC[i]}">${nm}: ${f(g.v, k === "p" ? 0 : 0)}${unit}</text><line x1="${X(mn)}" y1="${y}" x2="${X(mx)}" y2="${y}" stroke="#f1e4c3"/>`;
    g.xs.forEach((x) => { svg += `<circle cx="${X(x)}" cy="${y}" r="6" fill="${colsC[i]}" opacity=".75"/>`; }); });
  const stp = mx - mn > 12 ? 2 : 1, ya = 40 + (E.length - 1) * 56 + 26;
  svg += `<line x1="${X(mn)}" y1="${ya}" x2="${X(mx)}" y2="${ya}" stroke="#3b2412"/>`;
  for (let v = Math.ceil(mn / stp) * stp; v <= mx; v += stp) svg += `<line x1="${X(v)}" y1="${ya}" x2="${X(v)}" y2="${ya + 5}" stroke="#3b2412"/><text x="${X(v)}" y="${ya + 18}" font-size="12" text-anchor="middle" fill="#7a5b3e">${v}</text>`;
  E.forEach((g, i) => { const y = 40 + i * 56; svg += `<line x1="${X(g.m)}" y1="${y - 14}" x2="${X(g.m)}" y2="${y + 14}" stroke="${colsC[i]}" stroke-width="3" class="mln" style="display:none"/>`; });
  svg += `<text x="${W - 10}" y="${H - 4}" font-size="12" text-anchor="end" fill="#7a5b3e">Tầm xa (m) · chấm: một lần phóng · vạch đứng: số trung bình (hiện sau khi kiểm tra đúng)</text></svg>`;
  $("out5").innerHTML = `<div class="two"><div>
    <div class="scroll"><table class="data"><thead><tr><th>${nm}</th><th>Lần 1</th><th>Lần 2</th><th>Lần 3</th><th>Lần 4</th><th>Lần 5</th></tr></thead><tbody>${E.map((g, i) => `<tr><td style="color:${colsC[i]};font-weight:800">${g.v}${unit}</td>${g.xs.map((x) => `<td>${f(x, 1)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <div class="task" style="margin-top:12px"><p>Tính số trung bình ${T("\\overline{x}")} và độ lệch chuẩn ${T("s")} của tầm xa ở mỗi mức (làm tròn hàng phần trăm).</p>
    ${E.map((g, i) => `<div class="q" style="margin-bottom:6px"><b style="color:${colsC[i]};min-width:70px">${g.v}${unit}</b><label>${T("\\overline{x} =")}<input id="m${i}" inputmode="decimal"></label><label>${T("s =")}<input id="s${i}" inputmode="decimal"></label></div>`).join("")}
    <button class="ck" data-ck="a">Kiểm tra</button><p class="fb" id="fba"></p>
    <details class="sol"><summary>Lời giải</summary><div>${E.map((g) => `${g.v}${unit}: ${T(`\\overline{x} = \\dfrac{${g.xs.map((x) => Tx(x, 1)).join(" + ")}}{5} \\approx ${Tx(g.m)}`)}; ${T(`s = \\sqrt{\\dfrac{1}{5}\\sum (x_i - \\overline{x})^2} \\approx ${Tx(g.s)}`)} (m).`).join("<br>")}<br>Bấm máy: MENU → Thống kê → 1 biến, nhập 5 số, OPTN → Tính 1 biến (đọc ${T("\\overline{x}")} và ${T("\\sigma_x")}).</div></details></div>
  </div><div>${svg}
    <div class="task" style="margin-top:12px"><p><b>Kết luận.</b> Mức nào cho tầm xa trung bình lớn nhất?</p><div class="chips" id="q5a">${E.map((g) => `<button data-v="${g.v}" aria-pressed="false">${g.v}${unit}</button>`).join("")}</div><p class="fb" id="fbq1"></p>
    <p style="margin-top:10px">Mức nào cho kết quả ổn định nhất (ít phân tán nhất)?</p><div class="chips" id="q5b">${E.map((g) => `<button data-v="${g.v}" aria-pressed="false">${g.v}${unit}</button>`).join("")}</div><p class="fb" id="fbq2"></p></div>
  </div></div>`;
  const best = E.reduce((a, b) => (b.m > a.m ? b : a)), st = E.reduce((a, b) => (b.s < a.s ? b : a));
  $("out5").querySelector("[data-ck=a]").addEventListener("click", () => { if (check("a", E.flatMap((g, i) => [["m" + i, g.m, 0.02, `trung bình ${g.v}${unit}`], ["s" + i, g.s, 0.02, `độ lệch chuẩn ${g.v}${unit}`]]))) $("out5").querySelectorAll(".mln").forEach((l) => (l.style.display = "")); });
  const ans = (id, fb, right, why) => $(id).addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $(id).querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b)); const ok = +b.dataset.v === right.v; $(fb).className = "fb " + (ok ? "ok" : "no"); $(fb).textContent = ok ? "Đúng. " + why : "Chưa đúng: hãy so sánh các giá trị vừa tính."; });
  ans("q5a", "fbq1", best, `Số trung bình lớn nhất là ${f(best.m)} m.`);
  ans("q5b", "fbq2", st, `Độ lệch chuẩn nhỏ nhất là ${f(st.s)} m: các lần phóng ít phân tán nhất.`);
}
})();
