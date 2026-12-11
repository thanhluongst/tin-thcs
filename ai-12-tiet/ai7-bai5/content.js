/* Giáo dục AI lớp 7 · Bài 5. Sử dụng AI có trách nhiệm và khai báo trung thực. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai7-bai5 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Vy nên trả lời thế nào?",
  "o": [
   "\"Không ạ\" cho khỏi bị trừ điểm",
   "Nói thật: dùng AI gợi ý dàn ý, phần còn lại tự viết",
   "Im lặng"
  ],
  "a": 1,
  "k": "<b>B</b>. Nói thật: dùng AI gợi ý dàn ý, phần còn lại tự viết"
 },
 "t2": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Khai báo trung thực gồm Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Công cụ AI đã dùng",
    0
   ],
   [
    "Dùng để làm gì (mục đích)",
    0
   ],
   [
    "Phần được AI hỗ trợ",
    0
   ],
   [
    "Đã kiểm chứng bằng cách nào",
    0
   ],
   [
    "Phần em tự làm",
    0
   ],
   [
    "Tên người bán điện thoại",
    1
   ]
  ],
  "k": "Nên chọn: Công cụ AI đã dùng; Dùng để làm gì (mục đích); Phần được AI hỗ trợ; Đã kiểm chứng bằng cách nào; Phần em tự làm."
 },
 "x1": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "mcq",
  "q": "Khai báo nào đầy đủ nhất?",
  "o": [
   "\"Em có dùng AI.\"",
   "\"Em dùng chatbot gợi ý dàn ý phần mở bài, em đã sửa lại theo ý mình, phần thân bài và kết bài em tự viết.\"",
   "\"Em không dùng gì.\""
  ],
  "a": 1,
  "k": "<b>B</b>. Đủ: công cụ, việc gì, phần nào, đã sửa, phần tự làm."
 },
 "x2": {
  "label": "Hoạt động 2 – Câu 2",
  "type": "order",
  "q": "Sắp xếp các ý trong một khai báo.",
  "items": {
   "a": "Tên công cụ",
   "b": "Dùng để làm gì",
   "c": "Ở phần nào của sản phẩm",
   "d": "Em đã kiểm tra, sửa ra sao"
  },
  "start": [
   "c",
   "a",
   "d",
   "b"
  ],
  "ans": [
   "a",
   "b",
   "c",
   "d"
  ],
  "k": "Công cụ → Việc → Phần → Kiểm tra."
 },
 "t3": {
  "type": "sort",
  "label": "Luyện tập – Câu 1",
  "q": "Tình huống này…",
  "cats": [
   "Dùng có trách nhiệm",
   "Không phù hợp"
  ],
  "items": [
   [
    "Được phép dùng AI gợi ý ý tưởng, Vy dùng và khai báo đủ",
    0
   ],
   [
    "Bài kiểm tra không cho dùng AI, Nam vẫn dùng rồi khai báo",
    1
   ],
   [
    "Nhờ AI viết toàn bộ bài, ghi \"em tự làm\"",
    1
   ],
   [
    "Dùng AI kiểm tra chính tả, tự sửa, ghi rõ",
    0
   ],
   [
    "Nhập ảnh, họ tên bạn vào AI để làm bài",
    1
   ],
   [
    "Kiểm chứng số liệu AI đưa bằng SGK trước khi dùng",
    0
   ]
  ],
  "k": "<b>Dùng có trách nhiệm</b>: Được phép dùng AI gợi ý ý tưởng, Vy dùng và khai báo đủ; Dùng AI kiểm tra chính tả, tự sửa, ghi rõ; Kiểm chứng số liệu AI đưa bằng SGK trước khi dùng. <b>Không phù hợp</b>: Bài kiểm tra không cho dùng AI, Nam vẫn dùng rồi khai báo; Nhờ AI viết toàn bộ bài, ghi \"em tự làm\"; Nhập ảnh, họ tên bạn vào AI để làm bài."
 },
 "t4": {
  "type": "mcq",
  "label": "Luyện tập – Câu 2",
  "q": "Nhiệm vụ không cho phép dùng AI, em đã dùng và khai báo. Như vậy…",
  "o": [
   "Hợp lệ vì đã khai báo",
   "Vẫn không hợp lệ – khai báo không làm việc đó thành được phép"
  ],
  "a": 1,
  "k": "<b>B</b>. Vẫn không hợp lệ – khai báo không làm việc đó thành được phép"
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
    "Dùng AI viết cả bài rồi ghi tên mình là trung thực.",
    1
   ],
   [
    "Khai báo giúp thầy cô đánh giá đúng phần em tự làm.",
    0
   ],
   [
    "Nhiệm vụ cấm dùng AI thì khai báo vẫn không làm việc dùng AI thành hợp lệ.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "x4": {
  "label": "Luyện tập – Câu 2",
  "type": "mcq",
  "q": "Bạn nhờ em gửi bài AI viết để chép. Em làm gì?",
  "o": [
   "Gửi ngay.",
   "Từ chối, gợi ý bạn tự làm và hỏi thầy cô khi khó.",
   "Gửi nhưng dặn bạn sửa vài chữ."
  ],
  "a": 1,
  "k": "<b>B</b>. Không tiếp tay cho <b>gian lận</b>."
 },
 "t5": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Cam kết của em",
  "k": "Ví dụ: Em chỉ dùng AI khi được phép, không nhập thông tin cá nhân, tự làm phần cần rèn luyện, kiểm chứng kết quả và khai báo đủ 5 ý."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Khai báo 5 ý</p><ul><li>Khi dùng AI, ghi rõ: <b>Công cụ → Mục đích → Phần được hỗ trợ → Cách kiểm chứng → Phần tự làm</b>.</li><li>Khai báo giúp thầy cô biết <b>đâu là phần của em</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Mẫu khai báo</p><ul><li><b>Công cụ</b> gì – dùng cho <b>việc</b> gì – AI giúp <b>phần</b> nào – em <b>đã sửa</b> gì – em <b>tự làm</b> phần nào.</li><li>Khai báo <b>trung thực</b>, không giấu việc dùng AI.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Dùng AI có trách nhiệm</p><ul><li>Chỉ dùng khi <b>được phép</b>; <b>giữ bí mật</b> thông tin cá nhân.</li><li>Luôn <b>kiểm chứng</b> kết quả; <b>tự làm</b> phần cần rèn luyện.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li><b>AI gợi ý – em kiểm chứng – em khai báo – em chịu trách nhiệm</b>.</li></ul>"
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
    return ["AI7B5." + id + " · " + t.label, v];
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
    "title": "Khởi động: Có nên nói ra?",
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
  "title": "Khai báo đủ 5 ý",
  "acts": [
   {
    "title": "Hoạt động 1: Khai báo đủ 5 ý",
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
  "id": "phan-x",
  "code": "2.2",
  "step": "Bước 2",
  "title": "Năm ý của một khai báo",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Mẫu khai báo",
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
  "id": "luyen-tap",
  "code": "3",
  "step": "Bước 3",
  "title": "Luyện tập",
  "acts": [
   {
    "title": "Luyện tập: Hợp lí hay gian lận?",
    "tasks": [
     "t3",
     "t4"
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
    "title": "Vận dụng: Cam kết của em",
    "tasks": [
     "t5"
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
window.LESSON = {STAGES, id: "ai7-bai5", title: "Bài 5. Sử dụng AI có trách nhiệm và khai báo trung thực", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
