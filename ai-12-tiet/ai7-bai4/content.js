/* Giáo dục AI lớp 7 · Bài 4. Đánh giá ứng dụng và xây dựng môi trường AI có đạo đức. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai7-bai4 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Muốn biết một ứng dụng AI có phù hợp, an toàn không, em sẽ xem những điều gì?",
  "k": "Dự đoán: có lấy dữ liệu thừa không, có công bằng không, có nói rõ cách hoạt động không, có đúng không, ai chịu trách nhiệm…"
 },
 "x1": {
  "label": "Khởi động – Câu 1",
  "type": "mcq",
  "q": "Ứng dụng B \"Đoán tương lai qua khuôn mặt\" (giả định) có đáng tin không?",
  "o": [
   "Có, vì dùng AI.",
   "Không; khuôn mặt không quyết định tương lai, lại lấy ảnh mặt người dùng.",
   "Có, nếu nhiều người dùng."
  ],
  "a": 1,
  "k": "<b>B</b>. Ứng dụng <b>không có cơ sở</b>, có thể <b>thu thập dữ liệu</b> khuôn mặt."
 },
 "t2": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Năm tiêu chí (dựa trên nguyên tắc đạo đức) Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Riêng tư: chỉ lấy dữ liệu cần thiết",
    0
   ],
   [
    "Công bằng, không thiên vị",
    0
   ],
   [
    "Minh bạch, giải thích được",
    0
   ],
   [
    "Chính xác và an toàn",
    0
   ],
   [
    "Có con người chịu trách nhiệm",
    0
   ],
   [
    "Giao diện đẹp",
    1
   ]
  ],
  "k": "Nên chọn: Riêng tư: chỉ lấy dữ liệu cần thiết; Công bằng, không thiên vị; Minh bạch, giải thích được; Chính xác và an toàn; Có con người chịu trách nhiệm."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Một ứng dụng đạt tiêu chí này thì…",
  "o": [
   "Chắc chắn đạt hết tiêu chí khác",
   "Có thể vẫn chưa đạt tiêu chí khác",
   "Không cần xem tiếp"
  ],
  "a": 1,
  "k": "<b>B</b>. Có thể vẫn chưa đạt tiêu chí khác"
 },
 "x2": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "match",
  "q": "Ghép dấu hiệu với tiêu chí bị vi phạm.",
  "items": [
   [
    "1) Ứng dụng đèn pin đòi đọc tin nhắn",
    1
   ],
   [
    "2) Không ghi tên công ty, không có nơi báo lỗi",
    4
   ],
   [
    "3) Chatbot không cho biết mình là máy",
    3
   ],
   [
    "4) Lọc hồ sơ, loại hết bạn nữ",
    2
   ]
  ],
  "opts": [
   "a) Riêng tư",
   "b) Công bằng",
   "c) Minh bạch",
   "d) Trách nhiệm"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–d, 3–c, 4–b."
 },
 "x3": {
  "label": "Hoạt động 2 – Câu 2",
  "type": "mcq",
  "q": "Ứng dụng C chấm bài tiếng Anh, có ghi \"kết quả do AI, giáo viên duyệt lại\", có nút báo lỗi. Ứng dụng đạt tốt tiêu chí nào nhất?",
  "o": [
   "Minh bạch và trách nhiệm",
   "Không đạt tiêu chí nào",
   "Chỉ đạt an toàn"
  ],
  "a": 0,
  "k": "<b>A</b>. Nói rõ là AI → minh bạch; có nút báo lỗi → trách nhiệm."
 },
 "x4": {
  "label": "Hoạt động 2 – Câu 3",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Ứng dụng nhiều người tải là ứng dụng có đạo đức.",
    1
   ],
   [
    "Cần đọc quyền ứng dụng xin trước khi cài.",
    0
   ],
   [
    "Ứng dụng nên nói rõ khi nội dung do AI tạo.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "t4": {
  "type": "sort",
  "label": "Hoạt động 3 – Câu 1",
  "q": "Hành động này…",
  "cats": [
   "Góp phần xây dựng",
   "Làm môi trường xấu đi"
  ],
  "items": [
   [
    "Báo lỗi khi chatbot trả lời sai",
    0
   ],
   [
    "Chia sẻ ứng dụng \"đoán tương lai qua khuôn mặt\" cho cả lớp",
    1
   ],
   [
    "Yêu cầu ứng dụng giải thích vì sao gợi ý như vậy",
    0
   ],
   [
    "Không dùng ứng dụng tạo ảnh chế giễu người khác",
    0
   ],
   [
    "Dùng AI tạo tin giả cho vui",
    1
   ],
   [
    "Đánh giá trung thực ứng dụng trên kho ứng dụng",
    0
   ]
  ],
  "k": "<b>Góp phần xây dựng</b>: Báo lỗi khi chatbot trả lời sai; Yêu cầu ứng dụng giải thích vì sao gợi ý như vậy; Không dùng ứng dụng tạo ảnh chế giễu người khác; Đánh giá trung thực ứng dụng trên kho ứng dụng. <b>Làm môi trường xấu đi</b>: Chia sẻ ứng dụng \"đoán tương lai qua khuôn mặt\" cho cả lớp; Dùng AI tạo tin giả cho vui."
 },
 "t5": {
  "type": "open",
  "label": "Luyện tập – Câu 1",
  "q": "Ứng dụng – đạt tiêu chí nào – chưa đạt tiêu chí nào – em sẽ làm gì?",
  "k": "Ví dụ: Ứng dụng dịch – minh bạch (ghi rõ dịch máy), chính xác khá; riêng tư chưa rõ (lưu đoạn văn?) → em không dịch thông tin cá nhân, báo lỗi khi dịch sai."
 },
 "t6": {
  "type": "mcq",
  "label": "Luyện tập – Câu 2",
  "q": "Việc em cam kết",
  "o": [
   "Báo lỗi và không dùng ứng dụng độc hại",
   "Dùng ứng dụng nào đông người dùng là được"
  ],
  "a": 0,
  "k": "<b>A</b>. Báo lỗi và không dùng ứng dụng độc hại"
 },
 "x5": {
  "label": "Luyện tập – Câu 1",
  "type": "mcq",
  "q": "Ứng dụng \"Lọc ảnh đẹp\" tự đăng ảnh của em lên trang của nó làm quảng cáo. Vi phạm chủ yếu là…",
  "o": [
   "Riêng tư",
   "Công bằng",
   "Không vi phạm"
  ],
  "a": 0,
  "k": "<b>A</b>. Dùng ảnh của em khi chưa đồng ý → vi phạm <b>quyền riêng tư</b>."
 },
 "x6": {
  "label": "Luyện tập – Câu 2",
  "type": "sort",
  "q": "Hành động này giúp hay làm hại môi trường AI?",
  "cats": [
   "Giúp",
   "Làm hại"
  ],
  "items": [
   [
    "Báo cáo nội dung giả mạo do AI tạo",
    0
   ],
   [
    "Chia sẻ video ghép mặt bạn để trêu",
    1
   ],
   [
    "Ghi rõ \"ảnh do AI tạo\" khi đăng",
    0
   ],
   [
    "Viết đánh giá trung thực cho ứng dụng",
    0
   ],
   [
    "Lan truyền tin chưa kiểm chứng",
    1
   ]
  ],
  "k": "Mỗi người dùng góp phần làm môi trường AI <b>an toàn, trung thực</b>."
 },
 "x7": {
  "label": "Luyện tập – Câu 3",
  "type": "open",
  "q": "Ứng dụng nào trong 3 ứng dụng A, B, C em khuyên bạn dùng? Giải thích theo các tiêu chí.",
  "k": "Ví dụ: Chọn A, C (rõ mục đích học tập, minh bạch); không chọn B (không cơ sở, lấy ảnh khuôn mặt)."
 },
 "x8": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Viết khẩu hiệu (1 câu) kêu gọi các bạn dùng AI có đạo đức.",
  "k": "Ví dụ: \"Dùng AI – nói thật, giữ riêng tư, tôn trọng người khác!\""
 },
 "x9": {
  "label": "Vận dụng – Câu 2",
  "type": "open",
  "q": "Chia sẻ phiếu chấm với người thân: ứng dụng có AI nhà em dùng đạt mấy tiêu chí?",
  "k": "Học sinh ghi tên ứng dụng và số tiêu chí đạt, kèm lí do."
 },
 "x10": {
  "label": "Vận dụng – Câu 3",
  "type": "mcq",
  "q": "Khi phát hiện ứng dụng AI có hại, em nên…",
  "o": [
   "Im lặng.",
   "Ngừng dùng, báo người lớn, báo cáo cho cửa hàng ứng dụng.",
   "Giới thiệu cho bạn dùng thử."
  ],
  "a": 1,
  "k": "<b>B</b>. Người dùng <b>hành động</b> để môi trường AI tốt hơn."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Năm tiêu chí đánh giá ứng dụng AI</p><ul><li><b>An toàn</b> – <b>Riêng tư</b> – <b>Minh bạch</b> – <b>Công bằng</b> – <b>Trách nhiệm</b>.</li><li>Chấm từng tiêu chí để biết ứng dụng có <b>đáng tin</b> không.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Năm tiêu chí</p><ul><li><b>An toàn</b>: không gây hại · <b>Riêng tư</b>: bảo vệ dữ liệu · <b>Minh bạch</b>: nói rõ cách hoạt động.</li><li><b>Công bằng</b>: không phân biệt đối xử · <b>Trách nhiệm</b>: có người chịu trách nhiệm khi sai.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Hành động của người dùng</p><ul><li><b>Báo lỗi</b> khi AI sai; <b>không dùng</b> ứng dụng độc hại.</li><li><b>Yêu cầu minh bạch</b>: hỏi ứng dụng lấy dữ liệu gì, dùng vào việc gì.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li>Đánh giá trước khi dùng.</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Vận dụng</p><ul><li><b>Chấm</b> ứng dụng theo 5 tiêu chí <b>trước khi dùng</b>; <b>báo cáo</b> ứng dụng có hại.</li></ul><p class=\"gh\">Ghi nhớ</p><ul><li><b>Đánh giá trước khi dùng</b>; mỗi người dùng góp phần xây dựng môi trường AI <b>có đạo đức</b>.</li></ul>"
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
    return ["AI7B4." + id + " · " + t.label, v];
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
    "title": "Khởi động: Ứng dụng này có ổn không?",
    "tasks": [
     "t1"
    ]
   },
   {
    "title": "Khởi động: Đoán nhanh",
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
  "title": "Năm tiêu chí đạo đức",
  "acts": [
   {
    "title": "Hoạt động 1: Năm tiêu chí đạo đức",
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
  "id": "phan-x",
  "code": "2.2",
  "step": "Bước 2 · Tiết 1",
  "title": "Đọc phiếu chấm ứng dụng",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Năm câu hỏi khi chấm",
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
  "title": "Hành động xây dựng môi trường AI có đạo đức",
  "acts": [
   {
    "title": "Hoạt động 3: Hành động xây dựng môi trường AI có đạo đức",
    "tasks": [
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
    "title": "Luyện tập: Luyện tập – Vận dụng",
    "tasks": [
     "t5",
     "t6"
    ]
   },
   {
    "title": "Luyện tập: Chấm thêm ứng dụng",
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
    "title": "Vận dụng: Tuyên truyền",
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
window.LESSON = {STAGES, id: "ai7-bai4", title: "Bài 4. Đánh giá ứng dụng và xây dựng môi trường AI có đạo đức", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
