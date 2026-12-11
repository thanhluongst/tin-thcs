/* Giáo dục AI lớp 7 · Bài 2. Quy định pháp lý ngăn chặn công cụ AI có hại. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai7-bai2 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Em đoán chuyện gì có thể xảy ra?",
  "k": "Dự đoán: kẻ gian giả giọng người thân gọi lừa tiền; giả giọng thầy cô, người nổi tiếng nói điều sai…"
 },
 "t2": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Khi không có quy định nào thì…",
  "o": [
   "Số người bị hại ít",
   "Hậu quả lan rộng và kéo dài, người bị hại không biết kêu ai",
   "Công ty tự sửa ngay"
  ],
  "a": 1,
  "k": "<b>B</b>. Hậu quả lan rộng và kéo dài, người bị hại không biết kêu ai"
 },
 "t3": {
  "type": "match",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Xếp chuỗi 4 ô",
  "items": [
   [
    "1) Công cụ có hại",
    1
   ],
   [
    "2) Bị dùng sai",
    2
   ],
   [
    "3) Người bị hại",
    3
   ],
   [
    "4) Hậu quả kéo dài",
    4
   ]
  ],
  "opts": [
   "a) Ứng dụng giả giọng không kiểm soát",
   "b) Kẻ gian giả giọng con gọi xin tiền",
   "c) Ông bà chuyển tiền cho kẻ gian",
   "d) Mất tiền, mất lòng tin; không ai chịu trách nhiệm"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c, 4–d."
 },
 "t4": {
  "type": "open",
  "label": "Luyện tập – Câu 1",
  "q": "Nguyên tắc: \"Bên làm ra công cụ AI phải … Vì nếu không có thì …\"",
  "k": "Ví dụ: \"Bên làm ra công cụ tạo giọng nói phải gắn nhãn cho biết nội dung do AI tạo và chỉ cho dùng giọng khi người đó đồng ý. Vì nếu không có thì kẻ gian giả giọng lừa tiền mà người nghe không phân biệt được.\""
 },
 "t5": {
  "type": "sort",
  "label": "Luyện tập – Câu 2",
  "q": "Quy định nào giúp ngăn công cụ AI có hại? Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Cấm thiết kế công cụ chuyên để lừa đảo, giả mạo",
    0
   ],
   [
    "Buộc cho người dùng biết đang tương tác với AI, gắn nhãn nội dung AI tạo",
    0
   ],
   [
    "Quy định trách nhiệm của bên làm ra công cụ khi gây hại",
    0
   ],
   [
    "Ai cũng được tự do làm mọi công cụ",
    1
   ]
  ],
  "k": "Nên chọn: Cấm thiết kế công cụ chuyên để lừa đảo, giả mạo; Buộc cho người dùng biết đang tương tác với AI, gắn nhãn nội dung AI tạo; Quy định trách nhiệm của bên làm ra công cụ khi gây hại."
 },
 "x1": {
  "label": "Luyện tập – Câu 1",
  "type": "sort",
  "q": "Quy định này nhắm vào ai?",
  "cats": [
   "Bên làm ra / cung cấp AI",
   "Người sử dụng"
  ],
  "items": [
   [
    "Phải dán nhãn \"nội dung do AI tạo\"",
    0
   ],
   [
    "Không dùng AI giả giọng người khác để lừa đảo",
    1
   ],
   [
    "Phải kiểm tra an toàn trước khi phát hành",
    0
   ],
   [
    "Không ghép mặt người khác khi chưa được đồng ý",
    1
   ]
  ],
  "k": "Cả <b>bên làm ra</b> và <b>người dùng</b> đều có trách nhiệm."
 },
 "x2": {
  "label": "Luyện tập – Câu 2",
  "type": "mcq",
  "q": "Vì sao cần quy định pháp lí về AI?",
  "o": [
   "Để cấm mọi người dùng AI.",
   "Để ngăn công cụ AI có hại, bảo vệ người dân.",
   "Để AI chạy nhanh hơn."
  ],
  "a": 1,
  "k": "<b>B</b>. Quy định <b>ngăn tác hại</b>, không cấm công nghệ có ích."
 },
 "t6": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Nếu không có quy định: ai bị hại, bị hại gì, có lan rộng không?",
  "k": "Ví dụ: học sinh bị ghép mặt vào ảnh xấu, bị chế giễu, bắt nạt; ảnh lan nhanh trên mạng, khó gỡ; không biết ai chịu trách nhiệm."
 },
 "t7": {
  "type": "mcq",
  "label": "Vận dụng – Câu 2",
  "q": "Một quy định phù hợp cho tình huống này",
  "o": [
   "Phải được người trong ảnh đồng ý và gắn nhãn \"ảnh do AI tạo\"",
   "Không cần quy định vì ảnh chỉ để vui"
  ],
  "a": 0,
  "k": "<b>A</b>. Phải được người trong ảnh đồng ý và gắn nhãn \"ảnh do AI tạo\""
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Chuỗi hậu quả khi không có quy định</p><ul><li><b>Công cụ có hại → bị dùng sai → người bị hại → hậu quả kéo dài</b>.</li><li>Vì vậy cần <b>quy định pháp lý</b> để ngăn chặn từ đầu.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Quy định cần có</p><ul><li><b>Cấm</b> công cụ AI chuyên dùng để <b>lừa đảo, giả mạo</b>; nội dung do AI tạo phải được <b>gắn nhãn</b>.</li><li>Người dùng được biết mình <b>đang nói chuyện với AI</b>; bên làm ra công cụ phải <b>chịu trách nhiệm</b>.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li>Việt Nam đã có <b>Luật Trí tuệ nhân tạo</b> để quản lí AI.</li><li>Gặp công cụ AI có hại → <b>không dùng</b>, <b>báo</b> người lớn hoặc cơ quan chức năng.</li></ul>"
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
    return ["AI7B2." + id + " · " + t.label, v];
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
    "title": "Khởi động: Ở đất nước X chưa có luật",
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
  "title": "Chuỗi hậu quả",
  "acts": [
   {
    "title": "Hoạt động 1: Chuỗi hậu quả",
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
  "id": "luyen-tap",
  "code": "3",
  "step": "Bước 3",
  "title": "Luyện tập",
  "acts": [
   {
    "title": "Luyện tập: Viết một nguyên tắc",
    "tasks": [
     "t4",
     "t5"
    ]
   },
   {
    "title": "Luyện tập: Ai phải làm gì?",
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
    "title": "Vận dụng: Phiếu cuối giờ",
    "tasks": [
     "t6",
     "t7"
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
window.LESSON = {STAGES, id: "ai7-bai2", title: "Bài 2. Quy định pháp lý ngăn chặn công cụ AI có hại", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
