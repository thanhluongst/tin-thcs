/* VẼ TRỰC TIẾP LÊN TRANG (chú thích, khoanh, gạch chân, mũi tên chỉ vào hình…) — khác chung/hinh-ve.js (hình minh hoạ dựng sẵn).
   Nạp tự động từ chung/len-xuong.js trên trang học sinh; nút "✏ Vẽ" nằm cạnh nút bộ gõ (chung/bo-go.js).
   - Một lớp canvas trong suốt phủ cả trang, cuộn theo nội dung: nét vẽ nằm đúng chỗ trên bài (ví dụ cạnh hình mục 2.3).
   - Thanh công cụ nhỏ: ✋ cuộn/bấm trang, bút, bút dạ quang, đường thẳng, mũi tên, chữ nhật, elip, chữ, tẩy; màu, cỡ; ↶, 🗑, 👁 ẩn/hiện, ?, ✕.
   - Nét vẽ tự lưu theo trang trong localStorage (ve.trang:<đường dẫn>) — mở lại trang vẫn còn. Không gửi lên máy chủ.
   - Đóng thanh (✕) thì nét vẽ vẫn hiện nhưng không chặn thao tác trên trang. */
(function(){
"use strict";
if (window.BangVe) return;
var css = ".ve-nut{border:2px solid var(--accent,#0f7a6c);background:var(--surface,#fff);color:var(--accent,#0f7a6c);border-radius:22px;height:40px;padding:0 14px;cursor:pointer;font:600 14px/1 system-ui,'Segoe UI',sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.18)}"
 + ".ve-nut .ve-ch{display:none}.ve-nut{font-size:13px}"
 + ".ve-nut:hover,.ve-nut:focus-visible,.ve-nut.on{background:var(--accent,#0f7a6c);color:var(--accent-ink,#fff);outline:none}"
 + ".ve-rieng{position:fixed;right:10px;bottom:110px;z-index:160;width:30px;height:30px;padding:0!important;border-radius:50%!important;font-size:13px!important}"
 + ".ve-lop{position:absolute;left:0;top:0;z-index:140;pointer-events:none}.ve-lop.ve-dang{pointer-events:auto;touch-action:none;cursor:crosshair}"
 + ".ve-cc{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:165;display:flex;flex-wrap:wrap;justify-content:center;gap:3px;align-items:center;max-width:96vw;padding:5px 7px;background:#fff;color:#111;border:2px solid #0f7a6c;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.25);font:14px system-ui,'Segoe UI',sans-serif}"
 + ".ve-cc button{min-width:34px;height:34px;border:1px solid #c5c9ce;background:#fff;border-radius:8px;cursor:pointer;font:15px system-ui,sans-serif;padding:0 6px;color:#111}"
 + ".ve-cc button.on{background:#0f7a6c;color:#fff;border-color:#0f7a6c}.ve-tach{width:1px;height:24px;background:#ccc;margin:0 3px}"
 + ".ve-cc .ve-mau{min-width:22px;width:22px;height:22px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #999;padding:0}.ve-cc .ve-mau.on{box-shadow:0 0 0 3px #0f7a6c}"
 + ".ve-cc input[type=range]{width:70px}"
 + ".ve-hd{position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:166;max-width:min(440px,94vw);background:#fffbe6;color:#111;border:1px solid #e6c84f;border-radius:10px;padding:10px 14px;font:14px/1.45 system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.2)}"
 + ".ve-hd ul{margin:6px 0 0;padding-left:18px}"
 + ".ve-chu{position:absolute;z-index:167;border:1px dashed #888;background:rgba(255,255,255,.85);padding:0 2px;min-width:140px}"
 + "@media (max-width:600px){.ve-nut{height:32px;padding:0 9px;opacity:.6}.ve-nut:hover,.ve-nut.on{opacity:1}.ve-ch{display:none}}"
 + ".ve-hoi{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:175;background:var(--surface,#fff);color:var(--fg,#111);border:2px solid var(--accent,#0f7a6c);border-radius:14px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.3);display:flex;flex-direction:column;gap:8px;min-width:240px;max-width:90vw;font:15px system-ui,'Segoe UI',sans-serif}"
 + ".ve-hoi button{font:inherit;padding:8px 12px;border-radius:10px;border:1px solid #94a3b8;background:#fff;color:#111;cursor:pointer;text-align:left}.ve-hoi button:hover{background:#e6f4f1}"
 + ".ve-hoi .ve-hoi-chinh{background:var(--accent,#0f7a6c);color:#fff;border-color:transparent}"
 + "@media print{.ve-nut,.ve-cc,.ve-hd,.ve-hoi{display:none}}";
var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

var KHOA = "ve.trang:" + location.pathname;
var MAU = ["#e03131","#1971c2","#2f9e44","#f08c00","#7048e8","#111111","#ffd43b"];
var CONG = [["tay","✋","Cuộn / bấm trang (tạm dừng vẽ)"],["but","✏","Bút"],["dq","🖍","Bút dạ quang (tô nổi chữ)"],["duong","／","Đường thẳng"],["muiten","➜","Mũi tên"],["cn","▭","Khung chữ nhật"],["elip","◯","Khoanh tròn / elip"],["chu","A","Viết chữ"],["tay2","🧽","Tẩy"]];
var lop, ctx, cc, hd, lichSu = [], cong = "but", mau = MAU[0], co = 4, an = false;
var dpr = Math.min(window.devicePixelRatio || 1, 2);

function taoLop(){
  lop = document.createElement("canvas"); lop.className = "ve-lop"; document.body.appendChild(lop);
  ctx = lop.getContext("2d"); coKhung();
  var luu = null; try { luu = localStorage.getItem(KHOA); } catch(e){}
  if (luu) { var im = new Image(); im.onload = function(){ ctx.drawImage(im, 0, 0, im.width, im.height); }; im.src = luu; }
  nhanBut();
  if (window.ResizeObserver) new ResizeObserver(coKhung).observe(document.body);
}
function coKhung(){
  var de = document.documentElement;
  var w = Math.max(de.scrollWidth, document.body.scrollWidth), h = Math.max(de.scrollHeight, document.body.scrollHeight);
  var d = h * dpr > 30000 ? 1 : dpr; /* trang rất dài: bớt độ nét cho nhẹ máy */
  if (lop.width >= Math.round(w * d) && lop.height >= Math.round(h * d)) return;
  var cu = lop.width > 1 ? ctx.getImageData(0, 0, lop.width, lop.height) : null, dCu = lop._d || d;
  lop.width = Math.round(w * d); lop.height = Math.round(h * d); lop._d = d;
  lop.style.width = w + "px"; lop.style.height = h + "px";
  if (cu) { if (dCu === d) ctx.putImageData(cu, 0, 0); else { var t = document.createElement("canvas"); t.width = cu.width; t.height = cu.height; t.getContext("2d").putImageData(cu, 0, 0); ctx.drawImage(t, 0, 0, cu.width * d / dCu, cu.height * d / dCu); } }
}
function luuLai(){ try { localStorage.setItem(KHOA, lop.toDataURL("image/png")); } catch(e){} }
function chup(){ lichSu.push(ctx.getImageData(0, 0, lop.width, lop.height)); if (lichSu.length > 25) lichSu.shift(); }
function diem(e){ var r = lop.getBoundingClientRect(), d = lop._d; return [(e.clientX - r.left) * d, (e.clientY - r.top) * d]; }
function net(){
  var d = lop._d;
  ctx.globalCompositeOperation = cong === "tay2" ? "destination-out" : "source-over";
  ctx.globalAlpha = cong === "dq" ? 0.35 : 1;
  ctx.strokeStyle = ctx.fillStyle = cong === "dq" && mau === "#111111" ? "#ffd43b" : mau;
  ctx.lineWidth = (cong === "dq" ? co * 4 : cong === "tay2" ? co * 4 : co) * d;
  ctx.lineCap = ctx.lineJoin = cong === "dq" ? "butt" : "round";
}
function hinh(a, b){
  ctx.beginPath();
  if (cong === "duong" || cong === "muiten") {
    ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    if (cong === "muiten") {
      var g = Math.atan2(b[1] - a[1], b[0] - a[0]), l = Math.max(12, co * 3) * lop._d;
      ctx.beginPath(); ctx.moveTo(b[0], b[1]);
      ctx.lineTo(b[0] - l * Math.cos(g - 0.45), b[1] - l * Math.sin(g - 0.45));
      ctx.lineTo(b[0] - l * Math.cos(g + 0.45), b[1] - l * Math.sin(g + 0.45)); ctx.closePath(); ctx.fill();
    }
  } else if (cong === "cn") ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  else if (cong === "elip") { ctx.ellipse((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.abs(b[0] - a[0]) / 2, Math.abs(b[1] - a[1]) / 2, 0, 0, Math.PI * 2); ctx.stroke(); }
}
function nhanBut(){
  var dau = null, nen0 = null, truoc = null, tuDo = false;
  lop.addEventListener("pointerdown", function(e){
    if (cong === "tay") return;
    e.preventDefault(); if (hd) hd.hidden = true;
    var p = diem(e);
    if (cong === "chu") { vietChu(e, p); return; }
    lop.setPointerCapture(e.pointerId); chup(); net();
    dau = truoc = p; tuDo = cong === "but" || cong === "tay2" || cong === "dq";
    if (!tuDo) nen0 = lichSu[lichSu.length - 1];
    else if (cong === "dq") { nen0 = lichSu[lichSu.length - 1]; truoc = [p]; }
    else { ctx.beginPath(); ctx.arc(p[0], p[1], ctx.lineWidth / 2, 0, Math.PI * 2); ctx.fill(); }
  });
  lop.addEventListener("pointermove", function(e){
    if (!dau) return;
    var p = diem(e);
    if (cong === "dq") { /* vẽ lại cả nét để chỗ chồng không đậm thêm */
      truoc.push(p); ctx.putImageData(nen0, 0, 0); net(); ctx.beginPath(); ctx.moveTo(truoc[0][0], truoc[0][1]);
      truoc.forEach(function(q){ ctx.lineTo(q[0], q[1]); }); ctx.stroke();
    } else if (tuDo) { ctx.beginPath(); ctx.moveTo(truoc[0], truoc[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); truoc = p; }
    else { ctx.putImageData(nen0, 0, 0); net(); hinh(dau, p); }
  });
  function xong(){ if (dau) { dau = null; nen0 = null; ctx.globalAlpha = 1; luuLai(); } }
  lop.addEventListener("pointerup", xong); lop.addEventListener("pointercancel", xong);
}
function vietChu(e, p){
  var o = document.createElement("input"), cz = Math.max(16, co * 4);
  o.className = "ve-chu"; o.placeholder = "Gõ chữ rồi Enter";
  o.style.cssText = "left:" + (e.pageX) + "px;top:" + (e.pageY - cz * 0.7) + "px;font:" + cz + "px system-ui,sans-serif;color:" + mau;
  document.body.appendChild(o); setTimeout(function(){ o.focus(); }, 0);
  var da = false;
  function ghiChu(){
    if (da) return; da = true;
    if (o.value.trim()) { chup(); var keep = cong; cong = "chu"; net(); cong = keep; ctx.font = cz * lop._d + "px system-ui,sans-serif"; ctx.textBaseline = "top"; ctx.fillText(o.value, p[0], p[1] - cz * 0.7 * lop._d + 3 * lop._d); luuLai(); }
    o.remove();
  }
  o.addEventListener("keydown", function(ev){ if (ev.key === "Enter") ghiChu(); if (ev.key === "Escape") { da = true; o.remove(); } });
  o.addEventListener("blur", ghiChu);
}
function taoThanh(){
  cc = document.createElement("div"); cc.className = "ve-cc"; cc.setAttribute("role", "toolbar"); cc.setAttribute("aria-label", "Vẽ lên trang");
  var h = "";
  CONG.forEach(function(c){ h += '<button type="button" data-cong="' + c[0] + '" title="' + c[2] + '">' + c[1] + '</button>'; });
  h += '<span class="ve-tach"></span>';
  MAU.forEach(function(m){ h += '<button type="button" class="ve-mau" data-mau="' + m + '" title="Đổi màu" style="background:' + m + '"></button>'; });
  h += '<span class="ve-tach"></span><input type="range" min="1" max="20" value="4" title="Cỡ nét"><span class="ve-tach"></span>'
    + '<button type="button" data-lam="hoantac" title="Hoàn tác (Ctrl+Z)">↶</button><button type="button" data-lam="xoa" title="Xoá hết nét vẽ trên trang">🗑</button>'
    + '<button type="button" data-lam="an" title="Ẩn / hiện nét vẽ">👁</button><button type="button" data-lam="hd" title="Hướng dẫn">?</button><button type="button" data-lam="dong" title="Thôi vẽ: chọn xoá hay giữ nét vẽ">✕</button>';
  cc.innerHTML = h;
  hd = document.createElement("div"); hd.className = "ve-hd"; hd.hidden = true;
  hd.innerHTML = "<b>Vẽ chú thích lên trang</b><ul>"
    + "<li>Chọn ✏ bút, 🖍 dạ quang, ／ đường, ➜ mũi tên, ▭ khung, ◯ khoanh, A chữ, 🧽 tẩy — rồi vẽ thẳng lên bài (cạnh hình, đoạn chữ…).</li>"
    + "<li>Hình: nhấn giữ rồi kéo. Chữ: bấm chỗ cần viết, gõ, Enter.</li>"
    + "<li>Muốn cuộn trang: lăn chuột, hoặc bấm ✋ rồi cuộn/bấm như thường.</li>"
    + "<li>Sai: ↶ (Ctrl+Z). Xoá hết: 🗑. Tạm giấu nét vẽ: 👁.</li>"
    + "<li>✕ là thôi vẽ: em chọn <b>Xoá nét vẽ</b> (trang sạch lại) hoặc <b>Giữ nét vẽ</b> (lần sau mở trang vẫn còn, muốn xoá thì bấm ✏ rồi 🗑).</li></ul>";
  cc.addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.cong) chonCong(b.dataset.cong);
    else if (b.dataset.mau) chonMau(b.dataset.mau);
    else lam(b.dataset.lam);
  });
  cc.querySelector("input").oninput = function(){ co = +this.value; };
  document.addEventListener("keydown", function(e){
    if (!cc.isConnected) return;
    if ((e.ctrlKey || e.metaKey) && (e.key === "z" || e.key === "Z") && !/INPUT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); lam("hoantac"); }
    if (e.key === "Escape" && e.target.tagName !== "INPUT") lam("dong");
  });
}
function chonCong(c){ cong = c; cc.querySelectorAll("[data-cong]").forEach(function(b){ b.classList.toggle("on", b.dataset.cong === c); }); lop.classList.toggle("ve-dang", c !== "tay"); lop.style.cursor = c === "chu" ? "text" : ""; }
function chonMau(m){ mau = m; cc.querySelectorAll(".ve-mau").forEach(function(b){ b.classList.toggle("on", b.dataset.mau === m); }); if (cong === "tay") chonCong("but"); }
function lam(v){
  if (v === "dong") { var co1 = false; try { co1 = !!localStorage.getItem(KHOA); } catch(e){}
    if (co1) { hoiDong(); return; } dong(); return; }
  if (v === "hd") { hd.hidden = !hd.hidden; return; }
  if (v === "an") { an = !an; lop.style.visibility = an ? "hidden" : ""; return; }
  if (v === "hoantac") { if (lichSu.length) { ctx.putImageData(lichSu.pop(), 0, 0); luuLai(); } return; }
  if (v === "xoa") { if (!confirm("Xoá hết nét vẽ trên trang này?")) return; chup(); ctx.clearRect(0, 0, lop.width, lop.height); try { localStorage.removeItem(KHOA); } catch(e){} }
}
function dong(){ cc.remove(); hd.remove(); var h = document.querySelector(".ve-hoi"); if (h) h.remove(); lop.classList.remove("ve-dang"); nut.classList.remove("on"); }
function xoaHet(){ ctx.clearRect(0, 0, lop.width, lop.height); lichSu = []; try { localStorage.removeItem(KHOA); } catch(e){} }
/* Thôi vẽ: hỏi xoá (mặc định) hay giữ nét vẽ trên trang */
function hoiDong(){
  if (document.querySelector(".ve-hoi")) return;
  var h = document.createElement("div"); h.className = "ve-hoi"; h.setAttribute("role", "dialog"); h.setAttribute("aria-label", "Thôi vẽ");
  h.innerHTML = "<b>Thôi vẽ – em muốn làm gì với nét vẽ?</b>"
    + '<button type="button" data-h="xoa" class="ve-hoi-chinh">🗑 Xoá nét vẽ</button>'
    + '<button type="button" data-h="giu">📌 Giữ nét vẽ trên trang</button>'
    + '<button type="button" data-h="huy">↩ Vẽ tiếp</button>';
  document.body.appendChild(h);
  h.querySelector("[data-h=xoa]").focus();
  h.onclick = function(e){ var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.h === "xoa") { xoaHet(); dong(); }
    else if (b.dataset.h === "giu") dong();
    else h.remove(); };
}
function mo(){
  if (cc && cc.isConnected) { lam("dong"); return; }
  if (!cc) taoThanh();
  coKhung();
  document.body.appendChild(cc); document.body.appendChild(hd);
  an = false; lop.style.visibility = "";
  chonCong(cong === "tay" ? "but" : cong); chonMau(mau); nut.classList.add("on");
  try { if (!localStorage.getItem("ve.daXemHD2")) { hd.hidden = false; localStorage.setItem("ve.daXemHD2", "1"); } } catch(e){}
}

var nut = document.createElement("button"); nut.type = "button"; nut.className = "ve-nut"; nut.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;margin:auto"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/></svg><span class="ve-ch"> Vẽ</span>'; nut.title = nut.title || "Vẽ chú thích trực tiếp lên trang";
nut.title = "Vẽ chú thích trực tiếp lên trang"; nut.onclick = mo;
function gan(){
  taoLop();
  var hop = document.getElementById("bg-o");
  if (hop) hop.appendChild(nut); else { nut.classList.add("ve-rieng"); document.body.appendChild(nut); }
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", gan); else gan();
window.BangVe = {mo: mo};
})();
