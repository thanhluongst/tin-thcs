/* Trang thống kê của giáo viên (thong-ke-gv.html):
   Tên GV → các mã buổi đã mở → các lần dạy theo tuần → báo cáo từng buổi; tổng hợp theo lớp / tuần / khối.
   Dữ liệu: sổ buổi dạy (API.buoiDay), thống kê theo bài (API.stats), tiến độ từng nhóm (API.hocSinh). */
(function(){
"use strict";
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fold = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase().trim();
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch(e) { return null; } };
const ss = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch(e) { return null; } };
const CHUA = "(chưa ghi tên)";
const BY_ID = {};
(window.CHUONG_TRINH || []).forEach(L => L.chuDe.forEach(cd => cd.bai.forEach(b => BY_ID[b.id] = b)));
const BC = window.BAO_CAO, tenBai = id => BC.ten(id, BY_ID);
const fmtD = t => t ? new Date(t).toLocaleDateString("vi-VN", {day: "2-digit", month: "2-digit"}) : "–";
const fmtDT = t => t ? new Date(t).toLocaleString("vi-VN", {day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit"}) : "–";
const pcHtml = p => p == null ? '<span class="sm">–</span>' : '<span class="pc"><i><b style="width:' + p + '%"></b></i>' + p + "%</span>";
const pc = (a, b) => b ? Math.round(100 * a / b) : null;
/* Tuần: tính từ thứ Hai */
function monday(t){ const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime(); }
const tuanTen = m => "Tuần " + fmtD(m) + "–" + fmtD(m + 6 * 864e5);
function lopOf(buoi, bai){
  const m = /^([6-9])([A-Z][A-Z0-9]*)/.exec(buoi), k = /^tin([6-9])/.exec(bai) || /^[a-z-]*?([6-9])/.exec(bai);
  return {lop: m ? m[1] + m[2] : "Khác", khoi: m ? m[1] : (k ? k[1] : "?")};
}

let S = [];                 /* các buổi: {gv, ma, bai, lop, khoi, t, tuan, nhom, tong, du, cau, dung, sai, khen, hs:[]} */
let F = {ct: "", khoi: "", lop: "", tuan: "", theo: store("tkgv-theo") || "lop"}, VIEW = {ma: "", key: ""}, GV = "";

function build(logs, stats, hs){
  const st = {}; stats.forEach(s => (s.buoi || []).forEach(b => st[s.bai + "|" + b.ma] = Object.assign({cau: s.cau}, b)));
  const hsBy = {}; hs.forEach(r => (hsBy[r[0] + "|" + r[1]] = hsBy[r[0] + "|" + r[1]] || []).push(r));
  const out = {};
  function add(gv, bai, ma, t){
    const k = gv + "|" + bai + "|" + ma, x = out[k];
    if (x) { x.t = Math.min(x.t, t || x.t); return; }
    out[k] = Object.assign({gv, bai, ma, t: t || 0, ct: BC.loai(bai).ct}, lopOf(ma, bai));
  }
  (logs || []).forEach(r => add(String(r[0] || CHUA), String(r[1]), String(r[2]), +r[3] || Date.parse(r[4]) || 0));
  const seen = {}; Object.values(out).forEach(x => seen[x.bai + "|" + x.ma] = 1);
  Object.keys(st).forEach(k => { if (!seen[k]) { const [bai, ma] = k.split("|"); add(CHUA, bai, ma, st[k].dau); } });
  S = Object.values(out).map(x => {
    const s = st[x.bai + "|" + x.ma] || {}, rows = hsBy[x.bai + "|" + x.ma] || [];
    x.cau = s.cau || rows.reduce((a, r) => Math.max(a, +r[9] || 0), 0); x.nhom = s.nhom || rows.length; x.tong = s.tong || rows.reduce((a, r) => a + (+r[5] || 0), 0); x.du = s.du || 0;
    if (!x.t) x.t = s.dau || 0;
    x.dung = rows.reduce((a, r) => a + (+r[6] || 0), 0); x.sai = rows.reduce((a, r) => a + (+r[7] || 0), 0); x.khen = rows.reduce((a, r) => a + (+r[8] || 0), 0);
    x.hs = rows; x.tuan = x.t ? monday(x.t) : 0; x.key = x.gv + "|" + x.bai + "|" + x.ma;
    return x;
  }).sort((a, b) => b.t - a.t);
}

const mine = () => S.filter(x => !GV || fold(x.gv) === fold(GV));
const loc = list => list.filter(x => (!F.ct || x.ct === F.ct) && (!F.khoi || x.khoi === F.khoi) && (!F.lop || x.lop === F.lop) && (!F.tuan || String(x.tuan) === F.tuan));

function sumHtml(list){
  const nhom = list.reduce((a, x) => a + x.nhom, 0), tong = list.reduce((a, x) => a + x.tong, 0), toi = list.reduce((a, x) => a + x.cau * x.nhom, 0);
  const d = list.reduce((a, x) => a + x.dung, 0), s = list.reduce((a, x) => a + x.sai, 0);
  const ma = new Set(list.map(x => x.ma)).size;
  return [[list.length, "buổi đã dạy"], [ma, "mã buổi"], [nhom, "lượt nộp (nhóm/HS)"], [(pc(tong, toi) ?? "–") + (toi ? "%" : ""), "hoàn thành · đúng " + (pc(d, d + s) ?? "–") + (d + s ? "%" : "")]]
    .map(v => "<div><b>" + v[0] + "</b><span>" + v[1] + "</span></div>").join("");
}

function filters(){
  const all = mine();
  $("f-ct").innerHTML = [""].concat(BC.CT_ORDER).map(k => '<button type="button" data-k="' + k + '" class="' + (F.ct === k ? "on" : "") + '">' + (k ? BC.CT[k] : "Tất cả") + "</button>").join("");
  [].forEach.call($("f-ct").children, b => b.onclick = () => { F.ct = b.dataset.k; VIEW = {ma: "", key: ""}; draw(); });
  $("f-khoi").innerHTML = ["", "6", "7", "8", "9"].map(k => '<button type="button" data-k="' + k + '" class="' + (F.khoi === k ? "on" : "") + '">' + (k ? "Khối " + k : "Tất cả") + "</button>").join("");
  [].forEach.call($("f-khoi").children, b => b.onclick = () => { F.khoi = b.dataset.k; F.lop = ""; draw(); });
  const lops = [...new Set(all.filter(x => !F.khoi || x.khoi === F.khoi).map(x => x.lop))].sort();
  if (F.lop && lops.indexOf(F.lop) < 0) F.lop = "";
  $("f-lop").innerHTML = '<option value="">Tất cả</option>' + lops.map(l => '<option' + (l === F.lop ? " selected" : "") + ">" + esc(l) + "</option>").join("");
  const tuans = [...new Set(all.map(x => x.tuan).filter(Boolean))].sort((a, b) => b - a);
  $("f-tuan").innerHTML = '<option value="">Tất cả</option>' + tuans.map(t => '<option value="' + t + '"' + (String(t) === F.tuan ? " selected" : "") + ">" + tuanTen(t) + "</option>").join("");
  $("f-theo").innerHTML = [["ct", "Theo chương trình"], ["lop", "Theo lớp"], ["tuan", "Theo tuần"], ["khoi", "Theo khối"], ["bai", "Theo bài"]].map(v => '<button type="button" data-t="' + v[0] + '" class="' + (F.theo === v[0] ? "on" : "") + '">' + v[1] + "</button>").join("");
  [].forEach.call($("f-theo").children, b => b.onclick = () => { F.theo = b.dataset.t; store("tkgv-theo", F.theo); draw(); });
}

function crumb(parts){
  return '<div class="crumb">' + parts.map((p, i) => i < parts.length - 1 ? '<button type="button" data-i="' + i + '">' + esc(p) + '</button><span class="sep">›</span>' : "<span>" + esc(p) + "</span>").join("") + "</div>";
}
function bindCrumb(){ $("cap").querySelectorAll(".crumb button").forEach(b => b.onclick = () => { if (b.dataset.i === "0") VIEW = {ma: "", key: ""}; else VIEW.key = ""; draw(); }); }
const gvTen = () => GV || "Mọi giáo viên";

function drawMa(list){
  const by = {}; list.forEach(x => (by[x.ma] = by[x.ma] || []).push(x));
  const mas = Object.keys(by).sort((a, b) => by[b][0].t - by[a][0].t);
  $("cap").innerHTML = crumb([gvTen() + " · " + mas.length + " mã buổi"]) + (mas.length ? '<div class="grid">' + mas.map(m => { const l = by[m], x = l[0];
    return '<button class="ma" type="button" data-ma="' + esc(m) + '"><b>' + esc(m) + '</b><span class="k">' + (x.lop === "Khác" ? "Khối " + x.khoi : "Lớp " + esc(x.lop)) + "</span>"
      + '<span class="sm">' + l.length + " buổi · gần nhất " + fmtD(x.t) + "</span></button>"; }).join("") + "</div>"
    : '<p class="empty">Chưa có buổi nào khớp bộ lọc.</p>');
  $("cap").querySelectorAll(".ma").forEach(b => b.onclick = () => { VIEW.ma = b.dataset.ma; draw(); });
}

function drawBuoi(list){
  const l = list.filter(x => x.ma === VIEW.ma);
  let last = null, rows = "";
  l.forEach(x => {
    if (x.tuan !== last) { last = x.tuan; rows += '<tr class="wk"><td colspan="6">' + (x.tuan ? tuanTen(x.tuan) : "Chưa rõ ngày") + "</td></tr>"; }
    rows += '<tr class="go" data-k="' + esc(x.key) + '"><td>' + esc(tenBai(x.bai)) + (GV ? "" : ' <span class="sm">· ' + esc(x.gv) + "</span>") + "</td><td>" + fmtD(x.t) + "</td><td>" + x.nhom + "</td><td>" + x.tong + (x.cau ? "/" + x.cau * x.nhom : "")
      + "</td><td>" + pcHtml(pc(x.tong, x.cau * x.nhom)) + "</td><td>" + pcHtml(pc(x.dung, x.dung + x.sai)) + "</td></tr>";
  });
  $("cap").innerHTML = crumb([gvTen(), "Mã " + VIEW.ma + " · " + l.length + " buổi"]) + dlBtn("Tải báo cáo mã " + VIEW.ma)
    + (l.length ? '<div class="tw"><table><thead><tr><th>Bài</th><th>Ngày</th><th>Nhóm/HS</th><th>Câu đã nộp</th><th>Hoàn thành</th><th>Đúng</th></tr></thead><tbody>' + rows + "</tbody></table></div>"
    : '<p class="empty">Không có buổi nào khớp bộ lọc.</p>');
  bindCrumb(); bindDl(l, "ma-" + VIEW.ma);
  $("cap").querySelectorAll("tr.go").forEach(r => r.onclick = () => { VIEW.key = r.dataset.k; draw(); });
}

function drawBaoCao(){
  const x = S.find(s => s.key === VIEW.key); if (!x) { VIEW.key = ""; return draw(); }
  const rows = x.hs.slice().sort((a, b) => (b[5] - a[5]) || String(a[2]).localeCompare(String(b[2]), "vi"));
  $("cap").innerHTML = crumb([gvTen(), "Mã " + x.ma, tenBai(x.bai)])
    + '<p class="sm">Lớp ' + esc(x.lop) + " · Khối " + esc(x.khoi) + " · " + (x.tuan ? tuanTen(x.tuan) + " · " : "") + "ngày " + fmtD(x.t) + " · GV: " + esc(x.gv)
    + ' · <a href="' + esc(x.bai) + '/giaovien.html" target="_blank">Mở trang giáo viên của bài</a></p>'
    + dlBtn("Tải báo cáo buổi này") + '<div class="sum">' + sumHtml([x]) + "</div>"
    + (rows.length ? '<div class="tw"><table><thead><tr><th>Nhóm / Học sinh</th><th>Câu đã nộp</th><th>Hoàn thành</th><th>Đúng ✓</th><th>Sai ✗</th><th>Lời khen</th><th>Nộp lúc</th></tr></thead><tbody>'
      + rows.map(r => { const cau = x.cau || +r[9]; return "<tr><td>" + esc(r[2] || "(chưa đặt tên)") + "</td><td>" + r[5] + (cau ? "/" + cau : "") + "</td><td>" + pcHtml(pc(+r[5], cau))
        + '</td><td class="ok">' + r[6] + '</td><td class="no">' + r[7] + "</td><td>" + (r[8] ? "♥ " + r[8] : "") + "</td><td>" + fmtDT(+r[4]) + "</td></tr>"; }).join("") + "</tbody></table></div>"
      : '<p class="empty">Buổi này chưa có bài nộp.</p>');
  bindCrumb(); bindDl([x], x.bai + "-" + x.ma);
}

const THEO = {ct: ["Chương trình", x => x.ct, k => BC.CT[k] || k], lop: ["Lớp", x => x.lop, k => k], tuan: ["Tuần", x => x.tuan, k => +k ? tuanTen(+k) : "Chưa rõ"], khoi: ["Khối", x => x.khoi, k => "Khối " + k], bai: ["Bài", x => x.bai, k => tenBai(k)]};
let TONG = [];
function drawTong(list){
  const [ten, f, nhan] = THEO[F.theo], by = {};
  list.forEach(x => (by[f(x)] = by[f(x)] || []).push(x));
  const keys = Object.keys(by).sort((a, b) => F.theo === "tuan" ? b - a : F.theo === "ct" ? BC.CT_ORDER.indexOf(a) - BC.CT_ORDER.indexOf(b) : F.theo === "bai" ? BC.key(a) - BC.key(b) : String(a).localeCompare(String(b), "vi", {numeric: true}));
  TONG = keys.map(k => { const l = by[k], nhom = l.reduce((a, x) => a + x.nhom, 0), tong = l.reduce((a, x) => a + x.tong, 0), toi = l.reduce((a, x) => a + x.cau * x.nhom, 0),
    d = l.reduce((a, x) => a + x.dung, 0), s = l.reduce((a, x) => a + x.sai, 0);
    return [nhan(k), l.length, new Set(l.map(x => x.bai)).size, new Set(l.map(x => x.ma)).size, nhom, tong, pc(tong, toi), pc(d, d + s), l.reduce((a, x) => a + x.khen, 0)]; });
  $("tong-b").innerHTML = TONG.length ? "<table><thead><tr><th>" + ten + "</th><th>Số buổi</th><th>Số bài</th><th>Mã buổi</th><th>Lượt nộp</th><th>Câu đã nộp</th><th>Hoàn thành</th><th>Đúng</th><th>Lời khen</th></tr></thead><tbody>"
    + TONG.map(r => "<tr><td>" + esc(r[0]) + "</td><td>" + r.slice(1, 6).join("</td><td>") + "</td><td>" + pcHtml(r[6]) + "</td><td>" + pcHtml(r[7]) + "</td><td>" + r[8] + "</td></tr>").join("") + "</tbody></table>"
    : '<p class="empty">Chưa có dữ liệu khớp bộ lọc.</p>';
}
function dlBtn(t){ return '<p class="row"><button class="btn ghost dl" type="button">⬇ ' + esc(t) + ' (kèm bài làm)</button><span class="sm dl-msg"></span></p>'; }
async function taiDS(list, name, msgEl){
  const uniq = {}; list.forEach(x => uniq[x.bai + "|" + x.ma] = {bai: x.bai, buoi: x.ma});
  const ds = Object.values(uniq).sort((a, b) => BC.key(a.bai) - BC.key(b.bai) || a.buoi.localeCompare(b.buoi));
  if (!ds.length) { msgEl.textContent = "Không có buổi nào."; return; }
  try { const n = await BC.tai(ds, "bao-cao-" + name, ss("hub-pin"), BY_ID, (i, m) => msgEl.textContent = " Đang lấy " + i + "/" + m + "…"); msgEl.textContent = " Đã tải " + n + " dòng."; }
  catch (e) { msgEl.textContent = " " + e.message; }
}
function bindDl(list, name){ const b = $("cap").querySelector(".dl"); if (b) b.onclick = () => taiDS(list, name, $("cap").querySelector(".dl-msg")); }
$("dl-loc").onclick = () => taiDS(loc(mine()), "loc-" + ([F.ct, F.khoi && "khoi" + F.khoi, F.lop, F.tuan && new Date(+F.tuan).toISOString().slice(0, 10)].filter(Boolean).join("-") || "tat-ca"), $("dl-loc-msg"));
$("csv").onclick = () => {
  const q = v => '"' + String(v ?? "").replace(/"/g, '""') + '"';
  const lines = [[THEO[F.theo][0], "Số buổi", "Số bài", "Mã buổi", "Lượt nộp", "Câu đã nộp", "Hoàn thành (%)", "Đúng (%)", "Lời khen"].map(q).join(",")].concat(TONG.map(r => r.map(q).join(",")));
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["﻿" + lines.join("\r\n")], {type: "text/csv;charset=utf-8"}));
  a.download = "thong-ke-gv-" + F.theo + "-" + new Date().toISOString().slice(0, 10) + ".csv"; a.click();
};

function draw(){
  filters();
  const list = loc(mine());
  $("sum").innerHTML = sumHtml(list);
  if (VIEW.key) drawBaoCao(); else if (VIEW.ma) drawBuoi(list); else drawMa(list);
  drawTong(list);
}
$("f-lop").onchange = e => { F.lop = e.target.value; draw(); };
$("f-tuan").onchange = e => { F.tuan = e.target.value; draw(); };

async function load(){
  const pin = $("pin").value.trim() || ss("hub-pin"), msg = $("msg");
  if (!pin) { $("pin").focus(); return; }
  GV = $("ten").value.trim(); store("gv-ten", GV || null);
  msg.className = "msg"; msg.textContent = "Đang tải…"; $("go").disabled = true;
  try {
    const [logs, stats, hs] = await Promise.all([API.buoiDay(pin), API.stats(pin), API.hocSinh(pin).catch(() => [])]);
    ss("hub-pin", pin); $("pin").value = "";
    build(logs, stats, hs);
    $("ds-gv").innerHTML = [...new Set(S.map(x => x.gv))].map(g => "<option value=\"" + esc(g) + "\">").join("");
    VIEW = {ma: "", key: ""};
    msg.textContent = "Cập nhật lúc " + new Date().toLocaleTimeString("vi-VN") + (API.demo ? " (chế độ thử)" : "") + "."
      + (logs === null ? " Máy chủ chưa có sổ buổi dạy: cần dán Code.gs mới và triển khai lại; tạm xếp mọi buổi vào “" + CHUA + "”." : "")
      + (GV && !mine().length ? " Chưa có buổi nào ghi tên “" + GV + "”." : "");
    ["loc", "cap", "tong"].forEach(id => $(id).hidden = false); $("go").textContent = "Tải lại";
    draw();
  } catch (e) {
    msg.className = "msg bad"; msg.textContent = e.message;
    if (/Sai mã/i.test(e.message)) ss("hub-pin", null);
  } finally { $("go").disabled = false; }
}
$("ten").value = store("gv-ten") || "";
$("go").onclick = load;
["pin", "ten"].forEach(id => $(id).addEventListener("keydown", e => { if (e.key === "Enter") load(); }));
if (ss("hub-pin")) load();
})();
