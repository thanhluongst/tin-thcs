/* ✅ CHỐT THEO HOẠT ĐỘNG + 📝 NHẬN XÉT TỰ ĐỘNG CẢ LỚP (nạp kèm từ dan-dat.js)
   - Trang giáo viên: cuối mỗi hoạt động có câu hỏi có nút "✅ Chốt hoạt động này" (chốt mọi câu của hoạt động,
     dùng chung khoá chốt từng câu nên máy học sinh thấy đáp án ngay qua kênh tức thì) và "📝 Nhận xét tự động cả lớp"
     (xem trước từng nhóm × câu, sửa từng dòng, rồi "Gửi cho cả lớp" bằng GV.commentMany).
   - Trang học sinh: câu đã chốt có hai nút tự đánh giá "Em làm đúng / Em chưa đúng" (lưu trên máy). */
(function(){
"use strict";
const LES = window.LESSON; if (!LES || !LES.STAGES) return;
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const ACTS = LES.STAGES.flatMap(st => st.acts.filter(a => a.tasks && a.tasks.length).map(a => ({a, st})));
const css = document.createElement("style");
css.textContent = ".chd-bar{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:10px 0 4px;padding:8px 10px;border:2px dashed #0c665e;border-radius:12px;background:#f0fdfa}"
  + ".chd-bar .chd-st{font-weight:600;color:#0c665e}.chd-bar .btn.on{background:#0c665e;color:#fff}"
  + ".chd-tbl{width:100%;border-collapse:collapse;font-size:15px}.chd-tbl td,.chd-tbl th{border-bottom:1px solid #e2e8f0;padding:4px 6px;vertical-align:top;text-align:left}"
  + ".chd-tbl input[type=text]{width:100%;font:inherit;font-size:14px;padding:4px;border:1px solid #cbd5e1;border-radius:6px;box-sizing:border-box}"
  + ".chd-ok{color:#15803d}.chd-bad{color:#b91c1c}.chd-no{color:#92400e}"
  + ".chd-tu{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px;padding-top:6px;border-top:1px dashed #94a3b8;font-size:15px}"
  + ".chd-tu button{font:inherit;font-size:14px;padding:3px 10px;border:1px solid #94a3b8;border-radius:999px;background:#fff;cursor:pointer}"
  + ".chd-tu button[aria-pressed=true]{background:#0c665e;color:#fff;border-color:#0c665e}";
document.head.appendChild(css);

/* ================= HỌC SINH: tự đánh giá câu đã chốt ================= */
if (!window.GV) {
  const buoi = new URLSearchParams(location.search).get("buoi") || "";
  const K = id => "tu-dg|" + LES.id + "|" + buoi + "|" + id;
  const get = id => { try { return localStorage.getItem(K(id)) || ""; } catch(e) { return ""; } };
  const put = (id, v) => { try { v ? localStorage.setItem(K(id), v) : localStorage.removeItem(K(id)); } catch(e) {} };
  const quet = () => document.querySelectorAll("[data-task]").forEach(slot => {
    const kb = [...slot.querySelectorAll(".key")].find(k => k.closest("[data-task]") === slot); if (!kb || kb.hidden) return;
    if (kb.querySelector(".chd-tu")) return;
    const id = slot.dataset.task, w = document.createElement("div"); w.className = "chd-tu";
    w.innerHTML = "🪞 <b>Em so bài mình với đáp án:</b> <button type='button' data-v='dung'>✔ Em làm đúng</button><button type='button' data-v='chua'>✘ Em chưa đúng, em sẽ sửa</button>";
    const ve = () => w.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(get(id) === b.dataset.v)));
    w.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; put(id, get(id) === b.dataset.v ? "" : b.dataset.v); ve(); });
    ve(); kb.appendChild(w);
  });
  new MutationObserver(() => { clearTimeout(quet.t); quet.t = setTimeout(quet, 200); }).observe(document.body, {subtree: true, attributes: true, attributeFilter: ["hidden"], childList: true});
  quet();
  window.ChotHD = {quet};
  return;
}

/* ================= GIÁO VIÊN ================= */
const GV = window.GV;
const daChot = a => a.tasks.every(t => GV.rev(t));
function chot(a, v){
  const o = {}; a.tasks.forEach(t => o[t] = v ? true : null);
  GV.setKeys(o);
  veNut();
}
function veNut(){
  ACTS.forEach(({a}) => { const b = document.querySelector('.chd-bar[data-act="' + a.id + '"]'); if (!b) return;
    const on = daChot(a), n = a.tasks.filter(t => GV.rev(t)).length;
    const bc = b.querySelector("[data-chot]"); bc.textContent = on ? "↩ Bỏ chốt hoạt động này" : "✅ Chốt hoạt động này"; bc.classList.toggle("keybtn", !on);
    b.querySelector(".chd-st").textContent = on ? "Học sinh đang thấy đáp án " + a.tasks.length + " câu" : n ? "Đã chốt " + n + "/" + a.tasks.length + " câu" : "Chưa chốt"; });
}
function gan(){
  if (!GV.ready()) return;
  ACTS.forEach(({a}) => {
    const act = document.getElementById(a.id); if (!act || act.querySelector('.chd-bar[data-act="' + a.id + '"]')) return;
    const w = document.createElement("div"); w.className = "chd-bar"; w.dataset.act = a.id;
    w.innerHTML = "<b>" + esc(a.code) + "</b><button class='btn keybtn' type='button' data-chot title='Mọi máy học sinh thấy ngay đáp án và phần chốt của tất cả câu trong hoạt động này'>✅ Chốt hoạt động này</button>"
      + "<button class='btn' type='button' data-nx title='Máy soạn nhận xét cho từng nhóm, thầy cô sửa rồi gửi'>📝 Nhận xét tự động cả lớp</button><span class='chd-st'></span>";
    w.querySelector("[data-chot]").onclick = () => chot(a, !daChot(a));
    w.querySelector("[data-nx]").onclick = () => moNX(a.tasks, a.code + " " + a.title);
    act.appendChild(w);
  });
  veNut();
}

/* Soạn nhận xét: mỗi nhóm × câu một dòng */
function soan(ids){
  const J = window.ChamNhanh && window.ChamNhanh.judge, rows = [];
  (GV.docs() || []).forEach(d => ids.forEach((id, i) => {
    const nx = d.nx || {}, nop = !!(d.sub && d.sub[id]);
    let kq = "no", text;
    if (!nop) text = "Nhóm chưa nộp câu " + (i + 1) + ". Hoàn thành và nộp ngay nhé!";
    else { const j = J ? J(id, d) : {ok: null}; kq = j.ok === true ? "ok" : j.ok === false ? "bad" : "xem";
      const dai = String((d.ans || {})[id] || "").replace(/<[^>]+>/g, "").trim().length;
      if (j.ok == null && dai && dai < 25) { kq = "bad"; text = "Câu trả lời còn ngắn. Nhóm so với đáp án, viết thêm ý rồi nộp lại nhé."; }
      else text = j.text || "Thầy cô đã xem bài. Nhóm so với đáp án và tự đánh giá nhé."; }
    rows.push({cid: d.clientId, name: d.name, id, i, kq, text, co: !!nx[id], chon: !nx[id]});
  }));
  return rows;
}
function moNX(ids, tieuDe){
  const rows = soan(ids), box = document.createElement("div"); box.className = "dd-rep top chd-nx";
  const KQ = {ok: "<span class='chd-ok'>✔ Đúng</span>", bad: "<span class='chd-bad'>✘ Cần sửa</span>", no: "<span class='chd-no'>⏳ Chưa nộp</span>", xem: "👀 Thầy cô xem"};
  const tk = k => rows.filter(r => r.kq === k).length;
  box.innerHTML = "<div class='pg' style='font-size:16px'><div class='tools'><span class='chd-msg' style='margin-right:auto;color:#0c665e;font-weight:600'></span>"
    + "<button class='btn primary' type='button' data-gui>📨 Gửi cho cả lớp</button><button class='btn' type='button' data-c>✕ Đóng</button></div>"
    + "<h2>📝 Nhận xét tự động · " + esc(tieuDe) + "</h2>"
    + "<p>" + (GV.docs() || []).length + " nhóm · " + tk("ok") + " đúng · " + tk("bad") + " cần sửa · " + tk("no") + " chưa nộp. Sửa dòng nào cũng được; bỏ dấu ✓ để không gửi dòng đó. Dòng đã có nhận xét được bỏ chọn sẵn.</p>"
    + (rows.length ? "<table class='chd-tbl'><tr><th>✓</th><th>Nhóm</th><th>Câu</th><th>Kết quả</th><th>Nhận xét sẽ gửi</th></tr>"
      + rows.map((r, k) => "<tr data-k='" + k + "'><td><input type='checkbox' data-on" + (r.chon ? " checked" : "") + "></td><td><b>" + esc(r.name) + "</b></td><td>" + (r.i + 1) + "</td><td>" + KQ[r.kq] + (r.co ? " · <small>đã có NX</small>" : "")
        + "</td><td><input type='text' data-t value='" + esc(r.text) + "'></td></tr>").join("") + "</table>" : "<p>Chưa có nhóm nào trong buổi.</p>") + "</div>";
  document.body.appendChild(box);
  const msg = m => { box.querySelector(".chd-msg").textContent = m; };
  box.querySelector("[data-c]").onclick = () => box.remove();
  const bg = box.querySelector("[data-gui]");
  bg.onclick = async () => {
    const by = {};
    box.querySelectorAll("tr[data-k]").forEach(tr => { const r = rows[+tr.dataset.k], t = tr.querySelector("[data-t]").value.trim();
      if (!tr.querySelector("[data-on]").checked || !t) return;
      const s = by[r.cid] = by[r.cid] || {}; s[r.id] = t; if (r.kq === "ok") s["like." + r.id] = "Thích"; });
    const list = Object.keys(by).map(cid => ({cid, set: by[cid]}));
    if (!list.length) { msg("Chưa chọn dòng nào để gửi."); return; }
    bg.disabled = true; msg("Đang gửi cho " + list.length + " nhóm…");
    try { await GV.commentMany(list, (i, n) => msg("Đang gửi " + i + "/" + n + "…")); msg("✓ Đã gửi nhận xét cho " + list.length + " nhóm."); }
    catch (er) { msg("Chưa gửi được: " + (er.message || er)); bg.disabled = false; }
  };
}
document.addEventListener("gv-update", () => { gan(); veNut(); });
setInterval(gan, 1500);
window.ChotHD = {chot, moNX, soan, veNut};
})();
