/* Giáo dục AI lớp 9 · Bài 3. Người dùng có trách nhiệm và ứng phó nội dung giả mạo do AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai9-bai3 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Em làm gì?",
  "o": [
   "Chia sẻ ngay cho bạn bè",
   "Dừng lại, kiểm chứng qua trang chính thức của trường hoặc hỏi thầy cô",
   "Bình luận \"thật hả?\" rồi chia sẻ"
  ],
  "a": 1,
  "k": "<b>B</b>. Dừng lại, kiểm chứng qua trang chính thức của trường hoặc hỏi thầy cô"
 },
 "x1": {
  "label": "Khởi động – Câu 1",
  "type": "open",
  "q": "Em (hoặc người thân) đã từng gặp tin, ảnh, video nghi là giả chưa? Em nhận ra nhờ đâu?",
  "k": "Học sinh kể; nêu được dấu hiệu (nguồn lạ, hình ảnh bất thường, giật gân)."
 },
 "t2": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Dấu hiệu nội dung có thể do AI giả mạo Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Thúc giục chia sẻ, chuyển tiền gấp",
    0
   ],
   [
    "Nguồn lạ, không có trên kênh chính thức",
    0
   ],
   [
    "Hình, tiếng có chi tiết bất thường (tay, chữ, khẩu hình lệch)",
    0
   ],
   [
    "Gây cảm xúc mạnh: sợ hãi, phẫn nộ",
    0
   ],
   [
    "Có trên trang chính thức của cơ quan",
    1
   ]
  ],
  "k": "Nên chọn: Thúc giục chia sẻ, chuyển tiền gấp; Nguồn lạ, không có trên kênh chính thức; Hình, tiếng có chi tiết bất thường (tay, chữ, khẩu hình lệch); Gây cảm xúc mạnh: sợ hãi, phẫn nộ."
 },
 "x2": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "mcq",
  "q": "Video \"thầy hiệu trưởng thông báo nghỉ học\" chỉ có trong một nhóm chat, trang web của trường không có. Kết luận hợp lí là…",
  "o": [
   "Chắc chắn thật.",
   "Chưa xác thực, cần hỏi giáo viên chủ nhiệm hoặc xem kênh chính thức.",
   "Chia sẻ để mọi người tự đánh giá."
  ],
  "a": 1,
  "k": "<b>B</b>. Đối chiếu <b>kênh chính thức</b> trước."
 },
 "x3": {
  "label": "Hoạt động 2 – Câu 2",
  "type": "sort",
  "q": "Dấu hiệu nào gợi ý nội dung có thể giả mạo?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Miệng nhân vật không khớp với tiếng nói",
    0
   ],
   [
    "Được đăng trên trang chính thức của trường",
    1
   ],
   [
    "Giục \"chia sẻ ngay kẻo muộn\"",
    0
   ],
   [
    "Bàn tay có 6 ngón",
    0
   ]
  ],
  "k": "Dấu hiệu nghi giả: câu 1, 3, 4."
 },
 "x4": {
  "label": "Hoạt động 2 – Câu 3",
  "type": "order",
  "q": "Sắp xếp các bước kiểm tra một tin nghi giả.",
  "items": {
   "a": "Dừng lại, chưa chia sẻ",
   "b": "Xem ai đăng, khi nào",
   "c": "Đối chiếu nguồn chính thức",
   "d": "Kết luận và hành động"
  },
  "start": [
   "c",
   "a",
   "d",
   "b"
  ],
  "ans": [
   "a",
   "b",
   "c",
   "d"
  ],
  "k": "Dừng → Nguồn → Đối chiếu → Hành động."
 },
 "t3": {
  "type": "sort",
  "label": "Hoạt động 3 – Câu 1",
  "q": "Việc này…",
  "cats": [
   "Nên làm",
   "Không nên"
  ],
  "items": [
   [
    "Không chia sẻ tiếp",
    0
   ],
   [
    "Báo cho thầy cô, người quản trị nhóm",
    0
   ],
   [
    "Dùng chức năng báo cáo nội dung của nền tảng",
    0
   ],
   [
    "Bình luận chế giễu người trong video",
    1
   ],
   [
    "Tải về rồi gửi thêm cho bạn để \"cảnh báo\"",
    1
   ],
   [
    "Nhắc bạn bè kiểm chứng trước khi tin",
    0
   ]
  ],
  "k": "<b>Nên làm</b>: Không chia sẻ tiếp; Báo cho thầy cô, người quản trị nhóm; Dùng chức năng báo cáo nội dung của nền tảng; Nhắc bạn bè kiểm chứng trước khi tin. <b>Không nên</b>: Bình luận chế giễu người trong video; Tải về rồi gửi thêm cho bạn để \"cảnh báo\"."
 },
 "t4": {
  "type": "mcq",
  "label": "Hoạt động 3 – Câu 2",
  "q": "Vai trò của cộng đồng",
  "o": [
   "Không liên quan, chỉ nền tảng lo",
   "Cùng giám sát, phản hồi, báo cáo và đề xuất cách dùng AI an toàn",
   "Chia sẻ càng nhiều càng tốt"
  ],
  "a": 1,
  "k": "<b>B</b>. Cùng giám sát, phản hồi, báo cáo và đề xuất cách dùng AI an toàn"
 },
 "t5": {
  "type": "mcq",
  "label": "Luyện tập – Câu 1",
  "q": "Ai chịu trách nhiệm cuối cùng về ảnh đó?",
  "o": [
   "Công cụ AI",
   "Em – người dùng quyết định dùng ảnh",
   "Không ai"
  ],
  "a": 1,
  "k": "<b>B</b>. Em – người dùng quyết định dùng ảnh"
 },
 "t6": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "Viết khai báo việc dùng AI cho sản phẩm (công cụ – mục đích – phần hỗ trợ – kiểm chứng – phần tự làm) và ghi chú \"ảnh do AI tạo\".",
  "k": "Ví dụ: Dùng công cụ tạo ảnh (thầy cô hướng dẫn) để vẽ ảnh minh hoạ cổng đình; đã đối chiếu ảnh chụp thật trên trang của UBND xã; nội dung, bố cục do em làm. Chú thích: \"Ảnh minh hoạ do AI tạo\"."
 },
 "x5": {
  "label": "Luyện tập – Câu 1",
  "type": "mcq",
  "q": "Phát hiện video giả mạo giọng thầy cô trong nhóm lớp, việc nên làm đầu tiên là…",
  "o": [
   "Chia sẻ thêm để cảnh báo.",
   "Không chia sẻ, báo thầy cô và quản trị nhóm.",
   "Bình luận chê bai người làm."
  ],
  "a": 1,
  "k": "<b>B</b>. <b>Không lan truyền</b>, báo người có trách nhiệm."
 },
 "x6": {
  "label": "Luyện tập – Câu 2",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Tạo video giả mạo người khác để trêu có thể vi phạm pháp luật.",
    0
   ],
   [
    "Chỉ người tạo ra mới chịu trách nhiệm, người chia sẻ thì không.",
    1
   ],
   [
    "Dùng ảnh AI trong bài cần ghi rõ \"ảnh do AI tạo\".",
    0
   ]
  ],
  "k": "Đúng: câu 1, 3."
 },
 "x7": {
  "label": "Luyện tập – Câu 3",
  "type": "match",
  "q": "Ghép vai trò với hành động.",
  "items": [
   [
    "1) Cá nhân",
    2
   ],
   [
    "2) Nhà trường",
    3
   ],
   [
    "3) Nền tảng mạng xã hội",
    1
   ]
  ],
  "opts": [
   "a) Gỡ nội dung giả, khoá tài khoản vi phạm",
   "b) Không chia sẻ, kiểm tra, báo cáo",
   "c) Thông báo chính thức, hướng dẫn học sinh"
  ],
  "ph": "Chọn…",
  "k": "1–b, 2–c, 3–a. Cả <b>cộng đồng</b> cùng ứng phó."
 },
 "x8": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Thiết kế một bài đăng ngắn (3 dòng) nhắc các bạn cách nhận biết video giả mạo.",
  "k": "Ví dụ: 1) Xem nguồn. 2) Soi bất thường hình, tiếng. 3) Chưa chắc → không chia sẻ."
 },
 "x9": {
  "label": "Vận dụng – Câu 2",
  "type": "mcq",
  "q": "Em dùng AI tạo ảnh di tích để minh hoạ. Cách ghi chú đúng là…",
  "o": [
   "Không ghi gì.",
   "\"Ảnh minh hoạ do AI tạo, không phải ảnh chụp thật.\"",
   "Ghi tên em là tác giả ảnh chụp."
  ],
  "a": 1,
  "k": "<b>B</b>. <b>Minh bạch</b>, tránh gây hiểu lầm."
 },
 "x10": {
  "label": "Vận dụng – Câu 3",
  "type": "open",
  "q": "Người thân em định chuyển tiếp một video \"giật gân\" chưa rõ nguồn. Em nói gì?",
  "k": "Ví dụ: Khoan đã, mình kiểm tra nguồn trên báo chính thống trước; nếu sai, chia sẻ sẽ làm hại người khác."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Dấu hiệu giả mạo</p><ul><li><b>Thúc giục</b> gấp, <b>nguồn lạ</b>, <b>chi tiết bất thường</b>, gây <b>cảm xúc mạnh</b>.</li><li>Cách xử lí: <b>Dừng → kiểm chứng qua kênh chính thức → hỏi người có thẩm quyền</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Kiểm tra nguồn</p><ul><li>Hỏi: <b>Ai</b> đăng? <b>Khi nào</b>? Có <b>nguồn chính thức</b> không?</li><li>Có gì <b>bất thường</b>, có <b>giục gấp</b> không?</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ứng phó</p><ul><li><b>Không lan truyền</b> nội dung giả; <b>báo cáo</b> trên nền tảng.</li><li><b>Nhắc bạn bè</b> kiểm chứng trước khi chia sẻ.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Trách nhiệm người dùng</p><ul><li><b>Kiểm soát</b> kết quả cuối cùng do AI tạo ra.</li><li><b>Khai báo</b> khi dùng AI, <b>gắn nhãn \"do AI tạo\"</b> khi chia sẻ.</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Vận dụng</p><ul><li><b>Không lan truyền</b> nội dung chưa kiểm chứng; <b>khai báo</b> khi dùng AI.</li></ul>"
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
    return ["AI9B3." + id + " · " + t.label, v];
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
    "title": "Khởi động: Tin này thật hay giả?",
    "tasks": [
     "t1"
    ]
   },
   {
    "title": "Khởi động: Kinh nghiệm của em",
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
  "title": "Dấu hiệu nội dung giả mạo",
  "acts": [
   {
    "title": "Hoạt động 1: Dấu hiệu nội dung giả mạo",
    "tasks": [
     "t2"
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
  "id": "phan-x",
  "code": "2.2",
  "step": "Bước 2 · Tiết 1",
  "title": "Kiểm tra nguồn",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Năm câu hỏi kiểm tra",
    "tasks": [
     "x2",
     "x3",
     "x4"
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
  "id": "phan-2",
  "code": "2.3",
  "step": "Bước 2 · Tiết 2",
  "title": "Ứng phó khi phát hiện giả mạo",
  "acts": [
   {
    "title": "Hoạt động 3: Ứng phó khi phát hiện giả mạo",
    "tasks": [
     "t3",
     "t4"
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
    "title": "Luyện tập: Người dùng chịu trách nhiệm",
    "tasks": [
     "t5",
     "t6"
    ]
   },
   {
    "title": "Luyện tập: Ứng phó",
    "tasks": [
     "x5",
     "x6",
     "x7"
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
    "title": "Vận dụng: Truyền thông",
    "tasks": [
     "x8",
     "x9",
     "x10"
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
window.LESSON = {STAGES, id: "ai9-bai3", title: "Bài 3. Người dùng có trách nhiệm và ứng phó nội dung giả mạo do AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
