/* Giáo dục AI lớp 8 · Bài 7. Xác định vấn đề thực tế có thể giải quyết bằng AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai8-bai7 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Ý tưởng nào phù hợp nhất để dùng AI?",
  "o": [
   "A – bật tắt đèn theo giờ",
   "B – nhận dạng lá bị sâu bệnh",
   "C – viết hộ bài văn"
  ],
  "a": 1,
  "k": "<b>B</b>. B – nhận dạng lá bị sâu bệnh"
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Vì sao hai ý còn lại không phù hợp?",
  "k": "A: hẹn giờ đơn giản là đủ, không cần AI. C: AI làm thay việc HS cần tự luyện, vi phạm trung thực."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Quan sát: vấn đề đáng xem xét dùng AI khi…",
  "o": [
   "Nghe có vẻ hiện đại",
   "AI làm được, có dữ liệu phù hợp, lợi ích rõ hơn giải pháp đơn giản, rủi ro kiểm soát được",
   "Không cần dữ liệu"
  ],
  "a": 1,
  "k": "<b>B</b>. AI làm được, có dữ liệu phù hợp, lợi ích rõ hơn giải pháp đơn giản, rủi ro kiểm soát được"
 },
 "t4": {
  "type": "match",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Sắp xếp các bước xem xét",
  "items": [
   [
    "1) 1",
    1
   ],
   [
    "2) 2",
    2
   ],
   [
    "3) 3",
    3
   ],
   [
    "4) 4",
    4
   ],
   [
    "5) 5",
    5
   ],
   [
    "6) 6",
    6
   ],
   [
    "7) 7",
    7
   ]
  ],
  "opts": [
   "a) Xác định vấn đề",
   "b) Xác định đối tượng và nhu cầu",
   "c) Xem xét dữ liệu",
   "d) Xác định khả năng AI",
   "e) So sánh giải pháp khác",
   "f) Đánh giá rủi ro",
   "g) Con người quyết định và chịu trách nhiệm"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c, 4–d, 5–e, 6–f, 7–g."
 },
 "t5": {
  "type": "sort",
  "label": "Luyện tập – Câu 1",
  "q": "Vấn đề này…",
  "cats": [
   "Đáng xem xét dùng AI",
   "Giải pháp đơn giản là đủ",
   "Không nên dùng AI"
  ],
  "items": [
   [
    "Nhận dạng loài chim trong ảnh chụp ở vườn trường",
    0
   ],
   [
    "Nhắc giờ vào lớp",
    1
   ],
   [
    "Dịch biển chỉ dẫn tiếng Anh cho khách tham quan",
    0
   ],
   [
    "Chấm điểm hạnh kiểm học sinh qua camera",
    2
   ],
   [
    "Đếm số sách mượn trong ngày",
    1
   ],
   [
    "Gợi ý bài luyện tập theo lỗi sai thường gặp của từng bạn (dữ liệu ẩn danh)",
    0
   ]
  ],
  "k": "<b>Đáng xem xét dùng AI</b>: Nhận dạng loài chim trong ảnh chụp ở vườn trường; Dịch biển chỉ dẫn tiếng Anh cho khách tham quan; Gợi ý bài luyện tập theo lỗi sai thường gặp của từng bạn (dữ liệu ẩn danh). <b>Giải pháp đơn giản là đủ</b>: Nhắc giờ vào lớp; Đếm số sách mượn trong ngày. <b>Không nên dùng AI</b>: Chấm điểm hạnh kiểm học sinh qua camera."
 },
 "t6": {
  "type": "mcq",
  "label": "Luyện tập – Câu 2",
  "q": "\"Chấm hạnh kiểm qua camera\" không nên dùng AI chủ yếu vì…",
  "o": [
   "Camera đắt",
   "Rủi ro dữ liệu cá nhân, đánh giá sai và cần con người chịu trách nhiệm",
   "AI không chạy được"
  ],
  "a": 1,
  "k": "<b>B</b>. Rủi ro dữ liệu cá nhân, đánh giá sai và cần con người chịu trách nhiệm"
 },
 "x1": {
  "label": "Luyện tập – Câu 1",
  "type": "sort",
  "q": "Vấn đề này cần AI hay chỉ cần phần mềm thông thường / con người?",
  "cats": [
   "Nên xem xét dùng AI",
   "Không cần AI"
  ],
  "items": [
   [
    "Bật chuông theo thời khoá biểu cố định",
    1
   ],
   [
    "Nhận dạng lá cây bị sâu từ ảnh",
    0
   ],
   [
    "Trả lời câu hỏi thường gặp của phụ huynh",
    0
   ],
   [
    "Tính tổng điểm trung bình môn",
    1
   ]
  ],
  "k": "AI hợp với việc <b>nhận dạng, đoán, trả lời linh hoạt</b>; việc theo quy tắc cố định dùng phần mềm thông thường."
 },
 "x2": {
  "label": "Luyện tập – Câu 2",
  "type": "mcq",
  "q": "Bước đầu tiên khi xem xét một vấn đề có dùng AI hay không là…",
  "o": [
   "Chọn công cụ AI đắt nhất.",
   "Mô tả rõ vấn đề: ai gặp, gặp khi nào, khó ở đâu.",
   "Thu thập dữ liệu ngay."
  ],
  "a": 1,
  "k": "<b>B</b>. Hiểu rõ <b>vấn đề</b> trước, rồi mới nghĩ đến AI."
 },
 "t7": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Vấn đề – ai cần – dữ liệu cần (lấy ở đâu, an toàn chưa) – AI làm gì – giải pháp khác – rủi ro – ai quyết định",
  "k": "Ví dụ: Nhận dạng lá sâu bệnh – người chăm vườn trường – ảnh lá tự chụp, không có người – AI gợi ý lá nào có thể bệnh – so với: tự quan sát bằng mắt – rủi ro: nhận sai → thầy cô Sinh kiểm tra lại – nhóm và thầy cô quyết định cách xử lí."
 },
 "t8": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Bây giờ em sẽ kiểm tra một ý tưởng dùng AI bằng những câu hỏi nào?",
  "k": "Có nhu cầu thật? Có dữ liệu phù hợp, an toàn? AI làm được? Có cách đơn giản hơn? Rủi ro gì? Ai quyết định, chịu trách nhiệm?"
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Bảy bước xem xét</p><ul><li><b>Vấn đề → Nhu cầu → Dữ liệu → Khả năng AI</b>.</li><li><b>→ Giải pháp khác → Rủi ro → Con người quyết định</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Khi nào đáng dùng AI?</p><ul><li>AI <b>làm được</b> việc đó và có <b>dữ liệu phù hợp</b>.</li><li><b>Lợi ích rõ hơn</b> giải pháp đơn giản, và <b>rủi ro kiểm soát được</b>.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Kế hoạch sơ bộ</p><ul><li>Ghi đủ: <b>vấn đề, đối tượng, dữ liệu, khả năng AI</b>.</li><li>Thêm: <b>giải pháp khác, rủi ro, người quyết định</b>.</li></ul><p class=\"gh\">Ghi nhớ</p><ul><li>Không phải vấn đề nào cũng cần AI; con người <b>quyết định và chịu trách nhiệm</b>.</li></ul>"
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
    return ["AI8B7." + id + " · " + t.label, v];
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
    "title": "Khởi động: Việc gì cũng cần AI?",
    "tasks": [
     "t1",
     "t2"
    ]
   }
  ]
 },
 {
  "id": "phan-1",
  "code": "2.1",
  "step": "Bước 2",
  "title": "Bảy bước xem xét",
  "acts": [
   {
    "title": "Hoạt động 1: Bảy bước xem xét",
    "tasks": [
     "t3",
     "t4"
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
  "id": "luyen-tap",
  "code": "3",
  "step": "Bước 3",
  "title": "Luyện tập",
  "acts": [
   {
    "title": "Luyện tập: Soi vấn đề của lớp",
    "tasks": [
     "t5",
     "t6"
    ]
   },
   {
    "title": "Luyện tập: Có cần AI không?",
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
  "id": "van-dung",
  "code": "4",
  "step": "Bước 4",
  "title": "Vận dụng",
  "acts": [
   {
    "title": "Vận dụng: Kế hoạch sơ bộ",
    "tasks": [
     "t7"
    ]
   },
   {
    "title": "Vận dụng: Tổng kết",
    "tasks": [
     "t8"
    ]
   },
   {
    "title": "Ghi bài",
    "tasks": [],
    "concept": "g3",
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
window.LESSON = {STAGES, id: "ai8-bai7", title: "Bài 7. Xác định vấn đề thực tế có thể giải quyết bằng AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
