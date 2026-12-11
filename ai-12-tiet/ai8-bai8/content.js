/* Giáo dục AI lớp 8 · Bài 8. Thiết kế kịch bản hội thoại có ứng dụng AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai8-bai8 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Chatbot này có vấn đề gì?",
  "o": [
   "Không có vấn đề",
   "Yêu cầu thông tin cá nhân không cần thiết cho việc tìm sách",
   "Trả lời quá nhanh"
  ],
  "a": 1,
  "k": "<b>B</b>. Yêu cầu thông tin cá nhân không cần thiết cho việc tìm sách"
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Chatbot nên trả lời thế nào?",
  "k": "Ví dụ: “Có nhé! Thư viện có 5 cuốn về vũ trụ ở kệ B2. Bạn muốn sách dành cho lớp mấy?” – chỉ hỏi điều cần cho việc tìm sách."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Quan sát: khi kịch bản thiếu nhánh \"Không hiểu\" và \"Chuyển cho thủ thư\"…",
  "o": [
   "Mọi người vẫn được hỗ trợ",
   "Người hỏi câu lạ, câu khó bị mắc kẹt hoặc nhận câu trả lời sai",
   "Chatbot trả lời nhanh hơn nên tốt hơn"
  ],
  "a": 1,
  "k": "<b>B</b>. Người hỏi câu lạ, câu khó bị mắc kẹt hoặc nhận câu trả lời sai"
 },
 "t4": {
  "type": "match",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Sắp xếp cấu trúc cơ bản của kịch bản",
  "items": [
   [
    "1) 1",
    1
   ],
   [
    "2) 2",
    2
   ],
   [
    "3) 3",
    3
   ],
   [
    "4) 4",
    4
   ],
   [
    "5) 5",
    5
   ]
  ],
  "opts": [
   "a) Lời chào và nêu phạm vi hỗ trợ",
   "b) Tiếp nhận yêu cầu",
   "c) Hỏi thêm khi thiếu thông tin",
   "d) Trả lời hoặc xử lí (nhánh không hiểu, chuyển cho con người)",
   "e) Kết thúc, mời phản hồi"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c, 4–d, 5–e."
 },
 "t5": {
  "type": "mcq",
  "label": "Hoạt động 2 – Câu 1",
  "q": "Quan sát: nếu nhiều người cố tình bấm 👍 cho câu trả lời sai thì…",
  "o": [
   "Chatbot vẫn tốt lên",
   "Chatbot học theo và trả lời sai nhiều hơn",
   "Không ảnh hưởng gì"
  ],
  "a": 1,
  "k": "<b>B</b>. Chatbot học theo và trả lời sai nhiều hơn"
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
    "Dữ liệu và phản hồi của người dùng có thể được dùng để tiếp tục huấn luyện AI.",
    0
   ],
   [
    "Người dùng không có ảnh hưởng gì tới công cụ AI.",
    1
   ],
   [
    "Không nên nhập thông tin cá nhân vào chatbot vì nó có thể được lưu và dùng lại.",
    0
   ]
  ],
  "k": "Đúng: Dữ liệu và phản hồi của người dùng có thể được dùng để tiếp tục huấn luyện AI.; Không nên nhập thông tin cá nhân vào chatbot vì nó có thể được lưu và dùng lại.."
 },
 "x1": {
  "label": "Hoạt động 3 – Câu 1",
  "type": "mcq",
  "q": "Lời chào nào phù hợp cho chatbot thư viện học sinh?",
  "o": [
   "\"Nhập họ tên, lớp, số điện thoại để bắt đầu.\"",
   "\"Chào bạn! Mình là trợ lí thư viện (máy). Bạn muốn tìm sách gì?\"",
   "\"Hỏi nhanh lên.\""
  ],
  "a": 1,
  "k": "<b>B</b>. Lịch sự, <b>nói rõ là máy</b>, không đòi dữ liệu cá nhân."
 },
 "x2": {
  "label": "Hoạt động 3 – Câu 2",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Chatbot nên cho người dùng biết mình là máy.",
    0
   ],
   [
    "Khi không hiểu, chatbot nên đoán bừa một câu trả lời.",
    1
   ],
   [
    "Kịch bản cần có nhánh chuyển cho người thật.",
    0
   ]
  ],
  "k": "Đúng: câu 1, 3."
 },
 "t7": {
  "type": "sort",
  "label": "Luyện tập – Câu 1",
  "q": "Câu thoại này thuộc phần nào?",
  "cats": [
   "Chào, nêu phạm vi",
   "Hỏi thêm",
   "Trả lời",
   "Không hiểu / chuyển người"
  ],
  "items": [
   [
    "\"Chào bạn! Mình trả lời câu hỏi về luật giao thông cho học sinh.\"",
    0
   ],
   [
    "\"Bạn đi xe đạp hay đi bộ đến trường?\"",
    1
   ],
   [
    "\"Học sinh dưới 16 tuổi không được lái xe máy.\"",
    2
   ],
   [
    "\"Mình chưa hiểu câu hỏi, bạn nói rõ hơn nhé?\"",
    3
   ],
   [
    "\"Việc này cần thầy cô tổng phụ trách hỗ trợ, mình chuyển cho thầy cô nhé.\"",
    3
   ],
   [
    "\"Đội mũ bảo hiểm cài quai đúng cách khi ngồi xe máy.\"",
    2
   ]
  ],
  "k": "<b>Chào, nêu phạm vi</b>: \"Chào bạn! Mình trả lời câu hỏi về luật giao thông cho học sinh.\". <b>Hỏi thêm</b>: \"Bạn đi xe đạp hay đi bộ đến trường?\". <b>Trả lời</b>: \"Học sinh dưới 16 tuổi không được lái xe máy.\"; \"Đội mũ bảo hiểm cài quai đúng cách khi ngồi xe máy.\". <b>Không hiểu / chuyển người</b>: \"Mình chưa hiểu câu hỏi, bạn nói rõ hơn nhé?\"; \"Việc này cần thầy cô tổng phụ trách hỗ trợ, mình chuyển cho thầy cô nhé.\"."
 },
 "t8": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "Viết lưu đồ kịch bản (5–7 ô) cho chatbot an toàn giao thông, có ít nhất một nhánh \"không hiểu\" và một điểm chuyển cho con người.",
  "k": "Ví dụ: Chào, nêu phạm vi → Hỏi: bạn cần biết gì? → [Hiểu] Trả lời + nguồn (luật GT) → Hỏi: còn câu nào không? → Kết thúc. [Không hiểu] Hỏi lại 1 lần → vẫn không hiểu → Chuyển thầy cô. [Tai nạn, nguy hiểm] → Gọi 115/113, báo người lớn ngay."
 },
 "x3": {
  "label": "Luyện tập – Câu 1",
  "type": "open",
  "q": "Sửa câu thoại \"Không biết.\" của chatbot thành câu tốt hơn.",
  "k": "Ví dụ: \"Xin lỗi, mình chưa hiểu. Bạn hỏi lại theo cách khác hoặc gặp cô thủ thư ở bàn số 1 nhé!\""
 },
 "x4": {
  "label": "Luyện tập – Câu 2",
  "type": "order",
  "q": "Sắp xếp một kịch bản hội thoại cơ bản.",
  "items": {
   "a": "Chào, giới thiệu là chatbot",
   "b": "Hỏi nhu cầu",
   "c": "Trả lời theo nhánh",
   "d": "Không hiểu → hỏi lại / chuyển người thật",
   "e": "Chào kết thúc"
  },
  "start": [
   "b",
   "a",
   "d",
   "c",
   "e"
  ],
  "ans": [
   "a",
   "b",
   "c",
   "d",
   "e"
  ],
  "k": "Chào → Hỏi nhu cầu → Trả lời → Không hiểu/Chuyển → Kết thúc."
 },
 "t9": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Góp ý cho kịch bản của nhóm bạn: một điểm tốt, một tình huống kịch bản chưa xử lí được.",
  "k": "Ví dụ: Tốt – có lời chào nêu rõ phạm vi. Chưa xử lí – người dùng hỏi ngoài phạm vi (bài tập Toán) hoặc gửi số điện thoại cá nhân."
 },
 "t10": {
  "type": "mcq",
  "label": "Vận dụng – Câu 2",
  "q": "Khi người dùng tự gửi số điện thoại cá nhân, chatbot nên…",
  "o": [
   "Lưu lại để liên hệ",
   "Nhắc không chia sẻ thông tin cá nhân và không lưu",
   "Gửi số đó cho người khác"
  ],
  "a": 1,
  "k": "<b>B</b>. Nhắc không chia sẻ thông tin cá nhân và không lưu"
 },
 "t11": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Bây giờ em sẽ sửa kịch bản chatbot thư viện như thế nào?",
  "k": "Thêm lời chào nêu phạm vi; chỉ hỏi thông tin cần (chủ đề, lớp); có nhánh không hiểu và chuyển thủ thư; không đòi dữ liệu cá nhân."
 },
 "x5": {
  "label": "Vận dụng – Câu 1",
  "type": "mcq",
  "q": "Người dùng gõ lời xúc phạm. Chatbot nên…",
  "o": [
   "Đáp trả bằng lời xúc phạm.",
   "Nhắc nhở lịch sự, đề nghị quay lại câu hỏi.",
   "Im lặng mãi."
  ],
  "a": 1,
  "k": "<b>B</b>. Giữ <b>lịch sự</b>, hướng về nội dung."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Cấu trúc kịch bản hội thoại</p><ul><li><b>Chào, nêu phạm vi → tiếp nhận → hỏi thêm</b>.</li><li><b>→ trả lời / báo không hiểu / chuyển người thật → kết thúc</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Người dùng tác động AI</p><ul><li>Phản hồi, dữ liệu người dùng được dùng để <b>huấn luyện tiếp</b> chatbot.</li><li>Phản hồi <b>trung thực</b> → AI tốt lên; dữ liệu xấu → AI xấu đi.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Lời thoại tốt</p><ul><li><b>Ngắn gọn – lịch sự</b>, dễ hiểu với người dùng.</li><li><b>Không hỏi dữ liệu thừa</b>; luôn có <b>lối thoát</b> (gặp người thật, dừng lại).</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Lưu đồ kịch bản</p><ul><li>Dự kiến các nhánh: <b>không hiểu</b>, <b>thiếu thông tin</b>, <b>cần con người</b>.</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Trình bày và góp ý</p><ul><li>Chatbot <b>không thay thế trách nhiệm</b> của con người; thiết kế để <b>bảo vệ dữ liệu</b> người dùng.</li></ul><p class=\"gh\">Ghi nhớ</p><ul><li>Kịch bản tốt = <b>cấu trúc rõ + nhánh dự phòng + điểm kiểm soát của con người</b>.</li></ul>"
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
    return ["AI8B8." + id + " · " + t.label, v];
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
    "title": "Khởi động: Chatbot này có ổn không?",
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
  "title": "Cấu trúc kịch bản hội thoại",
  "acts": [
   {
    "title": "Hoạt động 1: Cấu trúc kịch bản hội thoại",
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
  "title": "Người dùng tác động đến AI",
  "acts": [
   {
    "title": "Hoạt động 2: Người dùng tác động đến AI",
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
  "title": "Lời thoại tốt",
  "acts": [
   {
    "title": "Hoạt động 3: Đọc hiểu: Bốn yêu cầu của lời thoại chatbot",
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
    "title": "Luyện tập: Lưu đồ kịch bản mới",
    "tasks": [
     "t7",
     "t8"
    ]
   },
   {
    "title": "Luyện tập: Sửa lời thoại",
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
    "title": "Vận dụng: Trình bày và góp ý",
    "tasks": [
     "t9",
     "t10"
    ]
   },
   {
    "title": "Vận dụng: Tổng kết",
    "tasks": [
     "t11"
    ]
   },
   {
    "title": "Vận dụng: Thử kịch bản",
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
window.LESSON = {STAGES, id: "ai8-bai8", title: "Bài 8. Thiết kế kịch bản hội thoại có ứng dụng AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
