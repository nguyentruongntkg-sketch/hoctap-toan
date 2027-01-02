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
function showCtl() { $("vP").textContent = f(+sP.value, 1) + " bar"; $("vW").textContent = sW.value + " ml"; $("vA").textContent = sA.value + "°"; }
[sP, sW, sA].forEach((s) => s.addEventListener("input", () => { showCtl(); drawArrows(flight(+sP.value, +sW.value, +sA.value), true); }));
showCtl();

/* ---------- cảnh 3D ---------- */
const view = $("view");
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
view.prepend(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9fd4f7);
scene.fog = new THREE.Fog(0x9fd4f7, 90, 200);
const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
scene.add(new THREE.HemisphereLight(0xffffff, 0x5c8a3a, 0.75));
const sun = new THREE.DirectionalLight(0xfff3d6, 0.9);
sun.position.set(-20, 40, 30); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -40, right: 80, top: 40, bottom: -40, near: 1, far: 150 });
scene.add(sun);
// mặt sân
const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 160), new THREE.MeshLambertMaterial({ color: 0x7fb45a }));
ground.rotation.x = -Math.PI / 2; ground.position.set(40, 0, 0); ground.receiveShadow = true; scene.add(ground);
const lane = new THREE.Mesh(new THREE.PlaneGeometry(64, 8), new THREE.MeshLambertMaterial({ color: 0x8cc163 }));
lane.rotation.x = -Math.PI / 2; lane.position.set(30, 0.005, 0); lane.receiveShadow = true; scene.add(lane);
const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
for (let x = 0; x <= 60; x += 5) {
  const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, 0.02, -4), new THREE.Vector3(x, 0.02, 4)]);
  scene.add(new THREE.Line(g, lineMat));
}
{ const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.02, 0), new THREE.Vector3(62, 0.02, 0)]); scene.add(new THREE.Line(g, new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: 0.6, gapSize: 0.4 }))); }
// cây trang trí
function tree(x, z, s) {
  const t = new THREE.Group();
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.25 * s, 0.35 * s, 2 * s, 8), new THREE.MeshLambertMaterial({ color: 0x7a5230 }));
  tr.position.y = s; t.add(tr);
  const cr = new THREE.Mesh(new THREE.SphereGeometry(1.6 * s, 12, 10), new THREE.MeshLambertMaterial({ color: 0x3f8f3a }));
  cr.position.y = 2.8 * s; cr.castShadow = true; t.add(cr);
  t.position.set(x, 0, z); scene.add(t);
}
[[-8, -14, 1.3], [12, -22, 1.6], [34, -20, 1.4], [58, -16, 1.5], [70, 10, 1.7], [-10, 14, 1.2], [46, 24, 1.5]].forEach((a) => tree(...a));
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
  const k = 4, body = new THREE.MeshPhongMaterial({ color: 0xcfe9f7, transparent: true, opacity: 0.85, shininess: 90 });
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
for (let x = 0; x <= 60; x += 10) label(x + " m", new THREE.Vector3(x, 0, 4.6), "m").fixed = true;
let dyn = [];
function dynLabel(t, p, c) { const o = label(t, p, c); dyn.push(o); return o; }
function clearDyn() { dyn.forEach((o) => { o.e.remove(); LB.splice(LB.indexOf(o), 1); }); dyn = []; }

/* ---------- camera ---------- */
const camS = { tx: 18, ty: 5, tz: 0, r: 46, th: 0, ph: 8 * deg };
let camMode = "side";
function setCam(m) {
  camMode = m;
  document.querySelectorAll("[data-cam]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cam === m));
  const R = L ? Math.max(L.R, 12) : 30, H = L ? Math.max(L.hA, 4) : 8;
  if (m === "side") Object.assign(camS, { tx: R / 2, ty: H / 2, tz: 0, r: Math.max(R, H * 2.2) * 1.15 + 6, th: 0, ph: 4 * deg });
  if (m === "3d") Object.assign(camS, { tx: R / 2, ty: H / 3, tz: 0, r: Math.max(R, H * 2) * 1.2 + 8, th: -38 * deg, ph: 24 * deg });
}
document.querySelectorAll("[data-cam]").forEach((b) => b.addEventListener("click", () => setCam(b.dataset.cam)));
function applyCam() {
  let tx = camS.tx, ty = camS.ty, tz = camS.tz;
  if (camMode === "follow" && flying) { tx = rocket.position.x; ty = Math.max(rocket.position.y, 2); }
  const r = camMode === "follow" && flying ? 14 : camS.r;
  const th = camMode === "follow" && flying ? -25 * deg : camS.th, ph = camMode === "follow" && flying ? 12 * deg : camS.ph;
  cam.position.set(tx + r * Math.sin(th) * Math.cos(ph), ty + r * Math.sin(ph), tz + r * Math.cos(th) * Math.cos(ph));
  cam.lookAt(tx, ty, tz);
}
{ // kéo xoay, chụm phóng to
  const pts = new Map(); let d0 = 0;
  view.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); view.setPointerCapture(e.pointerId); if (camMode === "follow") setCam("3d"); });
  view.addEventListener("pointermove", (e) => {
    if (!pts.has(e.pointerId)) return;
    const p = pts.get(e.pointerId), dx = e.clientX - p.x, dy = e.clientY - p.y; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) { camS.th -= dx * 0.006; camS.ph = Math.min(80 * deg, Math.max(1 * deg, camS.ph + dy * 0.005)); markCustom(); }
    else if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (d0) camS.r = Math.min(160, Math.max(6, camS.r * d0 / d)); d0 = d; markCustom(); }
  });
  const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) d0 = 0; };
  view.addEventListener("pointerup", up); view.addEventListener("pointercancel", up);
  view.addEventListener("wheel", (e) => { e.preventDefault(); camS.r = Math.min(160, Math.max(6, camS.r * (1 + Math.sign(e.deltaY) * 0.1))); markCustom(); }, { passive: false });
}
function markCustom() { document.querySelectorAll("[data-cam]").forEach((b) => b.setAttribute("aria-pressed", "false")); camMode = "free"; }
function resize() { const w = view.clientWidth, h = view.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
new ResizeObserver(resize).observe(view); resize(); setCam("side");

/* ---------- phóng ---------- */
let flying = false, t0 = 0, speed = 1, trailPts = [];
$("slow").addEventListener("click", () => { speed = speed === 1 ? 0.5 : 1; $("slow").setAttribute("aria-pressed", speed !== 1); });
$("clr").addEventListener("click", () => { clearTrails(); clearDyn(); apex.visible = flag.visible = false; if (apexLine) scene.remove(apexLine); placeRocketOnPad(+sA.value); });
function clearTrails() { [trail, pred, hiSeg].forEach((o) => o && scene.remove(o)); trail = pred = hiSeg = null; }
function lineOf(points, mat) { const g = new THREE.BufferGeometry().setFromPoints(points); const l = new THREE.Line(g, mat); if (mat.isLineDashedMaterial) l.computeLineDistances(); scene.add(l); return l; }
function pathPts(F, t1 = 0, t2 = F.T, n = 80) { const a = []; for (let i = 0; i <= n; i++) { const t = t1 + (t2 - t1) * i / n; a.push(new THREE.Vector3(F.vx * t, hAt(F, t), 0)); } return a; }
$("fire").addEventListener("click", () => {
  if (flying) return;
  L = flight(+sP.value, +sW.value, +sA.value);
  seed = Math.round(L.p * 1000 + L.w * 7 + L.al * 131);
  LOG.push(L);
  clearTrails(); clearDyn(); apex.visible = flag.visible = false; if (apexLine) scene.remove(apexLine);
  rocket.userData.water.scale.y = Math.max(0.05, L.w / 500);
  drawArrows(L, true);
  trailPts = []; trail = lineOf([new THREE.Vector3(0, H0, 0), new THREE.Vector3(0, H0, 0)], trailMat);
  flying = true; t0 = performance.now();
  if (camMode !== "follow") setCam(camMode === "3d" ? "3d" : "side");
});
function land() {
  flying = false;
  pred = lineOf(pathPts(L), new THREE.LineDashedMaterial({ color: 0x9b2448, dashSize: 0.5, gapSize: 0.35 }));
  apex.position.set(L.xA, L.hA, 0); apex.visible = true;
  apexLine = lineOf([new THREE.Vector3(L.xA, 0, 0), new THREE.Vector3(L.xA, L.hA, 0)], new THREE.LineDashedMaterial({ color: 0x4f0f26, dashSize: 0.3, gapSize: 0.25 }));
  flag.position.set(L.R, 0, 0); flag.visible = true;
  dynLabel(`Đỉnh: ${f(L.hA)} m tại t = ${f(L.tA)} s`, new THREE.Vector3(L.xA, L.hA + 0.9, 0), "g");
  dynLabel(`Chạm đất: ${f(L.R, 1)} m`, new THREE.Vector3(L.R, 2.1, 0));
  $("rV").textContent = f(L.v0) + " m/s"; $("rT").textContent = f(L.T) + " s"; $("rH").textContent = f(L.hA) + " m"; $("rR").textContent = f(L.R, 1) + " m";
  hud(L.T, L.R, 0);
  renderStation(cur);
}
function hud(t, x, h) { $("hud").innerHTML = `<span>t = ${f(t)} s</span><span>x = ${f(x, 1)} m</span><span>h = ${f(Math.max(h, 0))} m</span>${L ? `<span>α = ${L.al}°</span>` : ""}`; }

/* ---------- vòng vẽ ---------- */
const v3 = new THREE.Vector3();
function loop(now) {
  if (flying) {
    let t = (now - t0) / 1000 * speed;
    if (t >= L.T) { t = L.T; }
    const x = L.vx * t, h = hAt(L, t);
    rocket.position.set(x, Math.max(h, 0) + 0.2, 0);
    const vy = L.vy - G * t; rocket.rotation.z = Math.atan2(vy, L.vx) - Math.PI / 2;
    trailPts.push(new THREE.Vector3(x, Math.max(h, 0), 0));
    trail.geometry.dispose(); trail.geometry = new THREE.BufferGeometry().setFromPoints(trailPts);
    hud(t, x, h);
    if (t >= L.T) land();
  }
  applyCam();
  renderer.render(scene, cam);
  const w = view.clientWidth, hh = view.clientHeight;
  for (const o of LB) {
    v3.copy(o.pos).project(cam);
    const vis = v3.z < 1 && Math.abs(v3.x) < 1.1 && Math.abs(v3.y) < 1.1;
    o.e.style.display = vis ? "" : "none";
    if (vis) { o.e.style.left = ((v3.x + 1) / 2 * w) + "px"; o.e.style.top = ((1 - v3.y) / 2 * hh) + "px"; }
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
  for (let k = 0; k <= 5; k++) { $("t" + k).hidden = k !== i; if (k && k !== i) $("t" + k).innerHTML = ""; }
  renderStation(i);
  try { history.replaceState(null, "", i ? "#tram-" + i : location.pathname + location.search); } catch (e) {}
}
const NEED = `<div class="need">Thầy/cô và các em hãy chọn áp suất, lượng nước, góc phóng rồi bấm 🚀 Phóng ở phía trên. Số liệu của trạm lấy từ lần phóng vừa thực hiện.</div>`;
function scene3dFor(i) {
  hPlane.visible = i === 3 && !!L; if (hiSeg) { scene.remove(hiSeg); hiSeg = null; }
  obsA.visible = obsB.visible = i === 4 && !!L; sight.forEach((s) => scene.remove(s)); sight = [];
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
  if (!L) { el.innerHTML = STN[i].head + NEED; return; }
  el.innerHTML = STN[i].head + STN[i].body();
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
  body() {
    const M = measures(L), P = pick3(M);
    if (!P) return `<div class="need">Lần phóng quá ngắn để đo. Hãy tăng áp suất hoặc chỉnh lượng nước rồi phóng lại.</div>`;
    const [a, b, c] = solve3(P); L._fit = [a, b, c]; L._P = P; L._M = M;
    const tv = -b / (2 * a), hv = c - b * b / (4 * a), D = b * b - 4 * a * c, tg = (-b - Math.sqrt(D)) / (2 * a);
    L._v = [tv, hv, tg];
    const rows = M.map((p) => `<tr class="${P.some((q) => q[0] === p[0]) ? "pick" : ""}"><td>${f(p[0], 1)}</td><td>${f(p[1], 1)}</td></tr>`).join("");
    return `<div class="two"><div>
      <div class="task"><p>Nhóm quay video lần phóng, cứ 0,5 giây đọc độ cao một lần (làm tròn 0,1 m). Chọn ba hàng tô vàng để lập hàm ${T("h(t) = at^2 + bt + c")}.</p>
      <div class="scroll"><table class="data"><thead><tr><th>t (s)</th><th>h (m)</th></tr></thead><tbody>${rows}</tbody></table></div></div>
      <div class="task"><p><b>a)</b> Thay ba điểm ${P.map((p) => T(`(${Tx(p[0], 1)};\\ ${Tx(p[1], 1)})`)).join(", ")} vào ${T("h(t)")}, giải hệ ba ẩn tìm ${T("a, b, c")} (làm tròn đến hàng phần trăm).</p>
      <div class="q"><label>${T("a =")}<input id="i2a" inputmode="decimal"></label><label>${T("b =")}<input id="i2b" inputmode="decimal"></label><label>${T("c =")}<input id="i2c" inputmode="decimal"></label><button class="ck" data-ck="a">Kiểm tra</button></div><p class="fb" id="fba"></p>
      <details class="sol"><summary>Gợi ý và lời giải</summary><div>Hệ phương trình: ${T(`\\begin{cases} ${P.map((p) => `${Tx(p[0] * p[0], 2)}a + ${Tx(p[0], 1)}b + c = ${Tx(p[1], 1)}`).join("\\\\ ")} \\end{cases}`, true)}Từ phương trình đầu (t = 0): ${T(`c = ${Tx(c)}`)}. Thay vào hai phương trình còn lại rồi giải hệ hai ẩn: ${T(`a \\approx ${Tx(a)},\\ b \\approx ${Tx(b)}`)}.<br>Bấm máy: MENU → Phương trình/Hệ → 3 ẩn, nhập từng hàng hệ số.<br><b>Nhận xét:</b> ${T(`a \\approx ${Tx(a)}`)} gần với ${T("-\\dfrac{g}{2} = -4{,}9")}: hệ số của ${T("t^2")} do trọng lực quyết định, không phụ thuộc cách phóng.</div></details></div>
    </div><div>
      <div id="g2">${graph(L, { pts: M.map((p) => [p[0], p[1], P.some((q) => q[0] === p[0])]) })}</div>
      <div class="task"><p><b>b)</b> Tìm thời điểm tên lửa đạt độ cao lớn nhất và độ cao lớn nhất (dùng hàm vừa lập, làm tròn hàng phần trăm).</p>
      <div class="q"><label>${T("t_0 =")}<input id="i2d" inputmode="decimal"></label><span>s</span><label>${T("h_{\\max} =")}<input id="i2e" inputmode="decimal"></label><span>m</span><button class="ck" data-ck="b">Kiểm tra</button></div><p class="fb" id="fbb"></p>
      <details class="sol"><summary>Lời giải</summary><div>Vì ${T("a < 0")}, hàm đạt giá trị lớn nhất tại đỉnh: ${T(`t_0 = -\\dfrac{b}{2a} \\approx ${Tx(tv)}`)} (s); ${T(`h_{\\max} = h(t_0) = -\\dfrac{\\Delta}{4a} \\approx ${Tx(hv)}`)} (m). Mô phỏng cho ${T(`${Tx(L.hA)}`)} m tại ${T(`${Tx(L.tA)}`)} s; sai khác nhỏ do làm tròn số đo.</div></details></div>
      <div class="task"><p><b>c)</b> Tên lửa chạm đất sau bao nhiêu giây kể từ lúc phóng? (nghiệm dương của ${T("h(t) = 0")}, làm tròn hàng phần trăm)</p>
      <div class="q"><label>${T("t =")}<input id="i2f" inputmode="decimal"></label><span>s</span><button class="ck" data-ck="c">Kiểm tra</button></div><p class="fb" id="fbc"></p>
      <details class="sol"><summary>Lời giải</summary><div>${T(`${Tx(a)}t^2 + ${Tx(b)}t + ${Tx(c)} = 0`)} có ${T(`\\Delta = b^2 - 4ac \\approx ${Tx(D)} > 0`)}; nghiệm dương ${T(`t = \\dfrac{-b - \\sqrt{\\Delta}}{2a} \\approx ${Tx(tg)}`)} (s). Nghiệm còn lại âm, loại vì ${T("t \\ge 0")}.</div></details></div>
    </div></div>`;
  },
  after(el) {
    if (!L._fit) return; const [a, b, c] = L._fit, [tv, hv, tg] = L._v;
    const show = (v) => { $("g2").innerHTML = graph(L, { pts: L._M.map((p) => [p[0], p[1], L._P.some((q) => q[0] === p[0])]), fit: L._fit, vertex: v }); };
    bindChecks(el, { a: () => { if (check("a", [["i2a", a, 0.03, "a"], ["i2b", b, 0.03, "b"], ["i2c", c, 0.03, "c"]])) show(false); },
      b: () => { if (check("b", [["i2d", tv, 0.03, "t₀"], ["i2e", hv, 0.05, "h max"]])) show(true); },
      c: () => check("c", [["i2f", tg, 0.03, "thời điểm chạm đất"]]) });
  } },
/* ---------- Trạm 3: Dấu tam thức ---------- */
{ head: `<h2>Trạm 3 · Khi nào tên lửa bay cao hơn mức cho trước?</h2><div class="yc"><b>Bài 17 – Dấu của tam thức bậc hai.</b> Xét dấu tam thức bậc hai; giải bất phương trình bậc hai một ẩn và vận dụng vào bài toán thực tế.</div>`,
  body() {
    if (!L._fit) STN[2].body();
    if (!L._fit) return `<div class="need">Lần phóng quá ngắn. Hãy phóng lại với áp suất lớn hơn.</div>`;
    const [a, b, c] = L._fit, hv = c - b * b / (4 * a);
    L._H = L._H && L._H < hv ? L._H : Math.max(1, Math.floor(hv * 0.6 * 2) / 2);
    return `<div class="two"><div>
      <div class="task"><p>Dùng hàm độ cao ở Trạm 2: ${T(`h(t) = ${Tx(a)}t^2 + ${Tx(b)}t + ${Tx(c)}`)}. Camera trên sân chỉ chụp được tên lửa khi nó bay cao hơn mức ${T("H")} (mặt phẳng hồng trên cảnh 3D).</p>
      <div class="sl"><label for="sH">Mức độ cao H <b id="vH">${f(L._H, 1)} m</b></label><input type="range" id="sH" min="0.5" max="${Math.max(1, Math.floor(hv * 2) / 2 - 0.5)}" step="0.5" value="${L._H}"></div>
      <p>Giải bất phương trình ${T("h(t) > H")} để tìm khoảng thời gian đó (làm tròn hàng phần trăm).</p>
      <div class="q"><label>${T("t_1 =")}<input id="i3a" inputmode="decimal"></label><label>${T("t_2 =")}<input id="i3b" inputmode="decimal"></label><span>s</span><button class="ck" data-ck="a">Kiểm tra</button></div><p class="fb" id="fba"></p>
      <details class="sol"><summary>Gợi ý và lời giải</summary><div id="sol3"></div></details></div>
      <div class="task"><p><b>Câu hỏi thêm.</b> Nếu chọn ${T("H")} lớn hơn độ cao lớn nhất thì bất phương trình có nghiệm không? Vì sao? (kéo thanh H và quan sát)</p></div>
    </div><div><div id="g3"></div>
      <div class="task"><p><b>Ghi nhớ.</b> Với ${T("f(t) = at^2 + bt + c - H")}, ${T("a < 0")}, ${T("\\Delta > 0")} và hai nghiệm ${T("t_1 < t_2")}: ${T("f(t) > 0 \\iff t_1 < t < t_2")} ("trong trái, ngoài cùng"). Thời gian bay cao hơn ${T("H")} là ${T("t_2 - t_1")}.</p></div></div></div>`;
  },
  after(el) {
    if (!L._fit) return; const [a, b, c] = L._fit;
    const upd = () => {
      const H = L._H, D = b * b - 4 * a * (c - H), t1 = (-b + Math.sqrt(D)) / (2 * a), t2 = (-b - Math.sqrt(D)) / (2 * a);
      L._I = [Math.min(t1, t2), Math.max(t1, t2)];
      $("vH").textContent = f(H, 1) + " m";
      $("g3").innerHTML = graph(L, { band: [a, b, c, H], fit: [a, b, c] });
      $("sol3").innerHTML = `${T(`h(t) > ${Tx(H, 1)} \\iff ${Tx(a)}t^2 + ${Tx(b)}t + ${Tx(c - H)} > 0`)}. Tam thức có ${T(`a < 0`)}, ${T(`\\Delta \\approx ${Tx(D)} > 0`)}, hai nghiệm ${T(`t_1 \\approx ${Tx(L._I[0])},\\ t_2 \\approx ${Tx(L._I[1])}`)}. Tam thức dương trong khoảng hai nghiệm nên ${T(`${Tx(L._I[0])} < t < ${Tx(L._I[1])}`)}: tên lửa bay cao hơn ${Tx(H, 1)} m trong khoảng ${Tx(L._I[1] - L._I[0])} giây.`;
      hPlane.position.set(30, H, 0); hPlane.visible = true;
      if (hiSeg) scene.remove(hiSeg);
      const tt1 = Math.max(0, L._I[0]), tt2 = Math.min(L.T, L._I[1]);
      hiSeg = lineOf(pathPts(L, tt1, tt2, 40).map((p) => p.setY(p.y + 0.05)), new THREE.LineBasicMaterial({ color: 0xd6402e }));
      $("fba").textContent = "";
    };
    $("sH").addEventListener("input", (e) => { L._H = +e.target.value; upd(); });
    upd();
    bindChecks(el, { a: () => check("a", [["i3a", L._I[0], 0.03, "t₁"], ["i3b", L._I[1], 0.03, "t₂"]]) });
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
  } }];
{ const m = /#tram-(\d)/.exec(location.hash); if (m) setTimeout(() => go(+m[1]), 0); }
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
