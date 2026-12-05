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
.dd-pan{position:fixed;left:12px;bottom:12px;z-index:320;background:#fff;border:2px solid var(--accent,#0c665e);border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.18);padding:10px 12px;width:min(370px,calc(100vw - 24px));font-size:14px}
.dd-pan h4{margin:0 0 6px;display:flex;justify-content:space-between;align-items:center;font-size:15px}
.dd-pan .row{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px}
.dd-pan select{max-width:100%;font:inherit;padding:4px}
.dd-pan .cur{font-weight:700;color:var(--accent,#0c665e)}
.dd-pan.min .body{display:none}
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
  const acts = [...document.querySelectorAll("main section.part:not(#theo-doi) .act")];
  if (acts.length !== N) console.warn("dan-dat: số hoạt động trên trang (" + acts.length + ") khác STAGES (" + N + ")");
  let last = -1, wait = null;
  function apply(lim){
    acts.forEach((a, i) => { a.hidden = lim > 0 && i >= lim; });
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
document.body.appendChild(pan);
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
   <div class="tools"><button class="btn" data-p type="button">🖨 In / Lưu PDF</button><button class="btn" data-x type="button">⬇ Tải Excel (CSV)</button><button class="btn" data-c type="button">✕ Đóng</button></div>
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
}
})();
