/* Giáo dục AI lớp 6 · Bài 3. Dữ liệu cá nhân, quyền riêng tư và an toàn AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai6-bai3 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Một bức ảnh đăng lên mạng có thể làm lộ…",
  "o": [
   "Không gì cả",
   "Trường, nhà, khuôn mặt, vị trí…",
   "Chỉ màu áo"
  ],
  "a": 1,
  "k": "<b>B</b>. Trường, nhà, khuôn mặt, vị trí…"
 },
 "x1": {
  "label": "Khởi động – Câu 1",
  "type": "open",
  "q": "Kể 2 thông tin về em mà người lạ có thể biết khi xem trang cá nhân của em (hoặc của bạn).",
  "k": "Ví dụ: tên trường (đồng phục, cổng trường), nơi ở (ảnh trước nhà), giờ đi học…"
 },
 "t2": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Thẻ dữ liệu này là đèn gì?",
  "cats": [
   "🟢 Xanh",
   "🟡 Vàng",
   "🔴 Đỏ"
  ],
  "items": [
   [
    "Môn học yêu thích",
    0
   ],
   [
    "Họ tên đầy đủ",
    1
   ],
   [
    "Địa chỉ nhà",
    2
   ],
   [
    "Mật khẩu",
    2
   ],
   [
    "Ảnh khuôn mặt",
    1
   ],
   [
    "Màu sắc yêu thích",
    0
   ],
   [
    "Số điện thoại bố mẹ",
    2
   ],
   [
    "Ảnh của bạn khác",
    2
   ]
  ],
  "k": "<b>🟢 Xanh</b>: Môn học yêu thích; Màu sắc yêu thích. <b>🟡 Vàng</b>: Họ tên đầy đủ; Ảnh khuôn mặt. <b>🔴 Đỏ</b>: Địa chỉ nhà; Mật khẩu; Số điện thoại bố mẹ; Ảnh của bạn khác."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Ai có quyền quyết định chia sẻ ảnh của bạn Lan?",
  "o": [
   "Người chụp ảnh",
   "Lan (và bố mẹ Lan)",
   "Ứng dụng AI"
  ],
  "a": 1,
  "k": "<b>B</b>. Lan (và bố mẹ Lan)"
 },
 "t4": {
  "type": "mcq",
  "label": "Hoạt động 2 – Câu 1",
  "q": "Việc đầu tiên em nên làm?",
  "o": [
   "Im lặng cho qua",
   "Báo ngay bố mẹ, thầy cô",
   "Lấy ảnh người khác trả đũa"
  ],
  "a": 1,
  "k": "<b>B</b>. Báo ngay bố mẹ, thầy cô"
 },
 "t5": {
  "type": "sort",
  "label": "Hoạt động 2 – Câu 2",
  "q": "Đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Quyền riêng tư là quyền giữ kín thông tin của mình, không để người khác tự ý biết, dùng.",
    0
   ],
   [
    "Dữ liệu bị dùng sai mục đích có thể khiến em bị lừa, bị bắt nạt.",
    0
   ],
   [
    "Đăng ảnh bạn khác lên mạng không cần hỏi bạn.",
    1
   ]
  ],
  "k": "Đúng: Quyền riêng tư là quyền giữ kín thông tin của mình, không để người khác tự ý biết, dùng.; Dữ liệu bị dùng sai mục đích có thể khiến em bị lừa, bị bắt nạt.."
 },
 "x2": {
  "label": "Hoạt động 3 – Câu 1",
  "type": "mcq",
  "q": "Mật khẩu nào mạnh nhất?",
  "o": [
   "123456",
   "lan2013",
   "Ca#Phe9Sua!"
  ],
  "a": 2,
  "k": "<b>C</b>. Dài, có chữ hoa, thường, số, kí hiệu."
 },
 "x3": {
  "label": "Hoạt động 3 – Câu 2",
  "type": "sort",
  "q": "Ứng dụng \"Đèn pin\" xin các quyền sau. Quyền nào cần, quyền nào không cần?",
  "cats": [
   "Cần",
   "Không cần"
  ],
  "items": [
   [
    "Bật đèn flash",
    0
   ],
   [
    "Đọc danh bạ",
    1
   ],
   [
    "Biết vị trí của em",
    1
   ],
   [
    "Xem ảnh trong máy",
    1
   ]
  ],
  "k": "Đèn pin chỉ cần <b>bật đèn flash</b>."
 },
 "x4": {
  "label": "Hoạt động 3 – Câu 3",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Có thể cho bạn thân biết mật khẩu.",
    1
   ],
   [
    "Nên đăng xuất khi dùng máy ở phòng máy chung.",
    0
   ],
   [
    "Ứng dụng xin nhiều quyền không cần thiết là dấu hiệu đáng ngờ.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "t6": {
  "type": "sort",
  "label": "Luyện tập – Câu 1",
  "q": "Câu hỏi nên đặt trước khi dùng một ứng dụng AI Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Ai làm ra ứng dụng này?",
    0
   ],
   [
    "Ứng dụng lấy dữ liệu gì, để làm gì?",
    0
   ],
   [
    "Có giới hạn độ tuổi không? Có cần bố mẹ đồng ý?",
    0
   ],
   [
    "Biểu tượng có đẹp không?",
    1
   ]
  ],
  "k": "Nên chọn: Ai làm ra ứng dụng này?; Ứng dụng lấy dữ liệu gì, để làm gì?; Có giới hạn độ tuổi không? Có cần bố mẹ đồng ý?."
 },
 "x5": {
  "label": "Luyện tập – Câu 1",
  "type": "mcq",
  "q": "Một \"trò chơi AI đoán tính cách\" (giả định) yêu cầu nhập họ tên, ngày sinh, số điện thoại của bố mẹ. Em làm gì?",
  "o": [
   "Nhập đủ để được chơi.",
   "Không nhập, hỏi bố mẹ hoặc thầy cô trước.",
   "Nhập thông tin của bạn."
  ],
  "a": 1,
  "k": "<b>B</b>. Đây là dữ liệu cá nhân → <b>không cung cấp</b>, hỏi người lớn."
 },
 "x6": {
  "label": "Luyện tập – Câu 2",
  "type": "order",
  "q": "Sắp xếp các bước khi bị kẻ lạ dùng ảnh của em để giả mạo.",
  "items": {
   "a": "Bình tĩnh, không trả lời kẻ lạ",
   "b": "Báo ngay bố mẹ, thầy cô",
   "c": "Chụp màn hình làm bằng chứng",
   "d": "Báo cáo (report) tài khoản giả mạo"
  },
  "start": [
   "d",
   "c",
   "a",
   "b"
  ],
  "ans": [
   "a",
   "b",
   "c",
   "d"
  ],
  "k": "Bình tĩnh → báo người lớn → lưu bằng chứng → báo cáo tài khoản."
 },
 "t7": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Quy tắc 4 bước của em",
  "k": "Dừng lại – Hỏi người lớn – Kiểm tra (ai làm ra, lấy dữ liệu gì) – Quyết định (Xanh/Vàng/Đỏ), không để ứng dụng quyết định thay."
 },
 "t8": {
  "type": "open",
  "label": "Vận dụng – Câu 2",
  "q": "Bây giờ em sẽ làm gì trước khi đăng một bức ảnh?",
  "k": "Soi xem ảnh lộ thông tin gì, hỏi ý người trong ảnh và bố mẹ."
 },
 "x7": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Viết 2 lời khuyên em sẽ nói với người thân về việc đăng ảnh của trẻ em lên mạng.",
  "k": "Ví dụ: Không đăng ảnh có tên trường, địa chỉ; để chế độ chỉ bạn bè xem; hỏi ý kiến người trong ảnh."
 },
 "x8": {
  "label": "Vận dụng – Câu 2",
  "type": "mcq",
  "q": "Trước khi đăng ảnh có bạn, em cần…",
  "o": [
   "Hỏi và được bạn đồng ý.",
   "Đăng luôn vì ảnh do em chụp.",
   "Chỉ cần che mặt mình."
  ],
  "a": 0,
  "k": "<b>A</b>. Người trong ảnh có <b>quyền quyết định</b> về hình ảnh của mình."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ai quyết định dữ liệu cá nhân?</p><ul><li><b>Dữ liệu cá nhân</b> (họ tên, ảnh, địa chỉ, số điện thoại…) là tài sản riêng của mỗi người.</li><li>Chính <b>người đó</b> (và bố mẹ, với học sinh) quyết định có chia sẻ hay không.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Quyền riêng tư</p><ul><li>Mỗi người có <b>quyền riêng tư</b>: thông tin của mình không bị người khác tự ý xem, dùng.</li><li>Thấy thông tin bị <b>lộ</b> hoặc bị <b>dùng sai</b> → báo ngay <b>bố mẹ, thầy cô</b>.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Bảo vệ tài khoản</p><ul><li>Đặt mật khẩu <b>mạnh</b> (dài, có chữ, số, kí hiệu) và <b>giữ bí mật</b>, không đưa cho bạn bè.</li><li>Chỉ cấp cho ứng dụng <b>quyền cần thiết</b> (camera, micro, vị trí khi thật sự cần).</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Kiểm tra ứng dụng AI trước khi dùng</p><ul><li>Hỏi 4 câu: <b>Ai làm ra? Lấy dữ liệu gì? Có an toàn không? Có cần người lớn đồng ý?</b></li><li>Chưa trả lời được → <b>chưa dùng</b>, hỏi bố mẹ hoặc thầy cô.</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Quy tắc 4 bước</p><ul><li>Gặp ứng dụng lạ hoặc yêu cầu lạ: <b>Dừng → Hỏi → Kiểm tra → Quyết định</b>.</li><li>Không nhập dữ liệu cá nhân của mình và của bạn khi <b>chưa được phép</b>.</li></ul>"
 }
};
const TASK_IDS = Object.keys(TASKS);
const L = ["A","B","C","D"];
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
/* Nhãn ngắn của lựa chọn ghép nối thứ p (bắt đầu từ 1): "a", "b",… hoặc số cổng */
function optShort(t, p){ if (!p) return "?"; const o = t.opts && t.opts[p - 1]; return o ? o.split(")")[0] : String(p); }
function grade(id, d){
  const t = TASKS[id];
  if (t.type === "mcq") { const v = d.mcq && d.mcq[id]; if (v == null) return null; return {ok: v === t.a, right: v === t.a ? 1 : 0, total: 1, text: "Chọn " + L[v]}; }
  if (t.type === "sort") { const m = (d.sort && d.sort[id]) || {}; let r = 0, n = 0, wrong = [];
    t.items.forEach(([name, c], i) => { const v = m[i]; if (v != null && v !== -1) n++; if (v === c) r++; else wrong.push(name + (v == null || v === -1 ? " → ?" : " → " + t.cats[v])); });
    if (!n) return null; return {ok: r === t.items.length, right: r, total: t.items.length, text: "Đúng " + r + "/" + t.items.length + (wrong.length ? ". Chưa đúng: " + wrong.join("; ") : "")}; }
  if (t.type === "match") { const m = (d.match && d.match[id]) || {}; let r = 0, n = 0, parts = [];
    t.items.forEach(([name, p], i) => { const v = m[i]; if (v) n++; if (Number(v) === p) r++; parts.push(name.split(")")[0] + "–" + optShort(t, Number(v))); });
    if (!n) return null; return {ok: r === t.items.length, right: r, total: t.items.length, text: "Đúng " + r + "/" + t.items.length + " (" + parts.join(", ") + ")"}; }
  if (t.type === "order") { const a = d.order && d.order[id]; if (!Array.isArray(a)) return null; let r = 0; a.forEach((k, i) => { if (k === t.ans[i]) r++; });
    return {ok: r === a.length, right: r, total: a.length, text: a.join(" → ")}; }
  return null;
}

function countSub(d){ return TASK_IDS.filter(id => d && d.sub && d.sub[id]).length; }
/* Các cột dễ đọc gửi lên Google Sheet: mỗi câu một cột */
function summary(d){
  return TASK_IDS.map(id => {
    const t = TASKS[id], sub = !!(d.sub && d.sub[id]);
    let v = "";
    if (t.type === "open") v = (d.ans && d.ans[id]) || "";
    else { const g = grade(id, d); if (g) v = g.text + (sub ? (g.ok ? " ✓" : " ✗") : ""); }
    if (v && !sub) v = "(nháp) " + v;
    return ["AI6B3." + id + " · " + t.label, v];
  });
}
/* Nhận xét mẫu cho giáo viên: ok = khi trả lời đúng/tốt, fix = khi cần sửa. */
const NX_MAU = {};

const NX_CHUNG = ["Cảm ơn nhóm đã trình bày rõ ràng!","Em giải thích thêm lí do nhé.","Ý đúng nhưng còn thiếu, em bổ sung thêm."];
const SORT_HINT = {};
TASK_IDS.forEach(id => { if (!NX_MAU[id]) NX_MAU[id] = {ok:["Đúng, rất tốt!"], fix:["Em xem lại phần chốt nhé."]}; });

const MATCH_HINT = {};
/* Nhận xét tự sinh, nêu đúng chỗ sai (dùng cho xếp nhóm, ghép nối, sắp thứ tự) */
function autoComment(id, d){
  const t = TASKS[id];
  if (t.type === "sort") {
    const m = (d.sort && d.sort[id]) || {};
    const wrong = t.items.map(([name, c], i) => ({name, c, v: m[i]})).filter(x => x.v !== x.c && x.v != null && x.v !== -1);
    const unsure = t.items.filter((x, i) => m[i] == null || m[i] === -1).map(x => x[0]);
    if (!wrong.length && !unsure.length) return "";
    let s = "";
    if (wrong.length) s += "Nhóm xếp chưa đúng: " + wrong.map(x => x.name + " (nhóm chọn " + t.cats[x.v] + ")").join("; ") + ". ";
    if (unsure.length) s += "Chưa xếp: " + unsure.join(", ") + ". ";
    return s + (SORT_HINT[id] || "");
  }
  if (t.type === "match") {
    const m = (d.match && d.match[id]) || {};
    const wrong = t.items.map(([name, p], i) => ({name, p, v: m[i]})).filter(x => Number(x.v) !== x.p);
    if (!wrong.length) return "";
    return "Nhóm cần xem lại: " + wrong.map(x => x.name + (x.v ? " (nhóm chọn " + optShort(t, Number(x.v)) + ")" : " (chưa chọn)")).join("; ") + ". " + (MATCH_HINT[id] || "");
  }
  if (t.type === "order") {
    const a = d.order && d.order[id];
    if (!Array.isArray(a) || a.join() === t.ans.join()) return "";
    return "Nhóm sắp xếp: " + a.join(" → ") + ". Em xem lại thứ tự nhé.";
  }
  return "";
}
/* Tiến trình bài học theo 4 bước của kế hoạch bài dạy (CV 5512) */

const STAGES = [
 {
  "id": "mo-dau",
  "code": "1",
  "step": "Bước 1 · Tiết 1",
  "title": "Khởi động",
  "acts": [
   {
    "title": "Khởi động: Một bức ảnh kể được gì?",
    "tasks": [
     "t1"
    ]
   },
   {
    "title": "Khởi động: Em để lại dấu vết gì?",
    "tasks": [
     "x1"
    ]
   }
  ]
 },
 {
  "id": "phan-1",
  "code": "2.1",
  "step": "Bước 2 · Tiết 1",
  "title": "Dữ liệu cá nhân – ai quyết định?",
  "acts": [
   {
    "title": "Hoạt động 1: Dữ liệu cá nhân – ai quyết định?",
    "tasks": [
     "t2",
     "t3"
    ]
   },
   {
    "title": "Ghi bài",
    "tasks": [],
    "concept": "g1",
    "ghi": true
   }
  ]
 },
 {
  "id": "phan-2",
  "code": "2.2",
  "step": "Bước 2 · Tiết 1",
  "title": "Quyền riêng tư và ứng phó",
  "acts": [
   {
    "title": "Hoạt động 2: Quyền riêng tư và ứng phó",
    "tasks": [
     "t4",
     "t5"
    ]
   },
   {
    "title": "Ghi bài",
    "tasks": [],
    "concept": "g2",
    "ghi": true
   }
  ]
 },
 {
  "id": "phan-x",
  "code": "2.3",
  "step": "Bước 2 · Tiết 1",
  "title": "Mật khẩu và quyền của ứng dụng",
  "acts": [
   {
    "title": "Hoạt động 3: Đọc hiểu: Bảo vệ tài khoản",
    "tasks": [
     "x2",
     "x3",
     "x4"
    ]
   },
   {
    "title": "Ghi bài",
    "tasks": [],
    "concept": "g3",
    "ghi": true
   }
  ]
 },
 {
  "id": "luyen-tap",
  "code": "3",
  "step": "Bước 3 · Tiết 2",
  "title": "Luyện tập",
  "acts": [
   {
    "title": "Luyện tập: Kiểm tra ứng dụng AI trước khi dùng",
    "tasks": [
     "t6"
    ]
   },
   {
    "title": "Luyện tập: Xử lí tình huống",
    "tasks": [
     "x5",
     "x6"
    ]
   },
   {
    "title": "Ghi bài",
    "tasks": [],
    "concept": "g4",
    "ghi": true
   }
  ]
 },
 {
  "id": "van-dung",
  "code": "4",
  "step": "Bước 4 · Tiết 2",
  "title": "Vận dụng",
  "acts": [
   {
    "title": "Vận dụng: Quy tắc 4 bước",
    "tasks": [
     "t7",
     "t8"
    ]
   },
   {
    "title": "Vận dụng: Chia sẻ với gia đình",
    "tasks": [
     "x7",
     "x8"
    ]
   },
   {
    "title": "Ghi bài",
    "tasks": [],
    "concept": "g5",
    "ghi": true
   }
  ]
 }
];
/* Mục "Ghi bài" (ghi:true) ở cuối mỗi bước không làm đổi số thứ tự các hoạt động */
STAGES.forEach(st => { const real = st.acts.filter(a => !a.ghi);
  st.acts.forEach(a => {
    if (a.ghi) { a.code = "✎"; a.id = "ghi-" + st.id; return; }
    const i = real.indexOf(a);
    a.code = real.length > 1 ? st.code + "." + (i + 1) : st.code; a.id = "hd-" + a.code.replace(/\./g, "-"); }); });
window.LESSON = {STAGES, id: "ai6-bai3", title: "Bài 3. Dữ liệu cá nhân, quyền riêng tư và an toàn AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
