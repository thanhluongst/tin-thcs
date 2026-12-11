/* Giáo dục AI lớp 8 · Bài 6. AI nhận diện cảm xúc dựa trên những dấu hiệu nào?. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai8-bai6 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Hùng đang vui hay không vui? (Vui / Không vui / Chưa đủ dấu hiệu để biết)",
  "k": "Dự đoán – chỉ một câu chữ thì chưa đủ dấu hiệu; sẽ đối chiếu ở Hoạt động 2.2."
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Em cần thêm dấu hiệu gì để đoán đúng hơn?",
  "k": "Ví dụ: nét mặt, giọng nói (ngữ điệu), cử chỉ, các từ Hùng dùng thêm."
 },
 "t3": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Thẻ này thuộc nhóm dấu hiệu nào?",
  "cats": [
   "Nét mặt",
   "Từ khoá",
   "Ngữ điệu",
   "Cử chỉ"
  ],
  "items": [
   [
    "Khoé miệng kéo lên",
    0
   ],
   [
    "Lông mày nhíu lại",
    0
   ],
   [
    "Câu có từ \"chán quá\"",
    1
   ],
   [
    "Biểu tượng 😭 trong tin nhắn",
    1
   ],
   [
    "Giọng cao, nhanh",
    2
   ],
   [
    "Giọng trầm, kéo dài",
    2
   ],
   [
    "Gật đầu",
    3
   ],
   [
    "Khoanh tay, quay đi",
    3
   ]
  ],
  "k": "<b>Nét mặt</b>: Khoé miệng kéo lên; Lông mày nhíu lại. <b>Từ khoá</b>: Câu có từ \"chán quá\"; Biểu tượng 😭 trong tin nhắn. <b>Ngữ điệu</b>: Giọng cao, nhanh; Giọng trầm, kéo dài. <b>Cử chỉ</b>: Gật đầu; Khoanh tay, quay đi."
 },
 "t4": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Nét mặt, giọng nói mà AI dùng để nhận diện cảm xúc là…",
  "o": [
   "Dữ liệu công khai, ai dùng cũng được",
   "Dữ liệu cá nhân, cần được bảo vệ",
   "Không phải dữ liệu"
  ],
  "a": 1,
  "k": "<b>B</b>. Dữ liệu cá nhân, cần được bảo vệ"
 },
 "t5": {
  "type": "mcq",
  "label": "Hoạt động 2 – Câu 1",
  "q": "Quan sát: khi máy dùng nhiều dấu hiệu cùng lúc thì…",
  "o": [
   "Luôn đúng 100%",
   "Thường sát hơn nhưng vẫn có thể sai, kể cả khi tự tin cao",
   "Kém hơn dùng một dấu hiệu"
  ],
  "a": 1,
  "k": "<b>B</b>. Thường sát hơn nhưng vẫn có thể sai, kể cả khi tự tin cao"
 },
 "t6": {
  "type": "sort",
  "label": "Hoạt động 2 – Câu 2",
  "q": "Đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Máy báo \"tự tin 90%\" thì chắc chắn đúng.",
    1
   ],
   [
    "Cách biểu lộ cảm xúc khác nhau giữa từng người, từng nền văn hoá.",
    0
   ],
   [
    "Muốn biết bạn thấy thế nào, cách tốt nhất là hỏi bạn.",
    0
   ]
  ],
  "k": "Đúng: Cách biểu lộ cảm xúc khác nhau giữa từng người, từng nền văn hoá.; Muốn biết bạn thấy thế nào, cách tốt nhất là hỏi bạn.."
 },
 "t7": {
  "type": "match",
  "label": "Luyện tập – Câu 1",
  "q": "Ghép ô sơ đồ với nội dung",
  "items": [
   [
    "1) (1) Dấu hiệu",
    1
   ],
   [
    "2) (2) Xử lí",
    2
   ],
   [
    "3) (3) Nhãn dự kiến",
    3
   ],
   [
    "4) (4) Con người",
    4
   ]
  ],
  "opts": [
   "a) Nét mặt cúi xuống, ngáp, ít gật đầu",
   "b) So với ảnh mẫu đã gắn nhãn cảm xúc",
   "c) “Có thể đang chán – 70%”",
   "d) Thầy cô hỏi han, quyết định cách hỗ trợ"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c, 4–d."
 },
 "t8": {
  "type": "mcq",
  "label": "Luyện tập – Câu 2",
  "q": "Nhãn \"đang chán\" của AI nên được dùng thế nào?",
  "o": [
   "Trừ điểm học sinh ngay",
   "Chỉ là gợi ý; thầy cô kiểm tra và hỏi học sinh",
   "Gửi cho cả lớp xem"
  ],
  "a": 1,
  "k": "<b>B</b>. Chỉ là gợi ý; thầy cô kiểm tra và hỏi học sinh"
 },
 "t9": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Em có bật không? Vì sao?",
  "k": "Không bật camera, micro cho ứng dụng lạ: khuôn mặt, giọng nói là dữ liệu cá nhân; AI đoán cảm xúc cũng có thể sai; hỏi bố mẹ, thầy cô trước."
 },
 "t10": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Bây giờ em nghĩ…",
  "k": "Tự đánh giá: cần nhiều dấu hiệu, vẫn có thể sai; hỏi trực tiếp Hùng là tốt nhất."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Bốn nhóm dấu hiệu</p><ul><li>AI đoán cảm xúc qua <b>nét mặt</b>, <b>giọng nói</b>, <b>từ ngữ</b>, <b>cử chỉ</b>.</li><li>Nét mặt, giọng nói là <b>dữ liệu cá nhân</b>, cần bảo vệ.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Nhiều dấu hiệu vẫn có thể sai</p><ul><li>AI báo độ <b>tự tin cao</b> vẫn <b>chưa chắc đúng</b> (cười khi buồn, giọng to khi vui…).</li><li>Muốn biết bạn thấy thế nào – <b>hỏi trực tiếp bạn</b>.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Sơ đồ nhận diện cảm xúc</p><ul><li><b>Dấu hiệu → so với dữ liệu đã học → nhãn dự kiến → con người kiểm tra</b>.</li><li>Kết quả chỉ là <b>dự đoán</b>, không phải sự thật.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Có nên bật camera?</p><ul><li><b>Không</b> bật camera, micro cho <b>ứng dụng lạ</b>.</li></ul><p class=\"gh\">Ghi nhớ</p><ul><li><b>Khuôn mặt, giọng nói là dữ liệu cá nhân</b>; cảm xúc thật cần được hỏi, không chỉ đoán.</li></ul>"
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
    return ["AI8B6." + id + " · " + t.label, v];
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
    "title": "Khởi động: \"Ừ, được thôi.\" – vui hay buồn?",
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
  "title": "Bốn nhóm dấu hiệu",
  "acts": [
   {
    "title": "Hoạt động 1: Bốn nhóm dấu hiệu",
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
  "id": "phan-2",
  "code": "2.2",
  "step": "Bước 2",
  "title": "Một câu nói, nhiều cách đoán",
  "acts": [
   {
    "title": "Hoạt động 2: Một câu nói, nhiều cách đoán",
    "tasks": [
     "t5",
     "t6"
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
    "title": "Luyện tập: Sơ đồ cho tình huống mới",
    "tasks": [
     "t7",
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
 },
 {
  "id": "van-dung",
  "code": "4",
  "step": "Bước 4",
  "title": "Vận dụng",
  "acts": [
   {
    "title": "Vận dụng: Có nên bật camera?",
    "tasks": [
     "t9"
    ]
   },
   {
    "title": "Vận dụng: Tổng kết",
    "tasks": [
     "t10"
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
window.LESSON = {STAGES, id: "ai8-bai6", title: "Bài 6. AI nhận diện cảm xúc dựa trên những dấu hiệu nào?", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
