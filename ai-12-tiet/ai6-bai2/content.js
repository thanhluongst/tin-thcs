/* Giáo dục AI lớp 6 · Bài 2. Học tập, kiểm chứng và ra quyết định với AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai6-bai2 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Trợ lí ảo có thể trả lời sai không?",
  "o": [
   "Không bao giờ",
   "Có thể sai",
   "Chỉ sai khi mất mạng"
  ],
  "a": 1,
  "k": "<b>B</b>. Có thể sai"
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Lúc đầu em nghĩ: có nên chép ngay câu trả lời của AI không?",
  "k": "Dự đoán, không chấm."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Trước khi dùng kết quả AI, em cần…",
  "o": [
   "Chép ngay cho nhanh",
   "Đối chiếu SGK, nguồn tin cậy hoặc hỏi thầy cô",
   "Hỏi lại chính AI đó"
  ],
  "a": 1,
  "k": "<b>B</b>. Đối chiếu SGK, nguồn tin cậy hoặc hỏi thầy cô"
 },
 "t4": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Nguồn nào dùng để kiểm chứng được? Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Sách giáo khoa",
    0
   ],
   [
    "Thầy cô",
    0
   ],
   [
    "Trang web của cơ quan nhà nước, nhà trường",
    0
   ],
   [
    "Bình luận của người lạ trên mạng",
    1
   ]
  ],
  "k": "Nên chọn: Sách giáo khoa; Thầy cô; Trang web của cơ quan nhà nước, nhà trường."
 },
 "x1": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "mcq",
  "q": "AI trả lời \"Thủ đô của Việt Nam là Thành phố Hồ Chí Minh\". Em làm gì?",
  "o": [
   "Chép ngay vào vở.",
   "Đối chiếu SGK Địa lí, thấy sai nên không dùng.",
   "Hỏi lại AI đến khi nó nói giống bạn."
  ],
  "a": 1,
  "k": "<b>B</b>. Đối chiếu với SGK: Thủ đô là Hà Nội → AI trả lời sai."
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
    "Câu trả lời của AI nghe rất chắc chắn thì chắc chắn đúng.",
    1
   ],
   [
    "SGK là một nguồn để kiểm chứng.",
    0
   ],
   [
    "Hỏi thầy cô cũng là cách kiểm chứng.",
    0
   ],
   [
    "Các nguồn không khớp thì cần tìm hiểu thêm.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3, 4. AI nói chắc chắn vẫn có thể sai."
 },
 "t5": {
  "type": "mcq",
  "label": "Hoạt động 3 – Câu 1",
  "q": "Trong y tế, ai quyết định chẩn đoán?",
  "o": [
   "AI",
   "Bác sĩ, có AI hỗ trợ",
   "Bệnh nhân tự đoán"
  ],
  "a": 1,
  "k": "<b>B</b>. Bác sĩ, có AI hỗ trợ"
 },
 "t6": {
  "type": "open",
  "label": "Hoạt động 3 – Câu 2",
  "q": "Nêu một ví dụ khác con người ra quyết định với sự hỗ trợ của AI.",
  "k": "Ví dụ: bản đồ gợi ý đường, bố mẹ chọn đường đi; ứng dụng thời tiết báo mưa, em quyết định mang áo mưa."
 },
 "t7": {
  "type": "sort",
  "label": "Hoạt động 4 – Câu 1",
  "q": "Cách dùng này…",
  "cats": [
   "Giúp em học",
   "Làm thay em"
  ],
  "items": [
   [
    "Luyện phát âm tiếng Anh rồi tự sửa",
    0
   ],
   [
    "Nhờ AI viết hộ bài văn",
    1
   ],
   [
    "Hỏi gợi ý rồi tự giải bài toán",
    0
   ],
   [
    "Chép nguyên đáp án bài tập",
    1
   ],
   [
    "Tra nghĩa từ mới rồi tự đặt câu",
    0
   ],
   [
    "Nhờ AI làm bài thu hoạch",
    1
   ]
  ],
  "k": "<b>Giúp em học</b>: Luyện phát âm tiếng Anh rồi tự sửa; Hỏi gợi ý rồi tự giải bài toán; Tra nghĩa từ mới rồi tự đặt câu. <b>Làm thay em</b>: Nhờ AI viết hộ bài văn; Chép nguyên đáp án bài tập; Nhờ AI làm bài thu hoạch."
 },
 "t8": {
  "type": "sort",
  "label": "Hoạt động 4 – Câu 2",
  "q": "Ba lợi ích của AI khi dùng đúng cách Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Học hỏi",
    0
   ],
   [
    "Rèn luyện kĩ năng",
    0
   ],
   [
    "Mở rộng hiểu biết",
    0
   ],
   [
    "Làm bài thay em",
    1
   ]
  ],
  "k": "Nên chọn: Học hỏi; Rèn luyện kĩ năng; Mở rộng hiểu biết."
 },
 "t9": {
  "type": "open",
  "label": "Luyện tập – Câu 1",
  "q": "Ra quyết định theo 3 bước: nêu lại gợi ý – cân nhắc – lựa chọn kèm lí do.",
  "k": "Gợi ý: 70% có mưa. Cân nhắc: xem trời, hỏi thầy cô, mưa thì đường trơn. Lựa chọn: vẫn đi nhưng mang áo mưa / dời sang sáng mai, vì …"
 },
 "t10": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "Bây giờ em nghĩ…",
  "k": "Tự đánh giá: kết quả AI phải kiểm chứng; AI gợi ý, em quyết định."
 },
 "x3": {
  "label": "Luyện tập – Câu 1",
  "type": "mcq",
  "q": "Cách nào là dùng AI để <b>học</b>?",
  "o": [
   "Nhờ AI làm hết bài tập rồi chép.",
   "Nhờ AI giải thích lại một khái niệm em chưa hiểu, rồi tự làm bài.",
   "Nhờ AI viết bài văn để nộp."
  ],
  "a": 1,
  "k": "<b>B</b>. AI giải thích, em <b>tự làm</b> → em tiến bộ."
 },
 "x4": {
  "label": "Luyện tập – Câu 2",
  "type": "order",
  "q": "Sắp xếp 3 bước ra quyết định khi có gợi ý của AI.",
  "items": {
   "a": "Nêu lại gợi ý của AI",
   "b": "Cân nhắc: đúng không, có hợp với mình không?",
   "c": "Lựa chọn và nêu lí do"
  },
  "start": [
   "c",
   "a",
   "b"
  ],
  "ans": [
   "a",
   "b",
   "c"
  ],
  "k": "<b>Nêu lại → Cân nhắc → Lựa chọn</b>."
 },
 "x5": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Nhóm em viết 3 câu hỏi tự kiểm tra trước khi dùng một câu trả lời của AI.",
  "k": "Ví dụ: Câu này có trong SGK không? Thầy cô nói giống vậy không? Mình có hiểu để tự giải thích lại không?"
 },
 "x6": {
  "label": "Vận dụng – Câu 2",
  "type": "open",
  "q": "Kể một lần em (hoặc người thân) suýt tin một thông tin sai. Em đã/sẽ kiểm chứng thế nào?",
  "k": "Học sinh kể; nêu được ít nhất một nguồn kiểm chứng."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Kiểm tra lại kết quả AI</p><ul><li>AI trả lời rất tự tin nhưng <b>vẫn có thể sai</b>.</li><li>Khi cần chắc chắn, em kiểm tra theo thứ tự: <b>SGK → nguồn tin cậy → hỏi thầy cô</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Kiểm chứng</p><ul><li><b>Kiểm chứng</b> là đối chiếu câu trả lời của AI với <b>SGK, thầy cô, trang web tin cậy</b>.</li><li>Nếu thông tin <b>không khớp</b> thì <b>không dùng</b>, hỏi lại người hiểu biết.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Con người ra quyết định</p><ul><li>Quy trình: <b>AI gợi ý → con người cân nhắc → con người quyết định</b>.</li><li>Em là người chọn và <b>chịu trách nhiệm</b> với việc mình làm, không đổ cho AI.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Lợi ích khi dùng đúng cách</p><ul><li>Dùng AI đúng cách giúp em <b>học hỏi</b> thêm, <b>rèn kĩ năng</b> và <b>mở rộng hiểu biết</b>.</li><li>AI giúp em hiểu bài, <b>không làm bài thay</b> em.</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li>Kiểm chứng trước khi dùng; AI gợi ý – <b>em quyết định</b>.</li></ul>"
 },
 "g6": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Vận dụng</p><ul><li>Khi hỏi AI ở nhà: <b>hỏi – kiểm chứng – rồi mới dùng</b>.</li></ul><p class=\"gh\">Ghi nhớ</p><ul><li>Luôn <b>kiểm chứng</b> trước khi dùng kết quả của AI.</li><li>AI chỉ gợi ý – <b>em quyết định</b>.</li></ul>"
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
    return ["AI6B2." + id + " · " + t.label, v];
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
    "title": "Khởi động: Trợ lí ảo luôn đúng?",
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
  "title": "Kiểm tra lại kết quả AI",
  "acts": [
   {
    "title": "Hoạt động 1: Kiểm tra lại kết quả AI",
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
  "title": "Kiểm chứng bằng nhiều nguồn",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Ba nguồn kiểm chứng",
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
  "step": "Bước 2 · Tiết 1",
  "title": "Ai ra quyết định?",
  "acts": [
   {
    "title": "Hoạt động 3: Ai ra quyết định?",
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
  "id": "phan-3",
  "code": "2.4",
  "step": "Bước 2 · Tiết 2",
  "title": "AI giúp em học tốt hơn",
  "acts": [
   {
    "title": "Hoạt động 4: AI giúp em học tốt hơn",
    "tasks": [
     "t7",
     "t8"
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
  "id": "luyen-tap",
  "code": "3",
  "step": "Bước 3 · Tiết 2",
  "title": "Luyện tập",
  "acts": [
   {
    "title": "Luyện tập: Ba bước ra quyết định",
    "tasks": [
     "t9",
     "t10"
    ]
   },
   {
    "title": "Luyện tập: Học cùng AI hay để AI làm thay?",
    "tasks": [
     "x3",
     "x4"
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
    "title": "Vận dụng: Làm thẻ \"Kiểm chứng trước khi dùng\"",
    "tasks": [
     "x5",
     "x6"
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
window.LESSON = {STAGES, id: "ai6-bai2", title: "Bài 2. Học tập, kiểm chứng và ra quyết định với AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
