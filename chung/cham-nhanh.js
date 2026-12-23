/* ⚡ CHẤM NHANH (trang giáo viên) – nhận xét tự động cả lớp, khen 3 mức, yêu cầu nhóm sai làm lại
   📂 HỌC TIẾP BUỔI TRƯỚC (trang giáo viên) – các buổi đã dạy, link mời học tiếp, thả tên chọn nhầm
   - Câu chấm được (trắc nghiệm, kéo thả, sắp xếp…): dùng LESSON.grade + LESSON.autoComment.
   - Câu tự luận: chấm theo từ khoá. Từ khoá lấy ở task.kw (["a|b", "c"]) hoặc tự lấy các chữ <b>in đậm</b> trong đáp án task.k.
   - Khoá trong nhận xét của nhóm: "<câu>" nhận xét, "like.<câu>" khen, "lai.<câu>" = thời điểm yêu cầu làm lại.
   - Khen cả lớp: khoá chốt "kl.<số câu khen>.<thời điểm>" (máy học sinh hiện pháo giấy + lời khen). */
(function(){
"use strict";
const LES = window.LESSON || {}, TASKS = LES.TASKS || {};
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const fold = s => " " + String(s || "").replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/gi, " ").normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";
const plain = s => String(s || "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&[a-z]+;/gi, "").trim();
const KHEN_LOP = ["Cả lớp làm rất tốt! 👏", "Các nhóm hợp tác rất tích cực! 🤝", "Cả lớp hoàn thành xuất sắc hoạt động này! 🌟", "Thầy cô rất tự hào về cả lớp! 💪"];
const OK_MSG = ["Tốt lắm! Nhóm đã trả lời đúng. 👍", "Chính xác! Nhóm làm rất tốt.", "Rất tốt, nhóm nắm vững kiến thức này!"];
const STOP = new Set(["co", "khong", "dung", "sai", "yes", "no", "va", "la"]);
const pick = (a, i) => a[Math.abs(i) % a.length];
const hash = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; };

/* Từ khoá của câu tự luận: [{show, alts:[folded]}] */
const KW = {};
function keywords(id){
  if (KW[id]) return KW[id];
  const t = TASKS[id] || {}; let raw = [];
  if (Array.isArray(t.kw)) raw = t.kw;
  else if (t.k) raw = [...String(t.k).matchAll(/<b>([\s\S]*?)<\/b>/gi)].map(m => plain(m[1]).replace(/[.,;:!?]+$/, ""));
  const seen = new Set(), out = [];
  raw.forEach(r => { const alts = String(r).split("|").map(x => fold(x).trim()).filter(x => x && (x.length >= 3 || /\d/.test(x)) && !STOP.has(x));
    if (!alts.length || seen.has(alts[0])) return; seen.add(alts[0]); out.push({show: String(r).split("|")[0].trim(), alts}); });
  return KW[id] = out.slice(0, 10);
}
function hit(ans, alt){
  if (ans.indexOf(" " + alt + " ") >= 0) return true;
  const w = alt.split(" "); if (w.length < 2) return false;
  return w.filter(x => ans.indexOf(" " + x + " ") >= 0).length >= Math.ceil(w.length * .7);
}
/* Kết quả một nhóm ở một câu: {ok: true|false|null, text, why} – null = máy không tự chấm được, thầy cô xem */
function judge(id, d){
  const t = TASKS[id]; if (!t || !(d.sub && d.sub[id])) return {ok: null};
  const mau = (LES.NX_MAU || {})[id] || {}, h = hash((d.clientId || "") + id);
  if (t.type !== "open") {
    const g = LES.grade ? LES.grade(id, d) : null; if (!g) return {ok: null};
    if (g.ok) return {ok: true, text: (mau.ok && mau.ok[0]) || pick(OK_MSG, h)};
    return {ok: false, text: (LES.autoComment && LES.autoComment(id, d)) || (mau.fix && mau.fix[0]) || "Nhóm xem lại câu này nhé: còn chỗ chưa đúng."};
  }
  const kws = keywords(id); if (!kws.length) return {ok: null, why: "Câu này chưa có từ khoá để máy chấm"};
  const raw = String((d.ans || {})[id] || ""), ans = fold(raw);
  if (plain(raw).length < 6) return {ok: false, text: "Câu trả lời còn quá ngắn. Nhóm viết đầy đủ ý hơn rồi nộp lại nhé."};
  const thieu = kws.filter(k => !k.alts.some(a => hit(ans, a))), co = kws.length - thieu.length;
  const can = kws.length <= 2 ? kws.length : Math.ceil(kws.length * .5);
  if (co >= can) return {ok: true, text: (mau.ok && mau.ok[0]) || (thieu.length ? pick(OK_MSG, h) + " Có thể bổ sung thêm ý về: " + thieu.slice(0, 2).map(k => "“" + k.show + "”").join(", ") + "." : pick(OK_MSG, h))};
  return {ok: false, text: "Nhóm cần bổ sung: câu trả lời còn thiếu ý về " + thieu.slice(0, 2).map(k => "“" + k.show + "”").join(", ") + (thieu.length > 2 ? "…" : ".") + " Nhóm xem lại rồi nộp lại nhé."};
}

/* Dấu của câu trả lời (giống dauBai trong hs.js), gắn vào "lai.<câu>" = "<thời điểm>.<dấu>" */
function dauBai(id, d){ return (hash(JSON.stringify(["ans","mcq","sort","match","order"].map(f => d[f] && d[f][id] != null ? d[f][id] : null))) >>> 0).toString(36); }
/* Danh sách cần gửi cho các câu ids. o.lai: nhóm sai phải làm lại; o.chiKhen: chỉ khen nhóm đúng */
function plan(ids, o){
  const GV = window.GV, out = [], now = String(Date.now()); let dung = 0, sai = 0, bo = 0;
  (GV.docs() || []).forEach(d => {
    const set = {}, nx = d.nx || {};
    ids.forEach(id => {
      if (!(d.sub && d.sub[id])) return;
      const lai = nx["lai." + id], dau = dauBai(id, d), [lt, ld] = String(lai || "").split("."), nopLai = !!lai && (ld ? ld !== dau : (d.t || 0) > +lt);
      if (o.chiKhen) { const j = judge(id, d); if (j.ok && !nx["like." + id]) { set["like." + id] = "Thích"; dung++; } return; }
      if (nx[id] && !nopLai) return;           /* thầy cô đã nhận xét, nhóm chưa nộp lại: giữ nguyên */
      const j = judge(id, d); if (j.ok == null) { bo++; return; }
      set[id] = j.text;
      if (j.ok) { dung++; if (!nx["like." + id]) set["like." + id] = "Thích"; if (lai) set["lai." + id] = ""; }
      else { sai++; if (o.lai || nopLai) set["lai." + id] = now + "." + dau; }
    });
    if (Object.keys(set).length) out.push({cid: d.clientId, set});
  });
  return {list: out, dung, sai, bo};
}
let busy = false;
async function run(ids, o, msg){
  if (busy) return; busy = true;
  try {
    const p = plan(ids, o || {});
    if (!p.list.length) { msg(o && o.chiKhen ? "Không còn nhóm làm đúng nào chưa được khen." : "Mọi bài đã nộp đều đã có nhận xét." + (p.bo ? " (" + p.bo + " bài tự luận chưa có từ khoá: thầy cô nhận xét tay)" : "")); return; }
    msg("Đang gửi cho " + p.list.length + " nhóm…");
    await window.GV.commentMany(p.list, (i, n) => msg("Đang gửi " + i + "/" + n + "…"));
    msg("✓ Đã gửi cho " + p.list.length + " nhóm" + (o && o.chiKhen ? " (khen " + p.dung + ")" : ": " + p.dung + " đúng, " + p.sai + " cần sửa" + (o && o.lai && p.sai ? " (đã mời sửa lại)" : "")) + (p.bo ? " · " + p.bo + " bài cần thầy cô xem" : "") + ".");
  } catch (e) { msg("Chưa gửi được: " + (e.message || e)); }
  finally { busy = false; }
}
function khenLop(i){
  const K = window.GV.keys(), o = {};
  Object.keys(K).forEach(k => { if (/^kl\./.test(k)) o[k] = null; });
  o["kl." + i + "." + Date.now().toString(36)] = true;
  window.GV.setKeys(o);
}

/* Tự động: mỗi lần trang giáo viên tải bài mới, nhận xét bài vừa nộp / nộp lại (bật bằng ô "🤖 Tự động") */
const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch(e) { return null; } };
const autoOn = () => ls("cham-tu-dong") === "1", laiOn = () => ls("cham-lai") !== "0";
let autoT = null;
document.addEventListener("gv-update", () => {
  if (!autoOn() || !window.GV || !window.GV.ready()) return;
  clearTimeout(autoT); autoT = setTimeout(() => run(Object.keys(TASKS), {lai: laiOn()}, m => { const s = document.querySelectorAll(".cn-msg"); s.forEach(x => x.textContent = "🤖 " + m); }), 4000);
});

/* Thanh nút đặt trên bảng thống kê / khung "Lớp trả lời" */
function bar(ids){
  const w = document.createElement("div"); w.className = "cn-bar";
  w.innerHTML = '<b>⚡ Chấm nhanh</b>'
    + '<button class="btn primary" type="button" data-cn="auto" title="Mỗi nhóm nhận lời nhận xét riêng theo kết quả; nhóm đúng được khen. Nhóm đã có nhận xét thì giữ nguyên.">⚡ Nhận xét tự động cả lớp</button>'
    + '<label title="Nhóm làm sai: bài vẫn tính là đã nộp, máy học sinh hiện lời mời sửa; nộp lại đúng sẽ được khen khi chạy lại hoặc bật Tự động"><input type="checkbox" data-cn="lai"' + (laiOn() ? " checked" : "") + "> 🔁 Nhóm sai làm lại</label>"
    + '<button class="btn" type="button" data-cn="khen">⭐ Khen mọi nhóm làm đúng</button>'
    + '<span class="cn-kl"><select data-cn="klm" aria-label="Lời khen cả lớp">' + KHEN_LOP.map((x, i) => '<option value="' + i + '">' + esc(x) + "</option>").join("") + '</select><button class="btn" type="button" data-cn="kl">🎉 Khen cả lớp</button></span>'
    + '<label title="Bài mới nộp / nộp lại được nhận xét ngay, không cần bấm"><input type="checkbox" data-cn="tu"' + (autoOn() ? " checked" : "") + "> 🤖 Tự động cho bài mới nộp</label>"
    + '<span class="cn-msg" role="status"></span>';
  const msg = m => { w.querySelector(".cn-msg").textContent = m; };
  w.querySelector('[data-cn="auto"]').onclick = () => run(ids, {lai: w.querySelector('[data-cn="lai"]').checked}, msg);
  w.querySelector('[data-cn="lai"]').onchange = e => ls("cham-lai", e.target.checked ? "1" : "0");
  w.querySelector('[data-cn="khen"]').onclick = () => run(ids, {chiKhen: true}, msg);
  w.querySelector('[data-cn="kl"]').onclick = () => { khenLop(+w.querySelector('[data-cn="klm"]').value); msg("🎉 Đã gửi lời khen tới mọi máy trong lớp."); };
  w.querySelector('[data-cn="tu"]').onchange = e => { ls("cham-tu-dong", e.target.checked ? "1" : "0"); msg(e.target.checked ? "Đã bật: bài mới nộp được nhận xét tự động." : "Đã tắt tự động."); if (e.target.checked) document.dispatchEvent(new Event("gv-update")); };
  return w;
}
/* Gợi ý trước khi gửi: ô nhận xét còn trống hiện lời máy sẽ gửi */
function hint(root){
  const D = (window.GV && window.GV.docs()) || [];
  root.querySelectorAll(".tk-q[data-id]").forEach(q => { const id = q.dataset.id;
    q.querySelectorAll("tr[data-cid]").forEach(tr => { const d = D.find(x => x.clientId === tr.dataset.cid), ip = tr.querySelector("[data-nx]"); if (!d || !ip || ip.value) return;
      const j = judge(id, d); if (j.text) ip.placeholder = (j.ok ? "✔ " : "✘ ") + j.text;
      if (d.nx && d.nx["lai." + id]) { const td = tr.querySelector("td"); if (td && !td.querySelector(".cn-lai")) td.insertAdjacentHTML("beforeend", ' <span class="cn-lai" title="Đã yêu cầu làm lại">🔁</span>'); } }); });
}

/* ---------- 📂 Học tiếp buổi trước ---------- */
function linkTiep(buoi){ const u = new URL("index.html", location.href); u.search = ""; u.searchParams.set("buoi", buoi); u.searchParams.set("tiep", "1");
  const R = (window.APP_CONFIG || {}).RIENG; if (R) { u.searchParams.set("sv", R.sv); if (R.fb) u.searchParams.set("fb", R.fb); } return u.toString(); }
const fmt = t => t ? new Date(t).toLocaleString("vi-VN", {day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit"}) : "";
async function moiHocTiep(){
  const GV = window.GV, buoi = GV.ctx().buoi, l = linkTiep(buoi);
  const box = document.createElement("div"); box.className = "dd-rep top"; let img = "";
  try { const q = window.qrcode(0, "M"); q.addData(l); q.make(); img = '<img alt="Mã QR học tiếp" style="width:min(40vh,300px);image-rendering:pixelated" src="' + q.createDataURL(6, 2) + '">'; } catch (e) {}
  box.innerHTML = '<div class="pg"><div class="tools"><span class="cn-msg" style="margin-right:auto"></span><button class="btn" data-r type="button">↻</button><button class="btn" data-c type="button">✕ Đóng</button></div>'
    + "<h2>📂 Học tiếp buổi " + esc(buoi) + "</h2><p>Học sinh mở link (hoặc quét mã), <b>chọn đúng tên nhóm đã làm buổi trước</b> là bài cũ hiện lại để làm tiếp. Tên đã có máy chọn sẽ khoá lại; chọn nhầm thì bấm <b>Thả tên</b>.</p>"
    + '<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start"><div style="text-align:center">' + img + '</div><div style="flex:1;min-width:260px">'
    + '<div style="display:flex;gap:6px"><input readonly value="' + esc(l) + '" style="flex:1;font:inherit;font-size:14px;padding:6px;border:1px solid #94a3b8;border-radius:8px"><button class="btn primary" type="button" data-cl>📋 Chép link</button></div>'
    + '<div class="cn-ds" style="margin-top:10px">Đang tải danh sách…</div></div></div></div>';
  document.body.appendChild(box);
  const msg = m => { box.querySelector(".cn-msg").textContent = m; };
  const ve = async () => { const ds = box.querySelector(".cn-ds");
    try { const L = await GV.roster(); L.sort((a, b) => String(a.group).localeCompare(String(b.group), "vi", {numeric: true}));
      ds.innerHTML = L.length ? "<table><tr><th>Nhóm / Học sinh</th><th>Đã nộp</th><th>Lần cuối</th><th>Trạng thái</th></tr>" + L.map(x => "<tr><td><b>" + esc(x.group) + "</b></td><td class=\"n\">" + x.n + "</td><td>" + fmt(x.t) + "</td><td>"
        + (x.claimed ? '✅ Đã có máy nhận <button class="btn" type="button" data-th="' + esc(x.cid) + '">Thả tên</button>' : "Chưa nhận") + ' <button class="btn" type="button" data-doi="' + esc(x.cid) + '">🔄 Cho chọn lại</button></td></tr>').join("") + "</table>" : "<p>Buổi này chưa có bài nộp.</p>";
      ds.querySelectorAll("[data-doi]").forEach(b => b.onclick = async () => { if (!GV.choChonLai) return; await GV.choChonLai(b.dataset.doi, b); ve(); });
      ds.querySelectorAll("[data-th]").forEach(b => b.onclick = async () => { b.disabled = true; try { await GV.release(b.dataset.th); msg("✓ Đã thả tên"); ve(); } catch (e) { msg(e.message); b.disabled = false; } });
    } catch (e) { ds.textContent = "Chưa tải được: " + e.message; } };
  ve();
  box.querySelector("[data-r]").onclick = ve;
  box.querySelector("[data-cl]").onclick = e => { const b = e.currentTarget; (navigator.clipboard ? navigator.clipboard.writeText(l) : Promise.reject()).then(() => { b.textContent = "✓ Đã chép"; }, () => prompt("Chép link:", l)); };
  box.querySelector("[data-c]").onclick = () => box.remove(); box.addEventListener("click", e => { if (e.target === box) box.remove(); });
}
/* Ô đăng nhập giáo viên: tự hiện các buổi đã dạy bài này, mỗi buổi có nút ▶ Làm tiếp (mở lại mã đó, link học sinh thành link học tiếp) */
window.API_norm = window.API_norm || (s => window.API ? API.normSession(s) : String(s || "").trim().toUpperCase());
function buoiCu(){
  const login = document.getElementById("login"), buoiIn = document.getElementById("buoi"), pinIn = document.getElementById("pin"), gen = document.getElementById("gen");
  if (!login || !buoiIn || document.querySelector(".cn-buoi")) return;
  /* Hướng dẫn chọn đúng cách mở buổi: bài mới → Tạo mã mới; dạy tiếp tiết 2, 3 → Làm tiếp */
  const act = login.closest(".act");
  if (act && !act.querySelector(".cn-hd")) { const hd = document.createElement("div"); hd.className = "cn-hd";
    hd.innerHTML = '<div class="cn-hd-o moi"><b>🆕 Dạy bài mới (tiết 1) hoặc bài chỉ có 1 tiết</b>Bấm <b>Tạo mã mới</b> → <b>Mở buổi học</b>. Học sinh bắt đầu làm từ đầu.</div>'
      + '<div class="cn-hd-o tiep"><b>▶ Dạy tiếp tiết 2, tiết 3 của bài đã dạy tuần trước</b>Không tạo mã mới. Nhập mã giáo viên, chọn buổi cũ của lớp đó trong danh sách bên dưới rồi bấm <b>▶ Làm tiếp</b> (giữ mã cũ), '
      + 'hoặc gõ mã mới (vd <b>9A8-T15</b>) rồi bấm <b>➕ Mã mới, nối tiếp</b>. Học sinh chọn lại tên và làm tiếp bài đang dở.</div>';
    act.insertBefore(hd, act.firstChild); }
  if (act) act.querySelectorAll("p.status").forEach(p => { if (/Mỗi lớp, mỗi tiết/.test(p.textContent)) p.innerHTML = "Mỗi <b>lớp</b> dùng mã buổi riêng để bài làm không lẫn vào nhau. Bài dạy nhiều tiết thì các tiết sau <b>làm tiếp</b> trên buổi cũ (xem khung xanh lá ở trên). Muốn xem lại bài của buổi cũ, nhập lại đúng mã buổi đó."; });
  if (gen) gen.title = "Chỉ dùng khi dạy bài mới (tiết 1) hoặc bài 1 tiết. Dạy tiếp tiết 2, 3: chọn buổi cũ bên dưới, bấm ▶ Làm tiếp";
  const w = document.createElement("div"); w.className = "cn-buoi";
  w.innerHTML = '<div class="cn-list"></div>';
  (login.closest(".row") || login).after(w);
  const L = w.querySelector(".cn-list"); let DS = null, daPin = "";
  const tai = async () => {
    const pin = (pinIn && pinIn.value) || window.GV.pin(); if (!pin || pin === daPin) return; daPin = pin;
    L.textContent = "Đang tìm các buổi đã dạy bài này…";
    try { DS = await window.GV.sessions(pin);
      if (!DS.length) { L.innerHTML = '<div class="sm">Bài này chưa dạy buổi nào: bấm <b>Tạo mã mới</b> để bắt đầu.</div>'; return; }
      L.innerHTML = '<div class="cn-h">📚 Bài này đã dạy ' + DS.length + ' buổi. Dạy tiếp lớp nào thì bấm <b>▶ Làm tiếp</b> của buổi đó (học sinh giữ nguyên bài đang làm dở):</div>'
        + DS.slice(0, 12).map(x => { const t = window.GV.tiet(x.ma);
          return '<div class="cn-b"><span><b>' + esc(x.ma) + "</b>" + (t ? " · đang ở tiết " + t : "") + " · " + x.nhom + " nhóm · " + x.nop + " câu đã nộp · " + fmt(x.dau) + (fmt(x.cuoi) !== fmt(x.dau) ? " → " + fmt(x.cuoi) : "")
            + '</span><span class="cn-nut"><button class="btn primary" type="button" data-tiep="' + esc(x.ma) + '" data-t="' + ((t || 1) + 1) + '">▶ Làm tiếp (tiết ' + ((t || 1) + 1) + ')</button>'
            + '<button class="btn" type="button" data-moi="' + esc(x.ma) + '" data-t="' + ((t || 1) + 1) + '" title="Tạo mã buổi mới (vd 9A8-T15) nhưng học sinh vẫn làm tiếp bài của buổi này">➕ Mã mới, nối tiếp</button>'
            + '<button class="btn" type="button" data-xem="' + esc(x.ma) + '">Xem lại</button></span></div>'; }).join("")
        + '<div class="sm"><a href="../tong-quan/" target="_blank" rel="noopener">📋 Xem tổng quan mọi buổi đang dạy</a></div>'
        + '<div class="sm">Dạy <b>lớp khác</b> hoặc bắt đầu lại từ đầu thì bấm <b>Tạo mã mới</b>.</div>';
      L.querySelectorAll("[data-tiep]").forEach(b => b.onclick = () => { window.GV.tiep(b.dataset.tiep, b.dataset.t); buoiIn.value = b.dataset.tiep; login.click(); });
      L.querySelectorAll("[data-moi]").forEach(b => b.onclick = () => {
        const cu = b.dataset.moi, go = (buoiIn.value || "").trim(), dung = go && !DS.some(x => x.ma === window.API_norm(go));
        const ma = window.API_norm(dung ? go : (prompt("Nhập mã buổi học MỚI (học sinh sẽ làm tiếp bài của buổi " + cu + "):", cu.replace(/\d+$/, n => +n + 1)) || ""));
        if (!ma) return; if (ma === cu) { b.parentNode.querySelector("[data-tiep]").click(); return; }
        window.GV.noi(ma, cu, b.dataset.t); buoiIn.value = ma; login.click(); });
      L.querySelectorAll("[data-xem]").forEach(b => b.onclick = () => { buoiIn.value = b.dataset.xem; login.click(); });
    } catch (e) { daPin = ""; L.textContent = e.message; } };
  if (pinIn) { pinIn.addEventListener("change", tai); pinIn.addEventListener("keydown", e => { if (e.key === "Enter") tai(); }); }
  tai();
  /* Tạo mã mới khi bài đã có buổi dạy: nhắc làm tiếp */
  if (gen) gen.addEventListener("click", () => { if (!DS || !DS.length) return;
    let n = w.querySelector(".cn-nhac"); if (!n) { n = document.createElement("div"); n.className = "cn-nhac"; L.before(n); }
    n.innerHTML = "⚠ Bài này đã có buổi <b>" + esc(DS[0].ma) + "</b>. Nếu đang dạy tiếp lớp đó (tiết 2…), bấm <b>▶ Làm tiếp</b> bên dưới thay vì tạo mã mới."; });
}

const css = document.createElement("style");
css.textContent = ".cn-bar{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:8px 0;padding:8px 10px;border:2px solid #0c665e;border-radius:12px;background:#e6f4f1;font-size:15px}"
  + ".cn-bar label{display:inline-flex;gap:4px;align-items:center;cursor:pointer}.cn-bar select{font:inherit;font-size:14px;padding:3px;border-radius:6px;max-width:260px}.cn-kl{display:inline-flex;gap:4px}"
  + ".cn-hd{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;margin-bottom:12px}.cn-hd-o{padding:8px 12px;border-radius:10px;font-size:14.5px;line-height:1.45}.cn-hd-o b:first-child{display:block;font-size:15.5px;margin-bottom:2px}.cn-hd-o.moi{background:#e0f2fe;border:1px solid #0284c7}.cn-hd-o.tiep{background:#dcfce7;border:1px solid #16a34a}"
  + ".cn-msg{color:#0c665e;font-weight:600}.cn-buoi{margin-top:8px}.cn-list{display:flex;flex-direction:column;gap:4px;margin-top:6px;max-width:720px}"
  + ".cn-b{display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;align-items:center;font-size:15px;padding:6px 10px;border:1px solid #94a3b8;border-radius:8px;background:#fff}.cn-b:hover{background:#e6f4f1}.cn-nut{display:flex;gap:6px}.cn-h{font-weight:600}.cn-nhac{margin-top:6px;padding:6px 10px;border-radius:8px;background:#fef3c7;border:1px solid #f59e0b;max-width:720px}.cn-buoi .sm{font-size:13px;color:#555}";
document.head.appendChild(css);
buoiCu();

window.ChamNhanh = {judge, keywords, bar, hint, run, khenLop, moiHocTiep, KHEN_LOP};
})();
