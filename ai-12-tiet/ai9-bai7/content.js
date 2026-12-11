/* Giáo dục AI lớp 9 · Bài 7. Con người đồng sáng tạo và dẫn dắt AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai9-bai7 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Em đồng ý với Tuấn không? (Đồng ý / Không – nhóm đưa ý tưởng, ra yêu cầu, kiểm tra và quyết định / Chưa chắc)",
  "k": "Dự đoán – đối chiếu sau mô phỏng."
 },
 "t2": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Sản phẩm tốt nhất khi…",
  "o": [
   "Yêu cầu chung chung, nhận ngay",
   "Yêu cầu rõ (mục tiêu, người đọc, nội dung chính) và con người kiểm chứng, sửa",
   "Để AI tự chọn mọi thứ"
  ],
  "a": 1,
  "k": "<b>B</b>. Yêu cầu rõ (mục tiêu, người đọc, nội dung chính) và con người kiểm chứng, sửa"
 },
 "t3": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Việc này của con người hay AI?",
  "cats": [
   "Con người",
   "AI"
  ],
  "items": [
   [
    "Đưa ý tưởng gắn với thực tế câu lạc bộ",
    0
   ],
   [
    "Tạo nhanh nhiều bản nháp",
    1
   ],
   [
    "Kiểm tra thông tin, sửa chỗ sai",
    0
   ],
   [
    "Gợi ý bố cục, màu sắc",
    1
   ],
   [
    "Quyết định chấp nhận hay sửa, chịu trách nhiệm",
    0
   ],
   [
    "Đặt mục tiêu, tiêu chí cho sản phẩm",
    0
   ]
  ],
  "k": "<b>Con người</b>: Đưa ý tưởng gắn với thực tế câu lạc bộ; Kiểm tra thông tin, sửa chỗ sai; Quyết định chấp nhận hay sửa, chịu trách nhiệm; Đặt mục tiêu, tiêu chí cho sản phẩm. <b>AI</b>: Tạo nhanh nhiều bản nháp; Gợi ý bố cục, màu sắc."
 },
 "x1": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "match",
  "q": "Ghép việc của con người với giai đoạn.",
  "items": [
   [
    "1) Đặt quy tắc \"không trả lời câu hỏi y tế\"",
    2
   ],
   [
    "2) Duyệt nội dung AI viết trước khi đăng",
    3
   ],
   [
    "3) Đọc phản hồi người dùng, sửa lỗi",
    1
   ]
  ],
  "opts": [
   "a) Phát triển",
   "b) Thiết kế",
   "c) Vận hành"
  ],
  "ph": "Chọn…",
  "k": "1–b, 2–c, 3–a."
 },
 "x2": {
  "label": "Hoạt động 2 – Câu 2",
  "type": "mcq",
  "q": "Yêu cầu nào giúp AI tạo sản phẩm tốt hơn?",
  "o": [
   "\"Viết gì đó về câu lạc bộ.\"",
   "\"Viết 3 câu giới thiệu câu lạc bộ đọc sách lớp 9, giọng thân thiện, nêu giờ sinh hoạt thứ Sáu.\"",
   "\"Viết hay vào.\""
  ],
  "a": 1,
  "k": "<b>B</b>. Yêu cầu <b>rõ mục tiêu, đối tượng, nội dung</b>."
 },
 "t4": {
  "type": "open",
  "label": "Luyện tập – Câu 1",
  "q": "Ở giai đoạn thiết kế, vận hành, phát triển, con người làm gì để dẫn dắt hệ thống đó?",
  "k": "Ví dụ: Chatbot trường – thiết kế: thầy cô đặt mục tiêu, chọn dữ liệu; vận hành: người quản trị theo dõi, xử lí câu khó; phát triển: đọc phản hồi, sửa dữ liệu sai."
 },
 "t5": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "Quay lại ý kiến của Tuấn: bây giờ em nghĩ…",
  "k": "Tự đánh giá."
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
    "Sản phẩm có AI hỗ trợ thì con người không cần chịu trách nhiệm.",
    1
   ],
   [
    "Con người chọn, sửa, ghép ý tưởng là phần sáng tạo quan trọng.",
    0
   ],
   [
    "Cần kiểm chứng thông tin AI viết trước khi đăng.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "x4": {
  "label": "Luyện tập – Câu 2",
  "type": "open",
  "q": "Viết lại một yêu cầu mơ hồ thành yêu cầu rõ cho AI tạo poster ngày hội đọc sách.",
  "k": "Ví dụ: \"Gợi ý 3 khẩu hiệu ngắn cho poster ngày hội đọc sách THCS, có ngày 20/3, màu chủ đạo xanh lá.\""
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Vai trò con người</p><ul><li><b>Đồng sáng tạo</b>: đưa ra ý tưởng, viết <b>yêu cầu rõ</b> cho AI.</li><li><b>Dẫn dắt</b>: <b>kiểm chứng</b>, quyết định giữ hay sửa kết quả của AI.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Con người dẫn dắt AI</p><ul><li>Ở cả 3 giai đoạn <b>Thiết kế – Vận hành – Phát triển</b>.</li><li>Con người <b>đặt mục tiêu</b>, <b>kiểm tra</b> và <b>cải tiến</b> AI.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li><b>Yêu cầu rõ + kiểm chứng kĩ = sản phẩm tốt</b>.</li></ul>"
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
    return ["AI9B7." + id + " · " + t.label, v];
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
    "title": "Khởi động: Ai là tác giả?",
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
  "title": "Yêu cầu rõ – kiểm chứng kĩ",
  "acts": [
   {
    "title": "Hoạt động 1: Yêu cầu rõ – kiểm chứng kĩ",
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
  "title": "Ba giai đoạn con người dẫn dắt",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Thiết kế – Vận hành – Phát triển",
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
    "title": "Luyện tập: Vận dụng",
    "tasks": [
     "t4",
     "t5"
    ]
   },
   {
    "title": "Luyện tập: Đồng sáng tạo",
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
 }
];
/* Mục "Ghi bài" (ghi:true) ở cuối mỗi bước không làm đổi số thứ tự các hoạt động */
STAGES.forEach(st => { const real = st.acts.filter(a => !a.ghi);
  st.acts.forEach(a => {
    if (a.ghi) { a.code = "✎"; a.id = "ghi-" + st.id; return; }
    const i = real.indexOf(a);
    a.code = real.length > 1 ? st.code + "." + (i + 1) : st.code; a.id = "hd-" + a.code.replace(/\./g, "-"); }); });
window.LESSON = {STAGES, id: "ai9-bai7", title: "Bài 7. Con người đồng sáng tạo và dẫn dắt AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
