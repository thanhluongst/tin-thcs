/* KẾ HOẠCH BÀI DẠY – CHUYÊN ĐỀ GIÁO DỤC AI 12 TIẾT (ai-12-tiet/ai<lớp>-bai<n>/giaovien.html)
   Mẫu Phụ lục IV CV 5512; YCCĐ theo Khung QĐ 2422 (cong-cu/ma-tran/chuyen-de-ai.json); đánh giá theo CV 5588.
   Thể thức văn bản theo NĐ 30/2020/NĐ-CP (lõi chung/khbd-loi.js): Times New Roman 13, A4, lề 2–2–3–2 cm, số trang giữa đầu trang.
   Chữ đen, không tô màu. Nút chỉ nằm trong khu #app của trang giáo viên → chỉ hiện sau khi nhập mã giáo viên.
   Thứ tự nạp: content.js … khbd-loi.js, khbd-ai.js. Kiểm thử: KHBD_AI.taoBlob(). */
(function () {
  "use strict";
  var L = window.LESSON, K = window.KhbdLoi;
  if (!L || !K) return;
  var m = /^ai(\d)-bai(\d+)$/.exec(L.id || ""); if (!m) return;
  var lop = +m[1], so = +m[2];
  var esc = K.esc, P = K.P, G = K.G, T = K.T;
  var goc = location.href.replace(/[?#].*$/, "").replace(/[^/]*$/, "");
  var ANH = new Map();
  var INFO = { ma: [], yc: {}, tiet: 1, tietAI: "", tuan: "" };
  var bo = function (s) { return String(s == null ? "" : s).replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim(); };

  function chuanBi() {
    var a = fetch(goc + "../../cong-cu/ma-tran/chuyen-de-ai.json").then(function (r) { return r.json(); }).then(function (j) {
      var x = (j[String(lop)] || []).find(function (b) { return String(b.so) === String(so); });
      if (x) { INFO.ma = x.ma || []; INFO.yc = x.yc || {}; INFO.tiet = x.tiet || 1; }
    }).catch(function () {});
    var b = fetch(goc + "../assets/" + (lop === 6 ? "data.js" : "ai-lop.js")).then(function (r) { return r.text(); }).then(function (t) {
      var r = lop === 6 ? new RegExp("so:" + so + ",[\\s\\S]*?tiet:'([^']*)',tuan:'([^']*)'") : new RegExp(lop + ":\\[[\\s\\S]*?\\[" + so + ",'[^']*','([^']*)','([^']*)'\\]");
      var x = r.exec(t); if (x) { INFO.tietAI = x[1]; var bd = +localStorage.getItem('ai12-tuan-bd-' + lop), dl = bd ? bd - 12 : 0; INFO.tuan = x[2].replace(/\d+/g, function (n) { return +n + dl; }); CFG.tietMacDinh = x[1]; CFG.tuan = INFO.tuan; }
    }).catch(function () {});
    /* Ảnh "sản phẩm hoàn chỉnh dự kiến" chụp sẵn bằng ai-12-tiet/chup-sanpham.py: khbd/h<chỉ số hoạt động>.jpg */
    var c = Promise.all(L.STAGES.flatMap(function (st) { return st.acts; }).map(function (a, i) {
      if (a.ghi) return null;
      return fetch(goc + "khbd/h" + i + ".jpg").then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (buf) {
        return createImageBitmap(new Blob([buf])).then(function (bm) { ANH.set(a, { data: buf, w: bm.width, h: bm.height, src: goc + "khbd/h" + i + ".jpg" }); });
      }).catch(function () {});
    }));
    return Promise.all([a, b, c]);
  }
  /* Thanh hoạt động, nhãn mục: chữ đen, không nền màu */
  function Muc(t) { return P("<b>" + t + "</b>", { truoc: 8, sau: 4 }); }
  function Nhan(t) { return P("<b>" + t + "</b>", { truoc: 4 }); }
  function TenHD(t) { return P("<b>" + esc(t) + "</b>"); }

  function dapAn(t) {
    var k = bo(t.k);
    if (t.type === "mcq") return "Chọn " + "ABCD"[t.a] + ". " + k.replace(/^[A-D]\.\s*/, "");
    return k;
  }
  function loai(t) { return { mcq: "Trắc nghiệm", open: "Tự luận", sort: "Xếp nhóm", match: "Ghép nối", order: "Sắp xếp thứ tự" }[t.type] || "Câu hỏi"; }

  function dung() {
    var N = K.dauTrang(CFG, L.title.replace(/^Bài \d+\.\s*/, ""), "Chuyên đề Giáo dục trí tuệ nhân tạo (QĐ 2422/QĐ-BGDĐT)" + (INFO.tuan ? " – Tuần " + INFO.tuan : ""), INFO.tiet);
    /* I. MỤC TIÊU */
    N.push(Muc("I. MỤC TIÊU"));
    N.push(Nhan("1. Yêu cầu cần đạt (Khung nội dung Giáo dục AI)"));
    INFO.ma.forEach(function (c) { N.push(G("<b>" + c + ":</b> " + esc(INFO.yc[c] || ""))); });
    N.push(Nhan("2. Về năng lực"));
    N.push(P("<b><i>a) Năng lực chung</i></b>", { thut: 1 }));
    N.push(G("<i>Tự chủ và tự học:</i> tự đọc phần Đọc hiểu, tự trả lời câu hỏi và đối chiếu với phần chốt của giáo viên."));
    N.push(G("<i>Giao tiếp và hợp tác:</i> thảo luận nhóm, trình bày, nhận xét bài của nhóm bạn."));
    N.push(G("<i>Giải quyết vấn đề và sáng tạo:</i> quan sát mô phỏng, rút ra nhận xét, vận dụng vào tình huống thực tế."));
    N.push(P("<b><i>b) Năng lực trí tuệ nhân tạo</i></b>", { thut: 1 }));
    N.push(G("Đạt các yêu cầu " + INFO.ma.join(", ") + " qua mô phỏng, câu hỏi và sản phẩm của từng hoạt động."));
    N.push(Nhan("3. Về phẩm chất"));
    N.push(G("<i>Trách nhiệm:</i> sử dụng AI an toàn, có đạo đức; con người quyết định và chịu trách nhiệm."));
    N.push(G("<i>Trung thực:</i> tự làm bài, khai báo đúng việc sử dụng công cụ hỗ trợ."));
    N.push(G("<i>Chăm chỉ:</i> tích cực hoàn thành nhiệm vụ học tập."));

    /* II. THIẾT BỊ */
    N.push(Muc("II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU"));
    N.push(G("Giáo viên: máy tính, máy chiếu; trang giáo viên của bài (mở buổi học, dẫn dắt từng hoạt động, chốt, thống kê): " + esc(goc + "giaovien.html") + "."));
    N.push(G("Học sinh: máy tính hoặc thiết bị của nhà trường theo nhóm; trang học tập: " + esc(goc) + "."));
    N.push(G("Mô phỏng trên trang chỉ để minh hoạ, tình huống giả định; học sinh lớp 6, 7 không tự dùng công cụ AI giới hạn từ 13 tuổi."));

    /* III. TIẾN TRÌNH */
    N.push(Muc("III. TIẾN TRÌNH DẠY HỌC"));
    var buoc = { "mo-dau": "Hoạt động 1. Mở đầu (Khởi động)", "luyen-tap": "Hoạt động 3. Luyện tập", "van-dung": "Hoạt động 4. Vận dụng" };
    var tietDang = "";
    var hdHT = false;
    L.STAGES.forEach(function (st) {
      var tt = (/Tiết (\d)/.exec(st.step) || [])[1];
      if (tt && tt !== tietDang && INFO.tiet > 1) { tietDang = tt; N.push(P("<b><i>TIẾT " + tt + "</i></b>", { giua: 1, truoc: 6 })); }
      if (st.id.indexOf("phan-") === 0 && !hdHT) { hdHT = true; N.push(Nhan("Hoạt động 2. Hình thành kiến thức mới")); }
      if (buoc[st.id]) N.push(Nhan(buoc[st.id]));
      var ghi = st.acts.filter(function (a) { return a.ghi; }).map(function (a) { return L.CONCEPTS[a.concept]; }).filter(Boolean);
      st.acts.forEach(function (a) {
        if (a.ghi) return;
        var ten = (st.id.indexOf("phan-") === 0 ? st.code + ". " : "") + a.title;
        N.push(P("", {}));
        N.push(TenHD(ten));
        N.push(P("<b>a) Mục tiêu:</b> " + (st.id === "mo-dau" ? "Tạo hứng thú, khơi gợi hiểu biết ban đầu của học sinh về nội dung bài." :
          st.id === "luyen-tap" ? "Củng cố kiến thức, kĩ năng vừa học." : st.id === "van-dung" ? "Vận dụng vào tình huống thực tế ở gia đình, nhà trường." :
          "Học sinh đạt " + (INFO.ma.join(", ") || "YCCĐ của bài") + " qua nội dung: " + esc(st.title.toLowerCase()) + "."), { thut: 1 }));
        N.push(P("<b>b) Nội dung:</b> Học sinh quan sát tình huống / mô phỏng trên trang học tập và trả lời:", { thut: 1 }));
        a.tasks.forEach(function (id, i) { var t = L.TASKS[id]; N.push(G("<i>Câu " + (i + 1) + " (" + loai(t) + "):</i> " + esc(bo(t.q)))); });
        N.push(P("<b>c) Sản phẩm:</b> Câu trả lời của nhóm trên trang học tập. Đáp án / gợi ý:", { thut: 1 }));
        a.tasks.forEach(function (id, i) { N.push(G("Câu " + (i + 1) + ": " + esc(dapAn(L.TASKS[id])))); });
        var im = ANH.get(a);
        if (im) { var h = K.H(im.src, im.w, im.h, "Hình: Sản phẩm hoàn chỉnh dự kiến của hoạt động (chụp từ trang học tập)", im.data); h.mw = 560; h.mh = 760; N.push(h); }
        N.push(P("<b>d) Tổ chức thực hiện:</b>", { thut: 1 }));
        N.push(T([28, 72], [
          [[P("<b>Bước</b>", { giua: 1 })], [P("<b>Hoạt động của giáo viên và học sinh</b>", { giua: 1 })]],
          [[P("<b>Bước 1. Chuyển giao nhiệm vụ</b>")], [P("- GV mở hoạt động trên trang (Dẫn dắt lớp → Mở tiếp), chiếu tình huống, nêu yêu cầu.")]],
          [[P("<b>Bước 2. Thực hiện nhiệm vụ</b>")], [P("- HS làm việc nhóm, thao tác mô phỏng (nếu có), trả lời và bấm Nộp."), P("- GV theo dõi bảng tiến độ, hỗ trợ nhóm gặp khó khăn.")]],
          [[P("<b>Bước 3. Báo cáo, thảo luận</b>")], [P("- GV chiếu bài 1 – 2 nhóm; đại diện trình bày, các nhóm khác nhận xét, bổ sung.")]],
          [[P("<b>Bước 4. Kết luận, nhận định</b>")], [P("- GV nhận xét, khen, chốt đáp án trên trang" + (ghi.length && a === st.acts.filter(function (z) { return !z.ghi; }).slice(-1)[0] ? "; HS ghi bài." : "."))]]
        ]));
      });
      ghi.forEach(function (c) {
        var dong = []; var d = document.createElement("div"); d.innerHTML = c.b;
        [].forEach.call(d.querySelectorAll("p.gh, li"), function (e) { dong.push(e.tagName === "P" ? { td: esc(bo(e.textContent)) } : esc(bo(e.textContent))); });
        N.push(P("<b>Ghi bài:</b>", { thut: 1, truoc: 4 }));
        dong.forEach(function (x) { N.push(x.td ? P("<b>" + x.td + "</b>", { thut: 2 }) : P("- " + x, { thut: 2 })); });
      });
    });

    /* IV. ĐÁNH GIÁ */
    N.push(Muc("IV. ĐÁNH GIÁ (theo Công văn 5588/BGDĐT-GDPT)"));
    N.push(G("Không cho điểm số; đánh giá mức đáp ứng YCCĐ " + INFO.ma.join(", ") + ": Hoàn thành tốt / Hoàn thành / Chưa hoàn thành."));
    N.push(G("Minh chứng: bài làm của nhóm trên trang học tập, báo cáo kết quả của buổi học (trang giáo viên → 📊 Báo cáo kết quả), nhận xét của giáo viên."));
    N.push(G("Điểm, sao, lượt khen trên trang chỉ để tạo hứng thú, không dùng để xếp loại."));
    N.push(Muc("V. ĐIỀU CHỈNH, BỔ SUNG SAU TIẾT DẠY"));
    N.push(P("………………………………………………………………………………………………………………", {}));
    N.push(P("………………………………………………………………………………………………………………", {}));
    return N.concat(K.chuKi());
  }

  var CFG = { id: L.id, lop: lop, mon: "Giáo dục trí tuệ nhân tạo (chuyên đề)", tietMacDinh: "", tieuDe: "KHBD – " + L.title + " – AI " + lop,
    tenTep: "KHBD-AI" + lop + "-Bai" + so, dung: dung, chuanBi: chuanBi };
  window.KHBD_AI = { dung: dung, taoBlob: function () { return K.taoBlob(CFG); }, mo: function () { K.mo(CFG); }, cfg: CFG };

  var app = document.getElementById("app");
  if (app) {
    var sec = document.createElement("section");
    sec.className = "part"; sec.id = "khbd-ai";
    sec.innerHTML = '<div class="act" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center"><button class="btn primary" type="button" id="khbd-ai-mo">📄 Tải kế hoạch bài dạy (Word)</button>' +
      '<span class="status">Chỉ giáo viên thấy. Mẫu Phụ lục IV CV 5512, thể thức NĐ 30/2020/NĐ-CP; dựng từ nội dung bài (YCCĐ, câu hỏi, đáp án, ghi bài). Xem trước, điền tên GV, lớp, ngày rồi tải .docx.</span></div>';
    app.insertBefore(sec, app.firstChild);
    sec.querySelector("#khbd-ai-mo").addEventListener("click", function () { K.mo(CFG); });
  }
})();
