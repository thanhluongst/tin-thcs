/* PHẦN TRỰC TUYẾN của trang dự án STEM (dùng máy chủ Apps Script của trang bài học, chung/api.js).

   1. LƯU BÀI LÊN LỚP – làm tiếp ở tiết sau trên máy bất kì
      Nhóm nhập Mã buổi (thầy cô cho, dùng chung cho cả dự án) + Tên nhóm ở đầu trang rồi bấm "Vào lớp".
      Mã máy của nhóm = "g-<tên nhóm không dấu>", nên cùng mã buổi + cùng tên nhóm luôn là MỘT bài trên máy chủ.
      Trang tự lưu lên lớp mỗi khi có thay đổi (tối đa mỗi phút một lần) và khi rời trang.
      Tiết sau, ở máy nào cũng vậy: nhập lại đúng mã buổi + tên nhóm → mở lại bài (API.load, Code.gs có "load").
      Máy đang giữ bài của nhóm khác (lớp trước dùng máy này) → trang hỏi "Đây có phải nhóm em không?".

   2. ĐÁNH GIÁ CHÉO – thầy cô mở khoá "ban.duan" ở stem/giaovien.html; mỗi nhóm chấm từng nhóm bạn theo bảng
      tiêu chí, điểm ghi ở đầu lời nhận xét: "Điểm 8,3/10 [3-2-3-3-2] lời nhận xét". */
(function () {
  var G = window.STEM, API = window.API, T = window.TucThi;
  var dau = document.getElementById("lop-nhom"), hop = document.getElementById("truc-tuyen");
  if (!G || !dau || !hop || !API) return;
  var D = G.D, S = G.S, esc = G.esc, bao = G.bao;
  var BAI = "stem-" + D.id, TASK = "duan", MAX = 44000, CHO_HOI = 15 * 60000, TU_LUU = 60000;
  /* các vòng chấm chéo: "duan" (cả dự án) + các vòng riêng của dự án (D.vong), mỗi vòng một bảng tiêu chí */
  var VONG = [{ task: "duan", ten: "Sản phẩm dự án", rubric: D.rubric }].concat(D.vong || []);
  var V = VONG[0], R = V.rubric, NR = R.length;
  function chonVong(task) { V = VONG.filter(function (v) { return v.task === task; })[0] || VONG[0]; TASK = V.task; R = V.rubric; NR = R.length; }

  function so(x) { return String(x).replace(".", ","); }
  function gio(t, ngay) {
    if (!t) return "";
    var d = new Date(t), h = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
    return ngay || new Date().toDateString() !== d.toDateString() ? h + " ngày " + d.getDate() + "/" + (d.getMonth() + 1) : h;
  }
  function slug(t) {
    return String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50);
  }
  function maNhom(ten) { var s = slug(ten); return s ? "g-" + s : ""; }

  /* ---------- điểm trong lời nhận xét ---------- */
  function diem10(m) { var t = 0; m.forEach(function (x) { t += x; }); return Math.round(t / (3 * m.length) * 100) / 10; }
  function maHoa(m, chu) { return ("Điểm " + so(diem10(m)) + "/10 [" + m.join("-") + "] " + chu.trim()).slice(0, 300); }
  function giaiMa(t) {
    var k = /^Điểm\s+[\d,.]+\/10\s+\[([1-3](?:-[1-3])*)\]\s*([\s\S]*)$/.exec(String(t || ""));
    if (!k) return null;
    var m = k[1].split("-").map(Number);
    return { m: m, d: diem10(m), chu: k[2] };
  }

  /* ================= 1. LƯU BÀI LÊN LỚP ================= */
  var ON = S.on && S.on.cid ? S.on : null;          // {buoi, cid, ten, luc: lần lưu lên lớp gần nhất, hd: lần sửa gần nhất}
  var choXacNhan = false, dangLuu = false, loiLuu = "", chuKy = "", henLuu = null;

  function dau32(t) { var h = 7; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36) + "." + t.length; }   // dấu của bản đã lưu lên lớp
  function banSao() { var o = {}; Object.keys(S).forEach(function (k) { if (k !== "on") o[k] = S[k]; }); return JSON.parse(JSON.stringify(o)); }
  function goi() {
    var htc = null; try { htc = G.cham ? G.cham() : null; } catch (e) {}   // chấm lại trước khi lấy bản sao bài làm
    var st = banSao();
    var tc = D.tieuChi.filter(function (t) { return S.tc[t.k]; }).map(function (t) { return t.k; });
    var du = R.every(function (r, i) { return S.rub[i]; });
    var tdg = du ? diem10(R.map(function (r, i) { return S.rub[i]; })) : null;
    var tl = {};
    ["b3-lydo", "b3-pa-rieng", "tc-nhom"].forEach(function (k) { if (S.tl[k]) tl[k] = String(S.tl[k]).slice(0, 600); });
    (D.buoc5.hoi || []).forEach(function (q, j) { var k = "b5-" + j; if (S.tl[k]) tl[k] = String(S.tl[k]).slice(0, 600); });
    var sp = ""; try { sp = G.baoCao(); } catch (e) {}
    var ans = { sp: "", tc: tc, ntc: D.tieuChi.length, tcn: S.tl["tc-nhom"] ? !!S.tcNhom : null, tdg: tdg, lop: S.nhom.lop || "", tv: S.nhom.tv || "", tl: tl, buoc: S.xong.filter(Boolean).length,
      htc: htc ? { d: htc.d, m: htc.m, ly: htc.ly.map(function (x) { return x.slice(0, 200); }), n: htc.n, ds: htc.ds.slice(0, 10), luc: htc.luc } : null };
    var data = { sub: { duan: 1 }, ans: { duan: ans }, luu: st };
    var SP = {}; try { SP = G.sanPham ? G.sanPham() : {}; } catch (e) {}
    (D.vong || []).forEach(function (v) { var x = SP[v.task]; if (x) { data.sub[v.task] = 1; data.ans[v.task] = { sp: x.sp || "", d: x.d, lop: ans.lop, tv: ans.tv }; } });
    var con = MAX - JSON.stringify(data).length;
    if (con < 0) throw new Error("Bài của nhóm quá dài để lưu lên lớp. Hãy rút gọn các câu trả lời.");
    ans.sp = sp.length > con - 200 ? "" : sp;      // sản phẩm quá dài thì bỏ phần xem trước, vẫn lưu đủ bài làm
    var cols = [["Lớp", S.nhom.lop || ""], ["Thành viên", S.nhom.tv || ""], ["Đã xong (bước)", ans.buoc + "/5"],
      ["Tiêu chí sản phẩm đạt", tc.length + "/" + D.tieuChi.length],
      ["Tiêu chí riêng", (S.tl["tc-nhom"] || "") + (S.tl["tc-nhom"] ? (S.tcNhom ? " ✓" : " ✗") : "")],
      ["Tự đánh giá (thang 10)", tdg == null ? "" : so(tdg)],
      ["Hệ thống chấm (thang 10)", htc && htc.d != null ? so(htc.d) : ""], ["Đề xuất chỉnh sửa còn lại", htc ? htc.n : ""]];
    return { data: data, cols: cols, sig: JSON.stringify(st) };
  }

  function luuLop(baoNhom) {
    if (!ON || choXacNhan || dangLuu) return Promise.resolve(false);
    var g; try { g = goi(); } catch (e) { loiLuu = e.message; veDau(); return Promise.resolve(false); }
    dangLuu = true; veDau();
    return API.submit({ bai: BAI, buoi: ON.buoi, clientId: ON.cid, group: ON.ten, sub: 1, data: g.data, cols: g.cols })
      .then(function () {
        chuKy = g.sig; ON.dau = dau32(g.sig); ON.luc = ON.hd = Date.now(); ON.chuaLuu = JSON.stringify(banSao()) !== g.sig; loiLuu = ""; G.luu();
        if (baoNhom && T) T.send(T.path(BAI, ON.buoi, "nop"), Date.now());
        if (baoNhom) bao("☁️ Đã lưu bài của nhóm lên lớp.");
        return true;
      })
      .catch(function (e) { loiLuu = e.message; return false; })
      .then(function (ok) { dangLuu = false; veDau(); return ok; });
  }
  /* tự lưu: có thay đổi thì lưu, nhưng không quá mỗi phút một lần */
  function kiemTraThayDoi() {
    if (!ON || choXacNhan) return;
    var sig = JSON.stringify(banSao());
    if (sig !== chuKy) {
      if (!ON.chuaLuu) { ON.chuaLuu = true; veDau(); }
      ON.hd = Date.now(); G.luu();
      if (Date.now() - (ON.luc || 0) >= TU_LUU) luuLop(false);
    }
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden && ON && !choXacNhan && JSON.stringify(banSao()) !== chuKy) luuLop(false); });
  window.addEventListener("pagehide", function () { if (ON && !choXacNhan && JSON.stringify(banSao()) !== chuKy) luuLop(false); });

  /* mở bài đã lưu trên lớp: ghi đè trạng thái trên máy rồi tải lại trang */
  function moBai(r, buoi, cid, ten) {
    var st = r.data && r.data.luu;
    if (!st) { bao("Bài trên lớp chưa có dữ liệu để mở lại."); return; }
    st.on = { buoi: buoi, cid: cid, ten: ten, luc: r.t || Date.now(), hd: Date.now(), vaoMoi: true, vao: Date.now(), roiDa: "" };
    st.nhom = st.nhom || {}; st.nhom.ten = ten;
    try { localStorage.setItem(G.KHOA, JSON.stringify(st)); sessionStorage.setItem("stem-vua-mo", gio(r.t, true)); } catch (e) { bao("Máy này không lưu được dữ liệu trình duyệt."); return; }
    location.reload();
  }
  function boBaiTrenMay(thongBao) {
    try { localStorage.removeItem(G.KHOA); if (thongBao) sessionStorage.setItem("stem-thong-bao", thongBao); } catch (e) {}
    location.reload();
  }

  /* ---------- RỜI PHÒNG: hết tiết hoặc mở link có mã buổi khác ----------
     Phần chưa lưu cất vào hàng chờ "stem-gui-not", gửi nốt ở nền (kể cả sau khi tải lại trang), rồi xoá bài của nhóm cũ khỏi máy. */
  var HANG = "stem-gui-not", daRoi = false;
  function docHang() { try { return JSON.parse(localStorage.getItem(HANG) || "[]") || []; } catch (e) { return []; } }
  function catGuiNot(luc) {     // trả về false nếu không cất được (khi đó không được xoá bài)
    if (!ON || (chuKy && JSON.stringify(banSao()) === chuKy)) return true;
    try {
      var g = goi(), h = docHang();
      h.push({ luc: luc || Math.max(ON.hd || 0, ON.luc || 0) + 2000, p: { bai: BAI, buoi: ON.buoi, clientId: ON.cid, group: ON.ten, sub: 1, data: g.data, cols: g.cols } });
      localStorage.setItem(HANG, JSON.stringify(h)); return true;
    } catch (e) { loiLuu = e.message; return false; }
  }
  function guiNot(lan) {
    var h = docHang(), x = h[0]; if (!x || lan > 15) return;
    API.load(x.p.bai, x.p.buoi, x.p.clientId).then(function (r) {
      if (r.found && (r.t || 0) >= x.luc) return;      // trên lớp đã có bản mới hơn: không ghi đè
      return API.submit(x.p).then(function () { if (T) T.send(T.path(x.p.bai, x.p.buoi, "nop"), Date.now()); });
    }).then(function () {
      var c = docHang(); c.shift(); localStorage.setItem(HANG, JSON.stringify(c)); guiNot(0);
    }).catch(function () { setTimeout(function () { guiNot(lan + 1); }, Math.min(60000, 3000 * Math.pow(2, lan)) + Math.random() * 4000); });
  }
  /* khoá "roi.<thời điểm>" thầy cô gửi. Vừa bấm vào lớp thì khoá đang có là của tiết trước: chỉ ghi nhớ */
  function xemRoi(rev) {
    if (daRoi) return true;
    var k = Object.keys(rev).filter(function (x) { return /^roi\.\d+$/.test(x) && rev[x]; }).sort().pop() || "";
    if (ON.vaoMoi) { if (k) ON.roiDa = k; if (Date.now() - (ON.vao || 0) > 30000) ON.vaoMoi = false; G.luu(); return false; }
    if (!k || k <= (ON.roiDa || "")) return false;
    if (!catGuiNot(Date.now())) { bao("Chưa cất được bài của nhóm: " + loiLuu); return false; }
    daRoi = true; var ten = ON.ten; ON = null;
    try { var u = new URL(location.href); ["buoi", "tiep", "tu"].forEach(function (q) { u.searchParams.delete(q); }); history.replaceState(null, "", u); } catch (e) {}
    boBaiTrenMay("🚪 Thầy cô đã cho cả lớp rời phòng. Bài của " + ten + " đã đóng.");
    return true;
  }

  /* ---------- giao diện đầu trang ---------- */
  function veDau() {
    var nt = document.getElementById("n-ten");
    if (!ON) {
      if (nt) { nt.readOnly = false; nt.title = ""; }
      dau.innerHTML = '<div class="lop-nhom chua"><div class="ln-chu">☁️ <b>Lưu bài lên lớp</b> để tiết sau làm tiếp trên máy bất kì. Ghi <b>Tên nhóm</b> ở trên, nhập <b>Mã buổi</b> thầy cô cho rồi bấm Vào lớp.<span class="goi-y">Tiết sau: nhập lại đúng mã buổi và tên nhóm như hôm nay để mở bài cũ.</span></div>' +
        '<div class="ln-vao"><input id="ln-buoi" maxlength="40" placeholder="Mã buổi" aria-label="Mã buổi" autocomplete="off"><button class="btn chinh" id="ln-vao">Vào lớp</button></div><div class="ln-hoi" id="ln-hoi" hidden></div></div>';
      var q = API.normSession(new URLSearchParams(location.search).get("buoi") || "");
      if (q) dau.querySelector("#ln-buoi").value = q;
      dau.querySelector("#ln-vao").onclick = vaoLop;
      dau.querySelector("#ln-buoi").onkeydown = function (e) { if (e.key === "Enter") vaoLop(); };
      return;
    }
    if (nt) { nt.readOnly = true; nt.title = "Muốn đổi tên nhóm, bấm “Đổi nhóm”."; }
    var tt = dangLuu ? '<span class="ln-tt dang">⏳ Đang lưu lên lớp…</span>' :
      loiLuu ? '<span class="ln-tt loi">⚠️ Chưa lưu được: ' + esc(loiLuu) + "</span>" :
      ON.chuaLuu ? '<span class="ln-tt sua">✏️ Có thay đổi, sẽ tự lưu trong ít phút</span>' :
      '<span class="ln-tt ok">✓ Đã lưu lên lớp' + (ON.luc ? " lúc " + gio(ON.luc) : "") + "</span>";
    dau.innerHTML = '<div class="lop-nhom vao"><div class="ln-chu">☁️ <b>' + esc(ON.ten) + "</b> · buổi <b>" + esc(ON.buoi) + "</b> " + tt + "</div>" +
      '<div class="ln-vao"><button class="btn chinh nho" id="ln-luu">💾 Lưu ngay</button><button class="btn nho" id="ln-doi">Đổi nhóm</button></div><div class="ln-hoi" id="ln-hoi" hidden></div></div>';
    dau.querySelector("#ln-luu").onclick = function () { luuLop(true); };
    dau.querySelector("#ln-doi").onclick = function () {
      if (!confirm("Lưu bài của " + ON.ten + " lên lớp rồi xoá khỏi máy này để nhóm khác dùng?")) return;
      luuLop(false).then(function (ok) {
        if (!ok && !confirm("Chưa lưu được lên lớp (" + loiLuu + "). Vẫn xoá bài khỏi máy này?")) return;
        boBaiTrenMay("Đã lưu và đóng bài của " + ON.ten + ". Nhóm em ghi tên nhóm, nhập mã buổi rồi bấm Vào lớp.");
      });
    };
  }
  function hoiDau(html) { var h = dau.querySelector("#ln-hoi"); h.hidden = !html; h.innerHTML = html || ""; return h; }

  function vaoLop() {
    var buoi = API.normSession(dau.querySelector("#ln-buoi").value), ten = String(S.nhom.ten || "").trim(), cid = maNhom(ten);
    if (!ten || !cid) { bao("Ghi Tên nhóm ở ô phía trên trước (VD: Nhóm 3)."); var n = document.getElementById("n-ten"); if (n) n.focus(); return; }
    if (!buoi) { bao("Nhập mã buổi thầy cô cho."); dau.querySelector("#ln-buoi").focus(); return; }
    var nut = dau.querySelector("#ln-vao"); nut.disabled = true; nut.textContent = "Đang tìm bài…";
    var coBai = S.xong.some(Boolean) || Object.keys(S.tl).some(function (k) { return S.tl[k]; }) || Object.keys(S.tc).some(function (k) { return S.tc[k]; }) || Object.keys(S.rub).length > 0;
    API.load(BAI, buoi, cid).then(function (r) {
      if (!r.found) { ganNhom(buoi, cid, ten, true); return; }
      var h = hoiDau('<p>📂 Trên lớp đã có bài của <b>' + esc(r.group || ten) + "</b> (buổi " + esc(buoi) + "), lưu lúc <b>" + gio(r.t, true) + "</b>.</p>" +
        '<button class="btn chinh" data-mo>📂 Mở bài này để làm tiếp</button> ' +
        (coBai ? '<button class="btn" data-giu>Giữ bài đang có trên máy này (lưu đè lên lớp)</button> ' : "") + '<button class="btn nho" data-huy>Huỷ</button>' +
        '<p class="goi-y">Không phải nhóm em? Bấm Huỷ và đặt tên nhóm khác, để không ghi đè bài của nhóm bạn.</p>');
      h.querySelector("[data-mo]").onclick = function () { moBai(r, buoi, cid, r.group || ten); };
      if (coBai) h.querySelector("[data-giu]").onclick = function () { if (confirm("Bài trên lớp của " + ten + " sẽ bị thay bằng bài trên máy này. Chắc chắn?")) ganNhom(buoi, cid, ten, true); };
      h.querySelector("[data-huy]").onclick = function () { hoiDau(""); };
    }).catch(function (e) {
      /* Code.gs chưa cập nhật: vẫn lưu được, chỉ chưa mở lại được trên máy khác */
      if (/Code\.gs/.test(e.message)) { bao("Thầy cô cần cập nhật Code.gs để mở lại bài trên máy khác. Bài vẫn được lưu lên lớp."); ganNhom(buoi, cid, ten, true); }
      else bao("Không kết nối được máy chủ: " + e.message);
    }).then(function () { if (nut.isConnected) { nut.disabled = false; nut.textContent = "Vào lớp"; } });
  }
  function ganNhom(buoi, cid, ten, luuNgay) {
    ON = S.on = { buoi: buoi, cid: cid, ten: ten, luc: 0, hd: Date.now(), vaoMoi: true, vao: Date.now(), roiDa: "" };
    G.luu(); chuKy = ""; veDau(); batDauLop();
    if (luuNgay) luuLop(true);
  }

  /* Mở trang: máy đang giữ bài của một nhóm. Lâu không dùng → hỏi có đúng nhóm không.
     Bài trên lớp mới hơn bài trên máy (nhóm đã làm ở máy khác) → đề nghị mở bản trên lớp. */
  function kiemTraKhiMo() {
    if (!ON) return;
    var lau = Date.now() - (ON.hd || ON.luc || 0) > CHO_HOI;
    if (lau) {
      choXacNhan = true;
      var m = document.createElement("div");
      m.className = "ln-man"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
      m.innerHTML = '<div class="ln-hop"><div class="ln-icon">👋</div><h2>Đây có phải nhóm em không?</h2>' +
        "<p>Máy này đang mở bài của <b>" + esc(ON.ten) + "</b>" + (S.nhom.lop ? " lớp <b>" + esc(S.nhom.lop) + "</b>" : "") + " (buổi " + esc(ON.buoi) + "), làm lần cuối lúc " + gio(ON.hd || ON.luc, true) + ".</p>" +
        (S.nhom.tv ? '<p class="goi-y">Thành viên: ' + esc(S.nhom.tv) + "</p>" : "") +
        '<div class="ln-nut"><button class="btn chinh" data-dung>✓ Đúng, làm tiếp</button><button class="btn" data-khong>✗ Không phải, mở bài nhóm em</button></div></div>';
      document.body.appendChild(m);
      m.querySelector("[data-dung]").focus();
      m.querySelector("[data-dung]").onclick = function () { m.remove(); choXacNhan = false; ON.hd = Date.now(); G.luu(); soVoiLop(); };
      m.querySelector("[data-khong]").onclick = function () {
        /* lưu nốt phần chưa lưu của nhóm cũ (nếu có) rồi đóng bài khỏi máy */
        choXacNhan = false;
        var xong = JSON.stringify(banSao()) !== chuKy && ON.luc ? luuLop(false) : Promise.resolve(true);
        xong.then(function () { boBaiTrenMay("Ghi tên nhóm em, nhập mã buổi rồi bấm Vào lớp để mở bài của nhóm."); });
      };
      return;
    }
    soVoiLop();
  }
  function soVoiLop() {
    API.load(BAI, ON.buoi, ON.cid).then(function (r) {
      if (!r.found) { luuLop(false); return; }
      if ((r.t || 0) > (ON.luc || 0) + 5000) {
        var h = hoiDau('<p>🔄 Trên lớp có bản bài <b>mới hơn</b> (lưu lúc ' + gio(r.t, true) + "), có thể nhóm đã làm ở máy khác.</p>" +
          '<button class="btn chinh" data-mo>Mở bản trên lớp</button> <button class="btn nho" data-giu>Giữ bản trên máy này</button>');
        h.querySelector("[data-mo]").onclick = function () { moBai(r, ON.buoi, ON.cid, ON.ten); };
        h.querySelector("[data-giu]").onclick = function () { hoiDau(""); luuLop(true); };
      }
    }).catch(function () {});
  }

  /* ================= 2. ĐÁNH GIÁ CHÉO (Bước 5) ================= */
  hop.innerHTML = '<div class="the tt" data-loai="lam"><h3>Sản phẩm trên lớp và đánh giá chéo</h3><div id="tt-noi"></div></div>';
  var $ = function (s) { return hop.querySelector(s); };
  var peers = [], moCham = false, dangTai = false, hen = null, nghe = [], nhap = {};

  function veKhung() {
    if (!ON) { $("#tt-noi").innerHTML = '<p style="margin:0">Nhóm em chưa <b>vào lớp</b>. Ở <b>đầu trang</b>, ghi Tên nhóm, nhập Mã buổi rồi bấm <b>Vào lớp</b>. Bài của nhóm sẽ tự lưu lên lớp; khi thầy cô mở đánh giá chéo, các nhóm chấm sản phẩm của nhau ở đây.</p>'; return; }
    $("#tt-noi").innerHTML = '<p style="margin-top:0">Sản phẩm của nhóm tự cập nhật lên lớp mỗi phút. Sửa xong muốn nhóm bạn thấy ngay thì bấm <button class="btn nho" id="tt-luu">💾 Lưu ngay</button></p>' +
      '<div id="tt-gv" hidden></div><div id="tt-cham"></div><div id="tt-nhan"></div>';
    $("#tt-luu").onclick = function () { luuLop(true); };
    veCham();
  }

  function taiTrangThai() {
    if (!ON || choXacNhan) return;
    var cua = ON;
    API.getStatus(BAI, ON.buoi, ON.cid).then(function (st) {
      if (ON !== cua || xemRoi(st.rev || {})) return;
      apKhoa(st.rev || {});
      var moi = VONG.filter(function (v) { return st.rev["ban." + v.task]; }).pop();   // vòng mở sau cùng trong danh sách
      var mo = !!moi, doi = moi && moi.task !== TASK;
      if (moi) chonVong(moi.task);
      veNhan(st.ban || {}, st.nx || {});
      if (doi) { peers = []; nhap = {}; }
      if (mo !== moCham || doi || (mo && !peers.length)) { moCham = mo; if (mo) taiBan(); else veCham(); }
    }).catch(function () {});
  }
  /* giáo viên điều khiển các bước: khoá nút bước chưa mở; bước "den.N" mới mở thì đưa nhóm đến đó (một lần) */
  var denCu = null;
  function apKhoa(rev) {
    var dk = !!rev.dk, nut = document.querySelectorAll("[data-di]"), mo = [];
    nut.forEach(function (b) { var i = +b.dataset.di, m = !dk || !!rev["buoc." + i]; if (m) mo.push(i); b.disabled = !m; b.style.opacity = m ? "" : ".45"; b.title = m ? "" : "🔒 Thầy cô chưa mở bước này"; });
    var st = document.getElementById("khoa-tb");
    if (!st) { st = document.createElement("div"); st.id = "khoa-tb"; st.style.cssText = "text-align:center;font-weight:600;color:#b45309;margin:4px 0"; var nv = document.querySelector(".buoc-nav"); if (nv) nv.parentNode.insertBefore(st, nv.nextSibling); }
    st.textContent = dk ? "👩‍🏫 Thầy cô đang điều khiển: các bước có 🔒 sẽ mở khi đến lượt." : "";
    if (!dk) return;
    var den = null; for (var i = 0; i < 5; i++) if (rev["den." + i]) den = i;
    var dang = S.buoc || 0;
    if (den != null && den !== denCu) { denCu = den; if (rev["buoc." + den] && dang !== den) { var b = document.querySelector('[data-di="' + den + '"]'); if (b) { b.disabled = false; b.click(); bao("👩‍🏫 Thầy cô chuyển cả lớp sang bước " + (den + 1) + "."); } } }
    else if (mo.length && mo.indexOf(dang) < 0) { var c = document.querySelector('[data-di="' + mo[mo.length - 1] + '"]'); if (c) { c.disabled = false; c.click(); } }
  }
  function taiBan() {
    if (dangTai || !ON) return; dangTai = true;
    API.getPeers(BAI, ON.buoi, TASK, ON.cid).then(function (L) { peers = L; veCham(); })
      .catch(function (e) { if (/chưa mở/i.test(e.message)) { moCham = false; peers = []; veCham(); } })
      .then(function () { dangTai = false; });
  }

  function veCham() {
    var o = $("#tt-cham"); if (!o) return;
    if (!moCham) { o.innerHTML = '<div class="tt-cho">⏳ Chờ thầy cô mở <b>đánh giá chéo</b>.</div>'; return; }
    var ban = peers.filter(function (p) { return !p.mine; });
    var da = ban.filter(function (p) { return p.cm.some(function (c) { return c.mine && giaiMa(c.t); }); }).length;
    if (!ban.length) { o.innerHTML = '<div class="tt-cho">Đánh giá chéo đã mở, nhưng chưa có nhóm nào khác lưu sản phẩm lên lớp. <button class="btn nho" id="tt-tai">↻ Tải lại</button></div>'; $("#tt-tai").onclick = taiBan; return; }
    var h = '<div class="tt-dau"><h4>🔄 Chấm chéo: ' + esc(V.ten) + '</h4><span class="tt-dem">Đã chấm <b>' + da + "/" + ban.length + "</b> nhóm</span>" +
      '<button class="btn nho" id="tt-tai">↻ Tải lại</button></div>' +
      '<p class="goi-y" style="margin-top:0">Xem sản phẩm (hoặc đến xem màn hình của nhóm bạn), chọn mức cho từng tiêu chí, viết một lời khen và một góp ý, rồi bấm Gửi. Gửi lại được để sửa.</p>';
    ban.forEach(function (p) {
      var cu = null; p.cm.forEach(function (c) { if (c.mine) cu = giaiMa(c.t); });
      var n = nhap[p.cid] || (nhap[p.cid] = cu ? { m: cu.m.slice(), chu: cu.chu } : { m: [], chu: "" });
      var a = (p.data.ans && p.data.ans[TASK]) || {};
      h += '<details class="tt-ban' + (cu ? " xong" : "") + '" data-cid="' + esc(p.cid) + '"' + (cu ? "" : " open") + "><summary><b>" + esc(p.group || "Nhóm ?") + "</b>" +
        (a.lop ? ' <span class="goi-y">' + esc(a.lop) + "</span>" : "") +
        '<span class="tt-nhan">' + (cu ? "✓ Đã chấm " + so(cu.d) + "/10" : "Chưa chấm") + "</span></summary>" +
        '<div class="tt-sp"><div class="tt-sp-dau">Sản phẩm: đạt ' + (a.tc ? a.tc.length : "?") + "/" + (a.ntc || D.tieuChi.length) + " tiêu chí máy kiểm tra" +
        (a.tl && a.tl["tc-nhom"] ? " · Tiêu chí riêng: “" + esc(a.tl["tc-nhom"]) + "”" + (a.tcn ? " ✓" : "") : "") + "</div>" +
        '<button class="btn nho" data-xem>👁 Xem sản phẩm</button><div class="tt-khung" hidden></div></div>' +
        '<table class="tt-rub"><tbody>' + R.map(function (r, i) {
          return "<tr><th>" + r[0] + "</th>" + [1, 2, 3].map(function (mu) {
            return '<td><button data-m="' + i + "," + mu + '" class="' + (n.m[i] === mu ? "chon" : "") + '"><b>Mức ' + mu + "</b><span>" + r[mu] + "</span></button></td>";
          }).join("") + "</tr>";
        }).join("") + "</tbody></table>" +
        '<label class="tt-nx">Nhận xét: một điều em thích và một điều nên cải thiện<textarea maxlength="260" data-chu placeholder="VD: Thích: … Nên: …">' + esc(n.chu) + "</textarea></label>" +
        '<div class="tt-hang"><span class="tt-diem" data-diem>' + (n.m.filter(Boolean).length === NR ? so(diem10(n.m)) + "/10" : "Chọn đủ " + NR + " tiêu chí") + '</span><button class="btn chinh" data-gui>Gửi đánh giá</button></div></details>';
    });
    o.innerHTML = h;
    $("#tt-tai").onclick = taiBan;
  }

  hop.addEventListener("click", function (e) {
    var ct = e.target.closest(".tt-ban"); if (!ct) return;
    var id = ct.dataset.cid, n = nhap[id], p = peers.filter(function (x) { return x.cid === id; })[0];
    var b = e.target.closest("[data-m]");
    if (b) {
      var v = b.dataset.m.split(","); n.m[+v[0]] = +v[1];
      ct.querySelectorAll('[data-m^="' + v[0] + ',"]').forEach(function (x) { x.classList.toggle("chon", x === b); });
      ct.querySelector("[data-diem]").textContent = n.m.filter(Boolean).length === NR ? so(diem10(n.m)) + "/10" : "Chọn đủ " + NR + " tiêu chí";
      return;
    }
    if (e.target.closest("[data-xem]")) {
      var k = ct.querySelector(".tt-khung"); k.hidden = !k.hidden;
      if (!k.hidden && !k.firstChild) {
        var a = (p.data.ans && p.data.ans[TASK]) || {}, f = document.createElement("iframe"); f.style.minHeight = "420px";
        f.setAttribute("sandbox", ""); f.title = "Sản phẩm của " + (p.group || "nhóm bạn");
        f.srcdoc = '<!doctype html><meta charset="utf-8"><style>body{font:14px/1.5 system-ui,sans-serif;margin:8px;color:#0f172a}table{border-collapse:collapse}td,th{border:1px solid #cbd5e1;padding:3px 6px}img{max-width:100%}</style>' + (a.sp || "<p><i>Chưa xem trước được: hãy đến xem màn hình của nhóm bạn.</i></p>");
        k.appendChild(f);
      }
      return;
    }
    if (e.target.closest("[data-gui]")) {
      n.chu = ct.querySelector("[data-chu]").value;
      if (n.m.filter(Boolean).length < NR) { bao("Chọn mức cho đủ " + NR + " tiêu chí."); return; }
      if (n.chu.trim().length < 10) { bao("Viết nhận xét ít nhất một câu (khen và góp ý)."); ct.querySelector("[data-chu]").focus(); return; }
      var nut = e.target.closest("[data-gui]"); nut.disabled = true;
      API.react({ bai: BAI, buoi: ON.buoi, task: TASK, clientId: ON.cid, group: ON.ten, to: id, toGroup: p.group, text: maHoa(n.m, n.chu) })
        .then(function () {
          bao("✓ Đã gửi đánh giá cho " + (p.group || "nhóm bạn") + ".");
          p.cm = p.cm.filter(function (c) { return !c.mine; }).concat([{ g: ON.ten, t: maHoa(n.m, n.chu), mine: true }]);
          veCham();
        })
        .catch(function (er) { bao(/chưa mở/i.test(er.message) ? "Thầy cô đã đóng đánh giá chéo." : "Chưa gửi được: " + er.message); nut.disabled = false; if (/chưa mở/i.test(er.message)) taiTrangThai(); });
    }
  });
  hop.addEventListener("input", function (e) {
    var ct = e.target.closest(".tt-ban"); if (ct && e.target.matches("[data-chu]")) nhap[ct.dataset.cid].chu = e.target.value;
  });

  function veNhan(ban, nx) {
    var o = $("#tt-nhan"), gv = $("#tt-gv"); if (!o) return;
    var dgv = VONG.map(function (v) {
      var t = nx[v.task === "duan" ? "diemgv" : "diemgv." + v.task]; if (!t) return "";
      var k = /^([\d.,]*)\|([\s\S]*)$/.exec(t);
      return '<div class="tt-gv">👩‍🏫 <b>Thầy cô chấm ' + esc(v.ten) + ":</b> " + (k ? (k[1] ? "<b class='tt-so'>" + esc(so(k[1])) + "/10</b> " : "") + esc(k[2]) : esc(t)) + "</div>";
    }).join("");
    gv.hidden = !dgv; gv.innerHTML = dgv;
    var h = "";
    VONG.forEach(function (v) {
      var cm = (ban[v.task] || {}).cm || [];
      var ds = cm.map(function (c) { var x = giaiMa(c.t); return x ? { g: c.g, d: x.d, m: x.m, chu: x.chu } : { g: c.g, chu: c.t }; });
      if (!ds.length) return;
      var co = ds.filter(function (x) { return x.d != null; });
      var tb = co.length ? Math.round(co.reduce(function (s, x) { return s + x.d; }, 0) / co.length * 10) / 10 : null;
      h += '<div class="tt-dau"><h4>📬 Nhóm bạn chấm: ' + esc(v.ten) + "</h4>" + (tb != null ? '<span class="tt-dem">Trung bình <b class="tt-so">' + so(tb) + "/10</b> từ " + co.length + " nhóm</span>" : "") + "</div>";
      if (co.length) h += '<table class="tt-tk"><thead><tr><th>Tiêu chí</th><th>Mức trung bình</th></tr></thead><tbody>' + v.rubric.map(function (r, i) {
        var q = co.filter(function (x) { return x.m[i]; }), t = q.reduce(function (s, x) { return s + x.m[i]; }, 0) / (q.length || 1);
        return "<tr><td>" + r[0] + '</td><td><span class="tt-thanh"><i style="width:' + Math.round(t / 3 * 100) + '%"></i></span> ' + so(Math.round(t * 10) / 10) + "/3</td></tr>";
      }).join("") + "</tbody></table>";
      h += '<ul class="tt-ds">' + ds.map(function (x) { return "<li><b>" + esc(x.g || "Nhóm bạn") + (x.d != null ? " · " + so(x.d) + "/10" : "") + ":</b> " + esc(x.chu) + "</li>"; }).join("") + "</ul>";
    });
    o.innerHTML = h || (moCham ? '<p class="goi-y">Chưa có nhóm bạn nào chấm sản phẩm của nhóm em.</p>' : "");
  }

  function batDauLop() {
    clearInterval(hen); nghe.forEach(function (x) { x.close(); }); nghe = []; peers = []; moCham = false;
    veKhung();
    if (!ON) return;
    taiTrangThai();
    hen = setInterval(function () { if (!document.hidden) { taiTrangThai(); if (moCham) taiBan(); } }, 12000);
    if (T && T.on) {
      nghe.push(T.listen(T.path(BAI, ON.buoi, "rev"), function () { taiTrangThai(); }));
      nghe.push(T.listen(T.path(BAI, ON.buoi, "hs/" + ON.cid), function () { taiTrangThai(); }));
    }
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden && ON) taiTrangThai(); });

  /* ---------- khởi động ---------- */
  try {
    var vm = sessionStorage.getItem("stem-vua-mo"), tb = sessionStorage.getItem("stem-thong-bao");
    sessionStorage.removeItem("stem-vua-mo"); sessionStorage.removeItem("stem-thong-bao");
    if (vm) setTimeout(function () { bao("📂 Đã mở bài của nhóm (lưu lúc " + vm + "). Làm tiếp nhé!"); }, 300);
    if (tb) setTimeout(function () { bao(tb); }, 300);
  } catch (e) {}
  if (ON) {
    var sigMo = JSON.stringify(banSao());
    if (!ON.dau && ON.luc && !ON.chuaLuu) { ON.dau = dau32(sigMo); G.luu(); }
    chuKy = ON.luc && ON.dau === dau32(sigMo) ? sigMo : "";
  }   // đã lưu hết: bài trên máy trùng bản trên lớp
  /* Mã trên link luôn được ưu tiên: máy còn giữ bài của buổi khác (lớp trước chưa thoát) thì cất, xoá rồi mở lại trang cho nhóm mới */
  var maLink = API.normSession(new URLSearchParams(location.search).get("buoi") || "");
  if (ON && maLink && ON.buoi !== maLink && catGuiNot()) { ON = null; boBaiTrenMay(""); return; }
  veDau(); batDauLop(); kiemTraKhiMo();
  setInterval(kiemTraThayDoi, 15000);
  if (docHang().length) setTimeout(function () { guiNot(0); }, Math.random() * 3000);

  /* ================= 3. CỔNG VÀO: Học sinh / Giáo viên · HỌC TIẾP ================= */
  var QS = new URLSearchParams(location.search);
  var qBuoi = API.normSession(QS.get("buoi") || ""), qTiep = QS.get("tiep") === "1" && !!qBuoi;
  var qTu = API.normSession(QS.get("tu") || "") || qBuoi;     // mã buổi cũ (tiết trước), mặc định = mã hiện tại
  function mayId() { var k = "stem-may", v = ""; try { v = localStorage.getItem(k); if (!v) { v = "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); localStorage.setItem(k, v); } } catch (e) { v = "m-tam"; } return v; }
  function hop2(html, nhan) {
    var m = document.createElement("div"); m.className = "ln-man"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-label", nhan);
    m.innerHTML = '<div class="ln-hop cong">' + html + "</div>"; document.body.appendChild(m); return m;
  }
  /* tên máy này đã nhận ở tiết trước: tiết sau vẫn mở lại được */
  function daNhan() { try { return JSON.parse(localStorage.getItem("stem-da-nhan") || "[]") || []; } catch (e) { return []; } }
  function datTen(ten) { var n = document.getElementById("n-ten"); if (n) { n.value = ten; n.dispatchEvent(new Event("input", { bubbles: true })); } S.nhom.ten = ten; G.luu(); }

  function congVao() {
    var m = hop2('<div class="ln-icon">🧪</div><h2>' + esc(D.ten) + '</h2><p class="goi-y" style="margin-top:0">Dự án STEM 2 tiết · Tin học ' + D.lop + '</p>' +
      '<div class="cong-2"><form class="cong-o" data-hs><h3>🧑‍🎓 Học sinh</h3>' +
      '<label>Tên nhóm<input name="ten" maxlength="40" placeholder="VD: Nhóm 3" required></label>' +
      '<label>Lớp<input name="lop" maxlength="10" placeholder="' + D.lop + 'A1"></label>' +
      '<label>Mã buổi (thầy cô cho)<input name="buoi" maxlength="40" placeholder="VD: ' + D.lop + 'A1-STEM" style="text-transform:uppercase" required></label>' +
      '<button class="btn chinh">Vào học →</button><p class="goi-y">Tiết sau: mở link “Học tiếp” thầy cô gửi rồi bấm đúng tên nhóm.</p></form>' +
      '<div class="cong-o"><h3>👩‍🏫 Giáo viên</h3><p>Đăng nhập bằng mã giáo viên để: tạo mã buổi, gửi link học tiếp, điều khiển các bước, xem bài các nhóm và <b>tải kế hoạch bài dạy</b>.</p>' +
      '<button class="btn" type="button" data-gv-trang>🔑 Đăng nhập → Trang giáo viên</button><button class="btn nho" type="button" data-gv-tai>📄 Đăng nhập → Tải KHBD</button></div></div>' +
      '<p style="text-align:center;margin:10px 0 0"><button class="btn nho" type="button" data-thu>Chỉ xem thử (không lưu lên lớp)</button></p>', "Chọn vai trò");
    var f = m.querySelector("[data-hs]");
    if (qBuoi) f.buoi.value = qBuoi;
    if (S.nhom.ten) f.ten.value = S.nhom.ten;
    if (S.nhom.lop) f.lop.value = S.nhom.lop;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ten = f.ten.value.trim(), buoi = API.normSession(f.buoi.value);
      if (!ten || !buoi) return;
      datTen(ten);
      var l = document.getElementById("n-lop"); if (l && f.lop.value.trim()) { l.value = f.lop.value.trim(); l.dispatchEvent(new Event("input", { bubbles: true })); }
      m.remove(); dau.querySelector("#ln-buoi").value = buoi; vaoLop();
    });
    m.querySelector("[data-gv-trang]").onclick = function () { GvKhoa.mo(function () { location.href = "giaovien.html"; }); };
    m.querySelector("[data-gv-tai]").onclick = function () { GvKhoa.mo(function () { m.remove(); if (window.KHBD) KHBD.mo(); }); };
    m.querySelector("[data-thu]").onclick = function () { m.remove(); };
    (qBuoi ? f.ten : f.ten).focus();
  }

  function hocTiep() {
    var m = hop2('<div class="ln-icon">📂</div><h2>Học tiếp dự án</h2><p>Nhóm em bấm vào <b>đúng tên nhóm</b> đã làm ở tiết trước để làm tiếp, không phải làm lại từ đầu.</p>' +
      '<div class="tiep-ds">Đang tải danh sách…</div><p class="tiep-msg" style="color:#dc2626"></p>' +
      '<p style="text-align:center;margin:8px 0 0"><button class="btn nho" type="button" data-moi>Nhóm em chưa làm tiết trước (vào như nhóm mới)</button></p>', "Học tiếp");
    var ds = m.querySelector(".tiep-ds"), msg = m.querySelector(".tiep-msg");
    m.querySelector("[data-moi]").onclick = function () { m.remove(); congVao(); };
    function ve() {
      API.roster(BAI, qTu).then(function (L) {
        L.sort(function (a, b) { return String(a.group).localeCompare(String(b.group), "vi", { numeric: true }); });
        ds.innerHTML = L.length ? L.map(function (x) {
          var khoa = x.claimed && !(ON && ON.cid === x.cid) && daNhan().indexOf(BAI + "|" + x.cid) < 0;
          return '<button type="button" class="tiep-ten" data-cid="' + esc(x.cid) + '"' + (khoa ? " disabled" : "") + "><b>" + esc(x.group || "(chưa có tên)") + "</b><span>" + (khoa ? "đang mở ở máy khác" : "bấm để làm tiếp") + "</span></button>";
        }).join("") : "<p>Buổi " + esc(qTu) + " chưa có nhóm nào. Vào như nhóm mới nhé.</p>";
        ds.querySelectorAll("[data-cid]").forEach(function (b) { b.onclick = function () { chon(b.dataset.cid, b.querySelector("b").textContent); }; });
      }).catch(function (e) { ds.textContent = "Chưa tải được danh sách: " + e.message; });
    }
    function chon(cid, ten) {
      if (!confirm("Nhóm em là “" + ten + "”, đúng không?")) return;
      msg.style.color = "#475569"; msg.textContent = "Đang lấy lại bài…";
      m.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
      API.claim(BAI, qTu, cid, mayId()).then(function () { try { localStorage.setItem("stem-da-nhan", JSON.stringify(daNhan().concat([BAI + "|" + cid]).slice(-60))); } catch (e) {} }).catch(function () {}).then(function () { return API.load(BAI, qTu, cid); }).then(function (r) {
        m.remove();
        if (r && r.found && r.data && r.data.luu) moBai(r, qBuoi, cid, r.group || ten);
        else { datTen(ten); ganNhom(qBuoi, cid, ten, true); }
      }).catch(function (e) { msg.style.color = "#dc2626"; msg.textContent = e.message; m.querySelectorAll("button").forEach(function (x) { x.disabled = false; }); ve(); });
    }
    ve();
  }

  var dangMoDung = ON && ON.buoi === qBuoi;
  if (qTiep && !dangMoDung && !choXacNhan) { if (ON) { ON = S.on = null; } hocTiep(); }
  else if (!ON && !(window.GvKhoa && GvKhoa.laGv())) congVao();
})();
