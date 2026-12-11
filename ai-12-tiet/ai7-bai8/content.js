/* Giáo dục AI lớp 7 · Bài 8. Lập kế hoạch dự án sáng tạo có sử dụng AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai7-bai8 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Ý tưởng của nhóm em đã trả lời đủ 6 câu chưa? (Đủ rồi / Chưa đủ)",
  "k": "Tự đánh giá – sẽ hoàn thiện trong bài."
 },
 "t2": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Mục \"AI làm gì\" viết đúng là…",
  "o": [
   "\"AI giúp mọi người\"",
   "\"AI trả lời câu hỏi về lịch thi cho học sinh khối 6, dựa trên lịch thi nhà trường công bố\"",
   "\"Dùng AI hiện đại\""
  ],
  "a": 1,
  "k": "<b>B</b>. \"AI trả lời câu hỏi về lịch thi cho học sinh khối 6, dựa trên lịch thi nhà trường công bố\""
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Tiêu chí thành công đo được là…",
  "o": [
   "\"Chatbot rất tốt\"",
   "\"Trả lời đúng ít nhất 8/10 câu hỏi thử, 6/10 bạn khối 6 thấy hữu ích\"",
   "\"Mọi người thích\""
  ],
  "a": 1,
  "k": "<b>B</b>. \"Trả lời đúng ít nhất 8/10 câu hỏi thử, 6/10 bạn khối 6 thấy hữu ích\""
 },
 "x1": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "match",
  "q": "Ghép mục kế hoạch với nội dung.",
  "items": [
   [
    "1) Mục tiêu",
    3
   ],
   [
    "2) Dữ liệu",
    4
   ],
   [
    "3) Tiêu chí thành công",
    1
   ],
   [
    "4) Biện pháp xử lí rủi ro",
    2
   ]
  ],
  "opts": [
   "a) Đúng ít nhất 8/10 câu thử",
   "b) Giáo viên duyệt câu trả lời",
   "c) Giúp học sinh khối 6 tra cứu nội quy",
   "d) 30 câu hỏi – đáp từ sổ tay học sinh"
  ],
  "ph": "Chọn…",
  "k": "1–c, 2–d, 3–a, 4–b."
 },
 "x2": {
  "label": "Hoạt động 2 – Câu 2",
  "type": "order",
  "q": "Sắp xếp các việc theo tuần.",
  "items": {
   "a": "Thu thập câu hỏi thường gặp",
   "b": "Nhập dữ liệu, chạy thử",
   "c": "Cho 10 bạn dùng thử, sửa lỗi",
   "d": "Báo cáo kết quả"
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
  "k": "Tuần 1 → 2 → 3 → báo cáo."
 },
 "x3": {
  "label": "Hoạt động 2 – Câu 3",
  "type": "mcq",
  "q": "Tiêu chí nào <b>đo được</b>?",
  "o": [
   "Chatbot thật hay.",
   "Trả lời đúng ít nhất 8/10 câu thử.",
   "Mọi người thích."
  ],
  "a": 1,
  "k": "<b>B</b>. Có <b>con số</b> để kiểm tra."
 },
 "t4": {
  "type": "match",
  "label": "Luyện tập – Câu 1",
  "q": "Rủi ro – biện pháp",
  "items": [
   [
    "1) Chatbot trả lời sai lịch thi",
    1
   ],
   [
    "2) Học sinh nhập họ tên, số điện thoại vào chatbot",
    2
   ],
   [
    "3) Nhóm làm không kịp",
    3
   ]
  ],
  "opts": [
   "a) Thầy cô đối chiếu 10 câu trả lời trước khi cho dùng",
   "b) Ghi rõ \"không nhập thông tin cá nhân\", không lưu tên",
   "c) Chia việc theo tuần, thu hẹp còn 20 câu hỏi"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c."
 },
 "x4": {
  "label": "Luyện tập – Câu 1",
  "type": "sort",
  "q": "Đây là rủi ro hay biện pháp?",
  "cats": [
   "Rủi ro",
   "Biện pháp"
  ],
  "items": [
   [
    "Chatbot trả lời sai giờ học",
    0
   ],
   [
    "Giáo viên duyệt câu trả lời trước khi dùng",
    1
   ],
   [
    "Bạn nhập thông tin cá nhân vào chatbot",
    0
   ],
   [
    "Ghi chú: \"Không nhập họ tên, số điện thoại\"",
    1
   ]
  ],
  "k": "Mỗi rủi ro cần <b>một biện pháp cụ thể</b>."
 },
 "x5": {
  "label": "Luyện tập – Câu 2",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Kế hoạch không cần phân công người phụ trách.",
    1
   ],
   [
    "Mỗi mục trong kế hoạch nên có thời hạn.",
    0
   ],
   [
    "Góp ý của nhóm bạn giúp kế hoạch tốt hơn.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "x6": {
  "label": "Luyện tập – Câu 3",
  "type": "mcq",
  "q": "Rủi ro \"dữ liệu lấy trên mạng không rõ nguồn\" nên xử lí bằng…",
  "o": [
   "Vẫn dùng.",
   "Chỉ dùng dữ liệu có nguồn rõ ràng, được phép.",
   "Xoá dự án."
  ],
  "a": 1,
  "k": "<b>B</b>. Dữ liệu phải <b>hợp pháp</b>."
 },
 "x7": {
  "label": "Luyện tập – Câu 4",
  "type": "open",
  "q": "Nhóm em dự kiến rủi ro lớn nhất của dự án là gì? Biện pháp?",
  "k": "Học sinh nêu 1 rủi ro + 1 biện pháp cụ thể, có người phụ trách."
 },
 "t5": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Kế hoạch dự án của nhóm (mục tiêu – cách làm – kiểm tra – rủi ro)",
  "k": "Kế hoạch đạt khi trả lời đủ 6 câu hỏi; AI làm một việc cụ thể dựa trên dữ liệu đã nêu; tiêu chí đo được; có người đối chiếu kết quả AI; có biện pháp cho rủi ro."
 },
 "t6": {
  "type": "open",
  "label": "Vận dụng – Câu 2",
  "q": "Nhóm đã sửa điều gì sau góp ý?",
  "k": "Ví dụ: đổi tiêu chí \"chatbot tốt\" thành \"đúng 8/10 câu thử\"."
 },
 "x8": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Góp ý cho nhóm bạn theo mẫu: 1 điểm mạnh – 1 điều cần làm rõ – 1 đề xuất.",
  "k": "Ví dụ: Mạnh: mục tiêu rõ. Cần rõ: dữ liệu lấy ở đâu. Đề xuất: thêm tiêu chí đo được."
 },
 "x9": {
  "label": "Vận dụng – Câu 2",
  "type": "mcq",
  "q": "Khi nhận góp ý chưa đúng, nhóm em nên…",
  "o": [
   "Bỏ qua mọi góp ý.",
   "Kiểm tra lại, trao đổi lịch sự, sửa phần hợp lí.",
   "Tranh cãi."
  ],
  "a": 1,
  "k": "<b>B</b>. Góp ý cũng phải <b>kiểm</b>."
 },
 "x10": {
  "label": "Vận dụng – Câu 3",
  "type": "open",
  "q": "Phân công: ai phụ trách dữ liệu, ai chạy thử, ai báo cáo?",
  "k": "Học sinh ghi tên/vai trò từng thành viên."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ba phần của kế hoạch</p><ul><li><b>Mục tiêu → Cách làm → Kiểm tra</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Kế hoạch dự án</p><ul><li><b>Mục tiêu</b>: làm gì, cho ai; <b>Cách làm</b>: dữ liệu, công cụ, phân công, thời gian.</li><li><b>Kiểm tra</b>: có <b>tiêu chí đo được</b> để biết dự án đạt hay chưa.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Rủi ro – biện pháp</p><ul><li>Dự kiến trước <b>rủi ro</b> (thiếu dữ liệu, AI sai, lộ thông tin…).</li><li>Mỗi rủi ro có <b>biện pháp cụ thể</b> và <b>người phụ trách</b>.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li>Làm dự án theo vòng: <b>hỏi – thử – sửa – ghi lại</b>.</li></ul>"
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
    return ["AI7B8." + id + " · " + t.label, v];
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
    "title": "Khởi động: Ý tưởng đã thành kế hoạch chưa?",
    "tasks": [
     "t1"
    ]
   }
  ]
 },
 {
  "id": "phan-1",
  "code": "2.1",
  "step": "Bước 2 · Tiết 1",
  "title": "Ba phần của kế hoạch",
  "acts": [
   {
    "title": "Hoạt động 1: Ba phần của kế hoạch",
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
  "title": "Mẫu kế hoạch dự án",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Kế hoạch mẫu \"Chatbot hỏi đáp nội quy\"",
    "tasks": [
     "x1",
     "x2",
     "x3"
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
  "id": "luyen-tap",
  "code": "3",
  "step": "Bước 3 · Tiết 2",
  "title": "Luyện tập",
  "acts": [
   {
    "title": "Luyện tập: Rủi ro và biện pháp",
    "tasks": [
     "t4"
    ]
   },
   {
    "title": "Luyện tập: Nhận diện rủi ro",
    "tasks": [
     "x4",
     "x5",
     "x6",
     "x7"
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
  "id": "van-dung",
  "code": "4",
  "step": "Bước 4 · Tiết 2",
  "title": "Vận dụng",
  "acts": [
   {
    "title": "Vận dụng: Hoàn thiện và góp ý",
    "tasks": [
     "t5",
     "t6"
    ]
   },
   {
    "title": "Vận dụng: Góp ý chéo",
    "tasks": [
     "x8",
     "x9",
     "x10"
    ]
   },
   {
    "title": "Ghi bài",
    "tasks": [],
    "concept": "g4",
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
window.LESSON = {STAGES, id: "ai7-bai8", title: "Bài 8. Lập kế hoạch dự án sáng tạo có sử dụng AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
