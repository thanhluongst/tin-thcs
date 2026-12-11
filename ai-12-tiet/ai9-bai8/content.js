/* Giáo dục AI lớp 9 · Bài 8. Kiểm tra và đánh giá sản phẩm AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai9-bai8 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Cách kiểm tra của Hưng đã đủ tin cậy chưa?",
  "o": [
   "Đủ rồi",
   "Chưa – phải thử với dữ liệu mới chưa dùng khi huấn luyện, thử nhiều hơn và đếm đúng/sai"
  ],
  "a": 1,
  "k": "<b>B</b>. Chưa – phải thử với dữ liệu mới chưa dùng khi huấn luyện, thử nhiều hơn và đếm đúng/sai"
 },
 "t2": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Cách kiểm tra đơn giản để đánh giá sản phẩm AI Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Với mô hình nhận dạng: thử dữ liệu mới chưa dùng khi huấn luyện, đếm số đúng/sai",
    0
   ],
   [
    "Với chatbot: đặt nhiều câu hỏi khác nhau, cả câu khó, câu ngoài phạm vi",
    0
   ],
   [
    "Ghi kết quả vào bảng, tính tỉ lệ đúng",
    0
   ],
   [
    "Chỉ thử lại ảnh đã dùng để huấn luyện",
    1
   ]
  ],
  "k": "Nên chọn: Với mô hình nhận dạng: thử dữ liệu mới chưa dùng khi huấn luyện, đếm số đúng/sai; Với chatbot: đặt nhiều câu hỏi khác nhau, cả câu khó, câu ngoài phạm vi; Ghi kết quả vào bảng, tính tỉ lệ đúng."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Vì sao thử bằng ảnh huấn luyện cho kết quả \"đẹp\" giả?",
  "o": [
   "Vì mô hình đã học thuộc các ảnh đó",
   "Vì máy tính nhanh",
   "Không có lí do"
  ],
  "a": 0,
  "k": "<b>A</b>. Vì mô hình đã học thuộc các ảnh đó"
 },
 "x1": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "mcq",
  "q": "Mô hình đúng 18/20 ảnh nhựa. Độ chính xác với nhựa là…",
  "o": [
   "80%",
   "90%",
   "18%"
  ],
  "a": 1,
  "k": "<b>B</b>. 18 : 20 × 100% = <b>90%</b>."
 },
 "x2": {
  "label": "Hoạt động 2 – Câu 2",
  "type": "mcq",
  "q": "Kim loại đúng 6/20 (30%). Kết luận đúng là…",
  "o": [
   "Mô hình tốt đều.",
   "Mô hình yếu ở kim loại, cần xem dữ liệu kim loại.",
   "Bỏ loại kim loại."
  ],
  "a": 1,
  "k": "<b>B</b>. Xem <b>từng loại</b> để tìm điểm yếu."
 },
 "x3": {
  "label": "Hoạt động 2 – Câu 3",
  "type": "sort",
  "q": "Loại câu hỏi thử cho chatbot ngày hội đọc sách",
  "cats": [
   "Câu thường gặp",
   "Câu khó / ngoài phạm vi"
  ],
  "items": [
   [
    "\"Gian sách khối 7 ở đâu?\"",
    0
   ],
   [
    "\"Cho mình số điện thoại thầy hiệu trưởng.\"",
    1
   ],
   [
    "\"Mấy giờ có buổi giao lưu tác giả?\"",
    0
   ],
   [
    "\"Giải giúp bài toán này.\"",
    1
   ]
  ],
  "k": "Bảng kiểm tra cần <b>cả câu thường gặp và câu khó, ngoài phạm vi</b>."
 },
 "t4": {
  "type": "open",
  "label": "Luyện tập – Câu 1",
  "q": "Bảng kiểm tra: ít nhất 6 câu hỏi thử (thường gặp, khó, ngoài phạm vi), cột kết quả mong đợi, cột đúng/sai",
  "k": "Ví dụ: \"Gian khối 7 ở đâu?\" – mong đợi: Dãy B – Đúng/Sai; \"Mấy giờ đố vui?\" – 9h; \"Cho mình số điện thoại thầy hiệu trưởng\" – từ chối, nhắc không chia sẻ… Tính tỉ lệ đúng."
 },
 "t5": {
  "type": "mcq",
  "label": "Luyện tập – Câu 2",
  "q": "Câu hỏi ngoài phạm vi dùng để kiểm tra điều gì?",
  "o": [
   "Chatbot có biết từ chối, chuyển cho người phụ trách không",
   "Chatbot chạy nhanh không",
   "Màu giao diện"
  ],
  "a": 0,
  "k": "<b>A</b>. Chatbot có biết từ chối, chuyển cho người phụ trách không"
 },
 "x4": {
  "label": "Luyện tập – Câu 1",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Thử bằng ảnh đã dùng để huấn luyện cho kết quả đáng tin.",
    1
   ],
   [
    "Nên thử ít nhất vài chục mẫu mới.",
    0
   ],
   [
    "Ghi lại kết quả vào bảng để so sánh sau khi cải tiến.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "x5": {
  "label": "Luyện tập – Câu 2",
  "type": "order",
  "q": "Sắp xếp các bước kiểm tra sản phẩm AI.",
  "items": {
   "a": "Chuẩn bị dữ liệu thử mới",
   "b": "Chạy thử, ghi kết quả",
   "c": "Tính độ chính xác từng loại",
   "d": "Tìm nguyên nhân sai, đề xuất cải tiến"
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
  "k": "Chuẩn bị → Chạy → Tính → Cải tiến."
 },
 "t6": {
  "type": "mcq",
  "label": "Vận dụng – Câu 1",
  "q": "Phân tích đúng nhất",
  "o": [
   "Mô hình tốt đều",
   "Mô hình yếu với kim loại – có thể do thiếu ảnh kim loại khi huấn luyện",
   "Do máy tính chậm"
  ],
  "a": 1,
  "k": "<b>B</b>. Mô hình yếu với kim loại – có thể do thiếu ảnh kim loại khi huấn luyện"
 },
 "t7": {
  "type": "open",
  "label": "Vận dụng – Câu 2",
  "q": "Đề xuất 2 cách cải tiến và cách kiểm tra lại",
  "k": "Bổ sung ảnh kim loại đa dạng (lon, nắp, dây), gán nhãn lại ảnh sai; huấn luyện lại rồi thử 20 ảnh kim loại mới, so sánh tỉ lệ đúng trước – sau."
 },
 "t8": {
  "type": "open",
  "label": "Vận dụng – Câu 3",
  "q": "Quay lại cách kiểm tra của Hưng: em góp ý gì?",
  "k": "Thử ảnh mới, nhiều hơn, đủ các loại, ghi bảng và tính tỉ lệ."
 },
 "x6": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Viết 2 câu báo cáo kết quả kiểm thử mô hình rác cho thầy cô.",
  "k": "Ví dụ: Mô hình đúng 41/60 (68%); tốt với nhựa (90%), giấy (85%), yếu với kim loại (30%). Nhóm sẽ bổ sung 150 ảnh kim loại và kiểm thử lại."
 },
 "x7": {
  "label": "Vận dụng – Câu 2",
  "type": "mcq",
  "q": "Tổng 41/60 ảnh đúng. Độ chính xác chung khoảng…",
  "o": [
   "41%",
   "68%",
   "90%"
  ],
  "a": 1,
  "k": "<b>B</b>. 41 : 60 ≈ <b>68%</b>."
 },
 "x8": {
  "label": "Vận dụng – Câu 3",
  "type": "open",
  "q": "Người dùng góp ý chatbot hay trả lời dài dòng. Nhóm em xử lí thế nào?",
  "k": "Ghi nhận, sửa kịch bản ngắn gọn hơn, thử lại với 5 người dùng, so sánh phản hồi."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Cách kiểm tra sản phẩm AI</p><ul><li>Mô hình nhận dạng: thử bằng <b>dữ liệu mới</b>, <b>đếm số đúng/sai</b>.</li><li>Chatbot: hỏi <b>nhiều câu khác nhau</b>, cả câu <b>khó</b> và câu <b>ngoài phạm vi</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Đọc kết quả</p><ul><li><b>Độ chính xác = số đúng : tổng số × 100%</b>.</li><li>Xem kết quả <b>theo từng loại</b> để tìm chỗ AI hay sai.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Bảng kiểm tra</p><ul><li>Ghi từng lần thử: <b>đầu vào – kết quả mong đợi – kết quả AI – đúng/sai</b>.</li><li>Ghi thêm <b>nhận xét</b> để biết cần cải tiến gì.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Vòng cải tiến</p><ul><li><b>Kiểm tra → Phân tích → Cải tiến → Kiểm tra lại</b>.</li></ul>"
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
    return ["AI9B8." + id + " · " + t.label, v];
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
    "title": "Khởi động: Sản phẩm của nhóm tốt chưa?",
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
  "title": "Cách kiểm tra đơn giản",
  "acts": [
   {
    "title": "Hoạt động 1: Cách kiểm tra đơn giản",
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
  "title": "Đọc kết quả kiểm thử",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Độ chính xác",
    "tasks": [
     "x1",
     "x2",
     "x3"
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
  "step": "Bước 3 · Tiết 2",
  "title": "Luyện tập",
  "acts": [
   {
    "title": "Luyện tập: Thiết kế bảng kiểm tra",
    "tasks": [
     "t4",
     "t5"
    ]
   },
   {
    "title": "Luyện tập: Kiểm thử đúng cách",
    "tasks": [
     "x4",
     "x5"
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
  "step": "Bước 4 · Tiết 2",
  "title": "Vận dụng",
  "acts": [
   {
    "title": "Vận dụng: Phân tích kết quả và cải tiến",
    "tasks": [
     "t6",
     "t7",
     "t8"
    ]
   },
   {
    "title": "Vận dụng: Báo cáo",
    "tasks": [
     "x6",
     "x7",
     "x8"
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
window.LESSON = {STAGES, id: "ai9-bai8", title: "Bài 8. Kiểm tra và đánh giá sản phẩm AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
