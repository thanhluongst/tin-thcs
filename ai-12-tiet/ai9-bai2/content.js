/* Giáo dục AI lớp 9 · Bài 2. Học tập, thể hiện bản thân và định hướng nghề nghiệp trong thế giới AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai9-bai2 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "sort",
  "label": "Khởi động – Câu 1",
  "q": "Năng lực con người cần rèn luyện trong thế giới có AI Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Biết học cách học, tự học suốt đời",
    0
   ],
   [
    "Tư duy phản biện: phân tích, đánh giá thông tin do AI đưa ra",
    0
   ],
   [
    "Sáng tạo, giao tiếp, hợp tác",
    0
   ],
   [
    "Chỉ cần biết gõ câu lệnh cho AI",
    1
   ]
  ],
  "k": "Nên chọn: Biết học cách học, tự học suốt đời; Tư duy phản biện: phân tích, đánh giá thông tin do AI đưa ra; Sáng tạo, giao tiếp, hợp tác."
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Lúc đầu em nghĩ: có AI rồi thì có cần học nhiều nữa không?",
  "k": "Dự đoán, không chấm."
 },
 "t3": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Mục tiêu này…",
  "cats": [
   "Mục tiêu tốt",
   "Chưa phù hợp"
  ],
  "items": [
   [
    "Dùng AI tóm tắt tài liệu rồi tự kiểm chứng ý chính",
    0
   ],
   [
    "Luyện nói tiếng Anh với AI 15 phút mỗi ngày",
    0
   ],
   [
    "Nhờ AI làm hết bài tập Toán",
    1
   ],
   [
    "Dùng AI ra đề luyện tư duy logic, tự giải trước",
    0
   ],
   [
    "Dùng AI viết thay bài văn nghị luận",
    1
   ]
  ],
  "k": "<b>Mục tiêu tốt</b>: Dùng AI tóm tắt tài liệu rồi tự kiểm chứng ý chính; Luyện nói tiếng Anh với AI 15 phút mỗi ngày; Dùng AI ra đề luyện tư duy logic, tự giải trước. <b>Chưa phù hợp</b>: Nhờ AI làm hết bài tập Toán; Dùng AI viết thay bài văn nghị luận."
 },
 "t4": {
  "type": "open",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Viết một mục tiêu học tập cá nhân có dùng AI (cụ thể, có thời hạn).",
  "k": "Ví dụ: Trong 4 tuần, mỗi tối em dùng AI ra 5 câu hỏi đọc hiểu tiếng Anh, tự làm rồi đối chiếu, ghi lỗi sai vào sổ."
 },
 "x1": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "mcq",
  "q": "Mục tiêu nào cụ thể, đo được nhất?",
  "o": [
   "Em sẽ giỏi tiếng Anh.",
   "Trong 4 tuần, mỗi ngày luyện 10 câu nghe, đạt 8/10.",
   "Em sẽ dùng AI nhiều hơn."
  ],
  "a": 1,
  "k": "<b>B</b>. Có <b>việc, số lượng, thời hạn</b>."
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
    "Dùng AI giải hộ bài tập rồi chép là một mục tiêu học tập tốt.",
    1
   ],
   [
    "Nên tự làm trước rồi dùng AI để kiểm tra, giải thích chỗ sai.",
    0
   ],
   [
    "Mục tiêu cần có thời hạn.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "t5": {
  "type": "mcq",
  "label": "Hoạt động 3 – Câu 1",
  "q": "Cách dùng nào giúp Khánh thể hiện bản thân?",
  "o": [
   "Để AI sáng tác toàn bộ bài rồi đăng tên mình",
   "Tự viết ý tưởng chính, dùng AI gợi ý phần phụ và ghi rõ",
   "Không bao giờ dùng AI"
  ],
  "a": 1,
  "k": "<b>B</b>. Tự viết ý tưởng chính, dùng AI gợi ý phần phụ và ghi rõ"
 },
 "t6": {
  "type": "open",
  "label": "Hoạt động 3 – Câu 2",
  "q": "Ví dụ em dùng AI để theo đuổi một đam mê của em.",
  "k": "Ví dụ: Em thích vẽ, dùng AI gợi ý bảng màu rồi tự vẽ; ghi rõ phần AI gợi ý."
 },
 "t7": {
  "type": "mcq",
  "label": "Luyện tập – Câu 1",
  "q": "Nhận xét chung đúng nhất",
  "o": [
   "AI sẽ thay hết mọi nghề",
   "Nhiều việc lặp lại do AI làm; con người cần kĩ năng làm việc cùng AI và những việc cần phán đoán, giao tiếp, sáng tạo",
   "Nghề nghiệp không thay đổi gì"
  ],
  "a": 1,
  "k": "<b>B</b>. Nhiều việc lặp lại do AI làm; con người cần kĩ năng làm việc cùng AI và những việc cần phán đoán, giao tiếp, sáng tạo"
 },
 "x3": {
  "label": "Luyện tập – Câu 1",
  "type": "sort",
  "q": "Trong nghề nhà báo, việc nào AI có thể hỗ trợ, việc nào con người vẫn giữ?",
  "cats": [
   "AI hỗ trợ",
   "Con người giữ"
  ],
  "items": [
   [
    "Ghi lại lời phỏng vấn thành chữ",
    0
   ],
   [
    "Xác minh nguồn tin, gặp nhân chứng",
    1
   ],
   [
    "Gợi ý tiêu đề",
    0
   ],
   [
    "Quyết định đăng hay không đăng, chịu trách nhiệm",
    1
   ]
  ],
  "k": "AI làm việc lặp lại; con người <b>xác minh, quyết định, chịu trách nhiệm</b>."
 },
 "x4": {
  "label": "Luyện tập – Câu 2",
  "type": "mcq",
  "q": "Kĩ năng nào ngày càng quan trọng khi có AI?",
  "o": [
   "Chép nhanh.",
   "Tư duy phản biện, sáng tạo, hợp tác.",
   "Học thuộc lòng mọi thứ."
  ],
  "a": 1,
  "k": "<b>B</b>. AI làm thay việc lặp lại; con người cần <b>phản biện, sáng tạo</b>."
 },
 "x5": {
  "label": "Luyện tập – Câu 3",
  "type": "match",
  "q": "Ghép đam mê với cách dùng AI giúp thể hiện bản thân.",
  "items": [
   [
    "1) Vẽ tranh",
    2
   ],
   [
    "2) Viết truyện",
    3
   ],
   [
    "3) Chơi thể thao",
    1
   ]
  ],
  "opts": [
   "a) AI phân tích video động tác để em tự sửa",
   "b) AI gợi ý bảng màu, em tự vẽ",
   "c) AI góp ý lỗi chính tả, em tự sáng tác"
  ],
  "ph": "Chọn…",
  "k": "1–b, 2–c, 3–a. Ý tưởng chính vẫn là <b>của em</b>."
 },
 "t8": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "AI có thể thay đổi nghề đó thế nào? Em cần trang bị 2 kĩ năng gì?",
  "k": "Ví dụ: Nghề kế toán – AI nhập liệu, đối chiếu sổ; người kế toán phân tích, tư vấn. Kĩ năng: dùng phần mềm có AI, kiểm tra số liệu, giao tiếp với khách hàng."
 },
 "t9": {
  "type": "open",
  "label": "Vận dụng – Câu 2",
  "q": "Bây giờ em nghĩ…",
  "k": "Tự đánh giá."
 },
 "x6": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Viết 1 mục tiêu SMART cho học kì này có dùng AI hỗ trợ.",
  "k": "Học sinh ghi mục tiêu có việc, số lượng, thời hạn, cách dùng AI, cách tự kiểm tra."
 },
 "x7": {
  "label": "Vận dụng – Câu 2",
  "type": "mcq",
  "q": "Khi công bố sản phẩm có AI hỗ trợ (bài hát, tranh), em nên…",
  "o": [
   "Ghi rõ phần nào AI hỗ trợ.",
   "Giấu đi để được khen.",
   "Nói toàn bộ là AI làm."
  ],
  "a": 0,
  "k": "<b>A</b>. <b>Trung thực</b> về phần AI hỗ trợ."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Mục tiêu học tập</p><ul><li>AI giúp em <b>luyện tập</b>; em <b>tự làm</b> và <b>kiểm chứng</b>.</li><li>Mục tiêu đặt ra phải <b>cụ thể</b>, <b>có thời hạn</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Mục tiêu học tập tốt</p><ul><li><b>Cụ thể – Đo được – Vừa sức – Liên quan – Có thời hạn</b>.</li><li>AI <b>hỗ trợ</b> (giải thích, ra bài luyện), em <b>tự làm</b> và tự đánh giá.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Thể hiện bản thân</p><ul><li><b>Ý tưởng</b> và <b>dấu ấn riêng</b> trong sản phẩm là của em.</li><li>AI chỉ <b>hỗ trợ</b>; ghi rõ phần AI giúp khi chia sẻ sản phẩm.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Nghề nghiệp trong thế giới AI</p><ul><li>AI làm thay nhiều việc <b>lặp lại</b>; xuất hiện nghề <b>mới</b> cần biết dùng và kiểm soát AI.</li><li>Kĩ năng con người vẫn cần: <b>sáng tạo, giao tiếp, hợp tác, tư duy phản biện</b>.</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Vận dụng: Nghề em quan tâm</p><ul><li>Tìm hiểu AI thay đổi nghề đó thế nào, cần <b>học thêm</b> kĩ năng gì.</li><li>Học để <b>làm chủ AI</b>, không để AI làm thay mình.</li></ul>"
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
    return ["AI9B2." + id + " · " + t.label, v];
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
    "title": "Khởi động: Năng lực cần rèn trong thế giới có AI",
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
  "title": "Mục tiêu học tập của em",
  "acts": [
   {
    "title": "Hoạt động 1: Mục tiêu học tập của em",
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
  "id": "phan-x",
  "code": "2.2",
  "step": "Bước 2 · Tiết 1",
  "title": "Mục tiêu SMART",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Mục tiêu học tập cụ thể",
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
  "title": "AI giúp thể hiện bản thân",
  "acts": [
   {
    "title": "Hoạt động 3: AI giúp thể hiện bản thân",
    "tasks": [
     "t5",
     "t6"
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
    "title": "Luyện tập: Nghề nghiệp thay đổi thế nào?",
    "tasks": [
     "t7"
    ]
   },
   {
    "title": "Luyện tập: Việc của AI, việc của người",
    "tasks": [
     "x3",
     "x4",
     "x5"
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
    "title": "Vận dụng: Nghề em quan tâm",
    "tasks": [
     "t8",
     "t9"
    ]
   },
   {
    "title": "Vận dụng: Kế hoạch bản thân",
    "tasks": [
     "x6",
     "x7"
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
window.LESSON = {STAGES, id: "ai9-bai2", title: "Bài 2. Học tập, thể hiện bản thân và định hướng nghề nghiệp trong thế giới AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
