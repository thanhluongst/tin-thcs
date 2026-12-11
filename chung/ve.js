/* BẢNG VẼ cho học sinh — khác chung/hinh-ve.js (hình minh hoạ tĩnh dựng sẵn cho bài); đây là bảng để HS tự vẽ.
   Nạp tự động từ chung/len-xuong.js trên trang học sinh; nút "✏ Vẽ" nằm cạnh nút bộ gõ (chung/bo-go.js).
   Công cụ: bút, đường thẳng, mũi tên, chữ nhật, elip, chữ, tẩy; màu, cỡ nét; hoàn tác (Ctrl+Z), xoá, lưu PNG; nút "?" hướng dẫn.
   "Gắn vào câu trả lời": HS bấm vào ô trả lời trước rồi mở bảng vẽ.
     - ô contenteditable: chèn thẳng <img>.
     - textarea (câu tự luận ở hs.js): ghi thêm dòng "[Có hình vẽ kèm theo]" vào ô (để GV biết), hiện ảnh nhỏ ngay dưới ô,
       lưu ảnh trong localStorage (ve:<trang>#<id ô>) để tải lại trang vẫn còn, đồng thời chép ảnh vào bộ nhớ tạm
       (dán được sang Word/Zalo…). Ảnh KHÔNG gửi lên máy chủ — GV xem trên máy HS hoặc HS nộp file PNG. */
(function(){
"use strict";
if (window.BangVe) return;
var css = ".ve-nut{border:2px solid var(--accent,#0f7a6c);background:var(--surface,#fff);color:var(--accent,#0f7a6c);border-radius:22px;height:40px;padding:0 14px;cursor:pointer;font:600 14px/1 system-ui,'Segoe UI',sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.18)}"
 + ".ve-nut:hover,.ve-nut:focus-visible{background:var(--accent,#0f7a6c);color:var(--accent-ink,#fff);outline:none}"
 + ".ve-rieng{position:fixed;left:64px;bottom:62px;z-index:160}"
 + ".ve-nen{position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;font:14px system-ui,'Segoe UI',sans-serif}"
 + ".ve-hop{background:#fff;color:#111;border-radius:12px;width:min(1100px,96vw);height:min(760px,94vh);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.4)}"
 + ".ve-cc{display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:6px 8px;border-bottom:1px solid #ddd;background:#f6f7f8}"
 + ".ve-cc button{min-width:36px;height:36px;border:1px solid #c5c9ce;background:#fff;border-radius:8px;cursor:pointer;font:15px system-ui,sans-serif;padding:0 8px;color:#111}"
 + ".ve-cc button.on{background:#0f7a6c;color:#fff;border-color:#0f7a6c}.ve-cc .ve-tach{width:1px;height:26px;background:#ccc;margin:0 4px}"
 + ".ve-mau{width:24px;height:24px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #999;cursor:pointer;padding:0}.ve-mau.on{box-shadow:0 0 0 3px #0f7a6c}"
 + ".ve-cc input[type=range]{width:90px}.ve-cc .ve-gan{background:#0f7a6c;color:#fff;border-color:#0f7a6c;font-weight:600}"
 + ".ve-vung{flex:1;position:relative;background:#fff;touch-action:none}.ve-vung canvas{position:absolute;inset:0;width:100%;height:100%;cursor:crosshair}"
 + ".ve-hd{position:absolute;right:10px;top:10px;max-width:340px;background:#fffbe6;border:1px solid #e6c84f;border-radius:10px;padding:10px 14px;font-size:14px;line-height:1.45;box-shadow:0 4px 14px rgba(0,0,0,.15)}"
 + ".ve-hd ul{margin:6px 0 0;padding-left:18px}"
 + ".ve-anh{margin:6px 0;display:flex;gap:8px;align-items:flex-start}.ve-anh img{max-width:min(360px,100%);border:1px solid #ccc;border-radius:6px;background:#fff}"
 + ".ve-anh button{font:13px system-ui,sans-serif;cursor:pointer}"
 + "@media print{.ve-nut,.ve-nen{display:none}.ve-anh button{display:none}}";
var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

/* ô trả lời đang làm (để gắn hình) */
var oDich = null;
document.addEventListener("focusin", function(e){
  var t = e.target;
  if (t.tagName === "TEXTAREA" || (t.isContentEditable && !t.closest(".ve-nen"))) oDich = t;
});

var nen, cv, ctx, hdan, lichSu = [], cong = "but", mau = "#111111", co = 4, dpr = 1;
var MAU = ["#111111","#e03131","#f08c00","#ffd43b","#2f9e44","#1971c2","#7048e8","#ffffff"];
var CONG = [["but","✏","Bút"],["duong","／","Đường thẳng"],["muiten","➜","Mũi tên"],["cn","▭","Hình chữ nhật"],["elip","◯","Hình elip/tròn"],["chu","A","Chữ"],["tay","⌫","Tẩy"]];

function tao(){
  nen = document.createElement("div"); nen.className = "ve-nen";
  var h = '<div class="ve-hop" role="dialog" aria-label="Bảng vẽ"><div class="ve-cc">';
  CONG.forEach(function(c){ h += '<button type="button" data-cong="' + c[0] + '" title="' + c[2] + '">' + c[1] + '</button>'; });
  h += '<span class="ve-tach"></span>';
  MAU.forEach(function(m){ h += '<button type="button" class="ve-mau" data-mau="' + m + '" title="Màu ' + m + '" style="background:' + m + '"></button>'; });
  h += '<input type="color" value="#111111" title="Màu khác" style="width:32px;height:30px;border:0;padding:0;background:none">'
    + '<span class="ve-tach"></span><label title="Cỡ nét">Cỡ <input type="range" min="1" max="40" value="4"></label><span class="ve-tach"></span>'
    + '<button type="button" data-lam="hoantac" title="Hoàn tác (Ctrl+Z)">↶</button><button type="button" data-lam="xoa" title="Xoá hết">🗑</button>'
    + '<button type="button" data-lam="luu" title="Lưu ảnh PNG về máy">💾 Lưu</button>'
    + '<button type="button" data-lam="gan" class="ve-gan" title="Gắn hình vào ô trả lời em vừa bấm">📎 Gắn vào câu trả lời</button>'
    + '<span style="flex:1"></span><button type="button" data-lam="hd" title="Hướng dẫn">?</button><button type="button" data-lam="dong" title="Đóng (Esc)">✕</button></div>'
    + '<div class="ve-vung"><canvas></canvas><div class="ve-hd" hidden><b>Cách dùng bảng vẽ</b><ul>'
    + '<li>Chọn công cụ ở hàng trên: ✏ bút, ／ đường thẳng, ➜ mũi tên, ▭ chữ nhật, ◯ elip, A chữ, ⌫ tẩy.</li>'
    + '<li>Bấm chấm màu để đổi màu; kéo thanh <b>Cỡ</b> để nét to/nhỏ.</li>'
    + '<li>Vẽ hình: nhấn giữ rồi kéo. Chữ: bấm vào chỗ cần viết rồi gõ.</li>'
    + '<li>Vẽ sai: ↶ (Ctrl+Z). Xoá cả bảng: 🗑.</li>'
    + '<li>💾 Lưu tải ảnh PNG về máy để nộp bài.</li>'
    + '<li>📎 Gắn: bấm vào ô trả lời <i>trước</i>, rồi mở bảng vẽ, vẽ xong bấm 📎 — hình hiện dưới ô trả lời.</li>'
    + '</ul></div></div></div>';
  nen.innerHTML = h;
  cv = nen.querySelector("canvas"); hdan = nen.querySelector(".ve-hd");
  nen.addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.cong) chonCong(b.dataset.cong);
    else if (b.dataset.mau) chonMau(b.dataset.mau);
    else lam(b.dataset.lam);
  });
  nen.querySelector("input[type=color]").oninput = function(){ chonMau(this.value); };
  nen.querySelector("input[type=range]").oninput = function(){ co = +this.value; };
  nen.addEventListener("keydown", function(e){
    if (e.key === "Escape") lam("dong");
    else if ((e.ctrlKey || e.metaKey) && (e.key === "z" || e.key === "Z")) { e.preventDefault(); lam("hoantac"); }
  });
  nhanBut();
  chonCong("but"); chonMau(mau);
}
function chonCong(c){ cong = c; nen.querySelectorAll("[data-cong]").forEach(function(b){ b.classList.toggle("on", b.dataset.cong === c); }); cv.style.cursor = c === "chu" ? "text" : "crosshair"; }
function chonMau(m){ mau = m; nen.querySelectorAll(".ve-mau").forEach(function(b){ b.classList.toggle("on", b.dataset.mau === m); }); }
function coKhung(){
  var r = cv.getBoundingClientRect(), cu = ctx ? ctx.getImageData(0, 0, cv.width, cv.height) : null;
  dpr = window.devicePixelRatio || 1;
  var w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
  if (w === cv.width && h === cv.height) return;
  cv.width = w; cv.height = h; ctx = cv.getContext("2d");
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);
  if (cu) ctx.putImageData(cu, 0, 0);
}
function chup(){ lichSu.push(ctx.getImageData(0, 0, cv.width, cv.height)); if (lichSu.length > 40) lichSu.shift(); }
function diem(e){ var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; }
function net(){ ctx.strokeStyle = mau; ctx.fillStyle = mau; ctx.lineWidth = co * dpr; ctx.lineCap = ctx.lineJoin = "round"; ctx.globalCompositeOperation = "source-over"; }
function hinh(a, b){
  ctx.beginPath();
  if (cong === "duong" || cong === "muiten") {
    ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    if (cong === "muiten") {
      var g = Math.atan2(b[1] - a[1], b[0] - a[0]), l = Math.max(12, co * 3) * dpr;
      ctx.beginPath(); ctx.moveTo(b[0], b[1]);
      ctx.lineTo(b[0] - l * Math.cos(g - 0.45), b[1] - l * Math.sin(g - 0.45));
      ctx.lineTo(b[0] - l * Math.cos(g + 0.45), b[1] - l * Math.sin(g + 0.45)); ctx.closePath(); ctx.fill();
    }
  } else if (cong === "cn") ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  else if (cong === "elip") { ctx.ellipse((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.abs(b[0] - a[0]) / 2, Math.abs(b[1] - a[1]) / 2, 0, 0, Math.PI * 2); ctx.stroke(); }
}
function nhanBut(){
  var dau = null, nen0 = null, truoc = null;
  cv.addEventListener("pointerdown", function(e){
    e.preventDefault(); hdan.hidden = true;
    var p = diem(e);
    if (cong === "chu") { vietChu(e, p); return; }
    cv.setPointerCapture(e.pointerId); chup(); net();
    dau = truoc = p;
    if (cong === "but" || cong === "tay") {
      if (cong === "tay") { ctx.strokeStyle = ctx.fillStyle = "#fff"; ctx.lineWidth = co * 3 * dpr; }
      ctx.beginPath(); ctx.arc(p[0], p[1], ctx.lineWidth / 2, 0, Math.PI * 2); ctx.fill();
    } else nen0 = lichSu[lichSu.length - 1];
  });
  cv.addEventListener("pointermove", function(e){
    if (!dau) return;
    var p = diem(e);
    if (cong === "but" || cong === "tay") { ctx.beginPath(); ctx.moveTo(truoc[0], truoc[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); truoc = p; }
    else { ctx.putImageData(nen0, 0, 0); hinh(dau, p); }
  });
  function xong(){ dau = null; nen0 = null; }
  cv.addEventListener("pointerup", xong); cv.addEventListener("pointercancel", xong);
}
function vietChu(e, p){
  var o = document.createElement("input"), r = cv.getBoundingClientRect(), cz = Math.max(14, co * 4);
  o.style.cssText = "position:absolute;left:" + (e.clientX - r.left) + "px;top:" + (e.clientY - r.top - cz * 0.7) + "px;font:" + cz + "px system-ui,sans-serif;color:" + mau + ";border:1px dashed #888;background:rgba(255,255,255,.8);min-width:120px;padding:0 2px";
  o.placeholder = "Gõ chữ, Enter";
  cv.parentNode.appendChild(o); setTimeout(function(){ o.focus(); }, 0);
  var da = false;
  function ghiChu(){
    if (da) return; da = true;
    if (o.value.trim()) { chup(); net(); ctx.font = cz * dpr + "px system-ui,sans-serif"; ctx.textBaseline = "top"; ctx.fillText(o.value, p[0], p[1] - cz * 0.7 * dpr + 3 * dpr); }
    o.remove();
  }
  o.addEventListener("keydown", function(ev){ ev.stopPropagation(); if (ev.key === "Enter") ghiChu(); if (ev.key === "Escape") { da = true; o.remove(); } });
  o.addEventListener("blur", ghiChu);
}
function anh(max){
  if (!max || cv.width <= max) return cv.toDataURL("image/png");
  var c2 = document.createElement("canvas"); c2.width = max; c2.height = Math.round(cv.height * max / cv.width);
  c2.getContext("2d").drawImage(cv, 0, 0, c2.width, c2.height); return c2.toDataURL("image/png");
}
function khoa(el){ return "ve:" + location.pathname + "#" + (el.id || "o"); }
function hienAnh(ta, url){
  var cu = ta.nextElementSibling && ta.nextElementSibling.classList.contains("ve-anh") ? ta.nextElementSibling : null;
  if (cu) cu.remove();
  if (!url) return;
  var d = document.createElement("div"); d.className = "ve-anh";
  d.innerHTML = '<img alt="Hình vẽ của em"><button type="button" title="Bỏ hình này">✕ Bỏ hình</button>';
  d.querySelector("img").src = url;
  d.querySelector("button").onclick = function(){ try { localStorage.removeItem(khoa(ta)); } catch(e){} d.remove(); };
  ta.insertAdjacentElement("afterend", d);
}
function lam(v){
  if (v === "dong") { nen.remove(); return; }
  if (v === "hd") { hdan.hidden = !hdan.hidden; return; }
  if (v === "hoantac") { if (lichSu.length) ctx.putImageData(lichSu.pop(), 0, 0); return; }
  if (v === "xoa") { chup(); ctx.fillStyle = "#fff"; ctx.globalCompositeOperation = "source-over"; ctx.fillRect(0, 0, cv.width, cv.height); return; }
  if (v === "luu") { var a = document.createElement("a"); a.href = anh(); a.download = "hinh-ve-" + new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-") + ".png"; a.click(); return; }
  if (v === "gan") {
    if (!oDich || !document.contains(oDich)) { alert("Hãy đóng bảng vẽ, bấm vào ô trả lời của câu cần gắn hình, rồi mở lại bảng vẽ và bấm 📎."); return; }
    var url = anh(900);
    if (oDich.isContentEditable) {
      var im = document.createElement("img"); im.src = url; im.style.maxWidth = "100%"; oDich.appendChild(im);
    } else {
      if (oDich.value.indexOf("[Có hình vẽ kèm theo]") < 0) {
        oDich.value = (oDich.value ? oDich.value.replace(/\s*$/, "") + "\n" : "") + "[Có hình vẽ kèm theo]";
        oDich.dispatchEvent(new Event("input", {bubbles: true}));
      }
      try { localStorage.setItem(khoa(oDich), url); } catch(e){}
      hienAnh(oDich, url);
    }
    try { cv.toBlob(function(b){ if (b && navigator.clipboard && window.ClipboardItem) navigator.clipboard.write([new ClipboardItem({"image/png": b})]).catch(function(){}); }); } catch(e){}
    nen.remove(); oDich.scrollIntoView({block: "center"});
  }
}
function mo(){
  if (!nen) tao();
  document.body.appendChild(nen);
  requestAnimationFrame(function(){ coKhung(); });
  if (!localStorage.getItem("ve.daXemHD")) { hdan.hidden = false; try { localStorage.setItem("ve.daXemHD", "1"); } catch(e){} }
  nen.tabIndex = -1; nen.focus();
}
window.addEventListener("resize", function(){ if (nen && nen.isConnected) coKhung(); });

var nut = document.createElement("button"); nut.type = "button"; nut.className = "ve-nut"; nut.textContent = "✏ Vẽ";
nut.title = "Mở bảng vẽ"; nut.onclick = mo;
function gan(){
  var hop = document.getElementById("bg-o");
  if (hop) hop.appendChild(nut); else { nut.classList.add("ve-rieng"); document.body.appendChild(nut); }
  /* hiện lại hình đã gắn */
  setTimeout(function(){
    document.querySelectorAll("textarea[id]").forEach(function(ta){ try { var u = localStorage.getItem(khoa(ta)); if (u) hienAnh(ta, u); } catch(e){} });
  }, 1200);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", gan); else gan();
window.BangVe = {mo: mo};
})();
