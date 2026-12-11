/* Giáo dục AI lớp 7 · Bài 1. Con người giữ quyền quyết định và xác thực kết quả AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai7-bai1 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Em có đồng ý để AI tự quyết định không? (Đồng ý – máy công bằng hơn người / Không – con người cần xem lại / Chưa chắc)",
  "k": "Dự đoán – sẽ kiểm tra lại ở Hoạt động 3."
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Vì sao?",
  "k": "Dự đoán, không chấm."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Khi không có con người kiểm tra, điều gì xảy ra?",
  "o": [
   "Mọi bạn đều được xét công bằng",
   "Bạn có hoàn cảnh đặc biệt bị loại oan, không ai giải thích",
   "Danh sách tốt hơn"
  ],
  "a": 1,
  "k": "<b>B</b>. Bạn có hoàn cảnh đặc biệt bị loại oan, không ai giải thích"
 },
 "t4": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Lí do con người cần giữ quyền quyết định Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Bảo đảm công bằng: xem xét hoàn cảnh, cảm xúc AI không hiểu",
    0
   ],
   [
    "Bảo đảm an toàn: ngăn chặn sai sót kịp thời",
    0
   ],
   [
    "Bảo vệ quyền lợi và chịu trách nhiệm với con người",
    0
   ],
   [
    "Vì AI làm chậm",
    1
   ]
  ],
  "k": "Nên chọn: Bảo đảm công bằng: xem xét hoàn cảnh, cảm xúc AI không hiểu; Bảo đảm an toàn: ngăn chặn sai sót kịp thời; Bảo vệ quyền lợi và chịu trách nhiệm với con người."
 },
 "t5": {
  "type": "mcq",
  "label": "Hoạt động 2 – Câu 1",
  "q": "Câu trả lời đúng chưa?",
  "o": [
   "Đúng, vì chatbot tự tin",
   "Sai – 4 × 38 = 152; phải tính lại",
   "Không cần kiểm tra"
  ],
  "a": 1,
  "k": "<b>B</b>. Sai – 4 × 38 = 152; phải tính lại"
 },
 "t6": {
  "type": "open",
  "label": "Hoạt động 2 – Câu 2",
  "q": "Nêu một hậu quả nếu không xác thực kết quả AI trong thực tế.",
  "k": "Ví dụ: chép số liệu sai vào báo cáo; uống thuốc theo liều AI ghi sai; đi theo bản đồ vào đường cấm."
 },
 "t7": {
  "type": "sort",
  "label": "Hoạt động 2 – Câu 3",
  "q": "Cách xác thực kết quả AI Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Đối chiếu nguồn tin cậy",
    0
   ],
   [
    "Hỏi người có trách nhiệm (thầy cô, bác sĩ…)",
    0
   ],
   [
    "Tự tính lại",
    0
   ],
   [
    "Hỏi lại chatbot cho chắc",
    1
   ]
  ],
  "k": "Nên chọn: Đối chiếu nguồn tin cậy; Hỏi người có trách nhiệm (thầy cô, bác sĩ…); Tự tính lại."
 },
 "x1": {
  "label": "Hoạt động 3 – Câu 1",
  "type": "match",
  "q": "Ghép lí do với ví dụ.",
  "items": [
   [
    "1) Công bằng",
    2
   ],
   [
    "2) An toàn",
    1
   ],
   [
    "3) Trách nhiệm",
    3
   ]
  ],
  "opts": [
   "a) Tài xế tự lái xe khi hệ thống lái tự động báo lỗi",
   "b) Thầy cô xem hoàn cảnh bạn nghỉ học vì chăm mẹ ốm",
   "c) Bác sĩ kí tên vào kết luận chẩn đoán"
  ],
  "ph": "Chọn…",
  "k": "1–b, 2–a, 3–c."
 },
 "x2": {
  "label": "Hoạt động 3 – Câu 2",
  "type": "mcq",
  "q": "Chatbot tính \"4 × 38 = 142\". Kết quả đúng là…",
  "o": [
   "142",
   "152",
   "148"
  ],
  "a": 1,
  "k": "<b>B</b>. 4 × 38 = <b>152</b>. AI nói tự tin vẫn có thể sai → <b>tự tính lại</b>."
 },
 "t8": {
  "type": "match",
  "label": "Luyện tập – Câu 1",
  "q": "Tình huống – tác hại có thể xảy ra",
  "items": [
   [
    "1) AI tự khoá tài khoản vì \"nghi gian lận\"",
    1
   ],
   [
    "2) AI chấm bài và tự ghi điểm vào sổ",
    2
   ],
   [
    "3) AI tự chọn người được vay tiền",
    3
   ]
  ],
  "opts": [
   "a) Người bị thiệt không được giải thích, không biết khiếu nại ai",
   "b) Sai không được sửa, lặp lại hàng loạt",
   "c) Không rõ ai chịu trách nhiệm khi có thiệt hại"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c."
 },
 "t9": {
  "type": "mcq",
  "label": "Luyện tập – Câu 2",
  "q": "Cách làm đúng là…",
  "o": [
   "AI phát hiện, gợi ý – con người xem xét, quyết định",
   "AI quyết định hết cho nhanh",
   "Không dùng AI"
  ],
  "a": 0,
  "k": "<b>A</b>. AI phát hiện, gợi ý – con người xem xét, quyết định"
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
    "AI chấm bài tự luận rồi vào điểm luôn, không cần thầy cô xem.",
    1
   ],
   [
    "Bản đồ gợi ý đường, người lái vẫn nhìn biển báo thực tế.",
    0
   ],
   [
    "Camera AI báo \"người lạ\", bảo vệ ra kiểm tra trước khi xử lí.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3. Con người luôn <b>kiểm tra</b> trước khi quyết định."
 },
 "x4": {
  "label": "Luyện tập – Câu 2",
  "type": "order",
  "q": "Sắp xếp các bước xác thực một câu trả lời của AI.",
  "items": {
   "a": "Đọc kĩ câu trả lời",
   "b": "Tự tính lại hoặc đối chiếu nguồn tin cậy",
   "c": "Hỏi thầy cô nếu còn nghi ngờ",
   "d": "Quyết định dùng, sửa hoặc bỏ"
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
  "k": "Đọc → Đối chiếu → Hỏi → Quyết định."
 },
 "t10": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "\"Điểm dừng\" của em",
  "k": "Ví dụ: Trước khi nộp bài có số liệu AI đưa, em tính lại và xem SGK; ghi \"đã kiểm chứng bằng SGK trang …\"."
 },
 "t11": {
  "type": "open",
  "label": "Vận dụng – Câu 2",
  "q": "Quay lại câu hỏi đầu bài: bây giờ em nghĩ…",
  "k": "Tự đánh giá: AI chỉ gợi ý; con người kiểm tra và quyết định để công bằng, an toàn."
 },
 "x5": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Kể một hậu quả có thể xảy ra nếu một cửa hàng để AI tự đặt hàng mà không ai kiểm tra.",
  "k": "Ví dụ: AI đặt nhầm 1000 thùng thay vì 100 → hàng hỏng, mất tiền; không ai phát hiện kịp."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ba lí do con người giữ quyền quyết định</p><ul><li>Để bảo đảm <b>công bằng</b>, <b>an toàn</b> và <b>bảo vệ quyền lợi</b> của con người.</li><li>Quy trình: <b>AI gợi ý → con người kiểm tra → con người quyết định</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Xác thực kết quả AI</p><ul><li>AI trả lời <b>tự tin chưa chắc đúng</b>.</li><li>Cách xác thực: <b>nguồn tin cậy → hỏi người có trách nhiệm → tự tính lại → ghi lại cách kiểm chứng</b>.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ba lí do</p><ul><li><b>Công bằng – An toàn – Trách nhiệm</b>: AI không chịu trách nhiệm được, con người phải chịu.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Tác hại khi để AI quyết định cuối cùng</p><ul><li>Lỗi <b>không được sửa</b>, <b>không ai giải thích</b> được vì sao.</li><li><b>Không rõ ai chịu trách nhiệm</b>, và lỗi có thể lặp lại <b>hàng loạt</b>.</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li>Mọi quy trình dùng AI cần có <b>điểm dừng</b> để con người <b>kiểm tra</b>.</li><li>Con người <b>quyết định</b> và <b>chịu trách nhiệm</b> cuối cùng.</li></ul>"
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
    return ["AI7B1." + id + " · " + t.label, v];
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
    "title": "Khởi động: Để AI quyết định được không?",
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
  "title": "Ba lí do giữ quyền quyết định",
  "acts": [
   {
    "title": "Hoạt động 1: Ba lí do giữ quyền quyết định",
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
  "title": "Xác thực kết quả AI",
  "acts": [
   {
    "title": "Hoạt động 2: Xác thực kết quả AI",
    "tasks": [
     "t5",
     "t6",
     "t7"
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
  "title": "Con người – người giữ \"phanh\"",
  "acts": [
   {
    "title": "Hoạt động 3: Đọc hiểu: Vì sao cần con người?",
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
    "title": "Luyện tập: Nếu AI quyết định cuối cùng",
    "tasks": [
     "t8",
     "t9"
    ]
   },
   {
    "title": "Luyện tập: Tình huống thêm",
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
    "title": "Vận dụng: Điểm dừng của em",
    "tasks": [
     "t10",
     "t11"
    ]
   },
   {
    "title": "Vận dụng: Hậu quả thực tế",
    "tasks": [
     "x5"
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
window.LESSON = {STAGES, id: "ai7-bai1", title: "Bài 1. Con người giữ quyền quyết định và xác thực kết quả AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
