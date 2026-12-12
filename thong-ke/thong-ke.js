/* Trang thống kê kế hoạch bài dạy (thong-ke/):
   Đăng nhập bằng mã → máy chủ trả về quyền (quản trị: mọi giáo viên; giáo viên: chỉ buổi mình mở).
   Dữ liệu (API.tk): logs = sổ buổi dạy [gv, bài, mã buổi, t, ngày]; hs = mỗi lượt nộp [bài, buổi, tên, mã máy, t, số câu nộp, đúng, sai, khen, số câu bài];
   dg = nhận xét đánh giá theo bài [gv, bài, nội dung, t]. "Hoàn thành" = nhóm/HS nộp đủ mọi câu của bài. */
(function(){
"use strict";
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fold = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase().trim();
const ss = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch(e) { return null; } };
const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch(e) { return null; } };
const CHUA = "(chưa ghi tên)";
const BY_ID = {}; (window.CHUONG_TRINH || []).forEach(L => L.chuDe.forEach(cd => cd.bai.forEach(b => BY_ID[b.id] = b)));
const BC = window.BAO_CAO, tenBai = id => BC.ten(id, BY_ID);
const fmtD = t => t ? new Date(t).toLocaleDateString("vi-VN", {day: "2-digit", month: "2-digit", year: "numeric"}) : "–";
const pc = (a, b) => b ? Math.round(100 * a / b) : null;
const pcHtml = p => p == null ? '<span class="sm">–</span>' : '<span class="pc"><i><b style="width:' + p + '%"></b></i>' + p + "%</span>";
const MUC = p => p == null ? null : p >= 80 ? ["tot", "Tốt"] : p >= 65 ? ["kha", "Khá"] : p >= 50 ? ["dat", "Đạt"] : ["cd", "Cần điều chỉnh"];
const mucHtml = p => { const m = MUC(p); return m ? '<span class="muc m-' + m[0] + '">' + m[1] + "</span>" : ""; };
function monday(t){ const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime(); }
const lopOf = (ma, bai) => { const m = /^([6-9])([A-Z][A-Z0-9]*)/.exec(ma); return {lop: m ? m[1] + m[2] : "Khác", khoi: m ? m[1] : BC.loai(bai).khoi}; };

let PIN = "", ACC = null, GVS = [], S = [], DG = [], SEL = "", MO = "";
const F = {gv: "", ct: "", khoi: "", lop: "", tg: "", tab: ls("tk-tab") || "bai"};

/* ---------- Ghép dữ liệu thành các buổi dạy ---------- */
function build(d){
  const by = {};
  const get = (bai, ma) => by[bai + "|" + ma] = by[bai + "|" + ma] || Object.assign({bai, ma, gv: new Set(), t: 0, rows: [], ct: BC.loai(bai).ct}, lopOf(ma, bai));
  (d.logs || []).forEach(r => { const x = get(String(r[1]), String(r[2])), t = +r[3] || Date.parse(r[4]) || 0; x.gv.add(String(r[0] || CHUA)); if (t && (!x.t || t < x.t)) x.t = t; });
  (d.hs || []).forEach(r => { const x = get(String(r[0]), String(r[1])); x.rows.push(r); if (+r[4] && (!x.t || +r[4] < x.t)) x.t = +r[4]; });
  S = Object.values(by).map(x => {
    if (!x.gv.size) x.gv.add(CHUA);
    x.cau = x.rows.reduce((a, r) => Math.max(a, +r[9] || 0), 0);
    x.nhom = x.rows.length;
    x.ht = x.rows.filter(r => x.cau && +r[5] >= x.cau).length;
    x.tong = x.rows.reduce((a, r) => a + (+r[5] || 0), 0);
    x.dung = x.rows.reduce((a, r) => a + (+r[6] || 0), 0); x.sai = x.rows.reduce((a, r) => a + (+r[7] || 0), 0);
    x.tuan = x.t ? monday(x.t) : 0;
    return x;
  }).sort((a, b) => b.t - a.t);
  DG = d.dg || [];
  GVS = [...new Set((d.gv || []).concat(...S.map(x => [...x.gv])))].sort((a, b) => a === CHUA ? 1 : b === CHUA ? -1 : a.localeCompare(b, "vi"));
}
function gop(list){
  const nhom = list.reduce((a, x) => a + x.nhom, 0), ht = list.reduce((a, x) => a + x.ht, 0), tong = list.reduce((a, x) => a + x.tong, 0),
    toi = list.reduce((a, x) => a + x.cau * x.nhom, 0), d = list.reduce((a, x) => a + x.dung, 0), s = list.reduce((a, x) => a + x.sai, 0);
  return {buoi: list.length, nhom, ht, chua: nhom - ht, pHT: pc(ht, nhom), pCau: pc(tong, toi), pDung: pc(d, d + s),
    lops: [...new Set(list.map(x => x.lop))].sort((a, b) => a.localeCompare(b, "vi", {numeric: true})), bai: new Set(list.map(x => x.bai)).size,
    last: list.reduce((a, x) => Math.max(a, x.t), 0)};
}
const TG = [["", "Toàn năm học"], ["7", "7 ngày qua"], ["30", "30 ngày qua"], ["hk1", "Học kì I (9–12)"], ["hk2", "Học kì II (1–5)"]];
function trongTG(t){
  if (!F.tg) return true; if (!t) return false;
  if (/^\d+$/.test(F.tg)) return t >= Date.now() - F.tg * 864e5;
  const m = new Date(t).getMonth() + 1; return F.tg === "hk1" ? m >= 8 : m <= 6;
}
const loc = () => S.filter(x => (!F.gv || x.gv.has(F.gv)) && (!F.ct || x.ct === F.ct) && (!F.khoi || x.khoi === F.khoi) && (!F.lop || x.lop === F.lop) && trongTG(x.t));
const dgCua = (gv, bai) => DG.find(r => r[0] === gv && r[1] === bai);
const toiTen = () => ACC.ten;

/* ---------- Bộ lọc + chỉ số ---------- */
function chips(id, opts, cur, on){
  $(id).innerHTML = opts.map(([k, t]) => '<button type="button" data-k="' + esc(k) + '" class="' + (cur === k ? "on" : "") + '">' + esc(t) + "</button>").join("");
  [].forEach.call($(id).children, b => b.onclick = () => on(b.dataset.k));
}
function filters(){
  $("f-gv-w").hidden = !ACC.admin;
  if (ACC.admin) $("f-gv").innerHTML = '<option value="">Tất cả giáo viên (' + GVS.length + ")</option>" + GVS.map(g => "<option" + (g === F.gv ? " selected" : "") + ">" + esc(g) + "</option>").join("");
  chips("f-ct", [["", "Tất cả"]].concat(BC.CT_ORDER.map(k => [k, BC.CT[k]])), F.ct, k => { F.ct = k; SEL = ""; draw(); });
  chips("f-khoi", [["", "Tất cả"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"]], F.khoi, k => { F.khoi = k; F.lop = ""; SEL = ""; draw(); });
  const lops = [...new Set(S.filter(x => !F.khoi || x.khoi === F.khoi).map(x => x.lop))].sort((a, b) => a.localeCompare(b, "vi", {numeric: true}));
  if (F.lop && lops.indexOf(F.lop) < 0) F.lop = "";
  $("f-lop").innerHTML = '<option value="">Tất cả</option>' + lops.map(l => "<option" + (l === F.lop ? " selected" : "") + ">" + esc(l) + "</option>").join("");
  $("f-tg").innerHTML = TG.map(([k, t]) => '<option value="' + k + '"' + (k === F.tg ? " selected" : "") + ">" + t + "</option>").join("");
}
function sumHtml(list){
  const g = gop(list), ids = [...new Set(list.map(x => x.bai))], gv = F.gv || (ACC.admin ? "" : toiTen());
  const daDG = ids.filter(b => gv ? dgCua(gv, b) : DG.some(r => r[1] === b && r[2])).length;
  return [[g.bai, "bài dạy (KHBD)"], [g.buoi, "lượt dạy · " + g.lops.length + " lớp"], [g.nhom, "nhóm / HS nộp bài"],
    [(g.pHT ?? "–") + (g.pHT == null ? "" : "%"), "hoàn thành · " + g.chua + " chưa"], [daDG + "/" + ids.length, "bài đã nhận xét"]]
    .map(v => "<div><b>" + v[0] + "</b><span>" + v[1] + "</span></div>").join("");
}

/* ---------- Các bảng ---------- */
let BANG = {head: [], rows: []};
function bang(head, rows, cls, attr){
  BANG = {head, rows: rows.map(r => r.csv)};
  return rows.length ? '<div class="tw"><table><thead><tr>' + head.map((h, i) => "<th" + (i ? "" : ' class="l"') + ">" + h + "</th>").join("") + "</tr></thead><tbody>"
    + rows.map(r => '<tr class="' + cls + (r.sel ? " sel" : "") + '" ' + attr + '="' + esc(r.k) + '">' + r.td.map(c => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>"
    : '<p class="empty">Chưa có buổi dạy nào khớp bộ lọc.</p>';
}
function viewBai(list){
  const by = {}; list.forEach(x => (by[x.bai] = by[x.bai] || []).push(x));
  const gv = F.gv || (ACC.admin ? "" : toiTen());
  const rows = Object.keys(by).sort((a, b) => BC.key(a) - BC.key(b)).map(bai => { const g = gop(by[bai]), dg = gv ? dgCua(gv, bai) : DG.find(r => r[1] === bai && r[2]);
    return {k: bai, sel: bai === SEL, td: [esc(tenBai(bai)), g.buoi, esc(g.lops.join(", ")), g.nhom, '<span class="ok">' + g.ht + "</span>", g.chua ? '<span class="no">' + g.chua + "</span>" : "0",
      pcHtml(g.pHT), pcHtml(g.pDung), mucHtml(g.pHT), dg ? "✓" : '<span class="sm">chưa</span>'],
      csv: [tenBai(bai), g.buoi, g.lops.join(" "), g.nhom, g.ht, g.chua, g.pHT, g.pDung, (MUC(g.pHT) || [, ""])[1], dg ? dg[2] : ""]}; });
  return bang(["Bài dạy", "Lượt dạy", "Lớp", "Nhóm/HS", "Hoàn thành", "Chưa HT", "Tỉ lệ HT", "Đúng", "Mức", "Nhận xét"], rows, "go", "data-bai")
    + '<p class="sm">Bấm vào một bài để xem từng lớp, kết quả từng nhóm và viết nhận xét đánh giá. Mức theo tỉ lệ hoàn thành: Tốt ≥ 80% · Khá ≥ 65% · Đạt ≥ 50%.</p>';
}
function viewGV(list){
  const rows = GVS.filter(g => !F.gv || g === F.gv).map(gv => { const l = list.filter(x => x.gv.has(gv)), g = gop(l), ids = [...new Set(l.map(x => x.bai))], dg = ids.filter(b => dgCua(gv, b)).length;
    return {k: gv, td: [esc(gv), g.bai, g.buoi, esc(g.lops.join(", ")) || '<span class="sm">–</span>', g.nhom, pcHtml(g.pHT), pcHtml(g.pDung), dg + "/" + ids.length, fmtD(g.last)],
      csv: [gv, g.bai, g.buoi, g.lops.join(" "), g.nhom, g.pHT, g.pDung, dg + "/" + ids.length, fmtD(g.last)]}; });
  return bang(["Giáo viên", "Bài dạy", "Lượt dạy", "Lớp", "Nhóm/HS", "Tỉ lệ HT", "Đúng", "Đã nhận xét", "Dạy gần nhất"], rows, "go", "data-gv")
    + '<p class="sm">Bấm vào một giáo viên để xem các bài thầy cô đã dạy. Danh sách gồm giáo viên trong <code>giao-vien.json</code> và tên đã ghi khi mở buổi.</p>';
}
function viewLop(list){
  const by = {}; list.forEach(x => (by[x.lop] = by[x.lop] || []).push(x));
  const rows = Object.keys(by).sort((a, b) => a.localeCompare(b, "vi", {numeric: true})).map(lop => { const g = gop(by[lop]);
    return {k: lop, td: [esc(lop), g.bai, g.buoi, g.nhom, '<span class="ok">' + g.ht + "</span>", g.chua ? '<span class="no">' + g.chua + "</span>" : "0", pcHtml(g.pHT), pcHtml(g.pDung), mucHtml(g.pHT)],
      csv: [lop, g.bai, g.buoi, g.nhom, g.ht, g.chua, g.pHT, g.pDung, (MUC(g.pHT) || [, ""])[1]]}; });
  return bang(["Lớp", "Bài dạy", "Lượt dạy", "Nhóm/HS", "Hoàn thành", "Chưa HT", "Tỉ lệ HT", "Đúng", "Mức"], rows, "go", "data-lop");
}
const TABS = () => [["bai", "Theo bài dạy"]].concat(ACC.admin ? [["gv", "Theo giáo viên"]] : []).concat([["lop", "Theo lớp"]]);

/* ---------- Chi tiết một bài: từng lớp, kết quả nhóm, nhận xét đánh giá ---------- */
function goiY(bai, l){
  const g = gop(l), lops = {}; l.forEach(x => (lops[x.lop] = lops[x.lop] || []).push(x));
  const per = Object.keys(lops).map(k => [k, gop(lops[k]).pHT]).filter(v => v[1] != null).sort((a, b) => a[1] - b[1]);
  let s = "Dạy " + g.buoi + " lượt ở lớp " + g.lops.join(", ") + ". " + g.nhom + " nhóm/HS nộp bài: " + g.ht + " hoàn thành (" + (g.pHT ?? 0) + "%), " + g.chua + " chưa hoàn thành"
    + (g.pDung != null ? "; tỉ lệ trả lời đúng " + g.pDung + "%" : "") + ". ";
  s += g.pHT >= 80 ? "Đa số học sinh hoàn thành nhiệm vụ, kế hoạch bài dạy phù hợp và đạt mục tiêu bài học."
    : g.pHT >= 50 ? "Phần lớn học sinh hoàn thành; cần điều chỉnh thời lượng hoặc hướng dẫn thêm ở các hoạt động cuối bài."
    : "Nhiều học sinh chưa hoàn thành; cần xem lại thời lượng, độ khó của nhiệm vụ và tăng hỗ trợ trong giờ học.";
  if (g.pDung != null && g.pDung < 60) s += " Tỉ lệ đúng còn thấp, nên củng cố lại kiến thức trọng tâm ở tiết sau.";
  if (per.length > 1 && per[per.length - 1][1] - per[0][1] >= 20) s += " Lớp " + per[0][0] + " thấp nhất (" + per[0][1] + "%) cần được củng cố thêm.";
  return s;
}
function drawCT(list){
  const box = $("ct");
  const l = list.filter(x => x.bai === SEL);
  if (!SEL || !l.length) { box.hidden = true; return; }
  box.hidden = false;
  const g = gop(l), b = BY_ID[SEL], my = dgCua(toiTen(), SEL), others = DG.filter(r => r[1] === SEL && r[0] !== toiTen() && r[2] && (!F.gv || r[0] === F.gv));
  let h = '<div class="ct-head"><h2>' + esc(tenBai(SEL)) + "</h2>" + (b ? '<a class="btn ghost" href="../' + esc(b.repo) + '/giaovien.html" target="_blank" rel="noopener" style="text-decoration:none">Trang giáo viên</a>' : "")
    + '<button class="btn ghost" id="ct-dl" type="button">⬇ Báo cáo kèm bài làm</button><button class="btn ghost" id="ct-x" type="button">✕</button></div>'
    + '<p class="sm" id="ct-dl-msg">' + g.buoi + " lượt dạy · " + g.nhom + " nhóm/HS · hoàn thành " + (g.pHT ?? "–") + "% · " + mucHtml(g.pHT) + "</p>";
  h += "<h3>Từng lượt dạy</h3><div class=\"tw\"><table><thead><tr><th class=\"l\">Lớp · mã buổi</th><th>Ngày</th>" + (ACC.admin ? '<th class="l">Giáo viên</th>' : "")
    + "<th>Nhóm/HS</th><th>Hoàn thành</th><th>Chưa HT</th><th>Tỉ lệ HT</th><th>Đúng</th><th>Mức</th></tr></thead><tbody>";
  l.forEach(x => { const k = x.bai + "|" + x.ma, p = pc(x.ht, x.nhom);
    h += '<tr class="go" data-mo="' + esc(k) + '"><td>' + (MO === k ? "▾ " : "▸ ") + "<b>" + esc(x.lop) + '</b> <span class="sm">' + esc(x.ma) + "</span></td><td>" + fmtD(x.t) + "</td>"
      + (ACC.admin ? '<td class="l">' + esc([...x.gv].join(", ")) + "</td>" : "") + "<td>" + x.nhom + '</td><td class="ok">' + x.ht + "</td><td>" + (x.nhom - x.ht ? '<span class="no">' + (x.nhom - x.ht) + "</span>" : 0)
      + "</td><td>" + pcHtml(p) + "</td><td>" + pcHtml(pc(x.dung, x.dung + x.sai)) + "</td><td>" + mucHtml(p) + "</td></tr>";
    if (MO === k) h += '<tr class="sub"><td colspan="' + (ACC.admin ? 9 : 8) + '"><div class="nhom">' + (x.rows.length ? x.rows.slice().sort((a, b) => String(a[2]).localeCompare(String(b[2]), "vi", {numeric: true}))
      .map(r => "<span>" + esc(r[2] || "(chưa đặt tên)") + "<b class=\"" + (x.cau && +r[5] >= x.cau ? "ok" : "sm") + "\">" + r[5] + (x.cau ? "/" + x.cau : "") + " câu</b></span>").join("") : '<span class="sm">Chưa có bài nộp.</span>') + "</div></td></tr>";
  });
  h += "</tbody></table></div>";
  const goi = goiY(SEL, l);
  h += '<div class="dg"><h3>📝 Nhận xét, đánh giá kế hoạch bài dạy' + (ACC.admin ? " (quản trị)" : "") + "</h3>"
    + '<textarea id="dg-t" placeholder="Nhận xét về mức độ hoàn thành, điều chỉnh kế hoạch bài dạy…">' + esc(my ? my[2] : goi) + "</textarea>"
    + '<div class="row" style="margin-top:6px"><button class="btn" id="dg-luu" type="button">Lưu nhận xét</button><button class="btn ghost" id="dg-goi" type="button">↺ Dùng gợi ý tự động</button>'
    + '<span class="sm" id="dg-msg">' + (my ? "Đã lưu " + fmtD(my[3]) : "Chưa lưu: nội dung trên là gợi ý tự động từ kết quả học sinh, thầy cô sửa rồi bấm Lưu.") + "</span></div>"
    + (others.length ? '<h3 style="margin-top:12px">Nhận xét của giáo viên</h3>' + others.map(r => '<div class="dg-o"><b>' + esc(r[0]) + '</b> <span class="sm">· ' + fmtD(r[3]) + "</span>\n" + esc(r[2]) + "</div>").join("") : "")
    + "</div>";
  box.innerHTML = h;
  $("ct-x").onclick = () => { SEL = ""; MO = ""; draw(); };
  box.querySelectorAll("tr[data-mo]").forEach(r => r.onclick = () => { MO = MO === r.dataset.mo ? "" : r.dataset.mo; drawCT(loc()); });
  $("dg-goi").onclick = () => { $("dg-t").value = goi; };
  $("dg-luu").onclick = async () => {
    const m = $("dg-msg"), btn = $("dg-luu"); btn.disabled = true; m.textContent = "Đang lưu…";
    try { const r = await API.danhGia(PIN, SEL, $("dg-t").value.trim()); DG = DG.filter(x => !(x[0] === r[0] && x[1] === r[1])).concat([r]); m.textContent = "Đã lưu lúc " + new Date().toLocaleTimeString("vi-VN") + "."; drawSum(); drawView(); }
    catch (e) { m.textContent = e.message; } finally { btn.disabled = false; }
  };
  $("ct-dl").onclick = async () => {
    const m = $("ct-dl-msg"), ds = l.map(x => ({bai: x.bai, buoi: x.ma}));
    try { const n = await BC.tai(ds, "bao-cao-" + SEL, PIN, BY_ID, (i, k) => m.textContent = "Đang lấy " + i + "/" + k + "…"); m.textContent = "Đã tải " + n + " dòng."; }
    catch (e) { m.textContent = e.message; }
  };
}

/* ---------- Vẽ ---------- */
function drawSum(){ $("sum").innerHTML = sumHtml(loc()); }
function drawView(){
  const list = loc(), v = $("view");
  if (!TABS().some(t => t[0] === F.tab)) F.tab = "bai";
  $("tabs").innerHTML = TABS().map(([k, t]) => '<button type="button" data-t="' + k + '" class="' + (F.tab === k ? "on" : "") + '">' + t + "</button>").join("")
    + '<span style="margin-left:auto;align-self:center"><button class="btn ghost" id="csv" type="button">Tải CSV</button></span>';
  [].forEach.call($("tabs").querySelectorAll("[data-t]"), b => b.onclick = () => { F.tab = b.dataset.t; ls("tk-tab", F.tab); drawView(); });
  v.innerHTML = F.tab === "gv" ? viewGV(list) : F.tab === "lop" ? viewLop(list) : viewBai(list);
  v.querySelectorAll("tr[data-bai]").forEach(r => r.onclick = () => { SEL = r.dataset.bai; MO = ""; drawView(); drawCT(loc()); $("ct").scrollIntoView({behavior: "smooth", block: "start"}); });
  v.querySelectorAll("tr[data-gv]").forEach(r => r.onclick = () => { F.gv = r.dataset.gv; F.tab = "bai"; SEL = ""; draw(); });
  v.querySelectorAll("tr[data-lop]").forEach(r => r.onclick = () => { F.lop = r.dataset.lop; F.khoi = F.lop.charAt(0); F.tab = "bai"; SEL = ""; draw(); });
  $("csv").onclick = csv;
}
function draw(){ filters(); drawSum(); drawView(); drawCT(loc()); }
function csv(){
  const q = v => '"' + String(v ?? "").replace(/"/g, '""') + '"';
  const head = BANG.head.map(h => h.replace(/<[^>]+>/g, ""));
  const lines = [head.map(q).join(",")].concat(BANG.rows.map(r => r.map(q).join(",")));
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["﻿" + lines.join("\r\n")], {type: "text/csv;charset=utf-8"}));
  a.download = "thong-ke-" + F.tab + (F.gv ? "-" + fold(F.gv).replace(/\W+/g, "-") : "") + "-" + new Date().toISOString().slice(0, 10) + ".csv"; a.click();
}
$("f-gv").onchange = e => { F.gv = e.target.value; SEL = ""; draw(); };
$("f-lop").onchange = e => { F.lop = e.target.value; SEL = ""; draw(); };
$("f-tg").onchange = e => { F.tg = e.target.value; draw(); };

/* ---------- Đăng nhập ---------- */
async function load(pin){
  const msg = $("msg"), go = $("go");
  msg.className = "msg"; msg.textContent = "Đang tải…"; go.disabled = true; $("reload").disabled = true;
  try {
    const d = await API.tk(pin);
    PIN = pin; ACC = d.acc || {admin: true, ten: "Quản trị"}; ss("tk-pin", pin); $("pin").value = "";
    if (!ACC.admin) F.gv = "";
    build(d);
    $("login").hidden = true; $("app").hidden = false; $("who").hidden = false; $("huong-dan").hidden = !ACC.admin;
    $("who-ten").textContent = ACC.ten; $("who-vt").textContent = ACC.admin ? "Quản trị" : "Giáo viên";
    $("msg2").textContent = "Cập nhật lúc " + new Date().toLocaleTimeString("vi-VN") + (API.demo ? " (chế độ thử)" : "") + "."
      + (d.cu ? " Máy chủ đang chạy Code.gs cũ: chưa có mã riêng của giáo viên và chưa lưu được nhận xét. Dán Code.gs mới và tạo bản triển khai mới." : "")
      + (!ACC.admin && !S.length ? " Chưa có buổi nào: mở trang giáo viên của một bài bằng mã riêng của thầy cô, buổi đó sẽ hiện ở đây." : "");
    draw();
  } catch (e) {
    msg.className = "msg bad"; msg.textContent = e.message;
    if (/Sai mã/i.test(e.message)) { ss("tk-pin", null); $("login").hidden = false; $("app").hidden = true; $("who").hidden = true; }
  } finally { go.disabled = false; $("reload").disabled = false; }
}
$("go").onclick = () => { const v = $("pin").value.trim(); if (v) load(v); else $("pin").focus(); };
$("pin").addEventListener("keydown", e => { if (e.key === "Enter") $("go").click(); });
$("reload").onclick = () => load(PIN);
$("out").onclick = () => { ss("tk-pin", null); PIN = ""; ACC = null; S = []; SEL = ""; F.gv = ""; $("app").hidden = true; $("who").hidden = true; $("login").hidden = false; $("msg").className = "msg"; $("msg").textContent = "Đã đăng xuất."; };
if (ss("tk-pin")) load(ss("tk-pin"));
})();
