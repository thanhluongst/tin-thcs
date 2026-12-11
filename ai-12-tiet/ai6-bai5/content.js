/* Giáo dục AI lớp 6 · Bài 5. Bên trong một công cụ AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai6-bai5 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Để dạy (huấn luyện) AI, cần hai thành phần chính nào?",
  "o": [
   "Điện và màn hình",
   "Dữ liệu và thuật toán",
   "Bàn phím và chuột"
  ],
  "a": 1,
  "k": "<b>B</b>. Dữ liệu và thuật toán"
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Lúc đầu em nghĩ máy \"học\" như thế nào?",
  "k": "Dự đoán, không chấm."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Thêm nhiều ví dụ đúng thì máy…",
  "o": [
   "Đoán đúng hơn",
   "Đoán sai hơn",
   "Không đổi"
  ],
  "a": 0,
  "k": "<b>A</b>. Đoán đúng hơn"
 },
 "t4": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Máy trả lời được vì…",
  "o": [
   "Máy tự hiểu mọi thứ",
   "Đã được huấn luyện với dữ liệu em đưa",
   "Có người trốn bên trong"
  ],
  "a": 1,
  "k": "<b>B</b>. Đã được huấn luyện với dữ liệu em đưa"
 },
 "t5": {
  "type": "mcq",
  "label": "Hoạt động 2 – Câu 1",
  "q": "Nhãn sai càng nhiều thì máy…",
  "o": [
   "Càng giỏi",
   "Càng dễ đoán sai",
   "Tự sửa được"
  ],
  "a": 1,
  "k": "<b>B</b>. Càng dễ đoán sai"
 },
 "t6": {
  "type": "open",
  "label": "Hoạt động 2 – Câu 2",
  "q": "Nhận xét các bước em đã làm trong thử nghiệm",
  "k": "Ví dụ: Em giữ số ví dụ 40, tăng nhãn sai 0% → 30% → 50%, độ chính xác giảm dần; dữ liệu sai làm AI sai."
 },
 "x1": {
  "label": "Hoạt động 3 – Câu 1",
  "type": "order",
  "q": "Sắp xếp các bước khi dạy máy nhận biết chó và mèo.",
  "items": {
   "a": "Thu thập nhiều ảnh chó, mèo",
   "b": "Ghi nhãn \"chó\" hoặc \"mèo\" cho từng ảnh",
   "c": "Cho máy học",
   "d": "Đưa ảnh mới để máy đoán",
   "e": "Kiểm tra, thêm ảnh nếu máy đoán sai"
  },
  "start": [
   "c",
   "e",
   "a",
   "d",
   "b"
  ],
  "ans": [
   "a",
   "b",
   "c",
   "d",
   "e"
  ],
  "k": "Thu thập → Gán nhãn → Học → Đoán → Kiểm tra, sửa."
 },
 "x2": {
  "label": "Hoạt động 3 – Câu 2",
  "type": "mcq",
  "q": "Máy chỉ được học ảnh mèo lông trắng. Gặp mèo đen, máy có thể…",
  "o": [
   "Đoán đúng chắc chắn.",
   "Đoán sai vì dữ liệu thiếu mèo đen.",
   "Tự đi tìm ảnh mèo đen."
  ],
  "a": 1,
  "k": "<b>B</b>. Dữ liệu cần <b>đủ và đa dạng</b>."
 },
 "t7": {
  "type": "match",
  "label": "Luyện tập – Câu 1",
  "q": "Ví dụ nào dùng công nghệ nào?",
  "items": [
   [
    "1) Mở khoá điện thoại bằng khuôn mặt",
    1
   ],
   [
    "2) Đọc tin nhắn thành tiếng",
    2
   ],
   [
    "3) Chụp biển báo tiếng Anh ra tiếng Việt",
    3
   ],
   [
    "4) Ứng dụng nhạc gợi ý bài hát",
    4
   ]
  ],
  "opts": [
   "a) Nhận dạng hình ảnh",
   "b) Chuyển văn bản ↔ giọng nói",
   "c) Dịch tự động",
   "d) Gợi ý theo sở thích"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c, 4–d."
 },
 "t8": {
  "type": "mcq",
  "label": "Luyện tập – Câu 2",
  "q": "Ứng dụng nhận biết tên cây qua ảnh đã được huấn luyện bằng…",
  "o": [
   "Rất nhiều ảnh cây đã gắn tên",
   "Bài hát",
   "Số điện thoại"
  ],
  "a": 0,
  "k": "<b>A</b>. Rất nhiều ảnh cây đã gắn tên"
 },
 "x3": {
  "label": "Luyện tập – Câu 1",
  "type": "match",
  "q": "Ghép công cụ AI với dữ liệu dùng để huấn luyện.",
  "items": [
   [
    "1) Nhận dạng giọng nói",
    2
   ],
   [
    "2) Dịch tiếng Anh – tiếng Việt",
    1
   ],
   [
    "3) Lọc thư rác",
    3
   ]
  ],
  "opts": [
   "a) Nhiều cặp câu tiếng Anh và bản dịch tiếng Việt",
   "b) Nhiều đoạn ghi âm kèm chữ viết đúng",
   "c) Nhiều thư đã đánh dấu \"rác\" hoặc \"không rác\""
  ],
  "ph": "Chọn…",
  "k": "1–b, 2–a, 3–c."
 },
 "x4": {
  "label": "Luyện tập – Câu 2",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Máy học từ ví dụ giống như em học từ nhiều ví dụ.",
    0
   ],
   [
    "Nhãn sai không ảnh hưởng gì.",
    1
   ],
   [
    "Cần kiểm tra máy bằng dữ liệu mới.",
    0
   ]
  ],
  "k": "Đúng: câu 1, 3."
 },
 "t9": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Ứng dụng cần dữ liệu gì để học? Em có nên gửi ảnh khuôn mặt không? Vì sao?",
  "k": "Cần nhiều ảnh cây có tên đúng. Không gửi ảnh mặt: không cần cho việc nhận dạng cây, là dữ liệu cá nhân – hỏi bố mẹ trước."
 },
 "t10": {
  "type": "open",
  "label": "Vận dụng – Câu 2",
  "q": "Bây giờ em nghĩ máy \"học\" như thế nào?",
  "k": "Máy học từ dữ liệu bằng thuật toán; dữ liệu tốt thì đoán tốt, vẫn cần kiểm chứng."
 },
 "x5": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Em muốn dạy máy nhận biết lá cây khoẻ và lá bị bệnh. Em cần chuẩn bị dữ liệu thế nào?",
  "k": "Chụp nhiều ảnh lá khoẻ và lá bệnh, nhiều loại cây, nhiều góc, nhiều ánh sáng; ghi nhãn đúng; không chụp mặt người."
 },
 "x6": {
  "label": "Vận dụng – Câu 2",
  "type": "mcq",
  "q": "Khi góp ảnh để \"dạy\" một ứng dụng, em nên…",
  "o": [
   "Gửi cả ảnh khuôn mặt và địa chỉ nhà.",
   "Chỉ gửi ảnh cần thiết (ảnh lá cây), hỏi người lớn trước.",
   "Gửi ảnh của bạn khi chưa hỏi."
  ],
  "a": 1,
  "k": "<b>B</b>. Chỉ chia sẻ dữ liệu <b>cần thiết</b>, bảo vệ dữ liệu cá nhân."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Dạy máy phân loại quả</p><ul><li>Máy đoán loại quả dựa vào <b>dữ liệu đã học</b> (ảnh có ghi tên).</li><li>Cho máy học <b>nhiều dữ liệu tốt</b> thì máy đoán <b>đúng hơn</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Dữ liệu quyết định chất lượng</p><ul><li><b>Chất lượng dữ liệu</b> quyết định chất lượng AI.</li><li>Dữ liệu <b>sai nhãn</b>, <b>ít</b> hoặc <b>lệch</b> → AI đoán <b>sai</b>.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">AI học từ dữ liệu</p><ul><li>Cách AI học: <b>dữ liệu có nhãn → học → đoán</b> với dữ liệu mới.</li><li>Dữ liệu <b>ít, sai, thiếu đa dạng</b> → AI dễ đoán sai.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Công nghệ AI quanh em</p><ul><li>Một số công nghệ AI: <b>nhận dạng ảnh</b>, chuyển <b>giọng nói ↔ văn bản</b>, <b>dịch</b> ngôn ngữ, <b>gợi ý</b> nội dung.</li><li>Các công nghệ này đều <b>học từ dữ liệu</b> nên có thể sai.</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li>Chỉ đưa cho AI dữ liệu <b>cần thiết</b> và <b>được phép</b>.</li><li>Luôn <b>kiểm chứng</b> kết quả của AI.</li></ul>"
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
    return ["AI6B5." + id + " · " + t.label, v];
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
    "title": "Khởi động: Máy học như thế nào?",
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
  "step": "Bước 2 · Tiết 1",
  "title": "Dạy máy phân loại quả",
  "acts": [
   {
    "title": "Hoạt động 1: Dạy máy phân loại quả",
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
  "step": "Bước 2 · Tiết 1",
  "title": "Thử nghiệm: dữ liệu sai thì sao?",
  "acts": [
   {
    "title": "Hoạt động 2: Thử nghiệm: dữ liệu sai thì sao?",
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
  "id": "phan-x",
  "code": "2.3",
  "step": "Bước 2 · Tiết 1",
  "title": "Ba bước làm việc của AI",
  "acts": [
   {
    "title": "Hoạt động 3: Đọc hiểu: Dữ liệu → Học → Đoán",
    "tasks": [
     "x1",
     "x2"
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
    "title": "Luyện tập: Công nghệ AI quanh em",
    "tasks": [
     "t7",
     "t8"
    ]
   },
   {
    "title": "Luyện tập: Nhận ra dữ liệu huấn luyện",
    "tasks": [
     "x3",
     "x4"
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
    "title": "Vận dụng: Vận dụng",
    "tasks": [
     "t9",
     "t10"
    ]
   },
   {
    "title": "Vận dụng: Thiết kế bộ dữ liệu",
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
 }
];
/* Mục "Ghi bài" (ghi:true) ở cuối mỗi bước không làm đổi số thứ tự các hoạt động */
STAGES.forEach(st => { const real = st.acts.filter(a => !a.ghi);
  st.acts.forEach(a => {
    if (a.ghi) { a.code = "✎"; a.id = "ghi-" + st.id; return; }
    const i = real.indexOf(a);
    a.code = real.length > 1 ? st.code + "." + (i + 1) : st.code; a.id = "hd-" + a.code.replace(/\./g, "-"); }); });
window.LESSON = {STAGES, id: "ai6-bai5", title: "Bài 5. Bên trong một công cụ AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
