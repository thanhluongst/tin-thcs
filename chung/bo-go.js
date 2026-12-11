/* BỘ GÕ TIẾNG VIỆT TÍCH HỢP (Telex + VNI) — tự viết, không cần Internet, không cần Unikey.
   Nạp tự động từ chung/len-xuong.js trên các trang học sinh (trang có chung/hs.js).
   - Nút nổi "⌨ Gõ tiếng Việt" (góc trái dưới). Bật xong thu thành thanh nhỏ: VI · Telex|VNI · Tắt · ⠿ (kéo được).
   - Phím tắt bật/tắt: Alt+Z. Trạng thái, kiểu gõ, vị trí nhớ trong localStorage (bogo.*).
   - Gõ được trong input chữ, textarea, contenteditable.
   - Máy đã có Unikey: Unikey nuốt phím dấu và gửi sẵn chữ có dấu → bộ gõ này không thấy phím dấu nên
     không xử lý 2 lần; ngoài ra hễ thấy chữ có dấu đến từ bộ gõ ngoài thì tự tắt và báo.
   - BoGo.bienDoi(tu, phim, "telex"|"vni") dùng để kiểm tra: bienDoi("tiêng","s") → "tiếng". */
(function(){
"use strict";
if (window.BoGo) return;
var BANG = {a:"aáàảãạ",ă:"ăắằẳẵặ",â:"âấầẩẫậ",e:"eéèẻẽẹ",ê:"êếềểễệ",i:"iíìỉĩị",o:"oóòỏõọ",ô:"ôốồổỗộ",ơ:"ơớờởỡợ",u:"uúùủũụ",ư:"ưứừửữự",y:"yýỳỷỹỵ"};
var NGUOC = {};
Object.keys(BANG).forEach(function(g){ for (var t = 0; t < 6; t++) NGUOC[BANG[g][t]] = [g, t]; });
var MU = {a:"â", e:"ê", o:"ô"}, MOC = {o:"ơ", u:"ư"};
var GOC = {"â":"a","ê":"e","ô":"o","ơ":"o","ư":"u","ă":"a"};
var PHIM = {
  telex: {s:[1],f:[2],r:[3],x:[4],j:[5],z:[0],a:["^","a"],e:["^","e"],o:["^","o"],w:["w"],d:["d"]},
  vni: {"1":[1],"2":[2],"3":[3],"4":[4],"5":[5],"0":[0],"6":["^"],"7":["w7"],"8":["8"],"9":["d"]}
};
function laNguyenAm(c){ return !!BANG[c]; }
/* vị trí cụm nguyên âm (bỏ u của "qu", i của "gi" khi sau còn nguyên âm) */
function cum(a){
  var i = 0, n = a.length;
  while (i < n && !laNguyenAm(a[i].c)) i++;
  if (i >= n) return null;
  if (i === 1 && a[i].c === "u" && a[0].c === "q" && i + 1 < n && laNguyenAm(a[i+1].c)) i++;
  else if (i === 1 && a[i].c === "i" && a[0].c === "g" && i + 1 < n && laNguyenAm(a[i+1].c)) i++;
  var j = i; while (j < n && laNguyenAm(a[j].c)) j++;
  return [i, j];
}
function viTriDau(a){
  var r = cum(a); if (!r) return -1;
  var i = r[0], j = r[1], k;
  for (k = j - 1; k >= i; k--) if (a[k].c === "ơ") return k;
  for (k = i; k < j; k++) if ("ăâêôơư".indexOf(a[k].c) >= 0) return k;
  var len = j - i;
  if (len === 1) return i;
  if (len >= 3) return i + 1;
  return j < a.length ? i + 1 : i; /* hòa, thủy, múa; hoàn, tiến */
}
function bienDoi(tu, phim, kieu){
  var bang = PHIM[kieu || "telex"], k = phim.toLowerCase(), hoaPhim = phim !== k;
  var hd = bang[k]; if (!hd || !tu) { if (!(hd && k === "w" && kieu !== "vni")) return null; }
  var dau = 0, a = [];
  Array.prototype.forEach.call(tu, function(ch){
    var lc = ch.toLowerCase(), r = NGUOC[lc];
    if (r && r[1]) dau = r[1];
    a.push({c: r ? r[0] : lc, U: ch !== lc});
  });
  var themPhim = false, r = cum(a), x;
  if (typeof hd[0] === "number") {
    if (!r) return null;
    var t = hd[0];
    if (t === 0) { if (!dau) return null; dau = 0; }
    else if (dau === t) { dau = 0; themPhim = true; }
    else dau = t;
  } else if (hd[0] === "^") {
    if (!r) return null;
    var xong = false;
    for (x = r[0]; x < r[1] && !xong; x++) {
      var c = a[x].c;
      if (hd[1] ? (c === hd[1] || (c === "ă" && hd[1] === "a")) : MU[c]) { a[x].c = MU[hd[1] || c]; xong = true; }
      else if (hd[1] ? c === MU[hd[1]] : (c === "â" || c === "ê" || c === "ô")) { a[x].c = GOC[c]; themPhim = xong = true; }
    }
    if (!xong) return null;
  } else if (hd[0] === "w" || hd[0] === "w7" || hd[0] === "8") {
    var telex = hd[0] === "w";
    if (!r) {
      if (!telex) return null;
      a.push({c: "ư", U: hoaPhim}); return ghep(a, dau);
    }
    var co = false, s0 = a.slice(r[0], r[1]).map(function(o){ return o.c; }).join(""), p0 = s0.search(/ưo|uơ/);
    if (hd[0] !== "8" && p0 >= 0) { a[r[0]+p0].c = "ư"; a[r[0]+p0+1].c = "ơ"; return ghep(a, dau); }
    for (x = r[0]; x < r[1]; x++) {
      var g = a[x].c;
      if ((hd[0] === "8" && g === "ă") || (hd[0] !== "8" && (g === "ơ" || g === "ư" || (telex && g === "ă")))) { a[x].c = GOC[g]; co = true; }
    }
    if (co) themPhim = true;
    else {
      var s = a.slice(r[0], r[1]).map(function(o){ return o.c; }).join(""), p;
      if (hd[0] === "8") { p = s.indexOf("a"); if (p < 0) return null; a[r[0]+p].c = "ă"; }
      else if ((p = s.indexOf("uo")) >= 0) { a[r[0]+p].c = "ư"; a[r[0]+p+1].c = "ơ"; }
      else if (telex && s.indexOf("a") >= 0 && !(s.indexOf("ua") === 0 && !(r[0] > 0 && a[r[0]-1].c === "q"))) a[r[0]+s.indexOf("a")].c = "ă";
      else if ((p = s.indexOf("o")) >= 0) a[r[0]+p].c = "ơ";
      else if ((p = s.indexOf("u")) >= 0) a[r[0]+p].c = "ư";
      else return null;
    }
  } else if (hd[0] === "d") {
    if (a[0].c === "d") a[0].c = "đ";
    else if (a[0].c === "đ") { a[0].c = "d"; themPhim = true; }
    else return null;
  }
  var kq = ghep(a, dau);
  return themPhim ? kq + phim : kq;
}
function ghep(a, dau){
  var vt = dau ? viTriDau(a) : -1;
  return a.map(function(o, i){
    var c = o.c;
    if (BANG[c]) c = BANG[c][i === vt ? dau : 0];
    return o.U ? c.toUpperCase() : c;
  }).join("");
}

/* ---------- trạng thái ---------- */
function doc(k, d){ try { var v = localStorage.getItem("bogo." + k); return v == null ? d : v; } catch(e){ return d; } }
function ghi(k, v){ try { localStorage.setItem("bogo." + k, v); } catch(e){} }
var cham = matchMedia("(pointer:coarse), (max-width:600px)").matches;
var bat = doc("on", cham ? "0" : "1") === "1", kieu = doc("kieu", "telex"), dangGo = false;

/* ---------- gõ ---------- */
var CHU = /[\p{L}]+$/u, KIEU_O = /^(text|search|url|tel|)$/i;
function oGo(el){
  if (!el || el.readOnly || el.disabled) return null;
  if (el.tagName === "TEXTAREA") return "o";
  if (el.tagName === "INPUT" && KIEU_O.test(el.getAttribute("type") || "")) return "o";
  if (el.isContentEditable) return "ce";
  return null;
}
document.addEventListener("keydown", function(e){
  if (e.altKey && !e.ctrlKey && (e.key === "z" || e.key === "Z" || e.code === "KeyZ")) { e.preventDefault(); datBat(!bat); return; }
  if (!bat || e.ctrlKey || e.altKey || e.metaKey || e.isComposing || e.key.length !== 1) return;
  var el = e.target, loai = oGo(el); if (!loai) return;
  if (!PHIM[kieu][e.key.toLowerCase()]) return;
  if (loai === "o") {
    var s = el.selectionStart; if (s == null || s !== el.selectionEnd) return;
    var m = el.value.slice(0, s).match(CHU), tu = m ? m[0] : "";
    var kq = bienDoi(tu, e.key, kieu); if (kq == null) return;
    e.preventDefault();
    dangGo = true;
    el.setRangeText(kq, s - tu.length, s, "end");
    el.dispatchEvent(new InputEvent("input", {bubbles: true, inputType: "insertText", data: kq}));
    dangGo = false;
  } else {
    var sel = getSelection(); if (!sel.rangeCount || !sel.isCollapsed) return;
    var n = sel.anchorNode, o = sel.anchorOffset;
    if (!n || n.nodeType !== 3) return;
    var m2 = n.data.slice(0, o).match(CHU), tu2 = m2 ? m2[0] : "";
    var kq2 = bienDoi(tu2, e.key, kieu); if (kq2 == null) return;
    e.preventDefault();
    dangGo = true;
    n.data = n.data.slice(0, o - tu2.length) + kq2 + n.data.slice(o);
    sel.collapse(n, o - tu2.length + kq2.length);
    el.dispatchEvent(new InputEvent("input", {bubbles: true, inputType: "insertText", data: kq2}));
    dangGo = false;
  }
}, true);
/* chữ có dấu đến từ bộ gõ ngoài (Unikey, IME) → tự tắt để khỏi xử lý 2 lần */
document.addEventListener("input", function(e){
  if (!bat || dangGo || !e.isTrusted) return;
  if ((e.inputType === "insertText" || e.inputType === "insertCompositionText") && e.data && /[À-ỹđĐ]/.test(e.data) && /[^\x00-\x7f]/.test(e.data)) {
    datBat(false); bao("Máy đã có bộ gõ (Unikey) — tắt bộ gõ của trang để không bỏ dấu 2 lần.");
  }
}, true);

/* ---------- giao diện ---------- */
var css = ".bg-o{position:fixed;left:max(64px,calc(env(safe-area-inset-left) + 64px));bottom:max(14px,env(safe-area-inset-bottom));z-index:160;display:flex;gap:6px;align-items:center;font:600 14px/1 system-ui,'Segoe UI',sans-serif}"
 + ".bg-o button{border:2px solid var(--accent,#0f7a6c);background:var(--surface,#fff);color:var(--accent,#0f7a6c);border-radius:22px;height:40px;padding:0 14px;cursor:pointer;font:inherit;box-shadow:0 3px 10px rgba(0,0,0,.18)}"
 + ".bg-o button:hover,.bg-o button:focus-visible{background:var(--accent,#0f7a6c);color:var(--accent-ink,#fff);outline:none}"
 + ".bg-thanh{display:none;align-items:center;gap:4px;background:var(--surface,#fff);border:2px solid var(--accent,#0f7a6c);border-radius:22px;height:40px;padding:0 4px 0 10px;box-shadow:0 3px 10px rgba(0,0,0,.18);color:var(--fg,#111)}"
 + ".bg-o.bat .bg-thanh{display:flex}.bg-o.bat .bg-mo{display:none}"
 + ".bg-o .bg-nho{display:none;height:26px;width:26px;padding:0;border-radius:50%;font-size:10px;border-width:1px;opacity:.45;box-shadow:none}.bg-o .bg-nho:hover{opacity:1}"
 + ".bg-o.an .bg-thanh,.bg-o.an .bg-mo{display:none}.bg-o.an .bg-nho{display:block}"
 + ".bg-thanh b{color:#c0262d;font-size:13px}.bg-thanh select{font:inherit;font-size:13px;border:1px solid #bbb;border-radius:6px;padding:3px 2px;background:#fff;color:#111}"
 + ".bg-thanh button{height:30px;padding:0 10px;box-shadow:none;border-width:1px;font-size:13px}"
 + ".bg-keo{cursor:grab;padding:0 4px;color:#888;font-size:18px;touch-action:none;user-select:none}"
 + ".bg-bao{position:fixed;left:50%;bottom:70px;transform:translateX(-50%);background:#222;color:#fff;padding:8px 14px;border-radius:8px;z-index:170;font:14px system-ui,sans-serif;max-width:90vw}"
 + "@media (max-width:600px){.bg-ch{display:none}.bg-o button{height:32px;padding:0 10px}.bg-thanh{height:34px}}"
 /* gọn: nút tròn nhỏ ở mép phải, không che thanh tiến trình bên trái */
 + ".bg-o{left:auto;right:max(10px,env(safe-area-inset-right));bottom:max(72px,calc(env(safe-area-inset-bottom) + 72px));gap:4px}"
 + ".bg-o button.bg-mo,.bg-o .ve-nut{width:30px;height:30px;padding:0;border-width:1.5px;border-radius:50%;font-size:11px;box-shadow:0 1px 4px rgba(0,0,0,.15);opacity:.75}"
 + ".bg-o button.bg-mo:hover,.bg-o .ve-nut:hover,.bg-o .ve-nut.on{opacity:1}.bg-ch{display:none}"
 + ".bg-thanh{height:32px}.bg-thanh button{height:24px;padding:0 8px;font-size:12px}"
 + "@media print{.bg-o,.bg-bao{display:none}}";
var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
var hop = document.createElement("div"); hop.className = "bg-o"; hop.id = "bg-o";
hop.innerHTML = '<button type="button" class="bg-nho" title="Hiện bộ gõ tiếng Việt">VI</button><button type="button" class="bg-mo" title="Bật bộ gõ tiếng Việt (Alt+Z)">VI<span class="bg-ch"> Gõ tiếng Việt</span></button>'
 + '<span class="bg-thanh" role="group" aria-label="Bộ gõ tiếng Việt"><b title="Đang gõ tiếng Việt">VI</b>'
 + '<select aria-label="Kiểu gõ"><option value="telex">Telex</option><option value="vni">VNI</option></select>'
 + '<button type="button" class="bg-tat" title="Tắt bộ gõ (Alt+Z)">Tắt</button>'
 + '<button type="button" class="bg-an" title="Ẩn thanh này (bộ gõ vẫn chạy). Bấm chấm VI nhỏ để hiện lại">Ẩn</button>'
 + '<span class="bg-keo" title="Kéo để dời chỗ">⠿</span></span>';
var chon = hop.querySelector("select"); chon.value = kieu;
chon.onchange = function(){ kieu = chon.value; ghi("kieu", kieu); };
hop.querySelector(".bg-mo").onclick = function(){ datBat(true); bao(kieu === "vni" ? "Đã bật VNI: Vie65t → Việt" : "Đã bật Telex: tieengs Vieetj → tiếng Việt"); };
hop.querySelector(".bg-tat").onclick = function(){ datBat(false); };
/* Ẩn: thu thành chấm "VI" nhỏ, mờ ở góc; bộ gõ vẫn bật */
function datAn(v){ ghi("an", v ? "1" : "0"); hop.classList.toggle("an", v); }
hop.querySelector(".bg-an").onclick = function(){ datAn(true); bao(bat ? "Đã ẩn — bộ gõ vẫn đang bật. Bấm chấm VI ở góc để hiện lại." : "Đã ẩn. Bấm chấm VI ở góc để hiện lại."); };
hop.querySelector(".bg-nho").onclick = function(){ datAn(false); };
function datBat(v){ bat = v; ghi("on", v ? "1" : "0"); hop.classList.toggle("bat", v); }
var hen;
function bao(t){ var b = document.querySelector(".bg-bao") || document.createElement("div"); b.className = "bg-bao"; b.textContent = t; document.body.appendChild(b); clearTimeout(hen); hen = setTimeout(function(){ b.remove(); }, 3500); }
/* kéo thả */
var keo = hop.querySelector(".bg-keo");
keo.addEventListener("pointerdown", function(e){
  e.preventDefault(); keo.setPointerCapture(e.pointerId);
  var r = hop.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
  function di(ev){ datViTri(ev.clientX - dx, ev.clientY - dy); }
  function tha(){ keo.removeEventListener("pointermove", di); keo.removeEventListener("pointerup", tha); var q = hop.getBoundingClientRect(); ghi("pos2", Math.round(q.left) + "," + Math.round(q.top)); }
  keo.addEventListener("pointermove", di); keo.addEventListener("pointerup", tha);
});
function datViTri(x, y){
  x = Math.max(0, Math.min(innerWidth - 60, x)); y = Math.max(0, Math.min(innerHeight - 44, y));
  hop.style.left = x + "px"; hop.style.top = y + "px"; hop.style.bottom = "auto";
}
function gan(){
  document.body.appendChild(hop); datBat(bat); datAn(doc("an", cham ? "1" : "0") === "1");
  var p = doc("pos2", ""); if (p) { var v = p.split(","); datViTri(+v[0], +v[1]); }
}
if (document.body) gan(); else document.addEventListener("DOMContentLoaded", gan);
window.BoGo = {bienDoi: bienDoi, bat: function(v){ datBat(v !== false); }, hop: hop};
})();
