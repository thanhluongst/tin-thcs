/* Giáo dục AI lớp 7 · Bài 6. Dữ liệu huấn luyện và các cách AI học. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai7-bai6 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Theo em, cần làm những bước nào để \"dạy\" máy?",
  "k": "Dự đoán, không chấm."
 },
 "t2": {
  "type": "match",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Sắp xếp các bước huấn luyện AI",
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
   "a) Thu thập và gán nhãn dữ liệu ảnh chó, mèo",
   "b) Cho máy học từ dữ liệu",
   "c) Kiểm tra khả năng phân biệt trên ảnh mới",
   "d) Điều chỉnh (thêm dữ liệu, sửa nhãn) nếu chưa tốt"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c, 4–d."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Khi chỉ dạy bằng ảnh mèo lông trắng, máy kiểm tra trên mèo đen thì…",
  "o": [
   "Nhận đúng hết",
   "Hay nhận nhầm – vì dữ liệu thiếu đa dạng",
   "Không chạy"
  ],
  "a": 1,
  "k": "<b>B</b>. Hay nhận nhầm – vì dữ liệu thiếu đa dạng"
 },
 "x1": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "match",
  "q": "Ghép lỗi dữ liệu với hậu quả.",
  "items": [
   [
    "1) Chỉ có ảnh mèo trắng",
    2
   ],
   [
    "2) Ghi nhầm nhãn chó thành mèo",
    1
   ],
   [
    "3) Chỉ 5 ảnh mỗi loại",
    4
   ],
   [
    "4) Lấy ảnh nhà người khác khi chưa xin phép",
    3
   ]
  ],
  "opts": [
   "a) Máy học sai quy luật",
   "b) Máy không nhận ra mèo đen",
   "c) Vi phạm quyền riêng tư",
   "d) Máy học chưa đủ, đoán lung tung"
  ],
  "ph": "Chọn…",
  "k": "1–b, 2–a, 3–d, 4–c."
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
    "Càng nhiều ảnh giống hệt nhau thì càng tốt.",
    1
   ],
   [
    "Cần kiểm tra máy trên dữ liệu mới chưa từng học.",
    0
   ],
   [
    "Nhãn sai làm máy học sai.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "t4": {
  "type": "match",
  "label": "Hoạt động 3 – Câu 1",
  "q": "Ví dụ – cách học",
  "items": [
   [
    "1) Máy học từ hàng nghìn ảnh đã ghi sẵn \"chó\" hoặc \"mèo\"",
    1
   ],
   [
    "2) Máy tự chia khách hàng thành các nhóm có thói quen mua giống nhau",
    2
   ],
   [
    "3) Robot tập đi: ngã thì đổi cách, đi được thì giữ cách đó",
    3
   ]
  ],
  "opts": [
   "a) Học từ dữ liệu đã được con người gán nhãn",
   "b) Tự tìm ra quy luật từ dữ liệu",
   "c) Học qua thử nghiệm và rút kinh nghiệm từ kết quả"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c."
 },
 "x3": {
  "label": "Hoạt động 4 – Câu 1",
  "type": "mcq",
  "q": "Robot hút bụi đâm vào tường thì bị \"trừ điểm\", đi được xa thì \"được thưởng\", dần dần biết tránh tường. Đây là…",
  "o": [
   "Học có giám sát",
   "Học không giám sát",
   "Học tăng cường"
  ],
  "a": 2,
  "k": "<b>C</b>. Thử – sai – nhận thưởng → <b>học tăng cường</b>."
 },
 "x4": {
  "label": "Hoạt động 4 – Câu 2",
  "type": "mcq",
  "q": "Cửa hàng cho AI tự chia khách thành các nhóm có thói quen mua giống nhau (không có nhãn trước). Đây là…",
  "o": [
   "Học có giám sát",
   "Học không giám sát",
   "Học tăng cường"
  ],
  "a": 1,
  "k": "<b>B</b>. Không có nhãn, tự tìm nhóm → <b>học không giám sát</b>."
 },
 "t5": {
  "type": "match",
  "label": "Luyện tập – Câu 1",
  "q": "Tình huống – vấn đề đạo đức",
  "items": [
   [
    "1) Máy nhận diện khuôn mặt chỉ học ảnh người da sáng",
    1
   ],
   [
    "2) Công ty lấy ảnh trên mạng xã hội của học sinh để huấn luyện mà không hỏi",
    2
   ],
   [
    "3) Dữ liệu tuyển dụng cũ chủ yếu là nam giới",
    3
   ]
  ],
  "opts": [
   "a) Thiếu đa dạng → nhận sai, đối xử không công bằng",
   "b) Xâm phạm quyền riêng tư",
   "c) Thiên vị, phân biệt đối xử theo giới"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c."
 },
 "t6": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "Đề xuất một cách giảm vấn đề cho một tình huống trên.",
  "k": "Ví dụ: thu thập ảnh đa dạng (màu da, tuổi, ánh sáng); chỉ dùng ảnh khi được đồng ý; kiểm tra kết quả với từng nhóm người."
 },
 "x5": {
  "label": "Luyện tập – Câu 1",
  "type": "order",
  "q": "Sắp xếp các bước huấn luyện AI nhận biết lá bị sâu.",
  "items": {
   "a": "Chụp, gán nhãn ảnh lá khoẻ / lá sâu",
   "b": "Cho máy học",
   "c": "Kiểm tra trên ảnh lá mới",
   "d": "Điều chỉnh: thêm ảnh, sửa nhãn"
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
  "k": "Thu thập, gán nhãn → Học → Kiểm tra → Điều chỉnh."
 },
 "x6": {
  "label": "Luyện tập – Câu 2",
  "type": "mcq",
  "q": "Tập ảnh khuôn mặt chỉ có người da sáng. Vấn đề đạo đức là…",
  "o": [
   "Thiếu đa dạng → nhận dạng kém, đối xử không công bằng với người da sẫm.",
   "Không có vấn đề.",
   "Ảnh quá nhiều."
  ],
  "a": 0,
  "k": "<b>A</b>. Thiếu đa dạng → <b>thiên vị</b>."
 },
 "t7": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Mô tả 4 bước huấn luyện và 1 lưu ý đạo đức về dữ liệu.",
  "k": "Ví dụ: chụp nhiều ảnh lá khoẻ, lá sâu (nhiều loại cây, ánh sáng), gán nhãn → cho máy học → thử với ảnh mới → thêm ảnh khi sai. Lưu ý: không chụp người, chỉ chụp lá."
 },
 "t8": {
  "type": "open",
  "label": "Vận dụng – Câu 2",
  "q": "Đối chiếu với dự đoán đầu bài",
  "k": "Tự đánh giá."
 },
 "x7": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Khi chụp ảnh lá cây trong vườn trường để làm dữ liệu, nhóm em cần chú ý gì để dữ liệu hợp pháp, không xâm phạm riêng tư?",
  "k": "Chỉ chụp lá, không chụp mặt người; xin phép nhà trường; ghi rõ nguồn; không lấy ảnh trên mạng khi chưa được phép."
 },
 "x8": {
  "label": "Vận dụng – Câu 2",
  "type": "mcq",
  "q": "Cách AI học giống cách em học tiếng Việt từ sách có đáp án là…",
  "o": [
   "Học có giám sát",
   "Học không giám sát",
   "Học tăng cường"
  ],
  "a": 0,
  "k": "<b>A</b>. Có ví dụ và đáp án → <b>học có giám sát</b>."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Bốn bước huấn luyện AI</p><ul><li><b>Thu thập, gán nhãn dữ liệu → cho máy học → kiểm tra trên dữ liệu mới → điều chỉnh</b>.</li><li>Kiểm tra trên <b>dữ liệu mới</b> (máy chưa học) mới biết AI tốt thật hay không.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Dữ liệu tốt</p><ul><li>Dữ liệu huấn luyện cần: <b>Đủ – Đúng nhãn – Đa dạng – Hợp pháp</b>.</li><li>Thiếu một yêu cầu → AI dễ <b>sai</b> hoặc <b>gây hại</b>.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ba cách AI học</p><ul><li>Học từ <b>dữ liệu có nhãn</b> (có đáp án); <b>tự tìm quy luật</b> trong dữ liệu không nhãn.</li><li>Học bằng <b>thử – sai – rút kinh nghiệm</b> (được thưởng khi làm đúng).</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Vấn đề đạo đức</p><ul><li>Dữ liệu <b>thiếu đa dạng</b> → AI <b>phân biệt đối xử</b> với một số nhóm người.</li><li>Lấy dữ liệu <b>không được phép</b> → <b>xâm phạm quyền riêng tư</b>.</li></ul>"
 },
 "g6": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li>Dữ liệu huấn luyện phải <b>đủ, đúng, đa dạng, hợp pháp</b>.</li></ul>"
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
    return ["AI7B6." + id + " · " + t.label, v];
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
    "title": "Khởi động: Dạy máy phân biệt chó, mèo",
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
  "title": "Bốn bước huấn luyện",
  "acts": [
   {
    "title": "Hoạt động 1: Bốn bước huấn luyện",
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
  "title": "Dữ liệu tốt là dữ liệu thế nào?",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Đủ – Đúng – Đa dạng – Hợp pháp",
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
  "id": "phan-2",
  "code": "2.3",
  "step": "Bước 2 · Tiết 2",
  "title": "Các cách AI học",
  "acts": [
   {
    "title": "Hoạt động 3: Các cách AI học",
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
  "id": "phan-y",
  "code": "2.4",
  "step": "Bước 2 · Tiết 2",
  "title": "Ba cách học trong đời sống",
  "acts": [
   {
    "title": "Hoạt động 4: Đọc hiểu: Học có nhãn, tự tìm quy luật, thử – sai",
    "tasks": [
     "x3",
     "x4"
    ]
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
    "title": "Luyện tập: Vấn đề đạo đức từ dữ liệu",
    "tasks": [
     "t5",
     "t6"
    ]
   },
   {
    "title": "Luyện tập: Kiểm tra hiểu biết",
    "tasks": [
     "x5",
     "x6"
    ]
   },
   {
    "title": "Ghi bài",
    "tasks": [],
    "concept": "g5",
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
    "title": "Vận dụng: Vận dụng",
    "tasks": [
     "t7",
     "t8"
    ]
   },
   {
    "title": "Vận dụng: Mở rộng",
    "tasks": [
     "x7",
     "x8"
    ]
   },
   {
    "title": "Ghi bài",
    "tasks": [],
    "concept": "g6",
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
window.LESSON = {STAGES, id: "ai7-bai6", title: "Bài 6. Dữ liệu huấn luyện và các cách AI học", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
