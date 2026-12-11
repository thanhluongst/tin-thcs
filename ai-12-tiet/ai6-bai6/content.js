/* Giáo dục AI lớp 6 · Bài 6. Nhận diện ứng dụng và công nghệ AI quanh em. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai6-bai6 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Máy tính bỏ túi có dùng AI không?",
  "o": [
   "Có",
   "Không – chỉ tính theo công thức cố định"
  ],
  "a": 1,
  "k": "<b>B</b>. Không – chỉ tính theo công thức cố định"
 },
 "x1": {
  "label": "Khởi động – Câu 1",
  "type": "open",
  "q": "Từ lúc thức dậy đến khi đi ngủ, em (hoặc người thân) dùng những công cụ nào có thể có AI?",
  "k": "Ví dụ: loa trợ lí nhắc giờ, bản đồ chỉ đường, gợi ý video, camera nhận khuôn mặt, ứng dụng dịch."
 },
 "t2": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Có AI hay không?",
  "cats": [
   "Có AI",
   "Không AI"
  ],
  "items": [
   [
    "Trợ lí ảo trên điện thoại",
    0
   ],
   [
    "Máy tính bỏ túi",
    1
   ],
   [
    "Bản đồ gợi ý đường tránh tắc",
    0
   ],
   [
    "Quạt điện hẹn giờ",
    1
   ],
   [
    "Ứng dụng dịch bằng camera",
    0
   ],
   [
    "Đèn bật khi có người đi qua",
    1
   ],
   [
    "Gợi ý video trên mạng",
    0
   ],
   [
    "Máy giặt bấm nút chọn chế độ",
    1
   ]
  ],
  "k": "<b>Có AI</b>: Trợ lí ảo trên điện thoại; Bản đồ gợi ý đường tránh tắc; Ứng dụng dịch bằng camera; Gợi ý video trên mạng. <b>Không AI</b>: Máy tính bỏ túi; Quạt điện hẹn giờ; Đèn bật khi có người đi qua; Máy giặt bấm nút chọn chế độ."
 },
 "t3": {
  "type": "match",
  "label": "Luyện tập – Câu 1",
  "q": "Công cụ – chức năng chính",
  "items": [
   [
    "1) Trợ lí ảo",
    1
   ],
   [
    "2) Ứng dụng bản đồ",
    2
   ],
   [
    "3) Công cụ dịch",
    3
   ],
   [
    "4) Mạng xã hội",
    4
   ]
  ],
  "opts": [
   "a) Nghe câu hỏi bằng giọng nói, trả lời, nhắc việc",
   "b) Tìm đường, gợi ý tránh tắc",
   "c) Dịch chữ, giọng nói sang ngôn ngữ khác",
   "d) Gợi ý bài viết, quảng cáo theo sở thích"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c, 4–d."
 },
 "t4": {
  "type": "sort",
  "label": "Luyện tập – Câu 2",
  "q": "Đâu là tên công nghệ AI quen thuộc? Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Nhận dạng hình ảnh, khuôn mặt",
    0
   ],
   [
    "Chuyển giọng nói thành văn bản",
    0
   ],
   [
    "Dịch tự động",
    0
   ],
   [
    "Hẹn giờ tắt quạt",
    1
   ]
  ],
  "k": "Nên chọn: Nhận dạng hình ảnh, khuôn mặt; Chuyển giọng nói thành văn bản; Dịch tự động."
 },
 "t5": {
  "type": "mcq",
  "label": "Luyện tập – Câu 3",
  "q": "\"Gợi ý cho bạn\" trên mạng xã hội là tính năng AI gì?",
  "o": [
   "Đề xuất nội dung theo dữ liệu thói quen",
   "Máy tính cộng trừ",
   "Hẹn giờ tắt máy"
  ],
  "a": 0,
  "k": "<b>A</b>. Đề xuất nội dung theo dữ liệu thói quen"
 },
 "t6": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Ứng dụng có tính năng AI nào? Viết 2 câu hỏi kiểm tra an toàn, minh bạch.",
  "k": "Ví dụ: Bản đồ – gợi ý đường. Câu hỏi: \"Ứng dụng thu vị trí của em để làm gì?\", \"Có tắt được định vị khi không dùng không?\""
 },
 "t7": {
  "type": "mcq",
  "label": "Vận dụng – Câu 2",
  "q": "Câu hỏi kiểm tra an toàn phù hợp?",
  "o": [
   "Ứng dụng có đẹp không?",
   "Ứng dụng thu thập dữ liệu gì của em?"
  ],
  "a": 1,
  "k": "<b>B</b>. Ứng dụng thu thập dữ liệu gì của em?"
 },
 "x2": {
  "label": "Vận dụng – Câu 1",
  "type": "sort",
  "q": "Công cụ này có dùng AI không?",
  "cats": [
   "Có AI",
   "Không có AI"
  ],
  "items": [
   [
    "Đèn tự bật theo hẹn giờ cố định",
    1
   ],
   [
    "Camera mở khoá bằng khuôn mặt",
    0
   ],
   [
    "Máy giặt chạy chương trình cài sẵn",
    1
   ],
   [
    "Ứng dụng gợi ý bài hát em có thể thích",
    0
   ]
  ],
  "k": "Có AI: nhận dạng, gợi ý, đoán. Không AI: làm theo lệnh cố định."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Có AI hay không?</p><ul><li>Ứng dụng có AI thường <b>học từ dữ liệu</b> để <b>nhận dạng, dự đoán, gợi ý</b> (VD: mở khoá bằng khuôn mặt).</li><li>Máy chỉ làm theo lệnh cố định (VD: máy tính bỏ túi, đồng hồ hẹn giờ) thì <b>không phải AI</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Công cụ AI thông dụng</p><ul><li>Quanh em có: <b>trợ lí ảo</b>, <b>bản đồ</b> chỉ đường, <b>dịch</b> văn bản, <b>gợi ý</b> trên mạng xã hội.</li><li>Mỗi công cụ giúp một việc cụ thể, cần dùng <b>đúng mục đích</b>.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li>Trước khi dùng, hỏi: <b>Ai làm ra? Lấy dữ liệu gì? Có an toàn không?</b></li><li>Ứng dụng lạ, đòi nhiều quyền → hỏi <b>người lớn</b> trước.</li></ul>"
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
    return ["AI6B6." + id + " · " + t.label, v];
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
    "title": "Khởi động: Đồ điện tử nào cũng có AI?",
    "tasks": [
     "t1"
    ]
   },
   {
    "title": "Khởi động: AI ở đâu trong một ngày của em?",
    "tasks": [
     "x1"
    ]
   }
  ]
 },
 {
  "id": "phan-1",
  "code": "2.1",
  "step": "Bước 2",
  "title": "Máy dò AI",
  "acts": [
   {
    "title": "Hoạt động 1: Máy dò AI",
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
  "id": "luyen-tap",
  "code": "3",
  "step": "Bước 3",
  "title": "Luyện tập",
  "acts": [
   {
    "title": "Luyện tập: Công cụ AI thông dụng làm gì?",
    "tasks": [
     "t3",
     "t4",
     "t5"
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
    "title": "Vận dụng: Hỏi trước khi dùng",
    "tasks": [
     "t6",
     "t7"
    ]
   },
   {
    "title": "Vận dụng: Thử thách",
    "tasks": [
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
 }
];
/* Mục "Ghi bài" (ghi:true) ở cuối mỗi bước không làm đổi số thứ tự các hoạt động */
STAGES.forEach(st => { const real = st.acts.filter(a => !a.ghi);
  st.acts.forEach(a => {
    if (a.ghi) { a.code = "✎"; a.id = "ghi-" + st.id; return; }
    const i = real.indexOf(a);
    a.code = real.length > 1 ? st.code + "." + (i + 1) : st.code; a.id = "hd-" + a.code.replace(/\./g, "-"); }); });
window.LESSON = {STAGES, id: "ai6-bai6", title: "Bài 6. Nhận diện ứng dụng và công nghệ AI quanh em", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
