/* Giáo dục AI lớp 9 · Bài 5. Ý tưởng sáng tạo giải quyết vấn đề bằng AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai9-bai5 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Người dùng (khách, các bạn trực gian) hiện đang làm thế nào? Khó khăn ở đâu?",
  "k": "Khách hỏi trực tiếp, chờ lâu; các bạn trực trả lời lặp lại; bảng thông tin nhỏ, khó tìm."
 },
 "t2": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Phương án tốt là phương án… Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Mới so với cách đang làm",
    0
   ],
   [
    "AI làm đúng một việc hợp với dữ liệu có sẵn",
    0
   ],
   [
    "Có người quyết định và cách xử lí rủi ro",
    0
   ],
   [
    "Dùng thật nhiều AI cho hiện đại",
    1
   ]
  ],
  "k": "Nên chọn: Mới so với cách đang làm; AI làm đúng một việc hợp với dữ liệu có sẵn; Có người quyết định và cách xử lí rủi ro."
 },
 "x1": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "mcq",
  "q": "Phương án nào tốt cho ngày hội đọc sách?",
  "o": [
   "AI tự điều hành cả ngày hội.",
   "Chatbot trả lời \"gian sách ở đâu, mấy giờ có sự kiện\" từ sơ đồ ngày hội; bạn trực gian xử lí câu hỏi khác.",
   "Không cần làm gì."
  ],
  "a": 1,
  "k": "<b>B</b>. AI làm <b>một việc</b> rõ, dữ liệu có sẵn, có người hỗ trợ."
 },
 "x2": {
  "label": "Hoạt động 2 – Câu 2",
  "type": "sort",
  "q": "Ý tưởng này qua được câu hỏi lọc chưa?",
  "cats": [
   "Qua",
   "Chưa qua"
  ],
  "items": [
   [
    "Chatbot hỏi đáp sơ đồ gian sách",
    0
   ],
   [
    "AI đoán tính cách khách qua khuôn mặt để gợi ý sách",
    1
   ],
   [
    "AI gợi ý sách theo khối lớp khách chọn",
    0
   ],
   [
    "AI tự chụp ảnh và đăng mọi khách lên mạng",
    1
   ]
  ],
  "k": "Loại ý tưởng <b>xâm phạm riêng tư</b> hoặc không có cơ sở."
 },
 "t3": {
  "type": "mcq",
  "label": "Luyện tập – Câu 1",
  "q": "Một công cụ AI khen: \"Ý tưởng tuyệt vời, chắc chắn thành công!\". Nhóm nên…",
  "o": [
   "Giữ nguyên vì đã được khen",
   "Coi lời khen không phải bằng chứng; kiểm điều kiểm được, ghi \"chưa chắc\" điều chưa kiểm được",
   "Bỏ ý tưởng"
  ],
  "a": 1,
  "k": "<b>B</b>. Coi lời khen không phải bằng chứng; kiểm điều kiểm được, ghi \"chưa chắc\" điều chưa kiểm được"
 },
 "t4": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "Ý tưởng của nhóm: vấn đề – người dùng – AI làm một việc gì – dữ liệu – người quyết định – rủi ro và cách xử lí",
  "k": "Ví dụ: Chatbot ngày hội đọc sách trả lời vị trí gian, giờ hoạt động dựa trên sơ đồ, lịch do ban tổ chức cung cấp; bạn trực gian xử lí câu khó; rủi ro trả lời sai giờ → ban tổ chức kiểm 20 câu trước ngày hội."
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
    "Lời khen của công cụ AI là bằng chứng ý tưởng khả thi.",
    1
   ],
   [
    "Nên thử nhỏ với vài người dùng để kiểm chứng ý tưởng.",
    0
   ],
   [
    "Góp ý tốt chỉ ra điều cần sửa và lí do.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "x4": {
  "label": "Luyện tập – Câu 2",
  "type": "order",
  "q": "Sắp xếp quy trình phát triển ý tưởng.",
  "items": {
   "a": "Quan sát vấn đề, người dùng",
   "b": "Nghĩ nhiều phương án",
   "c": "Lọc bằng 4 câu hỏi",
   "d": "Lấy góp ý, kiểm chứng, sửa"
  },
  "start": [
   "b",
   "d",
   "a",
   "c"
  ],
  "ans": [
   "a",
   "b",
   "c",
   "d"
  ],
  "k": "Quan sát → Nhiều phương án → Lọc → Góp ý, sửa."
 },
 "x5": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Nhóm em trình bày ý tưởng trong 3 câu: vấn đề – AI làm gì – con người làm gì.",
  "k": "Học sinh trình bày đủ 3 ý."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ý tưởng tốt</p><ul><li><b>Mới</b>, AI làm <b>đúng một việc</b> rõ ràng, <b>hợp với dữ liệu</b> có được.</li><li>Có <b>người quyết định</b> cuối cùng và có cách <b>xử lí rủi ro</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Lọc ý tưởng</p><ul><li>Giữ ý tưởng đạt: <b>Mới – AI làm 1 việc – Có dữ liệu – Người quyết định</b>.</li><li>Ý tưởng thiếu tiêu chí nào thì <b>sửa</b> hoặc <b>bỏ</b>.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Góp ý</p><ul><li>Góp ý cần <b>cụ thể</b>; ý tưởng phải được <b>kiểm tra</b> bằng thử nghiệm.</li><li><b>Lời khen không phải bằng chứng</b>.</li></ul>"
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
    return ["AI9B5." + id + " · " + t.label, v];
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
    "title": "Khởi động: Vấn đề của ngày hội",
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
  "title": "Nhiều phương án – chọn phương án tốt",
  "acts": [
   {
    "title": "Hoạt động 1: Nhiều phương án – chọn phương án tốt",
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
  "step": "Bước 2",
  "title": "Bốn câu hỏi lọc ý tưởng",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Ý tưởng tốt",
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
    "title": "Luyện tập: Góp ý phải kiểm",
    "tasks": [
     "t3",
     "t4"
    ]
   },
   {
    "title": "Luyện tập: Góp ý có căn cứ",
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
    "title": "Vận dụng: Ý tưởng của nhóm",
    "tasks": [
     "x5"
    ]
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
window.LESSON = {STAGES, id: "ai9-bai5", title: "Bài 5. Ý tưởng sáng tạo giải quyết vấn đề bằng AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
