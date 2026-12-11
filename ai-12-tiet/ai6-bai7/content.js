/* Giáo dục AI lớp 6 · Bài 7. Lựa chọn sử dụng AI phù hợp. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai6-bai7 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Việc này…",
  "o": [
   "Nên – cho nhanh",
   "Không nên – em cần tự luyện viết và bài văn phải là cảm xúc của em"
  ],
  "a": 1,
  "k": "<b>B</b>. Không nên – em cần tự luyện viết và bài văn phải là cảm xúc của em"
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Lúc đầu em nghĩ: khi nào thì nên dùng AI?",
  "k": "Dự đoán, không chấm."
 },
 "t3": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Ba câu hỏi trước khi dùng AI Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "AI có giúp em học, làm tốt hơn không?",
    0
   ],
   [
    "Em vẫn tự làm, tự quyết chứ?",
    0
   ],
   [
    "Có an toàn, được phép không?",
    0
   ],
   [
    "AI có miễn phí không?",
    1
   ]
  ],
  "k": "Nên chọn: AI có giúp em học, làm tốt hơn không?; Em vẫn tự làm, tự quyết chứ?; Có an toàn, được phép không?."
 },
 "t4": {
  "type": "sort",
  "label": "Luyện tập – Câu 1",
  "q": "Tình huống này…",
  "cats": [
   "🟢 Nên",
   "🟡 Cân nhắc",
   "🔴 Không nên"
  ],
  "items": [
   [
    "Luyện phát âm tiếng Anh với ứng dụng",
    0
   ],
   [
    "Nhờ AI viết hộ bài văn tả mẹ",
    2
   ],
   [
    "Hỏi bản đồ đường đến nhà sách",
    0
   ],
   [
    "Hỏi AI tìm ý tưởng cho bài thuyết trình",
    1
   ],
   [
    "Gửi ảnh bạn cho ứng dụng chỉnh mặt",
    2
   ],
   [
    "Hỏi AI cách giải rồi tự làm lại bài",
    1
   ]
  ],
  "k": "<b>🟢 Nên</b>: Luyện phát âm tiếng Anh với ứng dụng; Hỏi bản đồ đường đến nhà sách. <b>🟡 Cân nhắc</b>: Hỏi AI tìm ý tưởng cho bài thuyết trình; Hỏi AI cách giải rồi tự làm lại bài. <b>🔴 Không nên</b>: Nhờ AI viết hộ bài văn tả mẹ; Gửi ảnh bạn cho ứng dụng chỉnh mặt."
 },
 "t5": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "Chọn một thẻ \"Không nên\", đề xuất cách làm thay thế.",
  "k": "Ví dụ: Thay vì nhờ AI viết hộ, em tự lập dàn ý, viết rồi nhờ thầy cô hoặc bố mẹ góp ý."
 },
 "x1": {
  "label": "Luyện tập – Câu 1",
  "type": "mcq",
  "q": "Em cần tìm nghĩa một từ tiếng Anh khó trong bài đọc. Cách nào phù hợp?",
  "o": [
   "Nhờ AI dịch cả bài rồi nộp.",
   "Tra từ điển hoặc nhờ người lớn dùng công cụ dịch cho riêng từ đó, rồi tự đọc hiểu.",
   "Bỏ qua bài đọc."
  ],
  "a": 1,
  "k": "<b>B</b>. Dùng công cụ để <b>hỗ trợ</b>, em vẫn <b>tự học</b>."
 },
 "x2": {
  "label": "Luyện tập – Câu 2",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Lớp 6 có thể tự đăng kí tài khoản chatbot giới hạn 13+.",
    1
   ],
   [
    "Bài văn kể về mẹ nên do chính em viết.",
    0
   ],
   [
    "Khi có dùng công cụ hỗ trợ, em nói rõ với thầy cô.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "t6": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Em cam kết…",
  "k": "Ví dụ: Em hỏi 3 câu trước khi dùng AI; tự làm bài trước; nói rõ phần AI giúp; không đưa ảnh, thông tin của bạn vào ứng dụng."
 },
 "t7": {
  "type": "mcq",
  "label": "Vận dụng – Câu 2",
  "q": "Cam kết phù hợp?",
  "o": [
   "Nói rõ phần AI hỗ trợ",
   "Giấu việc dùng AI"
  ],
  "a": 0,
  "k": "<b>A</b>. Nói rõ phần AI hỗ trợ"
 },
 "t8": {
  "type": "open",
  "label": "Vận dụng – Câu 3",
  "q": "Bây giờ em nghĩ: khi nào nên dùng AI?",
  "k": "Khi AI giúp em học tốt hơn, em vẫn tự làm, tự quyết và an toàn."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ba câu hỏi trước khi dùng AI</p><ul><li>(1) AI có giúp em <b>học tốt hơn</b> không? (2) Em có <b>vẫn tự làm, tự quyết</b> không?</li><li>(3) Việc dùng AI có <b>an toàn</b> và <b>được phép</b> không? Ba câu đều “có” mới dùng.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Đèn tín hiệu</p><ul><li><b>Xanh</b>: nên dùng (tra từ, luyện tập, gợi ý ý tưởng). <b>Vàng</b>: cẩn thận, cần kiểm tra, hỏi người lớn.</li><li><b>Đỏ</b>: không dùng (làm bài kiểm tra thay em, nhập dữ liệu cá nhân, việc chưa được phép).</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li>AI <b>hỗ trợ</b>, <b>không làm thay</b> em.</li><li>Khi nộp bài, <b>nói rõ</b> phần nào AI đã giúp.</li></ul>"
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
    return ["AI6B7." + id + " · " + t.label, v];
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
    "title": "Khởi động: Minh nhờ AI viết hộ",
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
  "step": "Bước 2",
  "title": "Ba câu hỏi trước khi dùng AI",
  "acts": [
   {
    "title": "Hoạt động 1: Ba câu hỏi trước khi dùng AI",
    "tasks": [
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
    "title": "Luyện tập: Nên – Cân nhắc – Không nên",
    "tasks": [
     "t4",
     "t5"
    ]
   },
   {
    "title": "Luyện tập: Chọn cách làm phù hợp",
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
    "title": "Vận dụng: Thẻ cam kết",
    "tasks": [
     "t6",
     "t7",
     "t8"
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
window.LESSON = {STAGES, id: "ai6-bai7", title: "Bài 7. Lựa chọn sử dụng AI phù hợp", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
