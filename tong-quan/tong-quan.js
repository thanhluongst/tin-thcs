/* 📋 TỔNG QUAN BUỔI HỌC: mọi buổi đang dạy trên một trang, mỗi học sinh/nhóm một ô màu.
   Dữ liệu: API.stats (các buổi) + API.roster (từng nhóm của buổi) — không cần sửa Code.gs. */
(function(){
"use strict";
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ss = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch(e) { return null; } };
const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch(e) { return null; } };
const DS = window.DS_BAI || {};
const fmt = t => t ? new Date(t).toLocaleString("vi-VN", {hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit"}) : "";
let PIN = "", BUOI = [], ROS = {}, REVS = {}, timer = null;
const msg = (t, bad) => { const m = $("msg2"); m.textContent = t || ""; m.className = "msg" + (bad ? " bad" : ""); };
const tietOf = (bai, ma) => +(ls("gv-tiep|" + bai + "|" + ma) || 0);
function link(bai, ma, trang){
  const info = DS[bai]; if (!info) return "";
  const u = new URL("../" + info[0] + "/" + (trang || "index.html"), location.href);
  if (!trang) { u.searchParams.set("buoi", ma); if (tietOf(bai, ma)) u.searchParams.set("tiep", "1");
    const R = (window.APP_CONFIG || {}).RIENG; if (R) { u.searchParams.set("sv", R.sv); if (R.fb) u.searchParams.set("fb", R.fb); } }
  return u.toString();
}

async function dangNhap(pin){
  $("msg").textContent = "Đang tải…";
  try { const st = await API.stats(pin);
    PIN = pin; ss("gv-pin", pin); $("pin").value = ""; $("msg").textContent = "";
    $("login").hidden = true; $("app").hidden = false; $("tai").hidden = false; $("out").hidden = false;
    BUOI = []; st.forEach(s => (s.buoi || []).forEach(b => BUOI.push({bai: s.bai, ma: b.ma, nhom: b.nhom, dau: b.dau, cuoi: b.cuoi})));
    BUOI.sort((a, b) => b.cuoi - a.cuoi);
    await taiNhom(); ve(); hen();
    if (/[?&]xem=da\b/.test(location.search)) { const t = document.querySelector('[data-tab="da"]'); if (t) t.click(); }
  } catch (e) { $("msg").textContent = e.message; if (/Sai mã/i.test(e.message)) ss("gv-pin", null); }
}
function dangLoc(){
  const n = +$("ngay").value, tu = Date.now() - n * 864e5, q = $("tim").value.trim().toLowerCase();
  const homNay = new Date(); homNay.setHours(0, 0, 0, 0);
  return BUOI.filter(b => (n === 1 ? b.cuoi >= homNay.getTime() : b.cuoi >= tu)
    && (!q || (b.ma + " " + ((DS[b.bai] || [])[1] || b.bai)).toLowerCase().indexOf(q) >= 0)).slice(0, 30);
}
async function taiNhom(){
  const L = dangLoc(); let loi = "";
  await Promise.all(L.map(async b => { try { const k = b.bai + "|" + b.ma; [ROS[k], REVS[k]] = await Promise.all([API.roster(b.bai, b.ma), API.getReveal(b.bai, b.ma).catch(() => ({}))]); } catch (e) { loi = e.message; } }));
  msg(loi ? "Có buổi chưa tải được: " + loi : "Cập nhật lúc " + new Date().toLocaleTimeString("vi-VN"), !!loi);
}
function hen(){ clearTimeout(timer); timer = setTimeout(async () => { if (!PIN || document.hidden) return hen(); await taiNhom(); ve(); hen(); }, 30000); }

function ve(){
  const L = dangLoc(), ds = $("ds");
  if (!L.length) { ds.innerHTML = '<div class="box">Chưa có buổi học nào trong khoảng thời gian này. Thử chọn "14 ngày qua" hoặc "60 ngày qua".</div>'; return; }
  ds.innerHTML = L.map((b, i) => {
    const info = DS[b.bai] || [null, b.bai, 0], cau = info[2] || 0, R = ROS[b.bai + "|" + b.ma] || [], t = tietOf(b.bai, b.ma), chot = +((REVS[b.bai + "|" + b.ma] || {})["chot.bai"] || 0);
    R.sort((x, y) => String(x.group).localeCompare(String(y.group), "vi", {numeric: true}));
    const loai = x => cau && x.n >= cau ? "xong" : x.n > 0 ? "dang" : "chua";
    const dem = {xong: 0, dang: 0, chua: 0}; R.forEach(x => dem[loai(x)]++);
    const tong = R.length || 1, pc = k => (dem[k] / tong * 100).toFixed(1) + "%";
    return '<div class="the" data-i="' + i + '"><div class="the-h"><h2>' + esc(info[1]) + '</h2>'
      + '<span class="sm">Mã <b>' + esc(b.ma) + "</b>" + (t ? " · <b>Tiết " + t + "</b>" : "") + " · " + fmt(b.dau) + (fmt(b.cuoi) !== fmt(b.dau) ? " → " + fmt(b.cuoi) : "") + "</span>"
      + (info[3] ? (chot ? '<span class="sm" style="color:var(--xong);font-weight:700">✅ Đã chốt ' + esc(fmt(chot)) + '</span><button class="btn" data-bochot>Bỏ chốt</button>' : '<button class="btn pri" data-chot style="background:#b45309;border-color:#b45309">✅ CHỐT BÀI</button>') : "")
      + (info[0] ? '<button class="btn" data-link>📋 Link HS</button><button class="btn pri" data-mo>Mở trang GV</button>' : "") + "</div>"
      + '<div class="so"><span>Nhóm/HS: <b>' + R.length + "</b></span><span>✅ Xong: <b>" + dem.xong + "</b></span><span>✍️ Đang làm: <b>" + dem.dang + "</b></span><span>⬜ Chưa nộp: <b>" + dem.chua + "</b></span>"
      + (cau ? '<span class="sm">(bài có ' + cau + " câu)</span>" : "") + "</div>"
      + '<div class="bar"><i style="width:' + pc("xong") + ';background:var(--xong)"></i><i style="width:' + pc("dang") + ';background:var(--dang)"></i></div>'
      + '<div class="o-ds">' + (R.length ? R.map(x => '<button class="o ' + loai(x) + (x.claimed ? " may" : "") + '" data-cid="' + esc(x.cid) + '" title="Lần cuối: ' + esc(fmt(x.t)) + '">'
        + esc(x.group || "(chưa có tên)") + "<small>" + x.n + (cau ? "/" + cau : "") + " câu</small></button>").join("") : '<span class="sm">Chưa có bài nộp.</span>') + "</div></div>";
  }).join("");
  ds.querySelectorAll(".the").forEach(el => { const b = L[+el.dataset.i];
    const mo = el.querySelector("[data-mo]"), lk = el.querySelector("[data-link]");
    if (mo) mo.onclick = () => moGV(b);
    const c1 = el.querySelector("[data-chot]"), c0 = el.querySelector("[data-bochot]");
    if (c1) c1.onclick = () => chotBai(b, true, c1);
    if (c0) c0.onclick = () => chotBai(b, false, c0);
    if (lk) lk.onclick = () => { const l = link(b.bai, b.ma); (navigator.clipboard ? navigator.clipboard.writeText(l) : Promise.reject()).then(() => { lk.textContent = "✓ Đã chép link"; setTimeout(() => { lk.textContent = "📋 Link HS"; }, 2000); }, () => prompt("Chép link:", l)); };
    el.querySelectorAll("[data-cid]").forEach(o => o.onclick = e => menu(e, b, (ROS[b.bai + "|" + b.ma] || []).find(x => x.cid === o.dataset.cid)));
  });
}
/* ✅ Chốt bài: mở đáp án mọi câu + ghi bài, đặt "chot.bai" → máy học sinh hiện bảng Tổng kết (chung/tong-ket.js) */
async function chotBai(b, bat, btn){
  const info = DS[b.bai] || [], ten = info[1] || b.bai;
  if (bat && !confirm("Chốt bài \"" + ten + "\" (mã " + b.ma + ")?\nMọi câu được mở đáp án, học sinh thấy phần Ghi bài và biết câu nào mình làm sai để sửa.")) return;
  btn.disabled = true; msg("Đang gửi…");
  try { const rev = Object.assign({}, await API.getReveal(b.bai, b.ma));
    if (bat) { (info[3] || []).forEach(k => { rev[k] = true; }); rev["chot.bai"] = Date.now(); } else delete rev["chot.bai"];
    await API.setReveal(b.bai, b.ma, PIN, rev);
    try { const TT = window.TucThi; if (TT && TT.on) TT.send(TT.path(b.bai, b.ma, "rev"), {t: Date.now(), rev}); } catch(e) {}
    REVS[b.bai + "|" + b.ma] = rev; ve(); msg(bat ? "✓ Đã chốt bài: máy học sinh hiện bảng Tổng kết trong vài giây." : "Đã bỏ chốt (đáp án các câu vẫn mở).");
  } catch (e) { msg(e.message, true); btn.disabled = false; }
}
function moGV(b){ ls("gv-buoi", b.ma); ss("gv-pin", PIN); window.open(link(b.bai, b.ma, "giaovien.html"), "_blank"); }

function menu(e, b, x){
  if (!x) return; dongMenu();
  const m = document.createElement("div"); m.className = "menu"; m.id = "menu";
  m.innerHTML = "<b>" + esc(x.group) + "</b><span class=\"sm\">" + x.n + " câu đã nộp · lần cuối " + esc(fmt(x.t)) + (x.claimed ? " · đang có máy nhận tên" : "") + "</span>"
    + (x.claimed ? '<button class="btn" data-th>🔓 Thả tên (cho máy khác chọn tên này)</button>' : "")
    + '<button class="btn" data-cl>🔄 Cho chọn lại tên / nhóm</button><button class="btn" data-mo>Mở trang GV để xem bài</button><button class="btn" data-x>Đóng</button><span class="msg"></span>';
  document.body.appendChild(m);
  const r = e.currentTarget.getBoundingClientRect(); m.style.left = Math.min(r.left, innerWidth - 270) + "px"; m.style.top = Math.min(r.bottom + 6, innerHeight - m.offsetHeight - 8) + "px";
  const ms = m.querySelector(".msg"), lam = async (btn, fn, ok) => { btn.disabled = true; ms.className = "msg"; ms.textContent = "Đang gửi…";
    try { await fn(); ms.textContent = ok; await taiNhom(); ve(); setTimeout(dongMenu, 900); } catch (er) { ms.className = "msg bad"; ms.textContent = er.message; btn.disabled = false; } };
  const th = m.querySelector("[data-th]");
  if (th) th.onclick = () => lam(th, () => API.release(b.bai, b.ma, PIN, x.cid), "✓ Đã thả tên");
  const cl = m.querySelector("[data-cl]");
  cl.onclick = () => { if (!confirm('Cho máy của "' + x.group + '" chọn lại tên / nhóm?\nBài đã nộp vẫn giữ, sẽ mang sang tên mới em chọn.')) return;
    lam(cl, async () => { try { await API.release(b.bai, b.ma, PIN, x.cid); } catch (er) {} await API.nxMany(b.bai, b.ma, PIN, [{clientId: x.cid, group: x.group, set: {doiten: String(Date.now())}}]); }, "✓ Đã cho chọn lại"); };
  m.querySelector("[data-mo]").onclick = () => { dongMenu(); moGV(b); };
  m.querySelector("[data-x]").onclick = dongMenu;
  setTimeout(() => document.addEventListener("click", ngoai), 0);
}
function ngoai(e){ const m = $("menu"); if (m && !m.contains(e.target)) dongMenu(); }
function dongMenu(){ const m = $("menu"); if (m) m.remove(); document.removeEventListener("click", ngoai); }

/* ================= 📚 CÁC BÀI ĐÃ DẠY · XUẤT BÁO CÁO ================= */
document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => {
  document.querySelectorAll("[data-tab]").forEach(x => x.classList.toggle("on", x === b));
  $("v-dang").hidden = b.dataset.tab !== "dang"; $("v-da").hidden = b.dataset.tab !== "da"; if (b.dataset.tab === "da") veDa(); });
const lopOf = bai => { const m = /([6-9])/.exec(bai); return m ? m[1] : ""; };
const tenBai = bai => (DS[bai] || [])[1] || bai;
/* Lớp học lấy từ đầu mã buổi: 9A8-T14 → 9A8, 6A1-T1 → 6A1 */
const lopMa = ma => { const m = /^(\d{1,2}[A-Z]\d{0,2})(?=[-_.]|$)/.exec(ma || ""); return m ? m[1] : ""; };
function locDa(){ const lh = $("da-lh").value, lop = $("da-lop").value, q = $("da-tim").value.trim().toLowerCase();
  return BUOI.filter(b => (!lh || lopMa(b.ma) === lh) && (!lop || lopOf(b.bai) === lop) && (!q || (b.ma + " " + tenBai(b.bai)).toLowerCase().indexOf(q) >= 0)); }
function lhOpts(){ const s = $("da-lh"), v = s.value, L = [...new Set(BUOI.map(b => lopMa(b.ma)).filter(Boolean))].sort((a, b) => a.localeCompare(b, "vi", {numeric: true}));
  s.innerHTML = '<option value="">Mọi lớp học</option>' + L.map(x => '<option' + (x === v ? " selected" : "") + ">" + esc(x) + "</option>").join(""); }
function veDa(){
  lhOpts(); const lop = $("da-lop").value || $("da-lh").value, q = $("da-tim").value, by = {};
  locDa().forEach(b => { (by[b.bai] = by[b.bai] || []).push(b); });
  const ds = Object.keys(by).map(k => ({bai: k, L: by[k], cuoi: Math.max.apply(null, by[k].map(x => x.cuoi))})).sort((a, b) => b.cuoi - a.cuoi);
  const nut = (bai, ma, lh) => ["csv|⬇ Kết quả bài làm (Excel)", "phieu|🧑‍🎓 Bài làm từng học sinh", "bc|📄 Báo cáo"].map(x => { const [k, t] = x.split("|");
    return '<button class="btn' + (k === "bc" && lh != null ? " pri" : "") + '" data-' + k + '="' + esc(bai) + '" data-ma="' + esc(ma) + '"' + (lh != null ? ' data-lh="' + esc(lh) + '"' : "") + ">" + t + "</button>"; }).join("");
  const gioLop = L => { const g = {}; L.forEach(b => { const k = lopMa(b.ma) || "Khác"; (g[k] = g[k] || []).push(b); });
    return Object.keys(g).sort((a, b) => a === "Khác" ? 1 : b === "Khác" ? -1 : a.localeCompare(b, "vi", {numeric: true})).map(k => ({lh: k, L: g[k]})); };
  $("da-ds").innerHTML = ds.length ? '<p class="sm">' + ds.length + " bài đã dạy · " + ds.reduce((s, x) => s + x.L.length, 0) + " buổi. Bấm tên bài để xem <b>các lớp đã học bài đó</b>, bấm một lớp để xuất báo cáo, kết quả bài làm của lớp.</p>" + ds.map(x => { const G = gioLop(x.L);
    return '<details class="da"' + (ds.length === 1 ? " open" : "") + '><summary><b>' + esc(tenBai(x.bai)) + '</b><span class="sm">' + G.length + " lớp · " + x.L.length + " buổi · lần cuối " + esc(fmt(x.cuoi)) + "</span></summary>"
    + '<div class="lh-ds">' + G.map((g, i) => '<button class="lh" data-mo-lh="' + i + '"><b>' + esc(g.lh) + "</b><small>" + g.L.reduce((s, b) => s + b.nhom, 0) + " nhóm/HS · " + g.L.length + " buổi</small></button>").join("") + "</div>"
    + G.map((g, i) => '<div class="lh-ct" data-lh-ct="' + i + '" hidden><div class="lh-nut"><b>Lớp ' + esc(g.lh) + ":</b> " + nut(x.bai, "", g.lh === "Khác" ? "" : g.lh) + "</div>"
      + "<table><tr><th>Mã buổi</th><th>Nhóm/HS</th><th>Thời gian</th><th></th></tr>"
      + g.L.map(b => "<tr><td><b>" + esc(b.ma) + "</b></td><td>" + b.nhom + "</td><td>" + esc(fmt(b.dau)) + (fmt(b.cuoi) !== fmt(b.dau) ? " → " + esc(fmt(b.cuoi)) : "") + "</td><td>" + nut(x.bai, b.ma)
        + (DS[x.bai] ? ' <button class="btn" data-gv="' + esc(x.bai) + '" data-ma="' + esc(b.ma) + '">Mở trang GV</button>' : "") + "</td></tr>").join("") + "</table></div>").join("")
    + '<div class="lh-nut sm" style="padding:8px 14px">Cả ' + G.length + " lớp: " + nut(x.bai, "") + "</div></details>"; }).join("")
    : '<div class="box">Chưa có bài nào đã dạy' + (lop || q ? " khớp bộ lọc." : ".") + "</div>";
  $("da-ds").querySelectorAll(".da").forEach(dt => dt.querySelectorAll("[data-mo-lh]").forEach(b => b.onclick = () => {
    const i = b.dataset.moLh, on = !b.classList.contains("on");
    dt.querySelectorAll("[data-mo-lh]").forEach(x => x.classList.toggle("on", x === b && on));
    dt.querySelectorAll("[data-lh-ct]").forEach(c => { c.hidden = !(on && c.dataset.lhCt === i); }); }));
  const ma0 = (bai, m, lh) => m ? [m] : (by[bai] || []).filter(b => lh == null || (lh === "" ? !lopMa(b.ma) : lopMa(b.ma) === lh)).map(b => b.ma);
  const ma = (bai, m, el) => ma0(bai, m, el && el.dataset.lh !== undefined ? el.dataset.lh : null);
  $("da-ds").querySelectorAll("[data-phieu]").forEach(b => b.onclick = e => { e.preventDefault(); phieuHS(ma(b.dataset.phieu, b.dataset.ma, b).map(m => ({bai: b.dataset.phieu, ma: m})), b); });
  $("da-ds").querySelectorAll("[data-csv]").forEach(b => b.onclick = e => { e.preventDefault(); xuatCSV(b.dataset.csv, ma(b.dataset.csv, b.dataset.ma, b), b); });
  $("da-ds").querySelectorAll("[data-bc]").forEach(b => b.onclick = e => { e.preventDefault(); baoCao(b.dataset.bc, ma(b.dataset.bc, b.dataset.ma, b), b); });
  $("da-ds").querySelectorAll("[data-gv]").forEach(b => b.onclick = () => moGV({bai: b.dataset.gv, ma: b.dataset.ma}));
}
$("da-lop").onchange = veDa; $("da-lh").onchange = veDa;
$("x-csv").onclick = async () => { const L = locDa(); if (!L.length) return alert("Không có buổi nào trong bộ lọc.");
  const D = await layNhieu(L, $("x-csv")); if (D) csvTu(D, "bai-lam-" + ($("da-lh").value || "loc") + ".csv"); };
$("x-hs").onclick = () => { const L = locDa(); if (!L.length) return alert("Không có buổi nào trong bộ lọc."); phieuHS(L, $("x-hs")); };
$("x-tq").onclick = () => { const L = locDa(); if (!L.length) return alert("Không có buổi nào trong bộ lọc."); tongQuanBC(L, $("x-tq")); };
/* Tải bài của nhiều buổi (nhiều bài): mỗi bài làm kèm {bai, buoi} */
async function layNhieu(L, btn){ const cu = btn.textContent, out = []; btn.disabled = true;
  try { for (let i = 0; i < L.length; i++) { btn.textContent = "Đang tải " + (i + 1) + "/" + L.length + "…";
      (await API.getClass(L[i].bai, L[i].ma, PIN)).forEach(d => out.push(Object.assign({bai: L[i].bai, buoi: L[i].ma}, d))); } return gopBan(out); }
  catch (e) { alert("Chưa tải được bài: " + e.message); return null; } finally { btn.disabled = false; btn.textContent = cu; } }
function csvTu(D, ten){
  if (!D.length) return alert("Chưa có bài làm.");
  const q = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"', rows = [["Lớp", "Bài", "Mã buổi", "Nhóm / Học sinh", "Câu đã nộp", "Đúng", "Sai", "Cập nhật", "Câu trả lời", "Nhận xét của giáo viên"]];
  D.forEach(d => { const k = tinh(d); rows.push([lopMa(d.buoi), tenBai(d.bai), d.buoi, d.group || "", k.nop, k.dung, k.sai, d.t ? new Date(d.t).toLocaleString("vi-VN") : "",
    (d.cols || []).filter(c => c[1]).map(c => c[0] + ": " + c[1]).join("\n"), nhanXet(d)]); });
  taiFile(ten, rows.map(r => r.map(q).join(",")).join("\r\n")); }
const KIEU = 'body{font:14px/1.45 "Times New Roman",serif;margin:24px;color:#111}h1{font-size:20px;margin:0 0 4px}h2{font-size:16px;margin:18px 0 6px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:4px 6px;text-align:left;vertical-align:top}th{background:#eee}.n{text-align:right}.no{margin:10px 0}.ph{page-break-after:always;margin-bottom:24px}@media print{.no{display:none}}';
function cuaSo(){ const w = window.open("", "_blank"); if (!w) { alert("Trình duyệt chặn cửa sổ mới: cho phép cửa sổ bật lên rồi bấm lại."); return null; } w.document.write("<p style='font-family:sans-serif'>Đang tải bài làm…</p>"); return w; }
function viet(w, tieuDe, than){ w.document.open(); w.document.write('<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>' + esc(tieuDe) + "</title><style>" + KIEU + '</style></head><body><div class="no"><button onclick="print()">🖨 In / lưu PDF</button></div>' + than + "</body></html>"); w.document.close(); }
/* 🧑‍🎓 Phiếu bài từng học sinh: mỗi nhóm / học sinh một trang, gồm mọi câu trả lời và nhận xét */
async function phieuHS(L, btn){ const w = cuaSo(); if (!w) return; const D = await layNhieu(L, btn); if (!D) { w.close(); return; }
  D.sort((a, b) => String(a.group).localeCompare(String(b.group), "vi", {numeric: true}) || String(a.bai).localeCompare(String(b.bai)));
  viet(w, "Phiếu bài học sinh", D.length ? D.map(d => { const k = tinh(d);
    return '<div class="ph"><h1>PHIẾU BÀI LÀM CỦA HỌC SINH</h1><div><b>' + esc(d.group || "(chưa có tên)") + "</b>" + (lopMa(d.buoi) ? " · Lớp " + esc(lopMa(d.buoi)) : "") + "</div><div>" + esc(tenBai(d.bai)) + " · Mã buổi " + esc(d.buoi) + " · " + esc(fmt(d.t)) + "</div>"
      + "<div>Câu đã nộp: <b>" + k.nop + "/" + (d.cols || []).length + "</b> · Đúng: <b>" + k.dung + "</b> · Sai: <b>" + k.sai + "</b></div>"
      + '<table style="margin-top:8px"><tr><th style="width:40%">Câu hỏi</th><th>Trả lời của em</th></tr>' + (d.cols || []).map(c => "<tr><td>" + esc(c[0]) + "</td><td>" + esc(c[1] || "—") + "</td></tr>").join("") + "</table>"
      + (nhanXet(d) ? "<h2>Nhận xét của giáo viên</h2><p>" + esc(nhanXet(d)).replace(/\n/g, "<br>") + "</p>" : "") + "</div>"; }).join("") : "<p>Chưa có bài làm.</p>"); }
/* 📄 Báo cáo tổng quan: mỗi lớp × bài một dòng */
async function tongQuanBC(L, btn){ const w = cuaSo(); if (!w) return; const D = await layNhieu(L, btn); if (!D) { w.close(); return; }
  const G = {}; D.forEach(d => { const k = lopMa(d.buoi) + "|" + d.bai, g = G[k] = G[k] || {lop: lopMa(d.buoi) || "(khác)", bai: d.bai, ma: new Set(), n: 0, du: 0, dung: 0, sai: 0}, x = tinh(d);
    g.ma.add(d.buoi); g.n++; if ((d.cols || []).length && x.nop >= d.cols.length) g.du++; g.dung += x.dung; g.sai += x.sai; });
  const R = Object.values(G).sort((a, b) => a.lop.localeCompare(b.lop, "vi", {numeric: true}) || String(a.bai).localeCompare(String(b.bai), "vi", {numeric: true}));
  const pc = (a, b) => b ? Math.round(a / b * 100) + "%" : "–", tg = L.map(b => b.dau).concat(L.map(b => b.cuoi));
  viet(w, "Báo cáo tổng quan", "<h1>BÁO CÁO TỔNG QUAN KẾT QUẢ HỌC TẬP</h1><div>Phạm vi: " + esc($("da-lh").value ? "Lớp " + $("da-lh").value : "mọi lớp") + ($("da-lop").value ? ", khối " + $("da-lop").value : "")
    + " · " + L.length + " buổi · " + R.length + " lượt lớp × bài</div><div>Thời gian: " + esc(fmt(Math.min.apply(null, tg))) + " → " + esc(fmt(Math.max.apply(null, tg))) + "</div>"
    + "<h2>Kết quả theo lớp và bài</h2><table><tr><th>Lớp</th><th>Bài</th><th>Mã buổi</th><th class=n>Nhóm/HS nộp</th><th class=n>Hoàn thành đủ câu</th><th class=n>Tỉ lệ đúng (câu chấm được)</th></tr>"
    + R.map(g => "<tr><td>" + esc(g.lop) + "</td><td>" + esc(tenBai(g.bai)) + "</td><td>" + esc([...g.ma].join(", ")) + "</td><td class=n>" + g.n + "</td><td class=n>" + g.du + " (" + pc(g.du, g.n) + ")</td><td class=n>" + pc(g.dung, g.dung + g.sai) + "</td></tr>").join("")
    + "</table>" + '<p style="margin-top:30px;text-align:right">Ngày ' + new Date().toLocaleDateString("vi-VN") + "<br><b>Giáo viên</b><br><br><br></p>"); } $("da-tim").oninput = veDa;
/* Học tiếp sang mã mới: cùng một nhóm/HS (cùng clientId) có bài ở cả buổi cũ và mới → chỉ giữ bản mới nhất */
function gopBan(D){ const m = {}; D.forEach(d => { const k = (d.bai || "") + "|" + d.clientId, c = m[k]; if (!c || (d.t || 0) > (c.t || 0)) m[k] = d; }); return D.filter(d => m[(d.bai || "") + "|" + d.clientId] === d); }
async function layBai(bai, mas, btn){
  const cu = btn.textContent; btn.disabled = true; let out = [];
  try { for (let i = 0; i < mas.length; i++) { btn.textContent = "Đang tải " + (i + 1) + "/" + mas.length + "…";
      (await API.getClass(bai, mas[i], PIN)).forEach(d => out.push(Object.assign({buoi: mas[i]}, d))); }
    return gopBan(out); }
  catch (e) { alert("Chưa tải được bài: " + e.message); return null; }
  finally { btn.disabled = false; btn.textContent = cu; }
}
const tinh = d => { let dung = 0, sai = 0, nop = 0; (d.cols || []).forEach(c => { const v = String(c[1] || ""); if (!v || /^\(nháp\)/.test(v)) return; nop++; if (/✓\s*$/.test(v)) dung++; else if (/✗\s*$/.test(v)) sai++; }); return {dung, sai, nop}; };
const nhanXet = d => Object.keys(d.nx || {}).filter(k => !/^(like|lai|ban|doiten)\./.test(k) && k !== "doiten").map(k => { const c = (d.cols || []).find(c => String(c[0]).indexOf("." + k + " ") >= 0); return (c ? String(c[0]).replace(/^[^·]*·\s*/, "") : k) + ": " + d.nx[k]; }).join("\n");
function taiFile(ten, csv){ const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], {type: "text/csv;charset=utf-8"})); a.download = ten; document.body.appendChild(a); a.click(); a.remove(); }
async function xuatCSV(bai, mas, btn){
  const D = await layBai(bai, mas, btn); if (!D) return; if (!D.length) { alert("Buổi này chưa có bài làm."); return; }
  const nhan = []; D.forEach(d => (d.cols || []).forEach(c => { if (nhan.indexOf(c[0]) < 0) nhan.push(c[0]); }));
  const q = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
  const rows = [["Bài", "Mã buổi", "Nhóm / Học sinh", "Câu đã nộp", "Đúng", "Sai", "Cập nhật"].concat(nhan).concat(["Nhận xét của giáo viên"])];
  D.forEach(d => { const k = tinh(d), m = {}; (d.cols || []).forEach(c => { m[c[0]] = c[1]; });
    rows.push([tenBai(bai), d.buoi, d.group || "", k.nop, k.dung, k.sai, d.t ? new Date(d.t).toLocaleString("vi-VN") : ""].concat(nhan.map(n => m[n] || "")).concat([nhanXet(d)])); });
  taiFile("bai-lam-" + bai + (mas.length === 1 ? "-" + mas[0] : "-tat-ca") + ".csv", rows.map(r => r.map(q).join(",")).join("\r\n"));
}
async function baoCao(bai, mas, btn){
  const w = window.open("", "_blank"); if (!w) { alert("Trình duyệt chặn cửa sổ mới: cho phép cửa sổ bật lên rồi bấm lại."); return; }
  w.document.write("<p style='font-family:sans-serif'>Đang tải bài làm…</p>");
  const D = await layBai(bai, mas, btn); if (!D) { w.close(); return; }
  const nhan = [], C = {}; D.forEach(d => (d.cols || []).forEach(c => { if (nhan.indexOf(c[0]) < 0) nhan.push(c[0]); const v = String(c[1] || ""), x = C[c[0]] = C[c[0]] || {nop: 0, dung: 0, sai: 0};
    if (!v || /^\(nháp\)/.test(v)) return; x.nop++; if (/✓\s*$/.test(v)) x.dung++; else if (/✗\s*$/.test(v)) x.sai++; }));
  const n = D.length, pc = (a, b) => b ? Math.round(a / b * 100) + "%" : "–";
  const tg = BUOI.filter(b => b.bai === bai && mas.indexOf(b.ma) >= 0);
  const xong = D.filter(d => { const k = tinh(d); return nhan.length && k.nop >= nhan.length; }).length;
  const H = '<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Báo cáo · ' + esc(tenBai(bai)) + '</title><style>body{font:14px/1.45 "Times New Roman",serif;margin:24px;color:#111}h1{font-size:20px;margin:0 0 4px}h2{font-size:16px;margin:18px 0 6px}'
    + 'table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:4px 6px;text-align:left;vertical-align:top}th{background:#eee}.n{text-align:right}.no{margin:10px 0}@media print{.no{display:none}}</style></head><body>'
    + '<div class="no"><button onclick="print()">🖨 In / lưu PDF</button></div>'
    + "<h1>BÁO CÁO KẾT QUẢ BÀI HỌC</h1><div><b>" + esc(tenBai(bai)) + "</b></div>"
    + (mas.map(lopMa).filter(Boolean).length ? "<div>Lớp: <b>" + esc([...new Set(mas.map(lopMa).filter(Boolean))].join(", ")) + "</b></div>" : "") + "<div>Mã buổi: " + mas.map(esc).join(", ") + "</div><div>Thời gian: " + esc(fmt(Math.min.apply(null, tg.map(b => b.dau)))) + " → " + esc(fmt(Math.max.apply(null, tg.map(b => b.cuoi)))) + "</div>"
    + "<div>Số nhóm/học sinh nộp bài: <b>" + n + "</b> · Hoàn thành đủ câu: <b>" + xong + "</b> (" + pc(xong, n) + ")</div>"
    + "<h2>1. Kết quả theo câu hỏi</h2><table><tr><th>Câu</th><th class=n>Đã nộp</th><th class=n>Đúng</th><th class=n>Sai</th><th class=n>Tỉ lệ đúng</th></tr>"
    + nhan.map(k => { const x = C[k] || {nop: 0, dung: 0, sai: 0}; return "<tr><td>" + esc(k) + "</td><td class=n>" + x.nop + "/" + n + "</td><td class=n>" + x.dung + "</td><td class=n>" + x.sai + "</td><td class=n>" + (x.dung + x.sai ? pc(x.dung, x.dung + x.sai) : "tự luận") + "</td></tr>"; }).join("") + "</table>"
    + "<h2>2. Kết quả theo nhóm / học sinh</h2><table><tr><th>#</th><th>Mã buổi</th><th>Nhóm / Học sinh</th><th class=n>Câu đã nộp</th><th class=n>Đúng</th><th class=n>Sai</th><th>Nhận xét của giáo viên</th></tr>"
    + D.slice().sort((a, b) => String(a.group).localeCompare(String(b.group), "vi", {numeric: true})).map((d, i) => { const k = tinh(d);
      return "<tr><td>" + (i + 1) + "</td><td>" + esc(d.buoi) + "</td><td>" + esc(d.group) + "</td><td class=n>" + k.nop + "/" + nhan.length + "</td><td class=n>" + k.dung + "</td><td class=n>" + k.sai + "</td><td>" + esc(nhanXet(d)).replace(/\n/g, "<br>") + "</td></tr>"; }).join("") + "</table>"
    + '<p style="margin-top:30px;text-align:right">Ngày ' + new Date().toLocaleDateString("vi-VN") + "<br><b>Giáo viên</b><br><br><br></p></body></html>";
  w.document.open(); w.document.write(H); w.document.close();
}

$("go").onclick = () => { const v = $("pin").value.trim(); if (v) dangNhap(v); else $("pin").focus(); };
$("pin").addEventListener("keydown", e => { if (e.key === "Enter") $("go").click(); });
$("tai").onclick = async () => { msg("Đang tải lại…"); await dangNhap(PIN); };
$("ngay").onchange = async () => { await taiNhom(); ve(); };
$("tim").oninput = () => { clearTimeout($("tim").t); $("tim").t = setTimeout(async () => { await taiNhom(); ve(); }, 400); };
$("out").onclick = () => { clearTimeout(timer); PIN = ""; ss("gv-pin", null); $("app").hidden = true; $("tai").hidden = true; $("out").hidden = true; $("login").hidden = false; };
if (API.demo) $("msg").textContent = "Chưa nối Google Sheets: trang này cần máy chủ để xem bài học sinh.";
else if (ss("gv-pin")) dangNhap(ss("gv-pin"));
})();
