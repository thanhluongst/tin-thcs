/* CẤU HÌNH — sửa dòng API_URL (bắt buộc) và FIREBASE_URL (tuỳ chọn, để báo tin tức thì).
   Dán đường link Web app của Google Apps Script vào giữa hai dấu nháy, ví dụ:
   API_URL: "https://script.google.com/macros/s/AKfycb.../exec"
   Để trống thì trang chạy chế độ thử (dữ liệu chỉ nằm trong trình duyệt của máy đang dùng). */
window.APP_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbx49Py39YobDlVZeF73MDT12DSy4Oq2Jmzwp-y8byW6EawnVL4roBU2kPQLrPPealPp/exec",
  /* Địa chỉ Firebase Realtime Database, ví dụ "https://tin-thcs-1234-default-rtdb.asia-southeast1.firebasedatabase.app".
     Có thì lời khen, nhận xét, chốt đáp án và bài vừa nộp hiện gần như ngay (dưới 1 giây). Để trống thì tắt. */
  FIREBASE_URL: "https://gen-lang-client-0957457348-default-rtdb.asia-southeast1.firebasedatabase.app"
};

/* MÁY CHỦ RIÊNG CỦA TRƯỜNG (tuỳ chọn) — trường khác dùng Google Sheet + Apps Script của mình, không chung với máy chủ trên.
   - Giáo viên dán link Web app của mình ở ô "⚙ Máy chủ riêng" trên trang giáo viên (lưu trên máy đó).
   - Link/QR gửi học sinh tự thêm ?sv=<mã AKfycb…> nên máy học sinh cũng gửi bài về đúng Sheet của trường đó.
   - Dùng máy chủ riêng thì tắt Firebase chung (có thể thêm Firebase riêng qua ?fb=<địa chỉ>). */
(function(){
  var C = window.APP_CONFIG, K = "tin-may-chu-rieng", q = new URLSearchParams(location.search), sv = q.get("sv"), fb = q.get("fb"), o = null;
  function hop(id){ return /^AKfycb[\w-]{20,}$/.test(id || ""); }
  try { o = JSON.parse(localStorage.getItem(K) || "null"); } catch (e) {}
  if (sv === "chung") { localStorage.removeItem(K); o = null; }
  else if (hop(sv)) { o = { sv: sv, fb: fb && /^https:\/\/[\w.-]+\.(firebaseio\.com|firebasedatabase\.app)$/.test(fb) ? fb : "" }; try { localStorage.setItem(K, JSON.stringify(o)); } catch (e) {} }
  if (o && hop(o.sv)) { C.API_URL = "https://script.google.com/macros/s/" + o.sv + "/exec"; C.FIREBASE_URL = o.fb || ""; C.RIENG = o; }
  /* ô cài đặt trên trang giáo viên */
  if (!/giaovien\.html$/.test(location.pathname)) return;
  document.addEventListener("DOMContentLoaded", function(){
    var d = document.createElement("details");
    d.style.cssText = "max-width:900px;margin:10px auto;padding:8px 14px;border:1px dashed #94a3b8;border-radius:10px;font:14px system-ui,sans-serif;background:#fff;color:#0f172a";
    d.innerHTML = '<summary style="cursor:pointer;font-weight:600">⚙ Máy chủ riêng của trường (Google Sheet riêng) – ' + (o ? '<span style="color:#15803d">đang dùng</span>' : 'đang dùng máy chủ chung') + '</summary>' +
      '<p style="margin:8px 0">Dán link <b>Web app</b> Apps Script của trường (tạo từ tệp <code>apps-script/Code.gs</code>, đặt mã giáo viên riêng). Bài học sinh sẽ về Google Sheet của thầy cô; link và mã QR gửi lớp tự mang theo máy chủ này. <a href="' + new URL('/'+(location.pathname.match(/^\/tin-thcs\//)?'tin-thcs/':'')+'huong-dan-truong-khac.html', location.origin).href + '" target="_blank">📘 Hướng dẫn từng bước</a></p>' +
      '<input id="mcr-url" style="width:100%;padding:6px 8px;font:inherit" placeholder="https://script.google.com/macros/s/AKfycb…/exec" value="' + (o ? C.API_URL : "") + '">' +
      '<input id="mcr-fb" style="width:100%;padding:6px 8px;font:inherit;margin-top:6px" placeholder="(tuỳ chọn) Firebase riêng: https://…firebasedatabase.app" value="' + (o && o.fb || "") + '">' +
      '<p style="margin:8px 0 0;display:flex;gap:8px"><button type="button" id="mcr-luu">Lưu và tải lại</button><button type="button" id="mcr-bo">Dùng lại máy chủ chung</button></p>';
    var m = document.querySelector("main") || document.body; if (m.tagName === "MAIN") m.prepend(d); else m.parentNode.insertBefore(d, m);
    d.querySelector("#mcr-luu").onclick = function(){
      var id = (/\/s\/([\w-]+)\/exec/.exec(d.querySelector("#mcr-url").value) || [])[1], f = d.querySelector("#mcr-fb").value.trim();
      if (!hop(id)) { alert("Link chưa đúng dạng https://script.google.com/macros/s/AKfycb…/exec"); return; }
      location.search = "?sv=" + id + (f ? "&fb=" + encodeURIComponent(f) : "");
    };
    d.querySelector("#mcr-bo").onclick = function(){ location.search = "?sv=chung"; };
  });
})();
