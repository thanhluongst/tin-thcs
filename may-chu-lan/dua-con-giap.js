/* TRÒ CHƠI "ĐUA 12 CON GIÁP" — cùng luật với "Đua xe kiến thức" của LabL (RaceEngine), chạy trên trình duyệt qua LAN.
   Đường dẫn:  /dua            → trang học sinh (chọn con giáp, phối màu, chạy đua)
               /dua/gv         → màn hình giáo viên (soạn câu hỏi, mở phòng, xuất phát, chiếu cuộc đua)
               /dua/tin?cid=…  → kênh tức thì (EventSource), 10 lần/giây
               /dua/api        → lệnh (POST JSON)
   Luật: giữ phím để chạy (tối đa 120 m/giây), gặp rào câu hỏi thì dừng; đúng → qua rào, nạp thêm thanh tăng tốc;
   sai → bị đẩy lùi 450 m, chạy lại tới rào và nhận câu khác. Con nào về đích trước thì thắng.
   Mọi thứ chỉ nằm trong bộ nhớ (không ghi vào du-lieu/). Máy chủ tự tính vị trí: học sinh chỉ gửi "đang giữ phím". */
"use strict";
module.exports = function(ctx){
const {pinOK, send, body, lanIps, CFG} = ctx;
const R = {MAX: 120, NITRO: 70, ACC: 160, DEC: 260, STOP: 40, BACK: 450};
const GIAP = ["ty", "suu", "dan", "mao", "thin", "ti", "ngo", "mui", "than", "dau", "tuat", "hoi"];
const MAU = /^#[0-9a-f]{6}$/i, PK = ["", "non", "khan", "kinh", "vuong", "no", "hoa"];
const SAMPLE = `Thiết bị nào dùng để nhập dữ liệu vào máy tính?
*Bàn phím
Màn hình
Loa
Máy in

1 byte bằng bao nhiêu bit?
4
*8
16
1024

Phần mềm nào là trình duyệt web?
Microsoft Word
*Google Chrome
Paint
Excel

Trong Scratch, khối lệnh "lặp lại 10 lần" thuộc nhóm nào?
Chuyển động
*Điều khiển
Âm thanh
Cảm biến

Mật khẩu nào an toàn nhất?
123456
matkhau
*Lop7A@2026!xy
ngaysinh

Đơn vị nào lớn nhất?
KB
MB
*GB
Byte`;

let G = mkGame(SAMPLE, 3000, 4, 180);
const SUBS = new Map(); /* cid -> Set(res) */

function parseQ(txt){
  const out = [];
  String(txt || "").replace(/\r/g, "").split(/\n\s*\n/).forEach(b => {
    const ls = b.split("\n").map(s => s.trim()).filter(Boolean);
    if (ls.length < 3) return;
    const opts = ls.slice(1, 7), c = opts.findIndex(o => o.startsWith("*"));
    if (c < 0) return;
    out.push({q: ls[0].slice(0, 300), o: opts.map(o => o.replace(/^\*\s*/, "").slice(0, 120)), c});
  });
  return out;
}
function mkGame(txt, dai, rao, giay){
  const qs = parseQ(txt), L = Math.max(800, Math.min(10000, Number(dai) || 3000)), n = Math.max(0, Math.min(10, Number(rao) | 0));
  const gap = L / (n + 1), obs = [];
  for (let i = 1; i <= n; i++) obs.push(Math.round(gap * i + gap * 0.3 * (Math.random() - 0.5)));
  return {phase: "sanh", qs, txt, L, obs, limit: Math.max(30, Math.min(900, Number(giay) || 180)), t: 0, count: 0, runners: new Map(), first: null, seq: 0};
}
function runner(cid, ten, bot){
  return {cid, ten, bot: !!bot, giap: "", than: "", phu: "", pk: "", ready: false, pos: 0, v: 0, chay: false, nitro: false, gauge: 0.5,
    passed: 0, blocked: false, q: -1, qs: 0, asked: new Set(), fb: null, finished: null, dung: 0, sai: 0, seen: Date.now(), botAt: 0};
}
function pickQ(r){
  const n = G.qs.length;
  if (!n) { r.blocked = false; r.passed++; return; }
  let pool = [...Array(n).keys()].filter(i => !r.asked.has(i));
  if (!pool.length) { r.asked.clear(); pool = [...Array(n).keys()]; }
  r.q = pool[Math.floor(Math.random() * pool.length)]; r.asked.add(r.q); r.qs++;
  if (r.bot) r.botAt = G.t + 2 + Math.random() * 4;
}
function answer(r, qs, opt){
  if (G.phase !== "dua" || !r.blocked || r.q < 0 || qs !== r.qs) return null;
  const ok = G.qs[r.q].c === opt; r.q = -1;
  if (ok) { r.dung++; r.passed++; r.blocked = false; r.gauge = Math.min(1, r.gauge + 0.35); r.fb = {ok: 1, t: G.t}; }
  else {
    r.sai++; r.blocked = false; r.v = 0;
    const prev = r.passed > 0 ? G.obs[r.passed - 1] + 20 : 0;
    r.pos = Math.max(prev, r.pos - R.BACK); r.fb = {ok: 0, t: G.t};
  }
  return ok;
}
const ranking = () => [...G.runners.values()].filter(r => r.ready)
  .sort((a, b) => (a.finished == null) - (b.finished == null) || (a.finished || 0) - (b.finished || 0) || b.pos - a.pos || b.dung - a.dung);

/* ---------- vòng lặp 10 lần/giây ---------- */
let last = Date.now();
setInterval(() => {
  const now = Date.now(), dt = Math.min(0.3, (now - last) / 1000); last = now;
  if (G.phase === "dem") { G.count -= dt; if (G.count <= 0) { G.phase = "dua"; G.t = 0; } }
  else if (G.phase === "dua") {
    G.t += dt;
    for (const r of G.runners.values()) {
      if (!r.ready || r.finished != null) continue;
      if (r.bot) { r.chay = !r.blocked; r.nitro = r.gauge > 0.6 || (r.nitro && r.gauge > 0.05);
        if (r.blocked && r.q >= 0 && G.t >= r.botAt) answer(r, r.qs, Math.random() < 0.7 ? G.qs[r.q].c : (G.qs[r.q].c + 1) % G.qs[r.q].o.length); }
      if (!r.bot && now - r.seen > 2500) r.chay = r.nitro = false;   /* mất kết nối → dừng lại */
      r.gauge = Math.min(1, r.gauge + 0.025 * dt);
      if (r.blocked) { r.v = 0; continue; }
      const boost = r.chay && r.nitro && r.gauge > 0, top = R.MAX + (boost ? R.NITRO : 0);
      if (boost) r.gauge = Math.max(0, r.gauge - 0.3 * dt);
      r.v = r.chay ? Math.min(top, r.v + R.ACC * dt * (boost ? 1.6 : 1)) : Math.max(0, r.v - R.DEC * dt);
      if (r.v > top) r.v = Math.max(top, r.v - R.DEC * dt);
      let next = r.pos + r.v * dt;
      const ob = G.obs[r.passed];
      if (ob != null && next >= ob - R.STOP) { next = ob - R.STOP; r.v = 0; r.blocked = true; pickQ(r); }
      r.pos = Math.min(G.L, next);
      if (r.pos >= G.L) { r.finished = G.t; r.v = 0; if (!G.first) G.first = {id: r.cid.slice(-6), ten: r.ten, g: r.giap, t: Math.round(G.t * 10) / 10}; }
    }
    const act = [...G.runners.values()].filter(r => r.ready);
    if (G.t >= G.limit || (act.length && act.every(r => r.finished != null))) G.phase = "xong";
  }
  broadcast();
}, 100);

function pub(){
  const rk = ranking();
  return {phase: G.phase, t: Math.round(G.t * 10) / 10, left: Math.max(0, Math.round(G.limit - G.t)), count: Math.ceil(G.count), L: G.L, obs: G.obs, nq: G.qs.length,
    first: G.first, seq: G.seq,
    r: [...G.runners.values()].map(r => ({id: r.cid.slice(-6), ten: r.ten, g: r.giap, a: r.than, b: r.phu, k: r.pk, ok: r.ready ? 1 : 0, p: Math.round(r.pos), v: Math.round(r.v),
      n: r.nitro && r.chay && r.gauge > 0 && !r.blocked && r.finished == null && G.phase === "dua" ? 1 : 0, bl: r.blocked ? 1 : 0, ps: r.passed, f: r.finished != null ? Math.round(r.finished * 10) / 10 : null,
      rk: rk.indexOf(r) + 1, d: r.dung, s: r.sai, bot: r.bot ? 1 : 0}))};
}
function broadcast(){
  if (!SUBS.size) return;
  const base = pub(), bs = JSON.stringify(base);
  SUBS.forEach((set, cid) => {
    const r = G.runners.get(cid);
    let msg = bs;
    if (r) {
      const me = {id: cid.slice(-6), g: r.gauge, q: null, fb: r.fb};
      if (r.blocked && r.q >= 0) me.q = {s: r.qs, text: G.qs[r.q].q, o: G.qs[r.q].o};   /* không gửi đáp án */
      msg = bs.slice(0, -1) + ',"me":' + JSON.stringify(me) + "}";
    }
    set.forEach(res => res.write("data: " + msg + "\n\n"));
  });
}

function cleanName(s){ return String(s || "").replace(/[<>]/g, "").trim().slice(0, 24); }
function act(a, p){
  /* ---- giáo viên ---- */
  if (a === "info") { pinOK(p.pin); return {ok: true, ips: lanIps(), port: CFG.port, txt: G.txt, L: G.L, rao: G.obs.length, giay: G.limit}; }
  if (a === "tao") { pinOK(p.pin); const old = G; G = mkGame(p.txt, p.dai, p.rao, p.giay);
    if (!G.qs.length && Number(p.rao) > 0) { G = old; throw new Error("Chưa có câu hỏi hợp lệ (mỗi câu: 1 dòng câu hỏi, các dòng đáp án, đáp án đúng có dấu * ở đầu; các câu cách nhau 1 dòng trống)"); }
    G.seq = old.seq + 1;
    /* giữ học sinh đã vào phòng (và con giáp đã chọn) */
    old.runners.forEach(r => { if (!r.bot || p.giuBot) { const n = runner(r.cid, r.ten, r.bot); Object.assign(n, {giap: r.giap, than: r.than, phu: r.phu, pk: r.pk, ready: r.ready, seen: r.seen}); G.runners.set(r.cid, n); } });
    return {ok: true, nq: G.qs.length}; }
  if (a === "batdau") { pinOK(p.pin); if (G.phase !== "sanh") throw new Error("Cuộc đua đã bắt đầu");
    if (![...G.runners.values()].some(r => r.ready)) throw new Error("Chưa có con giáp nào sẵn sàng");
    G.phase = "dem"; G.count = 3.99; return {ok: true}; }
  if (a === "dung") { pinOK(p.pin); if (G.phase === "dua" || G.phase === "dem") G.phase = "xong"; return {ok: true}; }
  if (a === "bot") { pinOK(p.pin); if (G.phase !== "sanh") throw new Error("Chỉ thêm khi đang ở phòng chờ");
    const ten = ["Bạn Gió", "Bạn Mây", "Bạn Nắng", "Bạn Mưa", "Bạn Sấm", "Bạn Sương", "Bạn Trăng", "Bạn Sao"], col = ["#e53935", "#1e88e5", "#43a047", "#fb8c00", "#8e24aa", "#00acc1", "#f4c430", "#6d4c41"];
    for (let i = 0; i < Math.min(8, Number(p.n) || 3); i++) { const k = [...G.runners.values()].filter(r => r.bot).length, cid = "bot-" + Math.random().toString(36).slice(2, 10);
      const r = runner(cid, ten[k % ten.length] + (k >= ten.length ? " " + (k + 1) : ""), true);
      Object.assign(r, {giap: GIAP[Math.floor(Math.random() * 12)], than: col[k % col.length], phu: "#fff3d6", pk: PK[k % PK.length], ready: true}); G.runners.set(cid, r); }
    return {ok: true}; }
  if (a === "xoa") { pinOK(p.pin); for (const [k, r] of G.runners) if (r.cid.slice(-6) === String(p.id)) G.runners.delete(k); return {ok: true}; }
  /* ---- học sinh ---- */
  const cid = String(p.cid || "");
  if (!/^[a-z0-9-]{8,40}$/i.test(cid)) throw new Error("Mã máy không hợp lệ");
  let r = G.runners.get(cid);
  if (a === "vao") { const ten = cleanName(p.ten); if (!ten) throw new Error("Em hãy nhập tên");
    if (!r) { if (G.phase !== "sanh") throw new Error("Cuộc đua đang chạy, em chờ lượt sau nhé"); r = runner(cid, ten); G.runners.set(cid, r); }
    r.ten = ten; r.seen = Date.now(); return {ok: true}; }
  if (!r) throw new Error("Em chưa vào phòng (hoặc thầy cô vừa mở cuộc đua mới) — hãy vào lại");
  r.seen = Date.now();
  if (a === "chon") { if (G.phase !== "sanh" && !r.ready) throw new Error("Cuộc đua đã bắt đầu");
    if (!GIAP.includes(p.g) || !MAU.test(p.a) || !MAU.test(p.b) || !PK.includes(p.k || "")) throw new Error("Lựa chọn không hợp lệ");
    if (G.phase === "sanh") Object.assign(r, {giap: p.g, than: p.a, phu: p.b, pk: p.k || "", ready: true});
    return {ok: true}; }
  if (a === "phim") { r.chay = !!p.chay; r.nitro = !!p.nitro; return {ok: true}; }
  if (a === "tl") { const ok = answer(r, Number(p.s), Number(p.o)); return {ok: true, dung: ok}; }
  if (a === "ra") { if (G.phase === "sanh") G.runners.delete(cid); return {ok: true}; }
  throw new Error("Lệnh không hợp lệ");
}

/* trả về true nếu đã xử lý */
return async function(req, res, u){
  const pn = u.pathname.replace(/\/+$/, "");
  if (pn === "/dua") { res.writeHead(302, {Location: "/may-chu-lan/dua-con-giap/" + u.search}); res.end(); return true; }
  if (pn === "/dua/gv") { res.writeHead(302, {Location: "/may-chu-lan/dua-con-giap/gv.html"}); res.end(); return true; }
  if (pn === "/dua/api" && req.method === "POST") {
    let out; try { const p = JSON.parse((await body(req)) || "{}") || {}; out = act(String(p.action || ""), p); } catch(e) { out = {ok: false, error: e.message}; }
    send(res, 200, JSON.stringify(out)); return true;
  }
  if (pn === "/dua/tin") {
    const cid = String(u.searchParams.get("cid") || "gv-" + Math.random().toString(36).slice(2));
    res.writeHead(200, {"Content-Type": "text/event-stream", "Cache-Control": "no-store", "Connection": "keep-alive"});
    res.write("retry: 1500\n\n");
    if (!SUBS.has(cid)) SUBS.set(cid, new Set()); SUBS.get(cid).add(res);
    req.on("close", () => { const s = SUBS.get(cid); if (s) { s.delete(res); if (!s.size) SUBS.delete(cid); } });
    return true;
  }
  return false;
};
};
