/* Giáo dục AI lớp 9 · Bài 6. Cải thiện dữ liệu để nâng cao chất lượng sản phẩm AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai9-bai6 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Theo em, nên xem lại điều gì trước khi thêm ảnh?",
  "k": "Dự đoán: xem bộ dữ liệu có thiếu loại nào, có ảnh trùng, có ảnh gán nhãn sai không."
 },
 "t2": {
  "type": "match",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Vấn đề – cách cải thiện",
  "items": [
   [
    "1) Ảnh kim loại quá ít",
    1
   ],
   [
    "2) Một ảnh chai nhựa bị chép 40 lần",
    2
   ],
   [
    "3) Ảnh lon nhôm bị ghi nhãn \"nhựa\"",
    3
   ],
   [
    "4) Ảnh mờ, không thấy vật",
    4
   ]
  ],
  "opts": [
   "a) Bổ sung dữ liệu còn thiếu",
   "b) Loại bỏ dữ liệu trùng lặp",
   "c) Gán nhãn lại cho đúng",
   "d) Sửa hoặc loại dữ liệu sai, kém chất lượng"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c, 4–d."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Quan sát: cách nào làm độ chính xác tăng nhiều nhất trong mô phỏng?",
  "o": [
   "Thêm thật nhiều ảnh bất kì",
   "Kết hợp cả bốn cách cải thiện",
   "Không làm gì"
  ],
  "a": 1,
  "k": "<b>B</b>. Kết hợp cả bốn cách cải thiện"
 },
 "x1": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "mcq",
  "q": "Bộ dữ liệu: nhựa 800 ảnh, giấy 600, kim loại 50. Mô hình hay nhận sai kim loại. Cách sửa hợp lí nhất?",
  "o": [
   "Thêm ảnh nhựa.",
   "Bổ sung ảnh kim loại cho cân bằng.",
   "Xoá hết ảnh kim loại."
  ],
  "a": 1,
  "k": "<b>B</b>. Lỗi <b>mất cân bằng</b> → bổ sung lớp ít."
 },
 "x2": {
  "label": "Hoạt động 2 – Câu 2",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Nên xem lại nhãn trước khi thêm ảnh mới.",
    0
   ],
   [
    "Ảnh trùng lặp làm mô hình học tốt hơn.",
    1
   ],
   [
    "Chụp ở nhiều nền, ánh sáng giúp mô hình dùng được ngoài thực tế.",
    0
   ]
  ],
  "k": "Đúng: câu 1, 3."
 },
 "t4": {
  "type": "open",
  "label": "Luyện tập – Câu 1",
  "q": "Nêu 2 cách cải thiện bộ dữ liệu của chatbot và cách kiểm tra lại.",
  "k": "Ví dụ: xoá/sửa lịch năm trước (dữ liệu sai), bổ sung câu hỏi môn Tin (dữ liệu thiếu), loại câu trùng; kiểm tra lại bằng 10 câu hỏi mới, đếm số câu đúng."
 },
 "x3": {
  "label": "Vận dụng – Câu 1",
  "type": "order",
  "q": "Sắp xếp quy trình cải thiện dữ liệu.",
  "items": {
   "a": "Kiểm tra, thống kê bộ dữ liệu",
   "b": "Tìm lỗi (nhãn, cân bằng, trùng, đa dạng)",
   "c": "Sửa dữ liệu",
   "d": "Huấn luyện lại",
   "e": "Kiểm thử bằng dữ liệu mới, so sánh"
  },
  "start": [
   "c",
   "a",
   "e",
   "b",
   "d"
  ],
  "ans": [
   "a",
   "b",
   "c",
   "d",
   "e"
  ],
  "k": "Thống kê → Tìm lỗi → Sửa → Huấn luyện lại → Kiểm thử."
 },
 "x4": {
  "label": "Vận dụng – Câu 2",
  "type": "mcq",
  "q": "Sau khi sửa dữ liệu, cách biết mô hình có tốt hơn là…",
  "o": [
   "Tin vào cảm giác.",
   "So sánh độ chính xác trên cùng bộ kiểm thử mới trước và sau.",
   "Hỏi mô hình."
  ],
  "a": 1,
  "k": "<b>B</b>. Đo bằng <b>số liệu kiểm thử</b>."
 },
 "x5": {
  "label": "Vận dụng – Câu 3",
  "type": "open",
  "q": "Chatbot lớp trả lời sai lịch kiểm tra cũ. Nêu việc cần làm định kì để dữ liệu luôn đúng.",
  "k": "Cập nhật lịch mới, xoá câu trả lời cũ, phân công người kiểm tra hằng tuần, ghi ngày cập nhật."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Bốn cách cải thiện dữ liệu</p><ul><li><b>Bổ sung</b> dữ liệu thiếu, <b>loại trùng</b>, <b>sửa sai</b>, <b>gán nhãn lại</b>.</li><li>Sau khi sửa phải <b>kiểm thử lại</b> để biết AI đã tốt hơn chưa.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Lỗi dữ liệu thường gặp</p><ul><li><b>Nhãn sai</b> và <b>trùng lặp</b>.</li><li><b>Mất cân bằng</b> (nhóm nhiều, nhóm ít) và <b>thiếu đa dạng</b>.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li><b>Dữ liệu tốt → sản phẩm AI tốt</b>.</li></ul>"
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
    return ["AI9B6." + id + " · " + t.label, v];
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
    "title": "Khởi động: Mô hình nhận dạng rác kém chính xác",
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
  "title": "Bốn cách cải thiện dữ liệu",
  "acts": [
   {
    "title": "Hoạt động 1: Bốn cách cải thiện dữ liệu",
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
  "title": "Soát dữ liệu",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Bốn lỗi dữ liệu hay gặp",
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
  "id": "van-dung",
  "code": "4",
  "step": "Bước 4",
  "title": "Vận dụng",
  "acts": [
   {
    "title": "Vận dụng: Kế hoạch cải thiện",
    "tasks": [
     "x3",
     "x4",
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
window.LESSON = {STAGES, id: "ai9-bai6", title: "Bài 6. Cải thiện dữ liệu để nâng cao chất lượng sản phẩm AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
