/* Giáo dục AI lớp 8 · Bài 5. AI “đọc”, “nghe” và “nhìn” như thế nào?. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai8-bai5 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Theo em, máy \"nghe\", \"nhìn\" bằng gì?",
  "o": [
   "Máy có tai, mắt như người",
   "Micro, camera thu tín hiệu, máy tính toán",
   "Có người ngồi nghe hộ"
  ],
  "a": 1,
  "k": "<b>B</b>. Micro, camera thu tín hiệu, máy tính toán"
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Lúc đầu em nghĩ máy \"hiểu\" lời nói như thế nào?",
  "k": "Dự đoán, không chấm. Đối chiếu cuối bài."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Quan sát: máy đoán hình bằng cách nào?",
  "o": [
   "Hiểu ý nghĩa bức vẽ như người",
   "So khớp dãy số của hình với các mẫu đã học, chọn mẫu giống nhất",
   "Đoán ngẫu nhiên"
  ],
  "a": 1,
  "k": "<b>B</b>. So khớp dãy số của hình với các mẫu đã học, chọn mẫu giống nhất"
 },
 "t4": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Vẽ một hình máy chưa từng học (ví dụ ngôi sao), máy sẽ…",
  "o": [
   "Báo \"không biết\" rồi tự học",
   "Vẫn chọn mẫu giống nhất trong các mẫu đã học – có thể sai",
   "Vẽ lại cho đẹp"
  ],
  "a": 1,
  "k": "<b>B</b>. Vẫn chọn mẫu giống nhất trong các mẫu đã học – có thể sai"
 },
 "t5": {
  "type": "mcq",
  "label": "Hoạt động 2 – Câu 1",
  "q": "Khi bước chuyển giọng nói thành chữ bị sai, các bước sau…",
  "o": [
   "Tự sửa được lỗi",
   "Làm theo chữ sai nên kết quả cũng sai",
   "Không bị ảnh hưởng"
  ],
  "a": 1,
  "k": "<b>B</b>. Làm theo chữ sai nên kết quả cũng sai"
 },
 "t6": {
  "type": "match",
  "label": "Hoạt động 2 – Câu 2",
  "q": "Sắp xếp các bước \"nghe\" của trợ lí ảo",
  "items": [
   [
    "1) Bước 1",
    1
   ],
   [
    "2) Bước 2",
    2
   ],
   [
    "3) Bước 3",
    3
   ],
   [
    "4) Bước 4",
    4
   ]
  ],
  "opts": [
   "a) Micro thu âm thanh",
   "b) Chuyển giọng nói thành chữ",
   "c) \"Đọc\" chữ, tìm ý lệnh",
   "d) Thực hiện lệnh, trả lời"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c, 4–d."
 },
 "t7": {
  "type": "sort",
  "label": "Luyện tập – Câu 1",
  "q": "Thẻ này thuộc phần nào?",
  "cats": [
   "Đầu vào",
   "Xử lí",
   "Đầu ra"
  ],
  "items": [
   [
    "Đoạn văn tiếng Anh gõ vào",
    0
   ],
   [
    "Tách từ, đổi thành số, so với dữ liệu đã học",
    1
   ],
   [
    "Đoạn văn tiếng Việt",
    2
   ],
   [
    "Âm thanh từ micro",
    0
   ],
   [
    "Câu trả lời của trợ lí ảo",
    2
   ],
   [
    "Ảnh xe từ camera",
    0
   ],
   [
    "So các điểm ảnh với mẫu chữ số đã học",
    1
   ],
   [
    "Biển số \"65A-123.45\"",
    2
   ]
  ],
  "k": "<b>Đầu vào</b>: Đoạn văn tiếng Anh gõ vào; Âm thanh từ micro; Ảnh xe từ camera. <b>Xử lí</b>: Tách từ, đổi thành số, so với dữ liệu đã học; So các điểm ảnh với mẫu chữ số đã học. <b>Đầu ra</b>: Đoạn văn tiếng Việt; Câu trả lời của trợ lí ảo; Biển số \"65A-123.45\"."
 },
 "t8": {
  "type": "mcq",
  "label": "Luyện tập – Câu 2",
  "q": "Vì sao AI \"đọc, nghe, nhìn\" vẫn có thể sai?",
  "o": [
   "Vì AI so khớp số với dữ liệu đã học, không hiểu như người",
   "Vì máy hết pin",
   "Vì AI cố tình trả lời sai"
  ],
  "a": 0,
  "k": "<b>A</b>. Vì AI so khớp số với dữ liệu đã học, không hiểu như người"
 },
 "t9": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Ứng dụng – Đầu vào → Xử lí → Đầu ra – có thể sai khi nào?",
  "k": "Ví dụ: Gõ bằng giọng nói – Đầu vào: giọng em qua micro → Xử lí: đổi âm thanh thành số, so với dữ liệu giọng nói đã học, ra chữ → Đầu ra: dòng chữ. Có thể sai khi ồn, nói nhanh, nói giọng địa phương; cần đọc lại trước khi gửi."
 },
 "t10": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Bây giờ em nghĩ…",
  "k": "Tự đánh giá: máy không hiểu như người, chỉ đổi tín hiệu thành số và so với dữ liệu đã học."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Máy \"nhìn\"</p><ul><li>Ảnh được chia thành các ô → đổi thành <b>số</b> → so với <b>mẫu đã học</b> → cho kết quả.</li><li>Mọi hệ thống AI đều theo sơ đồ: <b>Đầu vào → Xử lí → Đầu ra</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Máy \"nghe\" và \"đọc\"</p><ul><li><b>Thu âm → giọng nói thành chữ → \"đọc\" hiểu chữ → thực hiện</b>.</li><li>Bước đầu sai (nghe nhầm) thì <b>lỗi truyền sang</b> các bước sau.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ba sơ đồ</p><ul><li><b>Nhìn</b>: ảnh → số → so mẫu → nhãn. <b>Nghe</b>: âm thanh → chữ → lệnh.</li><li><b>Đọc</b>: chữ → tách từ → tìm ý → trả lời. Cả ba đều <b>biến dữ liệu thành số</b> để xử lí.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Giải thích một ứng dụng quen thuộc</p><ul><li>Mọi kết quả AI \"đọc, nghe, nhìn\" đều <b>cần người kiểm tra</b> trước khi dùng.</li></ul><p class=\"gh\">Ghi nhớ</p><ul><li>AI <b>so khớp số</b>, <b>không hiểu như người</b> → có thể sai.</li></ul>"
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
    return ["AI8B5." + id + " · " + t.label, v];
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
    "title": "Khởi động: Máy có tai, có mắt không?",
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
  "title": "Máy \"nhìn\": đổi hình thành số",
  "acts": [
   {
    "title": "Hoạt động 1: Máy \"nhìn\": đổi hình thành số",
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
  "title": "Máy \"nghe\" sai ở bước nào?",
  "acts": [
   {
    "title": "Hoạt động 2: Máy \"nghe\" sai ở bước nào?",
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
    "title": "Luyện tập: Ba sơ đồ Đầu vào – Xử lí – Đầu ra",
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
    "title": "Vận dụng: Giải thích một ứng dụng quen thuộc",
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
window.LESSON = {STAGES, id: "ai8-bai5", title: "Bài 5. AI “đọc”, “nghe” và “nhìn” như thế nào?", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
