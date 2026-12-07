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
const moOf = rev => { let m = 0; Object.keys(rev || {}).forEach(k => { const x = /^mo\.(\d+)$/.exec(k); if (x && rev[k]) m = Math.max(m, +x[1]); }); return m; };
const css = document.createElement("style");
css.textContent = `
.dd-wait{margin:18px 0;padding:18px;border:3px dashed var(--accent,#0c665e);border-radius:16px;text-align:center;font-weight:700;font-size:18px;color:var(--accent,#0c665e);background:#f0fdfa}
.dd-wait span{display:inline-block;animation:ddp 1.4s infinite}@keyframes ddp{50%{transform:scale(1.25)}}
.dd-new{animation:ddn 2.4s ease}@keyframes ddn{0%{box-shadow:0 0 0 6px #fbbf24}100%{box-shadow:0 0 0 0 transparent}}
.toc a.dd-off{opacity:.35;pointer-events:none}
.dd-pan{position:sticky;top:0;margin:10px auto;max-width:900px;z-index:320;background:#fff;border:2px solid var(--accent,#0c665e);border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.18);padding:10px 12px;width:calc(100% - 24px);font-size:14px}
.dd-pan h4{margin:0 0 6px;display:flex;justify-content:space-between;align-items:center;font-size:15px}
.dd-pan .row{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px}
.dd-pan select{max-width:100%;font:inherit;padding:4px}
.dd-pan .cur{font-weight:700;color:var(--accent,#0c665e)}
.dd-pan.min .body{display:none}
#ghi-mo-dau,li:has(> a[href="#ghi-mo-dau"]),a[href="#ghi-mo-dau"]{display:none!important}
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
  /* Hoạt động chính có id (hd-…, ghi-…); khối phụ không id (video, hình khởi động, gắn nhãn…) đi kèm hoạt động chính ngay sau nó */
  const all = [...document.querySelectorAll("main section.part:not(#theo-doi) .act")];
  const main = all.filter(a => a.id), useId = main.length === N;
  const acts = useId ? main : all;
  const grp = []; if (useId) { let k = 0; all.forEach(a => { if (a.id) k = acts.indexOf(a); else { const nx = all.slice(all.indexOf(a)).find(x => x.id); k = nx ? acts.indexOf(nx) : acts.length - 1; } grp.push([a, k]); }); } else all.forEach((a, i) => grp.push([a, i]));
  if (acts.length !== N) console.warn("dan-dat: số hoạt động trên trang (" + acts.length + ") khác STAGES (" + N + ")");
  let last = -1, wait = null;
  function apply(lim){
    grp.forEach(([a, i]) => { a.hidden = lim > 0 && i >= lim; });
    document.querySelectorAll("main section.part:not(#theo-doi)").forEach(s => {
      const as = [...s.querySelectorAll(".act")]; s.hidden = lim > 0 && as.length && as.every(a => a.hidden);
      const t = document.querySelector('.toc a[data-stage="' + s.id + '"]'); if (t) t.classList.toggle("dd-off", s.hidden); });
    if (wait) { wait.remove(); wait = null; }
    if (lim > 0 && lim < acts.length) {
      wait = document.createElement("div"); wait.className = "dd-wait";
      wait.innerHTML = '<span>⏳</span> Em làm xong các hoạt động trên rồi chờ thầy cô mở hoạt động tiếp theo nhé!';
      acts[lim - 1].after(wait);
    }
    if (lim > last && last >= 0 && lim > 0) { const a = acts[lim - 1]; a.classList.remove("dd-new"); void a.offsetWidth; a.classList.add("dd-new");
      setTimeout(() => a.scrollIntoView({behavior: "smooth", block: "start"}), 150); if (window.FX) FX.play("ding"); }
    last = lim;
  }
  document.addEventListener("hs-rev", e => { const d = e.detail || {}; apply(d.online ? Math.min(moOf(d.rev), acts.length) : 0); });
  return;
}

/* ================= GIÁO VIÊN ================= */
const GV = window.GV;
/* Gợi ý trước khi đăng nhập: các công cụ chỉ hiện sau khi nhập mã giáo viên và mở buổi học */
(function(){ const dn = document.getElementById("dang-nhap"), app = document.getElementById("app"); if (!dn || !app || !app.hidden) return;
  const h = document.createElement("div");
  h.style.cssText = "margin:0 0 12px;padding:10px 14px;border-radius:12px;background:#fff7e0;border:1px solid #f59e0b;font-size:15px;line-height:1.5";
  h.innerHTML = "🔑 Nhập <b>mã giáo viên</b> và <b>mã buổi học</b> rồi nhấn <b>Enter</b> (hoặc <b>Mở buổi học</b>) để hiện: <b>mã QR + link gửi nhóm lớp</b>, <b>tiến trình dạy học</b>, <b>trình chiếu</b>, <b>🧭 Dẫn dắt lớp</b> (học sinh thấy đến đâu do thầy cô mở), <b>📊 báo cáo</b>. Máy sẽ nhớ cho lần sau.";
  const t = dn.querySelector("h2,h3"); if (t) t.after(h); else dn.prepend(h);
  new MutationObserver(() => { if (!app.hidden) h.remove(); }).observe(app, {attributes: true, attributeFilter: ["hidden"]}); })();
const pan = document.createElement("div"); pan.className = "dd-pan"; pan.hidden = true;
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
  const a = curAct(); const ids = a ? [...new Set([...a.querySelectorAll("[data-task]")].map(e => e.dataset.task))].filter(id => LES.TASKS[id]) : [];
  const docs = GV.docs() || [], T = LES.TASKS, txt = h => String(h || "").replace(/<[^>]+>/g, "");
  const box = document.createElement("div"); box.className = "dd-rep"; box.style.zIndex = 99999;
  const tieuDe = ((document.querySelector(".chieu-part") || {}).textContent || "Hoạt động đang chiếu").trim();
  const q = id => { const t = T[id]; let sub = 0, ok = 0, gr = 0; const dem = {}, tl = [];
    docs.forEach(d => { if (!(d.sub && d.sub[id])) return; sub++; const g = LES.grade(id, d); if (g) { gr++; if (g.ok) ok++; }
      if (t.type === "mcq" && d.mcq && d.mcq[id] != null) dem[d.mcq[id]] = (dem[d.mcq[id]] || 0) + 1;
      else if (d.ans && d.ans[id]) tl.push([d.name, d.ans[id]]); else if (g) tl.push([d.name, g.ok ? "✔ đúng" : "✘ chưa đúng"]); });
    let h = `<h3>${esc(t.label || id)}. ${esc(txt(t.q).slice(0, 200))}</h3><div>Đã nộp: <b>${sub}/${docs.length}</b>${gr ? ` · Đúng: <b>${ok}/${gr}</b> (${pc(ok / gr)})` : ""}</div>`;
    if (t.type === "mcq") h += "<table>" + t.o.map((o, k) => `<tr${k === t.a ? ' class="lv1"' : ""}><td>${"ABCDEFGH"[k]}. ${esc(txt(o))}${k === t.a ? " ✔" : ""}</td><td class="n" style="width:80px">${dem[k] || 0}</td><td style="width:220px"><span class="bar" style="width:${sub ? 200 * (dem[k] || 0) / sub : 0}px"></span></td></tr>`).join("") + "</table>";
    else if (tl.length) h += "<table>" + tl.map(([n, v]) => `<tr><td style="width:180px"><b>${esc(n)}</b></td><td>${esc(txt(v))}</td></tr>`).join("") + "</table>";
    return h; };
  box.innerHTML = `<div class="pg" style="font-size:18px"><div class="tools"><button class="btn" data-r type="button">↻ Cập nhật</button><button class="btn" data-c type="button">✕ Đóng</button></div>
   <h2>📊 Thống kê: ${esc(tieuDe)}</h2><div>Buổi ${esc(GV.ctx().buoi || "")} · ${docs.length} nhóm/học sinh</div>
   ${ids.length ? ids.map(q).join("") : "<p>Hoạt động này không có câu hỏi để thống kê.</p>"}</div>`;
  document.body.appendChild(box);
  box.querySelector("[data-c]").onclick = () => box.remove();
  box.querySelector("[data-r]").onclick = () => { box.remove(); thongKeHD(); };
  box.addEventListener("click", e => { if (e.target === box) box.remove(); });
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
    N.push(T([42, 58], [[[P("TRƯỜNG THCS NHƠN MỸ", {giua: 1}), P("<b>TỔ TIN HỌC</b>", {giua: 1}), P("―――――", {giua: 1})],
      [P("<b>CỘNG HOÀ XÃ HỘI CHỦ NGHĨA VIỆT NAM</b>", {giua: 1}), P("<b>Độc lập – Tự do – Hạnh phúc</b>", {giua: 1}), P("――――――――――――", {giua: 1})]]], {khung: 0}));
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
