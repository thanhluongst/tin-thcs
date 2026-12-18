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

$("go").onclick = () => { const v = $("pin").value.trim(); if (v) dangNhap(v); else $("pin").focus(); };
$("pin").addEventListener("keydown", e => { if (e.key === "Enter") $("go").click(); });
$("tai").onclick = async () => { msg("Đang tải lại…"); await dangNhap(PIN); };
$("ngay").onchange = async () => { await taiNhom(); ve(); };
$("tim").oninput = () => { clearTimeout($("tim").t); $("tim").t = setTimeout(async () => { await taiNhom(); ve(); }, 400); };
$("out").onclick = () => { clearTimeout(timer); PIN = ""; ss("gv-pin", null); $("app").hidden = true; $("tai").hidden = true; $("out").hidden = true; $("login").hidden = false; };
if (API.demo) $("msg").textContent = "Chưa nối Google Sheets: trang này cần máy chủ để xem bài học sinh.";
else if (ss("gv-pin")) dangNhap(ss("gv-pin"));
})();
