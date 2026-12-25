/* DẪN DẮT LỚP + BÁO CÁO KẾT QUẢ (dùng chung, bật bằng cách nạp tệp này sau hs.js / gv.js).
   - Trang giáo viên: bảng "🧭 Dẫn dắt lớp" – bật "Theo thầy cô" rồi bấm ▶ Mở tiếp: học sinh chỉ thấy các hoạt động đã mở.
     Lưu bằng khoá "mo.<n>" trong phần chốt (cùng đường với chốt đáp án: Apps Script + kênh tức thì). Không có khoá = học sinh xem tự do.
   - Trang học sinh: nhận khoá, ẩn hoạt động chưa mở, báo "Chờ thầy cô mở hoạt động tiếp theo", cuộn tới hoạt động mới mở.
   - Trang giáo viên: nút "📊 Báo cáo kết quả": thống kê theo câu, theo nhóm, mức hoàn thành; in / lưu PDF, tải Excel (CSV). */
(function(){
"use strict";
const LES = window.LESSON; if (!LES) return;
const ACTS = LES.STAGES.flatMap(st => st.acts.map(a => ({st, a, t: st.code + " · " + (a.ghi ? "Ghi bài: " + st.title : a.title)})));
const N = ACTS.length;
const esc = LES.esc;
/* ✅ Chốt theo hoạt động + 📝 nhận xét tự động cả lớp (chung/chot-hd.js), nạp kèm cho cả trang HS và GV */
if (!window.ChotHD) { const sc = document.createElement("script"), me = [...document.scripts].find(x => /chung\/dan-dat\.js/.test(x.src));
  sc.src = me ? me.src.replace(/dan-dat\.js.*$/, "chot-hd.js?v=1") : "../chung/chot-hd.js?v=1"; document.head.appendChild(sc); }
/* 📒 Tổng kết bài khi thầy cô chốt bài (chung/tong-ket.js), chỉ trang học sinh */
if (!window.GV && !window.TongKet) { const sc = document.createElement("script"), me = [...document.scripts].find(x => /chung\/dan-dat\.js/.test(x.src));
  sc.src = me ? me.src.replace(/dan-dat\.js.*$/, "tong-ket.js?v=1") : "../chung/tong-ket.js?v=1"; document.head.appendChild(sc); }
const moOf = rev => { let m = 0; Object.keys(rev || {}).forEach(k => { const x = /^mo\.(\d+)$/.exec(k); if (x && rev[k]) m = Math.max(m, +x[1]); }); return m; };
const css = document.createElement("style");
css.textContent = `
.dd-wait{margin:18px 0;padding:18px;border:3px dashed var(--accent,#0c665e);border-radius:16px;text-align:center;font-weight:700;font-size:18px;color:var(--accent,#0c665e);background:#f0fdfa}
.dd-wait span{display:inline-block;animation:ddp 1.4s infinite}@keyframes ddp{50%{transform:scale(1.25)}}
.dd-new{animation:ddn 2.4s ease}@keyframes ddn{0%{box-shadow:0 0 0 6px #fbbf24}100%{box-shadow:0 0 0 0 transparent}}
.toc a.dd-off{opacity:.35;pointer-events:none}
.dd-pan{position:relative;margin:10px auto;max-width:900px;z-index:320;background:#fff;border:2px solid var(--accent,#0c665e);border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.18);padding:10px 12px;width:calc(100% - 24px);font-size:14px}
.dd-pan h4{margin:0 0 6px;display:flex;justify-content:space-between;align-items:center;font-size:15px}
.dd-pan .row{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px}
.dd-pan select{max-width:100%;font:inherit;padding:4px}
.dd-pan .cur{font-weight:700;color:var(--accent,#0c665e)}
.dd-pan.min .body{display:none}
#ghi-mo-dau,#ghi-luyen-tap,#ghi-van-dung,li:has(> a[href="#ghi-mo-dau"]),li:has(> a[href="#ghi-luyen-tap"]),li:has(> a[href="#ghi-van-dung"]),a[href="#ghi-mo-dau"],a[href="#ghi-luyen-tap"],a[href="#ghi-van-dung"]{display:none!important}
.dd-bar{height:6px;background:#e5e7eb;border-radius:9px;overflow:hidden;margin-top:6px}.dd-bar i{display:block;height:100%;background:var(--accent,#0c665e);transition:width .3s}
.dd-rep{position:fixed;inset:0;z-index:400;background:rgba(15,23,42,.55);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:20px}
.dd-rep .pg{background:#fff;border-radius:14px;max-width:1000px;width:100%;padding:20px 24px;color:#111}
.dd-rep h2{margin:0 0 4px}.dd-rep table{border-collapse:collapse;width:100%;margin:8px 0 16px;font-size:14px}
.dd-rep th,.dd-rep td{border:1px solid #cbd5e1;padding:4px 6px;text-align:left}.dd-rep td.n{text-align:center}
.dd-rep .lv1{background:#dcfce7}.dd-rep .lv2{background:#fef9c3}.dd-rep .lv3{background:#fee2e2}
.dd-rep .bar{display:inline-block;height:10px;background:#0d9488;border-radius:4px;vertical-align:middle}
.dd-rep .tools{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.dd-rep .kpi{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0}.dd-rep .kpi div{flex:1;min-width:140px;border:1px solid #cbd5e1;border-radius:10px;padding:8px;text-align:center}.dd-rep .kpi b{display:block;font-size:24px;color:#0d9488}
@media print{body>*:not(.dd-rep){display:none!important}.dd-rep{position:static;background:none;padding:0}.dd-rep .tools{display:none}.dd-rep .pg{max-width:none;padding:0}}`;
document.head.appendChild(css);

/* ================= HỌC SINH ================= */
if (!window.GV) {
  /* trang học sinh: chỉ Vào / Rời buổi học; không có Trình chiếu hoạt động, Làm lại từ đầu */
  { const st = document.createElement("style"); st.textContent = "#chieu-hd,#reset,#reset-confirm{display:none!important}"; document.head.appendChild(st); }
  if (/[?&]xem=gv/.test(location.search)) return;   /* khung trình chiếu trên máy thầy cô: luôn thấy cả bài */
  /* Hoạt động chính có id (hd-…, ghi-…); khối phụ không id (video, hình khởi động, gắn nhãn…) đi kèm hoạt động chính ngay sau nó */
  const all = [...document.querySelectorAll("main section.part:not(#theo-doi) .act")];
  const main = all.filter(a => a.id), useId = main.length === N;
  const acts = useId ? main : all;
  const grp = []; if (useId) { let k = 0; all.forEach(a => { if (a.id) k = acts.indexOf(a); else { const nx = all.slice(all.indexOf(a)).find(x => x.id); k = nx ? acts.indexOf(nx) : acts.length - 1; } grp.push([a, k]); }); } else all.forEach((a, i) => grp.push([a, i]));
  if (acts.length !== N) console.warn("dan-dat: số hoạt động trên trang (" + acts.length + ") khác STAGES (" + N + ")");
  let last = -1, wait = null;
  let FOCUS = 0;   /* thầy cô đang chiếu hoạt động thứ FOCUS: học sinh chỉ thấy đúng hoạt động đó */
  function apply(lim){
    grp.forEach(([a, i]) => { a.hidden = lim > 0 && (FOCUS ? i !== Math.min(FOCUS, lim) - 1 : i >= lim); });
    document.querySelectorAll("main section.part:not(#theo-doi)").forEach(s => {
      const as = [...s.querySelectorAll(".act")]; s.hidden = lim > 0 && as.length && as.every(a => a.hidden);
      const t = document.querySelector('.toc a[data-stage="' + s.id + '"]'); if (t) t.classList.toggle("dd-off", s.hidden); });
    if (wait) { wait.remove(); wait = null; }
    if (lim > 0 && (FOCUS || lim < acts.length)) {
      wait = document.createElement("div"); wait.className = "dd-wait";
      wait.innerHTML = FOCUS ? '<span>👀</span> Cả lớp đang làm hoạt động này cùng thầy cô. Làm xong, em chờ thầy cô chuyển hoạt động tiếp theo nhé!'
        : '<span>⏳</span> Em làm xong các hoạt động trên rồi chờ thầy cô mở hoạt động tiếp theo nhé!';
      acts[(FOCUS ? Math.min(FOCUS, lim) : lim) - 1].after(wait);
    }
    if (lim > last && last >= 0 && lim > 0) { const a = acts[lim - 1]; a.classList.remove("dd-new"); void a.offsetWidth; a.classList.add("dd-new");
      setTimeout(() => a.scrollIntoView({behavior: "smooth", block: "start"}), 150); if (window.FX) FX.play("ding"); }
    last = lim;
  }
  let lastX = 0;
  document.addEventListener("hs-rev", e => { const d = e.detail || {};
    let x = 0; Object.keys(d.rev || {}).forEach(k => { const m = /^xem\.(\d+)$/.exec(k); if (m && d.rev[k]) x = +m[1]; });
    const lim = d.online ? Math.min(moOf(d.rev), acts.length) : 0;
    FOCUS = lim > 0 ? Math.min(x, acts.length) : 0;
    apply(lim);
    /* chuyển sang hoạt động mới: đưa lên đầu màn hình */
    if (FOCUS && FOCUS !== lastX) { lastX = FOCUS; const t = acts[FOCUS - 1]; if (t) setTimeout(() => t.scrollIntoView({block: "start"}), 200); } });
  return;
}

/* ================= GIÁO VIÊN ================= */
const GV = window.GV;
/* ⚡ Chấm nhanh + 📂 Học tiếp buổi trước (chung/cham-nhanh.js), nạp kèm để không phải sửa từng trang */
if (!window.ChamNhanh) { const sc = document.createElement("script"), me = [...document.scripts].find(x => /chung\/dan-dat\.js/.test(x.src));
  sc.src = me ? me.src.replace(/dan-dat\.js.*$/, "cham-nhanh.js?v=7") : "../chung/cham-nhanh.js?v=2"; document.head.appendChild(sc); }
/* Gợi ý trước khi đăng nhập: các công cụ chỉ hiện sau khi nhập mã giáo viên và mở buổi học */
(function(){ const dn = document.getElementById("dang-nhap"), app = document.getElementById("app"); if (!dn || !app || !app.hidden) return;
  const h = document.createElement("div");
  h.style.cssText = "margin:0 0 12px;padding:10px 14px;border-radius:12px;background:#fff7e0;border:1px solid #f59e0b;font-size:15px;line-height:1.5";
  h.innerHTML = "🔑 Nhập <b>mã giáo viên</b> và <b>mã buổi học</b> rồi nhấn <b>Enter</b> (hoặc <b>Mở buổi học</b>) để hiện: <b>mã QR + link gửi nhóm lớp</b>, <b>tiến trình dạy học</b>, <b>trình chiếu</b>, <b>🧭 Dẫn dắt lớp</b> (học sinh thấy đến đâu do thầy cô mở), <b>📊 báo cáo</b>. Máy sẽ nhớ cho lần sau.";
  const t = dn.querySelector("h2,h3"); if (t) t.after(h); else dn.prepend(h);
  new MutationObserver(() => { if (!app.hidden) h.remove(); }).observe(app, {attributes: true, attributeFilter: ["hidden"]}); })();
const pan = document.createElement("div"); pan.className = "dd-pan min"; pan.hidden = true;
pan.innerHTML = `<h4>🧭 Dẫn dắt lớp <span><button class="btn" type="button" data-rep title="Báo cáo kết quả">📊</button> <button class="btn" type="button" data-min title="Thu gọn">–</button></span></h4>
<div class="body">
 <div class="row"><label><input type="radio" name="dd-m" value="tu"> Học sinh xem tự do</label><label><input type="radio" name="dd-m" value="gv"> Theo thầy cô</label></div>
 <div class="gv-only">
  <div>Đang mở đến: <span class="cur"></span></div>
  <div class="dd-bar"><i></i></div>
  <div class="row"><button class="btn" type="button" data-prev>◀ Lùi</button><button class="btn keybtn" type="button" data-next>Mở tiếp ▶</button><button class="btn" type="button" data-all>Mở hết</button></div>
  <div class="row"><select data-jump>${ACTS.map((x, i) => `<option value="${i + 1}">${i + 1}. ${esc(x.t)}</option>`).join("")}</select></div>
 </div>
 <div class="row"><button class="btn" type="button" data-rep2>📊 Báo cáo kết quả học sinh</button></div>
 <div class="row"><button class="btn" type="button" data-tiep2>📂 Mời học tiếp buổi này</button></div>
 <div class="row"${(window.APP_CONFIG || {}).LAN ? " hidden" : ""}><button class="btn" type="button" data-roi>🚪 Cho cả lớp rời phòng</button></div>
</div>`;
(document.getElementById("app") || document.body).prepend(pan);
const q = s => pan.querySelector(s);
function mo(){ return moOf(GV.keys()); }
function setMo(n){ const o = {}; Object.keys(GV.keys()).forEach(k => { if (/^mo\.\d+$/.test(k)) o[k] = null; }); if (n > 0) o["mo." + n] = true; GV.setKeys(o); draw(); }
function draw(){
  const m = mo(); pan.querySelectorAll('input[name="dd-m"]').forEach(r => r.checked = (r.value === "gv") === m > 0);
  q(".gv-only").hidden = !m;
  if (m) { q(".cur").textContent = m + "/" + N + " – " + ACTS[m - 1].t; q(".dd-bar i").style.width = (100 * m / N) + "%"; q("[data-jump]").value = m;
    q("[data-prev]").disabled = m <= 1; q("[data-next]").disabled = m >= N; }
}
pan.querySelectorAll('input[name="dd-m"]').forEach(r => r.addEventListener("change", () => setMo(r.value === "gv" ? 1 : 0)));
q("[data-roi]").onclick = e => GV.roiPhong(e.currentTarget);
q("[data-tiep2]").onclick = () => window.ChamNhanh && ChamNhanh.moiHocTiep();
q("[data-prev]").onclick = () => setMo(Math.max(1, mo() - 1));
q("[data-next]").onclick = () => setMo(Math.min(N, mo() + 1));
q("[data-all]").onclick = () => setMo(N);
q("[data-jump]").onchange = e => setMo(+e.target.value);
q("[data-min]").onclick = () => pan.classList.toggle("min");
q("[data-rep]").onclick = q("[data-rep2]").onclick = report;
setInterval(() => { const r = GV.ready(); if (pan.hidden === r) { pan.hidden = !r; if (r) draw(); } }, 1000);
document.addEventListener("gv-update", draw);

/* ---------- Trên thanh trình chiếu: chế độ dẫn dắt + thống kê hoạt động đang chiếu ---------- */
const IDS = ACTS.map(x => x.a.id || "");
function curAct(){ const s = document.querySelector(".hd-slide"); return s && (s.querySelector(".act[id]") || s.querySelector(".act") || s); }
function curIdx(){ const a = curAct(); if (!a) return 0; let i = IDS.indexOf(a.id); if (i >= 0) return i + 1;
  /* khối phụ không id: lấy hoạt động chính kế tiếp (chỗ đặt khối đang chiếu được đánh dấu bằng chú thích "chieu-hd") */
  const w = document.createTreeWalker(document.querySelector("main") || document.body, NodeFilter.SHOW_COMMENT); let c; while ((c = w.nextNode()) && c.nodeValue !== "chieu-hd");
  if (c) { const all = [...document.querySelectorAll("main .act[id]")]; const nx = all.find(x => c.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING); if (nx) { i = IDS.indexOf(nx.id); if (i >= 0) return i + 1; } }
  return Math.max(1, mo()); }
function barSync(){ const b = document.querySelector(".chieu-bar .dd-cb"); if (!b) return; const m = mo();
  b.querySelector("select").value = m ? "gv" : "tu"; b.querySelector("[data-cb-mo]").hidden = !m;
  b.querySelector("[data-cb-mo]").textContent = "🔓 Mở đến HĐ này" + (m ? " (" + m + "/" + N + ")" : ""); }
setInterval(() => { const bar = document.querySelector(".chieu-bar"); if (!bar || bar.querySelector(".dd-cb")) return;
  const w = document.createElement("span"); w.className = "dd-cb"; w.style.cssText = "display:inline-flex;gap:6px;align-items:center";
  w.innerHTML = '<select title="Chế độ học sinh" style="font:inherit;padding:6px;border-radius:8px"><option value="tu">🧭 Tự do</option><option value="gv">🧭 Theo thầy cô</option></select>'
    + '<button class="btn" type="button" data-cb-mo>🔓 Mở đến HĐ này</button><button class="btn" type="button" data-cb-tk>📊 Thống kê HĐ</button>';
  const sp = bar.querySelector(".chieu-sp"); bar.insertBefore(w, sp || null);
  w.querySelector("select").onchange = e => { setMo(e.target.value === "gv" ? curIdx() : 0); barSync(); };
  w.querySelector("[data-cb-mo]").onclick = () => { setMo(curIdx()); barSync(); };
  w.querySelector("[data-cb-tk]").onclick = thongKeHD;
  barSync(); }, 800);
document.addEventListener("gv-update", barSync);
function thongKeHD(){
  const TBY = window.TrungBay;
  if (TBY && TBY.isOpen && TBY.isOpen()) { const c = TBY.cur(), ids = c ? [c] : TBY.ids(); thongKe(ids, "Trưng bày · " + (c ? (LES.TASKS[c].label || c) : "tất cả câu")); return; }
  const a = curAct(); thongKe(tcIds(a), ((document.querySelector(".chieu-part") || {}).textContent || "Hoạt động đang chiếu").trim()); }
/* ================= 🎬 TRÌNH CHIẾU NHƯ TRANG HỌC SINH =================
   Chiếu đúng trang học sinh (như sách giáo khoa) trong khung; thanh điều khiển: dẫn dắt, mở đến đây,
   thống kê câu / hoạt động / cả bài, mở bình chọn, chốt, xếp hạng. */
let TC = null;
const tcCss = document.createElement("style");
tcCss.textContent = `.tc-btn{position:fixed;top:12px;right:200px;z-index:330;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.2)}
.tc{position:fixed;inset:0;z-index:9000;background:#fff;display:flex;flex-direction:column}
.tc iframe{flex:1;border:0;width:100%}
.tc-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 10px;border-top:3px solid var(--accent,#0c665e);background:#f8fafc;font-size:15px}
.tc-bar select{font:inherit;padding:6px;border-radius:8px}.tc-bar .sp{flex:1}
.tc-bar .cur{font-weight:700;color:var(--accent,#0c665e);max-width:260px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dd-rep.top{z-index:9500}.dd-rep.top .pg{max-width:1200px}.dd-rep.top table{table-layout:fixed}.dd-rep.top td{overflow-wrap:anywhere}.dd-rep .top3 td:first-child{font-size:22px}`;
document.head.appendChild(tcCss);
const tcNut = document.createElement("button"); tcNut.className = "btn primary tc-btn"; tcNut.type = "button"; tcNut.textContent = "🎬 Trình chiếu"; tcNut.hidden = true;
tcNut.onclick = () => tcOpen(); document.body.appendChild(tcNut);
setInterval(() => { tcNut.hidden = !GV.ready() || !!TC; }, 1000);
q(".row:last-child").insertAdjacentHTML("afterbegin", '<button class="btn primary" type="button" data-tc>🎬 Trình chiếu</button>');
q("[data-tc]").onclick = () => tcOpen();

/* Chiếu từ hoạt động thầy cô vừa chọn ở Tiến trình / mục lục, hoặc đang xem trên trang giáo viên */
let tcTu = "";
document.addEventListener("click", e => { const l = e.target.closest && e.target.closest('a[href^="#"]'); if (l && !TC) { const id = l.getAttribute("href").slice(1); if (id) tcTu = id; } }, true);
function tcDiemBatDau(){
  const ok = id => id && document.getElementById(id);
  if (ok(tcTu)) { const el = document.getElementById(tcTu), r = el.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) return tcTu; }
  const acts = [...document.querySelectorAll("main .act[id], main section.part[id]")].filter(a => a.offsetParent);
  const a = acts.find(x => x.getBoundingClientRect().bottom > 140); return a ? a.id : "";
}
function tcDoc(){ try { return TC && TC.ifr.contentDocument; } catch (e) { return null; } }
function tcAct(){ const d = tcDoc(); if (!d) return null;
  const acts = [...d.querySelectorAll("main .act")].filter(a => a.offsetParent);
  return acts.find(a => a.getBoundingClientRect().bottom > 120) || acts[acts.length - 1] || null; }
function tcIdx(a){ if (!a) return Math.max(1, mo()); let i = IDS.indexOf(a.id); if (i >= 0) return i + 1;
  const all = [...a.ownerDocument.querySelectorAll("main .act")], k = all.indexOf(a);
  const nx = all.slice(k).find(x => IDS.includes(x.id)); return nx ? IDS.indexOf(nx.id) + 1 : Math.max(1, mo()); }
function tcTen(a){ const t = a && a.querySelector(".act-tag"); if (!t) return "Hoạt động"; const c = t.cloneNode(true); c.querySelectorAll("button,.lang,.song-ngu,[data-lang]").forEach(x => x.remove()); return c.textContent.replace(/Tiếng Việt|English/g, "").replace(/\s+/g, " ").trim(); }
function tcIds(a){ return a ? [...new Set([...a.querySelectorAll("[data-task]")].map(e => e.dataset.task))].filter(id => LES.TASKS[id]) : []; }
function tcSync(){ if (!TC) return; const m = mo(), a = tcAct(), b = TC.bar;
  b.querySelector("[data-m]").value = m ? "gv" : "tu";
  b.querySelector(".cur").textContent = (m ? "HS thấy đến " + m + "/" + N + " · " : "") + "Đang chiếu: " + tcTen(a);
  const ids = tcIds(a), ban = ids.length && ids.every(id => GV.keys()["ban." + id]), chot = ids.length && ids.every(id => GV.keys()[id]);
  b.querySelector("[data-ban]").textContent = ban ? "❤️ Đóng bình chọn" : "❤️ Mở bình chọn HĐ này";
  b.querySelector("[data-chot]").textContent = chot ? "🙈 Ẩn đáp án HĐ" : "✅ Hiện đáp án HĐ";
  const cg = a && a.querySelector("[data-concept]"); b.querySelector("[data-ghi]").hidden = !cg;
  b.querySelector("[data-ban]").disabled = b.querySelector("[data-chot]").disabled = b.querySelector("[data-tk]").disabled = !ids.length; }
function tcOpen(){
  if (TC) return; const c = GV.ctx();
  const w = document.createElement("div"); w.className = "tc";
  const u = new URL("index.html", location.href); u.search = "?xem=gv";
  w.innerHTML = `<iframe title="Trang học sinh đang chiếu" src="${u}"></iframe><div class="tc-bar">
   <select data-k title="Kiểu trình chiếu"><option value="sach">📖 Như trang học sinh</option><option value="slide">🖥 Từng hoạt động</option></select>
   <select data-m title="Học sinh xem"><option value="tu">🧭 HS tự do</option><option value="gv">🧭 Theo thầy cô</option></select>
   <button class="btn keybtn" type="button" data-ghi hidden>📝 Chiếu ghi bài</button>
   <span class="cur"></span><span class="sp"></span>
   <b class="ma" title="Mã buổi học" style="font-size:22px;letter-spacing:2px;color:#0c665e;background:#e6f4f1;border-radius:8px;padding:2px 10px">${esc(c.buoi || "")}</b>
   <button class="btn" type="button" data-cl>📋 Chép link</button><button class="btn" type="button" data-qr>QR</button>
   <button class="btn" type="button" data-tk>📊 Thống kê HĐ</button><button class="btn" type="button" data-bc>📊 Cả bài</button>
   <button class="btn" type="button" data-chot title="Học sinh thấy đáp án đúng và phần chốt kiến thức của các câu trong hoạt động này">✅ Hiện đáp án HĐ</button><button class="btn" type="button" data-ban>❤️ Mở bình chọn HĐ này</button>
   <button class="btn" type="button" data-xh>🏆 Xếp hạng</button><button class="btn" type="button" data-tiep title="Link cho lớp làm tiếp bài của buổi này ở tiết sau">📂 Mời học tiếp</button>
   <button class="btn" type="button" data-z="-1">A−</button><button class="btn" type="button" data-z="1">A+</button>
   <button class="btn" type="button" data-full>⛶</button><button class="btn" type="button" data-x>✕ Đóng</button></div>`;
  document.body.appendChild(w); const bar = w.querySelector(".tc-bar"), ifr = w.querySelector("iframe");
  TC = {w, bar, ifr, z: 1.15}; tcNut.hidden = true;
  const tu = tcDiemBatDau();
  ifr.onload = () => { const d = tcDoc(); if (!d) return;
    if (tu) setTimeout(() => { const x = d.getElementById(tu); if (x) x.scrollIntoView({block: "start"}); tcSync(); }, 400);
    const st = d.createElement("style");
    st.textContent = "#dang-nhap,#app-login,.login,.group-bar,.nhom-bar,#nhom,.vai-tro,.chieu-hs-hide,#theo-doi,.dd-wait{display:none!important}"
      + ".tc-q{float:right;margin-left:6px;font-size:14px;padding:3px 8px;border-radius:8px;border:1px solid #0c665e;background:#e6f4f1;cursor:pointer}";
    d.head.appendChild(st); d.documentElement.style.zoom = TC.z;
    /* ẩn khung nhập tên nhóm / mã buổi của học sinh (tìm theo nội dung để chạy được mọi bài) */
    [...d.querySelectorAll("main > *, header ~ *")].forEach(x => { if (/Vào buổi học/.test(x.textContent) && !x.querySelector(".act") && x.textContent.length < 1500) x.style.display = "none"; });
    /* nút 📊 ở từng câu hỏi: thống kê riêng câu đó */
    d.querySelectorAll("[data-task]").forEach(s => { if (!LES.TASKS[s.dataset.task] || s.querySelector(".tc-q")) return;
      const b = d.createElement("button"); b.className = "tc-q"; b.type = "button"; b.textContent = "📊 Thống kê câu"; b.title = "Thống kê câu trả lời của các nhóm cho câu này";
      b.onclick = e => { e.preventDefault(); e.stopPropagation(); thongKe([s.dataset.task], "Câu " + (LES.TASKS[s.dataset.task].label || "")); };
      s.prepend(b); });
    d.addEventListener("scroll", () => { clearTimeout(TC.t); TC.t = setTimeout(tcSync, 150); clearTimeout(TC.f); TC.f = setTimeout(tcFollow, 600); }, {passive: true});
    tcSync(); };
  bar.querySelector("[data-k]").onchange = e => { if (e.target.value === "slide") { tcClose(); window.ChieuHD && ChieuHD.open(); } };
  bar.querySelector("[data-m]").onchange = e => { setMo(e.target.value === "gv" ? tcIdx(tcAct()) : 0); if (e.target.value === "gv") setTimeout(tcFollow, 300); tcSync(); };

  bar.querySelector("[data-tk]").onclick = () => { const a = tcAct(); thongKe(tcIds(a), tcTen(a)); };
  bar.querySelector("[data-bc]").onclick = () => { report(); const r = document.querySelector(".dd-rep:last-of-type"); if (r) r.classList.add("top"); };
  bar.querySelector("[data-chot]").onclick = () => { const ids = tcIds(tcAct()), on = ids.every(id => GV.keys()[id]), o = {}; ids.forEach(id => o[id] = on ? null : true); GV.setKeys(o); setTimeout(tcSync, 200); };
  bar.querySelector("[data-ban]").onclick = () => { const ids = tcIds(tcAct()), on = ids.every(id => GV.keys()["ban." + id]), o = {}; ids.forEach(id => o["ban." + id] = on ? null : true); GV.setKeys(o); setTimeout(tcSync, 200); };
  bar.querySelector("[data-xh]").onclick = () => xepHang();
  bar.querySelector("[data-tiep]").onclick = () => window.ChamNhanh && ChamNhanh.moiHocTiep();
  bar.querySelector("[data-ghi]").onclick = () => { const cg = (tcAct() || document).querySelector("[data-concept]"); if (cg) ghiBai(cg.dataset.concept); };
  bar.querySelector("[data-qr]").onclick = tcQR;
  bar.querySelector("[data-cl]").onclick = e => { const b = e.currentTarget, l = tcLink();
    (navigator.clipboard ? navigator.clipboard.writeText(l) : Promise.reject()).then(() => { b.textContent = "✓ Đã chép"; }, () => { prompt("Chép link này gửi học sinh:", l); }).then(() => setTimeout(() => b.textContent = "📋 Chép link", 2000)); };
  bar.querySelectorAll("[data-z]").forEach(b => b.onclick = () => { TC.z = Math.max(.7, Math.min(2.2, TC.z + .1 * b.dataset.z)); const d = tcDoc(); if (d) d.documentElement.style.zoom = TC.z; });
  bar.querySelector("[data-full]").onclick = () => { document.fullscreenElement ? document.exitFullscreen() : w.requestFullscreen && w.requestFullscreen(); };
  bar.querySelector("[data-x]").onclick = tcClose;
}
/* Theo thầy cô: dừng cuộn ở hoạt động nào thì học sinh được mở và cuộn đến hoạt động đó */
function tcFollow(){ if (!TC || !mo()) return; const i = tcIdx(tcAct()), K = GV.keys();
  if (K["xem." + i] && mo() >= i) return;
  const o = {}; Object.keys(K).forEach(k => { if (/^xem\.\d+$/.test(k)) o[k] = null; }); o["xem." + i] = true;
  if (i > mo()) { Object.keys(K).forEach(k => { if (/^mo\.\d+$/.test(k)) o[k] = null; }); o["mo." + i] = true; }
  GV.setKeys(o); tcSync(); }
function tcLink(){ const u = new URL("index.html", location.href); u.search = ""; u.searchParams.set("buoi", GV.ctx().buoi); const R = (window.APP_CONFIG || {}).RIENG; if (R) { u.searchParams.set("sv", R.sv); if (R.fb) u.searchParams.set("fb", R.fb); } return u.toString(); }
function tcQR(){ const l = tcLink(), box = document.createElement("div"); box.className = "dd-rep top"; let img = "";
  try { const q = window.qrcode(0, "M"); q.addData(l); q.make(); img = '<img alt="Mã QR" style="width:min(60vh,420px);image-rendering:pixelated" src="' + q.createDataURL(8, 2) + '">'; } catch (e) {}
  box.innerHTML = '<div class="pg" style="text-align:center"><div class="tools"><button class="btn" data-c type="button">✕ Đóng</button></div><h2>Quét mã để vào buổi học</h2>' + img
    + '<div style="font-size:44px;font-weight:800;letter-spacing:3px;color:#0c665e;margin:8px 0">' + esc(GV.ctx().buoi) + '</div><div style="word-break:break-all;font-size:15px">' + esc(l) + "</div></div>";
  document.body.appendChild(box); box.querySelector("[data-c]").onclick = () => box.remove(); box.addEventListener("click", e => { if (e.target === box) box.remove(); }); }
/* 📝 Chiếu ghi bài: chữ to cho cả lớp chép, đồng thời chốt để máy học sinh hiện nội dung ghi */
function ghiBai(id){
  const src = document.querySelector('[data-concept="' + id + '"] .concept.ghi') || document.querySelector('[data-concept="' + id + '"] .concept');
  if (!GV.keys()[id]) GV.setKeys({[id]: true});
  const box = document.createElement("div"); box.className = "dd-rep top";
  box.innerHTML = '<div class="pg" style="font-size:30px;line-height:1.55"><div class="tools"><button class="btn" data-c type="button">✕ Đóng</button></div>'
    + '<div style="font-size:18px;color:#0c665e;font-weight:700">📝 GHI BÀI – các em chép vào vở</div>' + (src ? src.innerHTML : "<p>Chưa có nội dung ghi bài.</p>") + "</div>";
  box.querySelectorAll("button:not([data-c])").forEach(x => x.remove());
  document.body.appendChild(box); if (window.FX) FX.play("ding");
  box.querySelector("[data-c]").onclick = () => box.remove(); box.addEventListener("click", e => { if (e.target === box) box.remove(); });
}
function tcClose(){ if (!TC) return; if (document.fullscreenElement) document.exitFullscreen(); TC.w.remove(); TC = null; }
document.addEventListener("gv-update", tcSync);
/* Ghi bài ẩn mặc định trên trang giáo viên và màn hình chiếu; chốt (bấm Chốt ghi bài / 📝 Chiếu ghi bài) mới hiện */
const ghiCss = document.createElement("style"); ghiCss.textContent = ".concept-wrap:not(.da-chot)>.concept.ghi{display:none}"; document.head.appendChild(ghiCss);
function ghiHien(){ const K = GV.keys();
  document.querySelectorAll("[data-concept]").forEach(w => w.classList.toggle("da-chot", !!K[w.dataset.concept]));
  const d = tcDoc(); if (!d) return;
  d.querySelectorAll("[data-concept]").forEach(w => { const id = w.dataset.concept, src = document.querySelector('[data-concept="' + id + '"] .concept');
    let c = w.querySelector(".tc-ghi");
    if (K[id] && src && !c) { c = d.createElement("div"); c.className = "tc-ghi concept ghi"; c.innerHTML = src.innerHTML; w.appendChild(c); }
    if (!K[id] && c) c.remove(); }); }
setInterval(ghiHien, 700); document.addEventListener("gv-update", ghiHien);
document.addEventListener("keydown", e => { if (TC && e.key === "Escape" && !document.querySelector(".dd-rep")) tcClose(); });

/* Thống kê một nhóm câu (một câu / một hoạt động) – kèm nhận xét, khen từng nhóm; nhận xét chung; mở nhận xét chéo */
function thongKe(ids, tieuDe, cuon){
  const docs = GV.docs() || [], T = LES.TASKS, txt = h => String(h || "").replace(/<[^>]+>/g, ""), K = GV.keys();
  const box = document.createElement("div"); box.className = "dd-rep top";
  const traLoi = (t, id, d) => {
    if (t.type === "mcq" && d.mcq && d.mcq[id] != null) return "ABCDEFGH"[d.mcq[id]] + ". " + txt(t.o[d.mcq[id]]);
    if (d.ans && d.ans[id]) return txt(d.ans[id]);
    const g = LES.grade(id, d); return g ? (g.ok ? "✔ làm đúng" : "✘ chưa đúng") : "(đã nộp)"; };
  const one = id => { const t = T[id]; let sub = 0, ok = 0, gr = 0; const dem = {}, rows = [];
    docs.forEach(d => { if (!(d.sub && d.sub[id])) return; sub++; const g = LES.grade(id, d); if (g) { gr++; if (g.ok) ok++; }
      if (t.type === "mcq" && d.mcq && d.mcq[id] != null) dem[d.mcq[id]] = (dem[d.mcq[id]] || 0) + 1; rows.push([d, g]); });
    let h = `<div class="tk-q" data-id="${esc(id)}" style="border-top:2px solid #e2e8f0;margin-top:14px;padding-top:6px">
     <h3 style="margin:4px 0">${esc(t.label || id)}. ${esc(txt(t.q).slice(0, 220))}</h3>
     <div>Đã nộp: <b>${sub}/${docs.length}</b>${gr ? ` · Đúng: <b>${ok}/${gr}</b> (${pc(ok / gr)})` : ""}
      <span style="float:right;display:flex;gap:6px;flex-wrap:wrap">
       <button class="btn" type="button" data-chot1>${K[id] ? "🙈 Ẩn lại đáp án (đang hiện cho HS)" : "✅ Hiện đáp án cho HS"}</button>
       <button class="btn" type="button" data-ban1>${K["ban." + id] ? "❤️ Đóng nhận xét chéo" : "❤️ Mở cho nhóm nhận xét chéo, thả tim"}</button></span></div>`;
    if (t.type === "mcq") h += "<table>" + t.o.map((o, k) => `<tr${k === t.a ? ' class="lv1"' : ""}><td>${"ABCDEFGH"[k]}. ${esc(txt(o))}${k === t.a ? " ✔" : ""}</td><td class="n" style="width:60px">${dem[k] || 0}</td><td style="width:220px"><span class="bar" style="width:${sub ? 200 * (dem[k] || 0) / sub : 0}px"></span></td></tr>`).join("") + "</table>";
    if (rows.length) h += `<table><tr><th style="width:150px">Nhóm</th><th>Câu trả lời</th><th style="width:70px">❤️ Bạn</th><th style="width:330px">Nhận xét của thầy cô</th></tr>` + rows.map(([d, g]) => {
      const b = (d.ban || {})[id] || {}, liked = d.nx && d.nx["like." + id], cm = (b.cm || []).map(c => `<div style="font-size:13px;color:#555">💬 ${esc(c.g || "")}: ${esc(c.t || "")}</div>`).join("");
      return `<tr${g ? (g.ok ? ' class="lv1"' : ' class="lv3"') : ""} data-cid="${esc(d.clientId)}"><td><b>${esc(d.name)}</b></td><td>${esc(traLoi(t, id, d))}${cm}</td><td class="n">${b.n || 0}</td>
        <td><div style="display:flex;gap:4px"><input data-nx value="${esc((d.nx && d.nx[id]) || "")}" placeholder="Nhận xét cho nhóm…" style="flex:1;font:inherit;font-size:14px;padding:4px;border:1px solid #cbd5e1;border-radius:6px">
        <button class="btn" type="button" data-gui title="Gửi nhận xét">Gửi</button><button class="btn" type="button" data-khen title="Khen nhóm này">${liked ? "⭐ Đã khen" : "👍 Khen"}</button></div></td></tr>`; }).join("") + "</table>"
      + (() => { const top = rows.map(([d]) => [d.name, ((d.ban || {})[id] || {}).n || 0, ((d.ban || {})[id] || {}).cm || []]).filter(x => x[1] || x[2].length).sort((x, y) => y[1] - x[1]);
          return top.length ? `<div style="margin:4px 0">🌟 Được bạn thích nhiều nhất: <b>${esc(top[0][0])}</b> (${top[0][1]} ❤️) · Tổng nhận xét chéo: ${top.reduce((s, x) => s + x[2].length, 0)}</div>` : ""; })()
      + (() => { const m = GV.mau ? GV.mau(id) : {ok: [], fix: []}, ch = (m.ok || []).map(x => ["👍", x]).concat((m.fix || []).map(x => ["✏️", x]));
          return ch.length ? `<div style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0">Gợi ý: ${ch.map(([k, x]) => `<button class="btn" type="button" data-mau="${esc(x)}" style="font-size:13px;padding:2px 8px">${k} ${esc(x)}</button>`).join("")}</div>` : ""; })()
      + `<div style="display:flex;gap:6px;margin:6px 0"><input data-chung placeholder="Nhận xét chung: gửi cho mọi nhóm đã nộp mà chưa có nhận xét…" style="flex:1;font:inherit;font-size:15px;padding:6px;border:1px solid #94a3b8;border-radius:8px"><button class="btn keybtn" type="button" data-guichung>Gửi nhận xét chung</button></div>`;
    else h += "<p>Chưa có nhóm nộp câu này.</p>";
    return h + "</div>"; };
  box.innerHTML = `<div class="pg" style="font-size:17px"><div class="tools"><span class="tk-msg" style="margin-right:auto;color:#0c665e"></span><button class="btn" data-r type="button">↻ Cập nhật</button><button class="btn" data-c type="button">✕ Đóng</button></div>
   <h2>📊 ${esc(tieuDe)}</h2><div>Buổi ${esc(GV.ctx().buoi || "")} · ${docs.length} nhóm/học sinh · Viết nhận xét đại diện cho một nhóm, các nhóm còn lại dùng ô nhận xét chung.</div>
   ${bieuDo(ids, "Biểu đồ tỉ lệ đúng / sai")}
   ${ids.length ? ids.map(one).join("") : "<p>Hoạt động này không có câu hỏi để thống kê.</p>"}</div>`;
  if (window.ChamNhanh && ids.length) { box.querySelector("h2").nextElementSibling.after(ChamNhanh.bar(ids)); }
  document.body.appendChild(box);
  if (window.ChamNhanh) ChamNhanh.hint(box);
  if (cuon) box.scrollTop = cuon;
  const msg = m => { box.querySelector(".tk-msg").textContent = m; };
  const lai = () => { const y = box.scrollTop; box.remove(); thongKe(ids, tieuDe, y); };
  const chay = async (nut, f) => { nut.disabled = true; const cu = nut.textContent; nut.textContent = "…"; try { await f(); msg("✓ Đã gửi"); lai(); } catch (e) { msg("Chưa gửi được: " + (e.message || e)); nut.disabled = false; nut.textContent = cu; } };
  box.querySelectorAll(".tk-q").forEach(qd => { const id = qd.dataset.id;
    qd.querySelector("[data-chot1]").onclick = () => { GV.setKeys({[id]: GV.keys()[id] ? null : true}); lai(); };
    qd.querySelector("[data-ban1]").onclick = () => { GV.setKeys({["ban." + id]: GV.keys()["ban." + id] ? null : true}); lai(); };
    qd.querySelectorAll("tr[data-cid]").forEach(tr => { const cid = tr.dataset.cid, ip = tr.querySelector("[data-nx]");
      const gui = () => chay(tr.querySelector("[data-gui]"), () => GV.comment(id, cid, ip.value.trim()));
      tr.querySelector("[data-gui]").onclick = gui; ip.onkeydown = e => { if (e.key === "Enter") gui(); };
      tr.querySelector("[data-khen]").onclick = e => chay(e.currentTarget, () => GV.like(id, cid)); });
    let oCuoi = null; qd.querySelectorAll("[data-nx],[data-chung]").forEach(x => x.addEventListener("focus", () => { oCuoi = x; }));
    qd.querySelectorAll("[data-mau]").forEach(b => b.onclick = () => { const o = oCuoi || qd.querySelector("[data-chung]"); if (o) { o.value = b.dataset.mau; o.focus(); } });
    const gc = qd.querySelector("[data-guichung]");
    if (gc) gc.onclick = () => { const v = qd.querySelector("[data-chung]").value.trim(); if (!v) { msg("Nhập nội dung nhận xét chung trước."); return; }
      const ds = (GV.docs() || []).filter(d => d.sub && d.sub[id] && !(d.nx && d.nx[id]));
      if (!ds.length) { msg("Mọi nhóm đã nộp đều đã có nhận xét."); return; }
      chay(gc, async () => { for (const d of ds) await GV.comment(id, d.clientId, v); }); };
  });
  box.querySelector("[data-c]").onclick = () => box.remove();
  box.querySelector("[data-r]").onclick = () => { GV.refresh && GV.refresh(); setTimeout(lai, 1500); };
  box.addEventListener("click", e => { if (e.target === box) box.remove(); });
}

/* 🏆 Xếp hạng: nộp đủ hơn → đúng nhiều hơn → được bạn thích + thầy cô khen nhiều hơn → nộp xong sớm hơn */
function xepHang(phamVi){
  const docs = GV.docs() || [], a = TC ? tcAct() : null, idsHD = tcIds(a);
  const ids = phamVi === "hd" && idsHD.length ? idsHD : LES.TASK_IDS;
  const rows = docs.map(d => { let sub = 0, ok = 0, gr = 0, tim = 0;
    ids.forEach(id => { if (!(d.sub && d.sub[id])) return; sub++; const g = LES.grade(id, d); if (g) { gr++; if (g.ok) ok++; } });
    ids.forEach(id => { const b = (d.ban || {})[id]; if (b && b.n) tim += b.n; });
    const khen = ids.filter(id => d.nx && d.nx["like." + id]).length;
    return {name: d.name, sub, ok, gr, tim, khen, t: d.t || 0}; })
    .sort((x, y) => y.sub - x.sub || y.ok - x.ok || (y.tim + y.khen) - (x.tim + x.khen) || x.t - y.t);
  const md = ["🥇", "🥈", "🥉"], gio = t => t ? new Date(t).toLocaleTimeString("vi-VN", {hour: "2-digit", minute: "2-digit", second: "2-digit"}) : "–";
  const box = document.createElement("div"); box.className = "dd-rep top";
  box.innerHTML = `<div class="pg" style="font-size:18px"><div class="tools">
    <button class="btn" data-p="bai" type="button">Cả bài</button><button class="btn" data-p="hd" type="button" ${idsHD.length ? "" : "disabled"}>Hoạt động đang chiếu</button>
    <button class="btn" data-r type="button">↻ Cập nhật</button><button class="btn" data-c type="button">✕ Đóng</button></div>
   <h2>🏆 Bảng xếp hạng – ${ids === LES.TASK_IDS ? "cả bài" : esc(tcTen(a))}</h2>
   <div style="font-size:14px;color:#555">Thứ tự: nộp đủ câu hơn → đúng nhiều hơn → được bạn thả tim và thầy cô khen nhiều hơn → hoàn thành sớm hơn. Chỉ để tạo hứng thú, không dùng thay đánh giá (CV 5588).</div>
   <table><tr><th>Hạng</th><th>Nhóm / Học sinh</th><th>Đã nộp</th><th>Đúng</th><th>❤️ Bạn thích</th><th>⭐ Thầy cô khen</th><th>Nộp lần cuối</th></tr>
   ${rows.map((r, i) => `<tr class="${i < 3 ? "top3 lv1" : ""}"><td class="n">${md[i] || i + 1}</td><td><b>${esc(r.name)}</b></td><td class="n">${r.sub}/${ids.length}</td><td class="n">${r.gr ? r.ok + "/" + r.gr : "–"}</td><td class="n">${r.tim}</td><td class="n">${r.khen}</td><td class="n">${gio(r.t)}</td></tr>`).join("") || '<tr><td colspan="7">Chưa có bài nộp.</td></tr>'}</table></div>`;
  document.body.appendChild(box);
  if (rows.length && window.FX) FX.play("ding");
  box.querySelector("[data-c]").onclick = () => box.remove();
  box.querySelector("[data-r]").onclick = () => { box.remove(); xepHang(phamVi); };
  box.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { box.remove(); xepHang(b.dataset.p); });
  box.addEventListener("click", e => { if (e.target === box) box.remove(); });
}
/* ---------- Biểu đồ (HTML/CSS, in được) ---------- */
const MAU = {ok: "#16a34a", sai: "#dc2626", tl: "#2563eb", chua: "#cbd5e1"};
function soLieu(ids){ const docs = GV.docs() || [], T = LES.TASKS;
  return ids.map(id => { let ok = 0, sai = 0, tl = 0; docs.forEach(d => { if (!(d.sub && d.sub[id])) return; const g = LES.grade(id, d); if (g) g.ok ? ok++ : sai++; else tl++; });
    return {id, label: T[id].label || id, ok, sai, tl, chua: Math.max(0, docs.length - ok - sai - tl)}; }); }
function bieuDo(ids, tieuDe){
  const R = soLieu(ids); if (!R.length) return "";
  const tong = R.reduce((s, r) => ({ok: s.ok + r.ok, sai: s.sai + r.sai, tl: s.tl + r.tl, chua: s.chua + r.chua}), {ok: 0, sai: 0, tl: 0, chua: 0});
  const n = tong.ok + tong.sai + tong.tl + tong.chua || 1, p = k => 100 * tong[k] / n;
  const a1 = p("ok"), a2 = a1 + p("sai"), a3 = a2 + p("tl");
  const tron = `<div style="width:150px;height:150px;border-radius:50%;flex:none;-webkit-print-color-adjust:exact;print-color-adjust:exact;background:conic-gradient(${MAU.ok} 0 ${a1}%,${MAU.sai} ${a1}% ${a2}%,${MAU.tl} ${a2}% ${a3}%,${MAU.chua} ${a3}% 100%);position:relative">
    <div style="position:absolute;inset:32px;background:#fff;border-radius:50%;display:grid;place-items:center;text-align:center;font-size:13px;line-height:1.2"><div><b style="font-size:24px;color:${MAU.ok}">${tong.ok + tong.sai ? Math.round(100 * tong.ok / (tong.ok + tong.sai)) : 0}%</b><br>đúng</div></div></div>`;
  const cot = R.map(r => { const m = r.ok + r.sai + r.tl + r.chua || 1, w = k => (100 * r[k] / m).toFixed(1) + "%";
    return `<div style="display:flex;align-items:center;gap:8px;margin:3px 0;font-size:14px"><div style="width:190px;flex:none;overflow:hidden;white-space:nowrap;text-overflow:ellipsis" title="${esc(r.label)}">${esc(r.label)}</div>
      <div style="flex:1;display:flex;height:20px;border-radius:5px;overflow:hidden;background:${MAU.chua};-webkit-print-color-adjust:exact;print-color-adjust:exact">${["ok", "sai", "tl"].map(k => r[k] ? `<div style="width:${w(k)};background:${MAU[k]};color:#fff;font-size:12px;text-align:center;line-height:20px">${r[k]}</div>` : "").join("")}</div>
      <div style="width:70px;text-align:right">${r.ok + r.sai ? Math.round(100 * r.ok / (r.ok + r.sai)) + "%" : "–"}</div></div>`; }).join("");
  const chu = `<div style="display:flex;gap:12px;flex-wrap:wrap;font-size:13px;margin-top:4px">${[["ok", "Đúng"], ["sai", "Chưa đúng"], ["tl", "Tự luận đã nộp"], ["chua", "Chưa nộp"]].map(([k, t]) => `<span><i style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${MAU[k]};vertical-align:middle;-webkit-print-color-adjust:exact;print-color-adjust:exact"></i> ${t}: <b>${tong[k]}</b></span>`).join("")}</div>`;
  return `<div style="border:1px solid #e2e8f0;border-radius:12px;padding:10px 14px;margin:10px 0;break-inside:avoid"><b>${esc(tieuDe || "Biểu đồ kết quả")}</b>
    <div style="display:flex;gap:18px;align-items:center;margin-top:6px">${tron}<div style="flex:1;min-width:0"><div style="display:flex;font-size:12px;color:#555"><div style="width:198px"></div><div style="flex:1">Số nhóm theo câu</div><div style="width:70px;text-align:right">Tỉ lệ đúng</div></div>${cot}</div></div>${chu}</div>`;
}
/* ---------- báo cáo ---------- */
function stats(){
  const docs = GV.docs() || [], ids = LES.TASK_IDS, T = LES.TASKS;
  const perQ = ids.map(id => { let sub = 0, ok = 0, gr = 0;
    docs.forEach(d => { if (d.sub && d.sub[id]) { sub++; const g = LES.grade(id, d); if (g) { gr++; if (g.ok) ok++; } } });
    return {id, label: T[id].label, q: String(T[id].q || "").replace(/<[^>]+>/g, ""), type: T[id].type, sub, ok, gr}; });
  const perG = docs.map(d => { const sub = LES.countSub(d); let ok = 0, gr = 0, open = 0;
    ids.forEach(id => { if (!(d.sub && d.sub[id])) return; const g = LES.grade(id, d); if (g) { gr++; if (g.ok) ok++; } else open++; });
    const pS = sub / ids.length, pO = gr ? ok / gr : 1;
    const lv = pS >= .8 && pO >= .7 ? 1 : pS >= .5 && pO >= .5 ? 2 : 3;
    const nx = Object.keys(d.nx || {}).filter(k => k.indexOf("like.") !== 0 && d.nx[k]).length, like = Object.keys(d.nx || {}).filter(k => k.indexOf("like.") === 0).length;
    return {name: d.name, sub, ok, gr, open, pS, pO, lv, nx, like, t: d.t}; });
  return {docs, perQ, perG};
}
const LV = ["", "Hoàn thành tốt", "Hoàn thành", "Chưa hoàn thành"];
const pc = x => Math.round(100 * x) + "%";
function report(){
  const {docs, perQ, perG} = stats(), c = GV.ctx(), n = docs.length || 1;
  const box = document.createElement("div"); box.className = "dd-rep";
  const lvN = [0, 0, 0, 0]; perG.forEach(g => lvN[g.lv]++);
  const avgS = perG.length ? perG.reduce((s, g) => s + g.pS, 0) / perG.length : 0;
  const hard = perQ.filter(x => x.gr >= 2).sort((a, b) => a.ok / a.gr - b.ok / b.gr).slice(0, 3);
  box.innerHTML = `<div class="pg">
   <div class="tools"><button class="btn" data-p type="button">🖨 In / Lưu PDF</button><button class="btn" data-w type="button">📄 Tải báo cáo Word</button><button class="btn" data-x type="button">⬇ Tải Excel (CSV)</button><button class="btn" data-c type="button">✕ Đóng</button></div>
   <h2>Báo cáo kết quả: ${esc(LES.title)}</h2>
   <div>Buổi học: <b>${esc(c.buoi)}</b> · Lúc: ${new Date().toLocaleString("vi-VN")} · Đánh giá theo mức hoàn thành (CV 5588), không phải điểm số.</div>
   <div class="kpi"><div><b>${docs.length}</b>nhóm / học sinh</div><div><b>${pc(avgS)}</b>câu đã nộp (trung bình)</div><div><b>${lvN[1]}</b>Hoàn thành tốt</div><div><b>${lvN[2]}</b>Hoàn thành</div><div><b>${lvN[3]}</b>Chưa hoàn thành</div></div>
   ${hard.length ? `<p>⚠️ Câu nhiều nhóm làm chưa đúng: ${hard.map(x => `<b>${esc(x.label)}</b> (${x.ok}/${x.gr} đúng)`).join("; ")} → nên giảng lại.</p>` : ""}
   ${bieuDo(LES.TASK_IDS, "Biểu đồ tỉ lệ đúng / sai theo từng câu của bài")}
   <h3>1. Kết quả theo nhóm / học sinh</h3>
   <table><tr><th>#</th><th>Nhóm / Học sinh</th><th>Đã nộp</th><th>Câu chấm được: đúng</th><th>Câu tự luận</th><th>Nhận xét / Khen</th><th>Mức</th></tr>
   ${perG.map((g, i) => `<tr class="lv${g.lv}"><td class="n">${i + 1}</td><td>${esc(g.name)}</td><td class="n">${g.sub}/${LES.TASK_IDS.length}</td><td class="n">${g.gr ? g.ok + "/" + g.gr : "–"}</td><td class="n">${g.open}</td><td class="n">${g.nx} / ${g.like}</td><td>${LV[g.lv]}</td></tr>`).join("") || '<tr><td colspan="7">Chưa có bài nộp.</td></tr>'}</table>
   <h3>2. Kết quả theo câu hỏi</h3>
   <table><tr><th>Câu</th><th>Nội dung</th><th>Số nhóm nộp</th><th>Tỉ lệ đúng</th></tr>
   ${perQ.map(x => `<tr><td>${esc(x.label)}</td><td>${esc(x.q.slice(0, 90))}${x.q.length > 90 ? "…" : ""}</td><td class="n">${x.sub}/${docs.length} <span class="bar" style="width:${50 * x.sub / n}px"></span></td><td class="n">${x.gr ? pc(x.ok / x.gr) + " (" + x.ok + "/" + x.gr + ")" : x.type === "open" ? "tự luận" : "–"}</td></tr>`).join("")}</table>
   <p style="font-size:13px;color:#555">Quy ước mức: <b>Hoàn thành tốt</b> – nộp ≥ 80% số câu và đúng ≥ 70% câu chấm được; <b>Hoàn thành</b> – nộp ≥ 50% và đúng ≥ 50%; còn lại <b>Chưa hoàn thành</b>. Giáo viên điều chỉnh khi nhận xét.</p>
  </div>`;
  document.body.appendChild(box);
  box.querySelector("[data-c]").onclick = () => box.remove();
  box.addEventListener("click", e => { if (e.target === box) box.remove(); });
  box.querySelector("[data-p]").onclick = () => window.print();
  box.querySelector("[data-x]").onclick = () => {
    const Q = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
    const rows = [["Báo cáo kết quả", LES.title, "Buổi", c.buoi], [], ["Nhóm / Học sinh", "Đã nộp", "Đúng / chấm được", "Tự luận", "Nhận xét", "Khen", "Mức"]]
      .concat(perG.map(g => [g.name, g.sub + "/" + LES.TASK_IDS.length, g.gr ? g.ok + "/" + g.gr : "", g.open, g.nx, g.like, LV[g.lv]]))
      .concat([[], ["Câu", "Nội dung", "Số nhóm nộp", "Đúng", "Chấm được"]]).concat(perQ.map(x => [x.label, x.q, x.sub, x.gr ? x.ok : "", x.gr || ""]));
    const csv = "﻿" + rows.map(r => r.map(Q).join(",")).join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], {type: "text/csv;charset=utf-8"})); a.download = "bao-cao-" + LES.id + "-" + c.buoi + ".csv"; a.click();
  };
  box.querySelector("[data-w]").onclick = e => word(e.currentTarget, {docs, perQ, perG, c, lvN, hard});
}
/* Báo cáo Word gửi Ban giám hiệu – thể thức NĐ 30/2020/NĐ-CP (dùng KhbdLoi đã nạp trên trang giáo viên) */
function word(nut, R){
  const K = window.KhbdLoi; if (!K) { alert("Chưa nạp được bộ tạo Word, hãy tải lại trang."); return; }
  const {P, T} = K, e = K.esc, d = new Date(), TT = K.TT || {}, dd = TT.diaDanh || "Nhơn Mỹ";
  const lop = (/^ai(\d)/.exec(LES.id) || [])[1] || "";
  const dung = () => {
    const N = [];
    N.push(T([38, 62], [[[P("TRƯỜNG THCS NHƠN MỸ", {giua: 1}), P("<b>TỔ TIN HỌC</b>", {giua: 1}), P("―――――", {giua: 1})],
      [P("<b>CỘNG HOÀ XÃ HỘI CHỦ NGHĨA VIỆT NAM</b>", {giua: 1, co: 12}), P("<b>Độc lập – Tự do – Hạnh phúc</b>", {giua: 1}), P("――――――――――――", {giua: 1})]]], {khung: 0}));
    N.push(P("<i>" + e(dd) + ", ngày " + d.getDate() + " tháng " + (d.getMonth() + 1) + " năm " + d.getFullYear() + "</i>", {phai: 1, truoc: 4}));
    N.push(P("<b>BÁO CÁO</b>", {giua: 1, co: 14, truoc: 10}));
    N.push(P("<b>Kết quả học tập chuyên đề Giáo dục trí tuệ nhân tạo</b>", {giua: 1}));
    N.push(P("<b>" + e(LES.title) + (lop ? " – Lớp " + lop : "") + "</b>", {giua: 1, sau: 8}));
    N.push(P("Kính gửi: Ban Giám hiệu Trường THCS Nhơn Mỹ.", {giua: 1, sau: 8}));
    N.push(P("<b>1. Thông tin chung</b>"));
    N.push(P("- Mã buổi học: " + e(R.c.buoi || "") + "; thời điểm lập báo cáo: " + d.toLocaleString("vi-VN") + "."));
    N.push(P("- Số nhóm / học sinh tham gia: " + R.docs.length + "; số câu hỏi của bài: " + LES.TASK_IDS.length + "."));
    N.push(P("- Hình thức: học trên trang web lớp học, giáo viên dẫn dắt; đánh giá theo mức hoàn thành (Công văn 5588/BGDĐT-GDPT), không cho điểm số."));
    N.push(P("- Minh chứng lưu kèm: tệp Excel (CSV) bài làm của buổi học và tệp báo cáo này."));
    N.push(P("<b>2. Tổng hợp mức hoàn thành</b>", {truoc: 6}));
    const n = R.perG.length || 1, tl = k => Math.round(100 * R.lvN[k] / n) + "%";
    N.push(T([40, 30, 30], [["<b>Mức</b>", "<b>Số nhóm / HS</b>", "<b>Tỉ lệ</b>"],
      ["Hoàn thành tốt", String(R.lvN[1]), tl(1)], ["Hoàn thành", String(R.lvN[2]), tl(2)], ["Chưa hoàn thành", String(R.lvN[3]), tl(3)],
      ["<b>Tổng</b>", "<b>" + R.perG.length + "</b>", "<b>" + (R.perG.length ? "100%" : "0%") + "</b>"]], {dau: 1}));
    N.push(P("<b>3. Kết quả theo nhóm / học sinh</b>", {truoc: 6}));
    N.push(T([7, 37, 14, 16, 12, 14], [["<b>TT</b>", "<b>Nhóm / Học sinh</b>", "<b>Đã nộp</b>", "<b>Đúng / chấm được</b>", "<b>Tự luận</b>", "<b>Mức</b>"]]
      .concat(R.perG.map((g, i) => [String(i + 1), e(g.name || ""), g.sub + "/" + LES.TASK_IDS.length, g.gr ? g.ok + "/" + g.gr : "–", String(g.open), LV[g.lv]]))
      .concat(R.perG.length ? [] : [["", "Chưa có bài nộp", "", "", "", ""]]), {dau: 1, nho: 1}));
    const nxDong = R.docs.map(d => { const L = Object.keys(d.nx || {}).filter(k => k.indexOf("like.") !== 0 && d.nx[k]).map(k => ((LES.TASKS[k] || {}).label || k) + ": " + d.nx[k]);
      const khen = Object.keys(d.nx || {}).filter(k => k.indexOf("like.") === 0).length; return [d.name || "", L, khen]; }).filter(x => x[1].length || x[2]);
    if (nxDong.length) { N.push(P("<i>Nhận xét của giáo viên cho từng nhóm / học sinh:</i>", {truoc: 4}));
      N.push(T([25, 60, 15], [["<b>Nhóm / Học sinh</b>", "<b>Nhận xét</b>", "<b>Số lần khen</b>"]].concat(nxDong.map(x => [e(x[0]), e(x[1].join("; ")), String(x[2])])), {dau: 1, nho: 1})); }
    N.push(P("<b>4. Kết quả theo câu hỏi</b>", {truoc: 6}));
    N.push(T([9, 59, 14, 18], [["<b>Câu</b>", "<b>Nội dung</b>", "<b>Số nhóm nộp</b>", "<b>Tỉ lệ đúng</b>"]]
      .concat(R.perQ.map(x => [e(x.label || ""), e(x.q.slice(0, 160)), x.sub + "/" + R.docs.length, x.gr ? Math.round(100 * x.ok / x.gr) + "% (" + x.ok + "/" + x.gr + ")" : x.type === "open" ? "Tự luận" : "–"])), {dau: 1, nho: 1}));
    N.push(P("<b>5. Nhận xét và đề xuất</b>", {truoc: 6}));
    N.push(P("- " + (R.hard.length ? "Nội dung học sinh còn khó khăn: " + R.hard.map(x => e(x.label) + " (" + x.ok + "/" + x.gr + " đúng)").join("; ") + "; tổ sẽ giảng lại, bổ sung ví dụ ở tiết sau." : "Đa số học sinh nắm được nội dung trọng tâm của bài.")));
    N.push(P("- ……………………………………………………………………………………………"));
    N.push(P("- ……………………………………………………………………………………………"));
    N.push(P("", {}));
    N.push(T([50, 50], [[[P("<b><i>Nơi nhận:</i></b>"), P("- Ban Giám hiệu (để báo cáo);", {co: 11}), P("- Tổ Tin học;", {co: 11}), P("- Lưu: hồ sơ chuyên môn.", {co: 11})],
      [P("<b>NGƯỜI BÁO CÁO</b>", {giua: 1}), P("", {}), P("", {}), P("", {}), P(TT.gv ? "<b>" + e(TT.gv) + "</b>" : "", {giua: 1})]]], {khung: 0}));
    return N;
  };
  const cu = nut.textContent; nut.disabled = true; nut.textContent = "Đang tạo…";
  K.taoBlob({id: LES.id + "-bc", lop, tieuDe: "Báo cáo kết quả – " + LES.title, dung}).then(b => {
    const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "BaoCao-" + LES.id + "-" + (R.c.buoi || "buoi") + ".docx"; a.click();
    nut.textContent = "✓ Đã tải";
  }).catch(x => alert(x.message || x)).then(() => setTimeout(() => { nut.disabled = false; nut.textContent = cu; }, 2000));
}
})();
