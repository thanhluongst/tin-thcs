/* Trang giáo viên STEM: đánh giá từng thành viên (CV 5588), báo cáo cả bài, in minh chứng sản phẩm từng nhóm, báo cáo Word gửi tổ trưởng.
   Dùng window.STEMGV do giaovien.html cung cấp. Đánh giá thành viên lưu bằng API.setComment, khoá "tv" (JSON). */
(function () {
  "use strict";
  var G = window.STEMGV; if (!G) return;
  var esc = G.esc, so = G.so, $ = function (s) { return document.querySelector(s); };
  var MUC = { 1: "Hoàn thành tốt", 2: "Hoàn thành", 3: "Chưa hoàn thành" };
  var TRUONG = "TRƯỜNG THCS NHƠN MỸ", TO = "TỔ TIN HỌC";

  var st = document.createElement("style");
  st.textContent = ".mc-tv{margin-top:14px;border-top:1px dashed var(--vien,#cbd5e1);padding-top:10px}.mc-tv table{width:100%;border-collapse:collapse;font-size:14px}" +
    ".mc-tv td,.mc-tv th{border:1px solid var(--vien,#cbd5e1);padding:4px 6px;text-align:left;vertical-align:top}.mc-tv input{width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:6px;padding:4px}" +
    ".mc-tv select{border:1px solid #cbd5e1;border-radius:6px;padding:4px}.mc-nen{position:fixed;inset:0;z-index:80;background:rgba(15,23,42,.55);overflow:auto;padding:20px}" +
    ".mc-hop{background:#fff;max-width:1100px;margin:0 auto;border-radius:16px;padding:20px}.mc-hop table{width:100%;border-collapse:collapse;font-size:14px;margin:6px 0 14px}" +
    ".mc-hop td,.mc-hop th{border:1px solid #cbd5e1;padding:4px 6px;text-align:left}.mc-hop th{background:#f1f5f9}.mc-cot{display:flex;align-items:center;gap:8px;margin:3px 0}" +
    ".mc-cot span:first-child{width:170px}.mc-cot i{display:block;height:16px;border-radius:4px;background:#2563eb}.mc-the{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0}" +
    ".mc-the div{background:#f1f5f9;border-radius:10px;padding:8px 14px}.mc-the b{display:block;font-size:22px}";
  document.head.appendChild(st);

  function tachTV(s) { var a = String(s || "").split(/[,;\n]+|\s+-\s+/).map(function (x) { return x.trim(); }).filter(Boolean); return a.length ? a : ["(Cả nhóm)"]; }
  function docTV(x) { try { return JSON.parse((x.d.nx || {}).tv || "{}") || {}; } catch (e) { return {}; } }
  function mucNhom(x) { return x.tong == null ? 0 : x.tong >= 8 ? 1 : x.tong >= 5 ? 2 : 3; }
  function thanhVien(x) {
    var luu = docTV(x), m0 = mucNhom(x);
    return tachTV(x.a.tv).map(function (ten) { var v = luu[ten] || []; return { ten: ten, muc: +v[0] || m0, nx: v[1] || "", daLuu: !!luu[ten] }; });
  }
  function luuTV(x, ds) {
    var o = {}; ds.forEach(function (v) { o[v.ten] = [v.muc, v.nx.slice(0, 200)]; });
    var t = JSON.stringify(o);
    return API.setComment(G.bai(), G.buoi(), G.pin(), x.d.clientId, x.d.group, "tv", t).then(function (r) { x.d.nx = r || x.d.nx || {}; x.d.nx.tv = t; G.bao("Đã lưu đánh giá thành viên nhóm " + x.d.group + "."); })
      .catch(function (e) { G.bao("Lỗi: " + e.message); });
  }
  function nhomHienTai() { var c = G.chon(); return G.tinh().filter(function (x) { return x.d.clientId === c; })[0]; }

  /* ---------- khối đánh giá thành viên trong chi tiết nhóm ---------- */
  function themKhoi() {
    var o = $("#chi-tiet"); if (o.hidden || o.querySelector(".mc-tv")) return;
    var x = nhomHienTai(); if (!x) return;
    var ds = thanhVien(x);
    var k = document.createElement("div"); k.className = "mc-tv";
    k.innerHTML = "<b>Đánh giá từng thành viên</b> <span class=\"goi-y\">(theo CV 5588; mức gợi ý theo điểm tổng của nhóm, thầy cô sửa nếu cần)</span>" +
      "<table><thead><tr><th>Thành viên</th><th>Mức</th><th>Nhận xét</th></tr></thead><tbody>" +
      ds.map(function (v, i) {
        return "<tr><td>" + esc(v.ten) + (v.daLuu ? "" : ' <span class="goi-y">(chưa lưu)</span>') + '</td><td><select data-i="' + i + '">' +
          [1, 2, 3].map(function (m) { return '<option value="' + m + '"' + (v.muc === m ? " selected" : "") + ">" + MUC[m] + "</option>"; }).join("") +
          '</select></td><td><input data-n="' + i + '" maxlength="200" value="' + esc(v.nx) + '" placeholder="Ví dụ: Lập trình chính, trình bày tự tin"></td></tr>';
      }).join("") + "</tbody></table>" +
      '<p style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 0"><button class="btn chinh" data-luu-tv>💾 Lưu đánh giá thành viên</button><button class="btn" data-in-nhom>🖨 In / lưu PDF minh chứng nhóm này</button><button class="btn" data-chieu-nhom>📽 Chiếu sản phẩm của nhóm lên máy chiếu</button></p>';
    o.appendChild(k);
    k.querySelector("[data-luu-tv]").onclick = function () {
      k.querySelectorAll("[data-i]").forEach(function (s) { ds[+s.dataset.i].muc = +s.value; });
      k.querySelectorAll("[data-n]").forEach(function (s) { ds[+s.dataset.n].nx = s.value.trim(); });
      luuTV(x, ds);
    };
    k.querySelector("[data-in-nhom]").onclick = function () { inMinhChung([x]); };
    k.querySelector("[data-chieu-nhom]").onclick = function () { chieuNhom(x); };
  }
  new MutationObserver(themKhoi).observe($("#chi-tiet"), { childList: true });

  /* ---------- chiếu sản phẩm (các trang trình chiếu, sơ đồ) của một nhóm, toàn màn hình ---------- */
  /* toàn bộ sản phẩm của nhóm: sản phẩm dự án + sản phẩm từng vòng (sơ đồ tư duy, trang chiếu…) */
  function spDu(x) {
    var A = (x.d.data && x.d.data.ans) || {}, h = x.a.sp || "";
    Object.keys(A).forEach(function (k) { if (k !== "duan" && A[k] && A[k].sp) h += "<h4>" + ({ mm: "Sơ đồ tư duy", tc: "Bài trình chiếu" }[k] || k) + (A[k].d != null ? " (hệ thống chấm " + String(A[k].d).replace(".", ",") + "/10)" : "") + "</h4>" + A[k].sp; });
    return h;
  }
  function chieuNhom(x) {
    var sp = spDu(x); if (!sp) { G.bao("Nhóm chưa lưu sản phẩm (hoặc sản phẩm quá dài). Nhắc nhóm bấm 💾 Lưu ngay."); return; }
    var dom = new DOMParser().parseFromString("<div>" + sp + "</div>", "text/html");
    var css = [].map.call(dom.querySelectorAll("style"), function (s) { return s.textContent; }).join("\n");
    var tr = [].map.call(dom.querySelectorAll(".tc-tr"), function (t) { return t.outerHTML; });
    var mm = dom.querySelector(".mm-anh svg"); if (mm) tr.splice(0, 0, '<div class="tc-tr" style="background:#fff"><div class="in">' + mm.outerHTML + "</div></div>");
    if (!tr.length) tr = ['<div class="tc-tr" style="background:#fff"><div class="in" style="overflow:auto;font-size:14px">' + sp + "</div></div>"];
    var f = document.createElement("iframe"); f.setAttribute("sandbox", "allow-scripts"); f.setAttribute("allowfullscreen", "");
    f.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:100;background:#000";
    f.srcdoc = '<!doctype html><meta charset="utf-8"><style>' + css + "html,body{margin:0;height:100%;background:#000;overflow:hidden}.k{position:fixed;inset:0;display:grid;place-items:center}.k .tc-tr{width:min(100vw,177.7vh);border-radius:0}.k svg{max-height:100%}" +
      ".nh{position:fixed;top:8px;left:12px;color:#fff;font:600 16px system-ui;background:#0008;padding:4px 10px;border-radius:8px}.so{position:fixed;bottom:8px;right:14px;color:#fffa;font:14px system-ui}.x{position:fixed;top:8px;right:10px;font:16px system-ui;padding:4px 12px;border-radius:8px;border:0;cursor:pointer}</style>" +
      '<div class="nh">' + esc(x.d.group) + '</div><button class="x" onclick="parent.postMessage(\'mc-dong\',\'*\')">✕ Đóng</button><div class="k" id="k"></div><div class="so" id="so"></div><script>var T=' + JSON.stringify(tr).replace(/</g, "\\u003c") +
      ',i=0;function v(){document.getElementById("k").innerHTML=T[i];document.getElementById("so").textContent=(i+1)+"/"+T.length+" · ← → · Esc"}v();' +
      'onkeydown=function(e){if(e.key=="Escape")parent.postMessage("mc-dong","*");else if(/Right|PageDown| /.test(e.key)){i=Math.min(T.length-1,i+1);v()}else if(/Left|PageUp/.test(e.key)){i=Math.max(0,i-1);v()}};' +
      'document.getElementById("k").onclick=function(e){i=e.clientX<innerWidth/3?Math.max(0,i-1):Math.min(T.length-1,i+1);v()};focus()<\/script>';
    function dong(e) { if (e.data === "mc-dong") { removeEventListener("message", dong); f.remove(); if (document.fullscreenElement) document.exitFullscreen().catch(function () {}); } }
    addEventListener("message", dong); document.body.appendChild(f);
    try { document.documentElement.requestFullscreen().catch(function () {}); } catch (e) {}
    setTimeout(function () { f.focus(); }, 300);
  }

  G.chieuNhom = chieuNhom;
  /* ---------- trang minh chứng một nhóm (dùng để in / lưu PDF) ---------- */
  function trangNhom(x) {
    var DU = G.du(), R = DU.rubric, tl = x.a.tl || {}, ds = thanhVien(x);
    var tc = R.map(function (r, i) {
      var v = x.diem.filter(function (q) { return q.m[i]; }), t = v.length ? v.reduce(function (s, q) { return s + q.m[i]; }, 0) / v.length : null;
      var hm = x.a.htc && x.a.htc.m ? x.a.htc.m[i] : null;
      return "<tr><td>" + esc(r[0]) + "</td><td>" + (hm ? hm + "/3" : "–") + "</td><td>" + (t == null ? "–" : so(t) + "/3") + "</td></tr>";
    }).join("");
    var b5 = (DU.buoc5.hoi || []).map(function (q, j) { return tl["b5-" + j] ? "<p><b>" + q[0].replace(/<[^>]+>/g, "") + "</b><br>" + esc(tl["b5-" + j]) + "</p>" : ""; }).join("");
    return '<section class="trang"><div class="qh"><div><b>' + TRUONG + "</b><br>" + TO + "</div><div><b>PHIẾU MINH CHỨNG SẢN PHẨM HỌC SINH</b><br>Dự án STEM</div></div>" +
      "<h2>" + esc(DU.ten) + "</h2>" +
      "<table><tr><th>Nhóm</th><td>" + esc(x.d.group) + "</td><th>Lớp</th><td>" + esc(x.a.lop || "") + "</td></tr>" +
      "<tr><th>Thành viên</th><td colspan=3>" + esc(x.a.tv || "") + "</td></tr>" +
      "<tr><th>Mã buổi</th><td>" + esc(G.buoi()) + "</td><th>Lưu lần cuối</th><td>" + esc(x.d.t ? new Date(x.d.t).toLocaleString("vi-VN") : "–") + "</td></tr>" +
      "<tr><th>Tiến độ</th><td>" + (x.a.buoc != null ? x.a.buoc + "/5 bước" : "–") + "</td><th>Mức nhóm</th><td><b>" + (MUC[mucNhom(x)] || "Chưa đánh giá") + "</b></td></tr></table>" +
      "<h3>1. Sản phẩm của nhóm</h3><div class=\"sp\">" + (spDu(x) || "<i>Sản phẩm quá dài để lưu bản xem trước hoặc nhóm chưa lưu; xem trực tiếp trên trang dự án của nhóm.</i>") + "</div>" +
      (tl["b3-lydo"] ? "<p><b>Lí do chọn phương án:</b><br>" + esc(tl["b3-lydo"]) + "</p>" : "") +
      (tl["tc-nhom"] ? "<p><b>Tiêu chí riêng của nhóm:</b> " + esc(tl["tc-nhom"]) + "</p>" : "") + b5 +
      "<h3>2. Kết quả đánh giá</h3><table><tr><th>Tiêu chí</th><th>Hệ thống chấm</th><th>Nhóm bạn chấm (TB)</th></tr>" + tc + "</table>" +
      "<table><tr><th>Hệ thống</th><td>" + so(x.may) + "</td><th>Tự đánh giá</th><td>" + so(x.a.tdg) + "</td><th>Nhóm bạn</th><td>" + so(x.tb) + " (" + x.diem.length + " lượt)</td><th>Giáo viên</th><td>" + so(x.gv) + "</td><th>Tổng</th><td><b>" + so(x.tong) + "</b></td></tr></table>" +
      (x.ban.filter(function (c) { return !c.an; }).length ? "<p><b>Nhận xét của nhóm bạn:</b></p><ul>" + x.ban.filter(function (c) { return !c.an; }).map(function (c) { return "<li><b>" + esc(c.g) + ":</b> " + esc(String(c.t).replace(/^Điểm\s+[\d,.]+\/10\s+\[[^\]]*\]\s*/, "")) + "</li>"; }).join("") + "</ul>" : "") +
      "<p><b>Nhận xét của giáo viên:</b> " + (esc(x.gvNx) || "……………………………………………………………") + "</p>" +
      "<h3>3. Đánh giá từng thành viên</h3><table><tr><th>TT</th><th>Họ tên</th><th>Mức</th><th>Nhận xét</th></tr>" +
      ds.map(function (v, i) { return "<tr><td>" + (i + 1) + "</td><td>" + esc(v.ten) + "</td><td>" + MUC[v.muc] + "</td><td>" + esc(v.nx) + "</td></tr>"; }).join("") + "</table>" +
      '<div class="ki"><div>Đại diện nhóm<br><br><br>' + "</div><div>Giáo viên bộ môn<br><br><br></div></div></section>";
  }
  function inMinhChung(ds) {
    if (!ds.length) { G.bao("Chưa có nhóm nào."); return; }
    var w = window.open("", "_blank"); if (!w) { G.bao("Trình duyệt chặn cửa sổ mới, hãy cho phép pop-up."); return; }
    w.document.write("<p style='font:16px system-ui;padding:20px'>⏳ Đang dựng lại sơ đồ tư duy và bài trình chiếu của các nhóm…</p>");
    dungLai(ds).then(function () { w.document.open(); veIn(w, ds); });
  }
  /* Bài lưu trước khi có phần sản phẩm từng vòng: dựng lại từ bài làm đã lưu (data.luu) bằng chính trang dự án chạy ẩn */
  function dungLai(ds) {
    var can = ds.filter(function (x) { var A = (x.d.data && x.d.data.ans) || {}; return x.d.data && x.d.data.luu && !(A.mm && A.mm.sp) && !(A.tc && A.tc.sp); });
    if (!can.length) return Promise.resolve();
    var id = G.du().id, KHOA = "stem-" + id + "-v1", cu = localStorage.getItem(KHOA), p = Promise.resolve();
    can.forEach(function (x) {
      p = p.then(function () {
        return new Promise(function (ok) {
          var st = JSON.parse(JSON.stringify(x.d.data.luu)); delete st.on;            // bỏ phần "vào lớp" để trang ẩn không lưu lên máy chủ
          try { localStorage.setItem(KHOA, JSON.stringify(st)); } catch (e) {}
          var f = document.createElement("iframe"); f.style.cssText = "position:fixed;left:-3000px;top:0;width:1200px;height:800px"; f.src = id + "/?dung=" + Date.now();
          var xong = function () { try { var sp = f.contentWindow.STEM.sanPham(); var A = x.d.data.ans = x.d.data.ans || {}; Object.keys(sp).forEach(function (k) { A[k] = { sp: sp[k].sp, d: sp[k].d }; }); } catch (e) { console.warn("dungLai", e); } f.remove(); ok(); };
          f.onload = function () { setTimeout(xong, 1200); };
          setTimeout(function () { if (f.parentNode) xong(); }, 8000);
          document.body.appendChild(f);
        });
      });
    });
    return p.then(function () { try { if (cu == null) localStorage.removeItem(KHOA); else localStorage.setItem(KHOA, cu); } catch (e) {} });
  }
  function veIn(w, ds) {
    w.document.write('<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Minh chứng – ' + esc(G.du().ten) + " – " + esc(G.buoi()) + "</title><style>" +
      "body{font:13pt/1.45 'Times New Roman',serif;margin:0;color:#000;-webkit-print-color-adjust:exact;print-color-adjust:exact}.trang{padding:12mm 14mm;page-break-after:always}.trang:last-child{page-break-after:auto}" +
      ".qh{display:flex;justify-content:space-between;text-align:center;font-size:12pt}h2{text-align:center;margin:10px 0}h3{margin:12px 0 4px;font-size:13pt}" +
      "table{border-collapse:collapse;width:100%;margin:4px 0}td,th{border:1px solid #000;padding:3px 6px;text-align:left;vertical-align:top}th{background:#e0e7ff;color:#1e1b4b}tr:nth-child(even) td{background:#f8fafc}" +
      "h2{color:#4338ca;border-bottom:3px solid #7c3aed;padding-bottom:4px}h3{color:#fff;background:linear-gradient(90deg,#4338ca,#7c3aed);padding:4px 10px;border-radius:6px}h4{color:#7c3aed;margin:10px 0 4px}" +
      ".sp{border:2px solid #c7d2fe!important;border-radius:8px;background:#fafaff}td,th{border-color:#a5b4fc!important}.tc-tr h2,.tc-tr h3{color:inherit!important;background:none!important;border:0!important;padding:0!important}" +
      ".sp{border:1px solid #999;padding:6px;overflow:hidden}.sp img{max-width:100%}.ki{display:flex;justify-content:space-around;text-align:center;margin-top:16px;font-weight:bold}" +
      ".nut{position:fixed;top:8px;right:8px}@media print{.nut{display:none}}@page{size:A4;margin:0}</style></head><body>" +
      '<button class="nut" onclick="print()">🖨 In / Lưu PDF</button>' + ds.map(trangNhom).join("") + "</body></html>");
    w.document.close(); setTimeout(function () { try { w.print(); } catch (e) {} }, 600);
  }

  /* ---------- báo cáo cả bài ---------- */
  function soLieu() {
    var hs = G.tinh(), dsHS = [];
    hs.forEach(function (x) { thanhVien(x).forEach(function (v) { dsHS.push({ x: x, v: v }); }); });
    var mN = { 0: 0, 1: 0, 2: 0, 3: 0 }, mH = { 1: 0, 2: 0, 3: 0 };
    hs.forEach(function (x) { mN[mucNhom(x)]++; }); dsHS.forEach(function (h) { mH[h.v.muc]++; });
    var buoc = [1, 2, 3, 4, 5].map(function (k) { return hs.filter(function (x) { return (x.a.buoc || 0) >= k; }).length; });
    return { hs: hs, dsHS: dsHS, mN: mN, mH: mH, buoc: buoc };
  }
  function cot(ten, n, tong) { var p = tong ? Math.round(100 * n / tong) : 0; return '<div class="mc-cot"><span>' + ten + '</span><i style="width:' + (p * 4) + 'px"></i><span>' + n + " (" + p + "%)</span></div>"; }
  function baoCao() {
    var S = soLieu(), n = S.hs.length, nh = S.dsHS.length, DU = G.du();
    var nen = document.createElement("div"); nen.className = "mc-nen";
    nen.innerHTML = '<div class="mc-hop"><p style="float:right;display:flex;gap:6px"><button class="btn" data-w>📄 Báo cáo Word (tổ trưởng)</button><button class="btn" data-in>🖨 In minh chứng tất cả nhóm</button><button class="btn" data-csv>⬇ Excel từng học sinh</button><button class="btn" data-x>✕ Đóng</button></p>' +
      "<h2>📊 Báo cáo cả bài: " + esc(DU.ten) + "</h2><p>Mã buổi <b>" + esc(G.buoi()) + "</b></p>" +
      '<div class="mc-the"><div><b>' + n + "</b>nhóm</div><div><b>" + nh + "</b>học sinh</div><div><b>" + S.buoc[4] + "/" + n + "</b>nhóm xong 5 bước</div><div><b>" + S.hs.filter(function (x) { return x.gv != null; }).length + "/" + n + "</b>nhóm GV đã chấm</div></div>" +
      "<h3>Tiến độ theo bước</h3>" + S.buoc.map(function (c, i) { return cot("Xong bước " + (i + 1), c, n); }).join("") +
      "<h3>Mức hoàn thành theo nhóm</h3>" + [1, 2, 3].map(function (m) { return cot(MUC[m], S.mN[m], n); }).join("") + (S.mN[0] ? cot("Chưa có điểm", S.mN[0], n) : "") +
      "<h3>Mức hoàn thành theo học sinh</h3>" + [1, 2, 3].map(function (m) { return cot(MUC[m], S.mH[m], nh); }).join("") +
      "<h3>Bảng nhóm</h3><table><tr><th>Nhóm</th><th>Lớp</th><th>Tiến độ</th><th>Hệ thống</th><th>Nhóm bạn</th><th>GV</th><th>Tổng</th><th>Mức</th><th>Nhận xét GV</th></tr>" +
      S.hs.map(function (x) { return "<tr><td>" + esc(x.d.group) + "</td><td>" + esc(x.a.lop || "") + "</td><td>" + (x.a.buoc || 0) + "/5</td><td>" + so(x.may) + "</td><td>" + so(x.tb) + "</td><td>" + so(x.gv) + "</td><td><b>" + so(x.tong) + "</b></td><td>" + (MUC[mucNhom(x)] || "–") + "</td><td>" + esc(x.gvNx) + "</td></tr>"; }).join("") + "</table>" +
      "<h3>Bảng học sinh</h3><table><tr><th>TT</th><th>Họ tên</th><th>Nhóm</th><th>Mức</th><th>Nhận xét</th></tr>" +
      S.dsHS.map(function (h, i) { return "<tr><td>" + (i + 1) + "</td><td>" + esc(h.v.ten) + "</td><td>" + esc(h.x.d.group) + "</td><td>" + MUC[h.v.muc] + (h.v.daLuu ? "" : " <i>(gợi ý)</i>") + "</td><td>" + esc(h.v.nx) + "</td></tr>"; }).join("") + "</table></div>";
    document.body.appendChild(nen);
    nen.querySelector("[data-x]").onclick = function () { nen.remove(); };
    nen.querySelector("[data-in]").onclick = function () { inMinhChung(S.hs); };
    nen.querySelector("[data-csv]").onclick = function () { csvHS(S); };
    nen.querySelector("[data-w]").onclick = function (e) { word(e.currentTarget, S); };
  }
  function csvHS(S) {
    var dong = [["TT", "Họ tên", "Nhóm", "Lớp", "Tiến độ", "Điểm tổng nhóm", "Mức", "Nhận xét thành viên", "Nhận xét GV cho nhóm"]];
    S.dsHS.forEach(function (h, i) { dong.push([i + 1, h.v.ten, h.x.d.group, h.x.a.lop || "", (h.x.a.buoc || 0) + "/5", so(h.x.tong), MUC[h.v.muc], h.v.nx, h.x.gvNx]); });
    var csv = "﻿" + dong.map(function (r) { return r.map(function (c) { c = String(c == null ? "" : c); return /[",;\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(","); }).join("\r\n");
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = "danh-gia-hoc-sinh-" + G.da() + "-" + G.buoi() + ".csv"; document.body.appendChild(a); a.click(); a.remove();
  }
  function word(nut, S) {
    var K = window.KhbdLoi; if (!K) { alert("Chưa nạp được bộ tạo Word, hãy tải lại trang."); return; }
    var P = K.P, T = K.T, e = K.esc, d = new Date(), TT = K.TT || {}, DU = G.du(), n = S.hs.length || 1, nh = S.dsHS.length || 1;
    var lop = (/tin(\d)/.exec(G.da()) || [])[1] || "";
    var tl = function (a, b) { return Math.round(100 * a / b) + "%"; };
    var dung = function () {
      var N = [];
      N.push(T([38, 62], [[[P(TRUONG, { giua: 1 }), P("<b>" + TO + "</b>", { giua: 1 }), P("―――――", { giua: 1 })],
        [P("<b>CỘNG HOÀ XÃ HỘI CHỦ NGHĨA VIỆT NAM</b>", { giua: 1, co: 12 }), P("<b>Độc lập – Tự do – Hạnh phúc</b>", { giua: 1 }), P("――――――――――――", { giua: 1 })]]], { khung: 0 }));
      N.push(P("<i>" + e(TT.diaDanh || "Nhơn Mỹ") + ", ngày " + d.getDate() + " tháng " + (d.getMonth() + 1) + " năm " + d.getFullYear() + "</i>", { phai: 1, truoc: 4 }));
      N.push(P("<b>BÁO CÁO</b>", { giua: 1, co: 14, truoc: 10 }));
      N.push(P("<b>Kết quả thực hiện bài dạy STEM: " + e(DU.ten) + "</b>", { giua: 1, sau: 8 }));
      N.push(P("Kính gửi: Tổ trưởng Tổ Tin học.", { giua: 1, sau: 8 }));
      N.push(P("<b>1. Thông tin chung</b>"));
      N.push(P("- Mã buổi: " + e(G.buoi()) + "; số nhóm: " + S.hs.length + "; số học sinh: " + S.dsHS.length + "."));
      N.push(P("- Hình thức: học sinh làm dự án theo nhóm trên trang web lớp học (5 bước STEM), tự đánh giá, đánh giá chéo giữa các nhóm và giáo viên đánh giá; xếp mức theo Công văn 5588/BGDĐT-GDPT."));
      N.push(P("- Tiến độ: " + S.buoc[4] + "/" + S.hs.length + " nhóm hoàn thành đủ 5 bước."));
      N.push(P("<b>2. Tổng hợp mức hoàn thành</b>", { truoc: 6 }));
      N.push(T([40, 15, 15, 15, 15], [["<b>Mức</b>", "<b>Số nhóm</b>", "<b>Tỉ lệ</b>", "<b>Số HS</b>", "<b>Tỉ lệ</b>"]].concat([1, 2, 3].map(function (m) { return [MUC[m], String(S.mN[m]), tl(S.mN[m], n), String(S.mH[m]), tl(S.mH[m], nh)]; })), { dau: 1 }));
      N.push(P("<b>3. Kết quả theo nhóm</b>", { truoc: 6 }));
      N.push(T([6, 24, 10, 10, 10, 10, 30], [["<b>TT</b>", "<b>Nhóm</b>", "<b>Tiến độ</b>", "<b>Nhóm bạn</b>", "<b>GV</b>", "<b>Mức</b>", "<b>Nhận xét</b>"]]
        .concat(S.hs.map(function (x, i) { return [String(i + 1), e(x.d.group) + (x.a.lop ? " (" + e(x.a.lop) + ")" : ""), (x.a.buoc || 0) + "/5", so(x.tb), so(x.gv), MUC[mucNhom(x)] || "–", e(x.gvNx || "")]; })), { dau: 1, nho: 1 }));
      N.push(P("<b>4. Kết quả từng học sinh</b>", { truoc: 6 }));
      N.push(T([7, 33, 22, 18, 20], [["<b>TT</b>", "<b>Họ tên</b>", "<b>Nhóm</b>", "<b>Mức</b>", "<b>Nhận xét</b>"]]
        .concat(S.dsHS.map(function (h, i) { return [String(i + 1), e(h.v.ten), e(h.x.d.group), MUC[h.v.muc], e(h.v.nx)]; })), { dau: 1, nho: 1 }));
      N.push(P("<b>5. Nhận xét, đề xuất</b>", { truoc: 6 }));
      N.push(P("- Minh chứng kèm theo: phiếu minh chứng sản phẩm từng nhóm (PDF), bảng đánh giá học sinh (Excel)."));
      N.push(P("- ……………………………………………………………………………………………"));
      N.push(T([50, 50], [[[P("<b><i>Nơi nhận:</i></b>"), P("- Tổ trưởng Tổ Tin học;", { co: 11 }), P("- Lưu: hồ sơ chuyên môn.", { co: 11 })],
        [P("<b>GIÁO VIÊN BỘ MÔN</b>", { giua: 1 }), P("", {}), P("", {}), P("", {}), P(TT.gv ? "<b>" + e(TT.gv) + "</b>" : "", { giua: 1 })]]], { khung: 0 }));
      return N;
    };
    var cu = nut.textContent; nut.disabled = true; nut.textContent = "Đang tạo…";
    K.taoBlob({ id: "stem-" + G.da() + "-bc", lop: lop, tieuDe: "Báo cáo STEM – " + DU.ten, dung: dung }).then(function (b) {
      var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "BaoCao-STEM-" + G.da() + "-" + G.buoi() + ".docx"; document.body.appendChild(a); a.click(); a.remove(); nut.textContent = "✓ Đã tải";
    }).catch(function (x) { alert(x.message || x); }).then(function () { setTimeout(function () { nut.disabled = false; nut.textContent = cu; }, 2000); });
  }

  var o = $("#mc-nut");
  if (o) {
    o.innerHTML = '<button class="btn chinh" id="mc-bc">📊 Báo cáo cả bài &amp; minh chứng</button>';
    $("#mc-bc").onclick = function () { if (!G.du()) { G.bao("Hãy vào buổi học trước."); return; } G.tai().then(baoCao); };
  }
})();
