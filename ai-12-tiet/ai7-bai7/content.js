/* Giáo dục AI lớp 7 · Bài 7. Phát hiện ý tưởng dự án AI từ thực tiễn. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai7-bai7 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Vấn đề em thấy là gì? Ai gặp vấn đề đó?",
  "k": "Ví dụ: học sinh khối 6 hay hỏi về nội quy, lịch thi; thầy cô mất nhiều thời gian trả lời lặp lại."
 },
 "t2": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Phạm vi nào vừa sức cho một nhóm học sinh lớp 7?",
  "o": [
   "Chatbot trả lời mọi câu hỏi trên đời",
   "Chatbot trả lời khoảng 30 câu hỏi thường gặp về nội quy, lịch học của trường",
   "Robot thay thầy cô dạy học"
  ],
  "a": 1,
  "k": "<b>B</b>. Chatbot trả lời khoảng 30 câu hỏi thường gặp về nội quy, lịch học của trường"
 },
 "t3": {
  "type": "open",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Mô tả phạm vi ý tưởng của em: giúp ai, làm việc gì, ở đâu.",
  "k": "Ví dụ: giúp học sinh khối 6 trường em tra nhanh lịch thi, nội quy thư viện trong năm học này."
 },
 "x1": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "mcq",
  "q": "Vấn đề nào phù hợp để AI hỗ trợ?",
  "o": [
   "Học sinh khối 6 hỏi lặp lại về lịch học, nội quy.",
   "Hai bạn giận nhau cần làm lành.",
   "Chọn lớp trưởng."
  ],
  "a": 0,
  "k": "<b>A</b>. Câu hỏi <b>lặp lại</b>, có câu trả lời rõ → chatbot hỗ trợ được."
 },
 "x2": {
  "label": "Hoạt động 2 – Câu 2",
  "type": "sort",
  "q": "Phần việc nào AI làm, phần nào con người làm?",
  "cats": [
   "AI làm",
   "Con người làm"
  ],
  "items": [
   [
    "Trả lời câu hỏi thường gặp về lịch học",
    0
   ],
   [
    "Cập nhật lịch học mới, kiểm tra câu trả lời",
    1
   ],
   [
    "Giải quyết thắc mắc đặc biệt, nhạy cảm",
    1
   ],
   [
    "Gợi ý câu hỏi liên quan",
    0
   ]
  ],
  "k": "AI làm việc lặp lại; con người <b>cập nhật, kiểm tra, xử lí việc nhạy cảm</b>."
 },
 "t4": {
  "type": "sort",
  "label": "Luyện tập – Câu 1",
  "q": "Câu hỏi để phân tích tính khả thi Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Dữ liệu có dễ thu thập không?",
    0
   ],
   [
    "Có rủi ro đạo đức không?",
    0
   ],
   [
    "Mức độ phức tạp, chi phí có phù hợp không?",
    0
   ],
   [
    "Tên dự án có hay không?",
    1
   ]
  ],
  "k": "Nên chọn: Dữ liệu có dễ thu thập không?; Có rủi ro đạo đức không?; Mức độ phức tạp, chi phí có phù hợp không?."
 },
 "x3": {
  "label": "Luyện tập – Câu 1",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Ý tưởng \"AI chấm hạnh kiểm cả trường\" là vừa sức nhóm lớp 7.",
    1
   ],
   [
    "Ý tưởng cần nguồn dữ liệu lấy được, hợp pháp.",
    0
   ],
   [
    "Nên thu hẹp phạm vi để làm thử được.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "x4": {
  "label": "Luyện tập – Câu 2",
  "type": "mcq",
  "q": "Ý tưởng \"AI đọc camera lớp học để đoán bạn nào lười\" có rủi ro gì lớn nhất?",
  "o": [
   "Xâm phạm riêng tư, đánh giá sai, không công bằng.",
   "Tốn điện.",
   "Không có rủi ro."
  ],
  "a": 0,
  "k": "<b>A</b>. Cần cân nhắc <b>rủi ro đạo đức</b> trước tiên."
 },
 "t5": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Ý tưởng – dữ liệu lấy ở đâu – rủi ro đạo đức – độ phức tạp, chi phí – kết luận khả thi?",
  "k": "Ví dụ: Chatbot nội quy – dữ liệu từ sổ tay học sinh (dễ) – rủi ro thấp nếu không hỏi thông tin cá nhân – làm bằng công cụ miễn phí thầy cô hướng dẫn – khả thi."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Phạm vi vấn đề</p><ul><li>Xác định rõ: AI <b>giúp ai</b> – <b>làm việc gì</b> – <b>ở đâu, khi nào</b>.</li><li>Chọn vấn đề <b>nhỏ, rõ ràng, làm được</b> trong thời gian cho phép.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Tìm ý tưởng</p><ul><li>Hỏi: <b>Ai</b> đang gặp khó khăn? <b>Việc</b> gì lặp lại nhiều lần?</li><li><b>AI</b> có thể làm phần nào, phần nào vẫn cần con người?</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Tính khả thi</p><ul><li>Kiểm tra: <b>dữ liệu</b> có dễ thu thập? Có <b>rủi ro đạo đức</b> không?</li><li>Có quá <b>phức tạp</b>, <b>tốn kém</b> so với khả năng của nhóm không?</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li>Bắt đầu từ <b>vấn đề thật</b> quanh em, hỏi kĩ trước khi làm.</li></ul>"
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
    return ["AI7B7." + id + " · " + t.label, v];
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
  "step": "Bước 1",
  "title": "Khởi động",
  "acts": [
   {
    "title": "Khởi động: Vấn đề quanh em",
    "tasks": [
     "t1"
    ]
   }
  ]
 },
 {
  "id": "phan-1",
  "code": "2.1",
  "step": "Bước 2",
  "title": "Phạm vi của vấn đề",
  "acts": [
   {
    "title": "Hoạt động 1: Phạm vi của vấn đề",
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
  "step": "Bước 2",
  "title": "Từ vấn đề đến ý tưởng",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Ba câu hỏi tìm ý tưởng",
    "tasks": [
     "x1",
     "x2"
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
  "step": "Bước 3",
  "title": "Luyện tập",
  "acts": [
   {
    "title": "Luyện tập: Ý tưởng có khả thi không?",
    "tasks": [
     "t4"
    ]
   },
   {
    "title": "Luyện tập: Soi ý tưởng",
    "tasks": [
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
  "id": "van-dung",
  "code": "4",
  "step": "Bước 4",
  "title": "Vận dụng",
  "acts": [
   {
    "title": "Vận dụng: Vận dụng",
    "tasks": [
     "t5"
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
window.LESSON = {STAGES, id: "ai7-bai7", title: "Bài 7. Phát hiện ý tưởng dự án AI từ thực tiễn", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
