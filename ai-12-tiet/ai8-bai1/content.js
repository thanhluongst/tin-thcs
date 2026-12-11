/* Giáo dục AI lớp 8 · Bài 1. AI không thay thế con người và rủi ro khi lạm dụng AI tạo sinh. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai8-bai1 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Lời nhắn nào nhiều khả năng do AI viết? (Lời nhắn X / Lời nhắn Y / Không đoán được)",
  "k": "Dự đoán: Y trơn tru nhưng chung chung; X có chi tiết riêng (cô hỏi, mang vở, ăn cháo) chỉ bạn thân mới biết."
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Lúc đầu em nghĩ: AI có thể thay con người làm mọi việc không? Vì sao?",
  "k": "Dự đoán, không chấm đúng sai. Sẽ đối chiếu ở cuối bài."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Quan sát mô phỏng (thử cả 3 lĩnh vực): mức giao việc nào giữ được cả tốc độ lẫn sự thấu hiểu, trách nhiệm?",
  "o": [
   "Giao hết cho AI (100%)",
   "AI hỗ trợ, con người quyết định và trò chuyện (khoảng 30–50%)",
   "Không dùng AI chút nào (0%)"
  ],
  "a": 1,
  "k": "<b>B</b>. AI hỗ trợ, con người quyết định và trò chuyện (khoảng 30–50%)"
 },
 "t4": {
  "type": "match",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Nối mỗi lĩnh vực với việc KHÔNG nên giao hẳn cho AI",
  "items": [
   [
    "1) Giáo dục",
    1
   ],
   [
    "2) Y tế",
    2
   ],
   [
    "3) Nghệ thuật",
    3
   ]
  ],
  "opts": [
   "a) Động viên, hiểu tâm lí học sinh khi nhận xét bài",
   "b) Báo tin bệnh nặng và cùng bệnh nhân quyết định cách chữa",
   "c) Thể hiện cảm xúc, trải nghiệm riêng trong tác phẩm"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c."
 },
 "t5": {
  "type": "open",
  "label": "Hoạt động 1 – Câu 3",
  "q": "Bổ sung một ý cho phiếu của nhóm bạn (lĩnh vực khác):",
  "k": "Ví dụ: Y tế – AI gợi ý chẩn đoán, nhưng bác sĩ trò chuyện, giải thích và chịu trách nhiệm quyết định."
 },
 "t6": {
  "type": "sort",
  "label": "Hoạt động 2 – Câu 1",
  "q": "Đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Kể cả khi AI làm được, việc cần cảm xúc và quan hệ tin cậy giữa người với người không nên giao hẳn cho AI.",
    0
   ],
   [
    "Lí do duy nhất không giao cho AI là vì AI hiện nay còn làm sai nhiều.",
    1
   ],
   [
    "Quyết định quan trọng cần một người chịu trách nhiệm, nên con người phải là người quyết định cuối cùng.",
    0
   ],
   [
    "Tác phẩm nghệ thuật do AI vẽ thay vẫn thể hiện trải nghiệm riêng của người nộp.",
    1
   ]
  ],
  "k": "Đúng: Kể cả khi AI làm được, việc cần cảm xúc và quan hệ tin cậy giữa người với người không nên giao hẳn cho AI.; Quyết định quan trọng cần một người chịu trách nhiệm, nên con người phải là người quyết định cuối cùng.."
 },
 "t7": {
  "type": "sort",
  "label": "Hoạt động 2 – Câu 2",
  "q": "Chọn các tiêu chí \"không nên giao cho AI, dù AI làm được\" Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Cần cảm xúc, quan hệ tin cậy giữa người với người",
    0
   ],
   [
    "Cần phán đoán đạo đức, giá trị",
    0
   ],
   [
    "Cần người chịu trách nhiệm cho quyết định quan trọng",
    0
   ],
   [
    "Cần dấu ấn sáng tạo, trải nghiệm riêng của con người",
    0
   ],
   [
    "Việc lặp lại, tính toán nhiều",
    1
   ]
  ],
  "k": "Nên chọn: Cần cảm xúc, quan hệ tin cậy giữa người với người; Cần phán đoán đạo đức, giá trị; Cần người chịu trách nhiệm cho quyết định quan trọng; Cần dấu ấn sáng tạo, trải nghiệm riêng của con người."
 },
 "t10": {
  "type": "mcq",
  "label": "Hoạt động 3 – Câu 1",
  "q": "Sau 10 tuần, cách nào làm kĩ năng tư duy phản biện, sáng tạo giảm và để lọt nhiều thông tin sai nhất?",
  "o": [
   "Cách của Bình: tự làm trước, đối chiếu sau",
   "Cách của An: chép nguyên đầu ra AI",
   "Hai cách như nhau"
  ],
  "a": 1,
  "k": "<b>B</b>. Cách của An: chép nguyên đầu ra AI"
 },
 "t11": {
  "type": "sort",
  "label": "Hoạt động 3 – Câu 2",
  "q": "Hợp lí hay lạm dụng AI tạo sinh?",
  "cats": [
   "Hợp lí",
   "Lạm dụng"
  ],
  "items": [
   [
    "Nhờ AI viết hộ cả bài văn rồi nộp.",
    1
   ],
   [
    "Tự viết rồi nhờ AI chỉ lỗi chính tả, tự sửa.",
    0
   ],
   [
    "Hỏi AI gợi ý ý tưởng, chọn lọc rồi tự triển khai.",
    0
   ],
   [
    "Lấy số liệu AI đưa ra dùng ngay, không kiểm tra.",
    1
   ],
   [
    "Lần nào gặp bài khó cũng hỏi AI đáp án trước khi nghĩ.",
    1
   ],
   [
    "Đối chiếu câu trả lời của AI với sách giáo khoa.",
    0
   ]
  ],
  "k": "<b>Hợp lí</b>: Tự viết rồi nhờ AI chỉ lỗi chính tả, tự sửa.; Hỏi AI gợi ý ý tưởng, chọn lọc rồi tự triển khai.; Đối chiếu câu trả lời của AI với sách giáo khoa.. <b>Lạm dụng</b>: Nhờ AI viết hộ cả bài văn rồi nộp.; Lấy số liệu AI đưa ra dùng ngay, không kiểm tra.; Lần nào gặp bài khó cũng hỏi AI đáp án trước khi nghĩ.."
 },
 "t8": {
  "type": "open",
  "label": "Luyện tập – Câu 1",
  "q": "Lĩnh vực – việc không nên giao cho AI – vì sao (tiêu chí số …)",
  "k": "Ví dụ đạt: “Trọng tài: camera AI hỗ trợ phát hiện việt vị, nhưng quyết định cuối cùng và chịu trách nhiệm là của trọng tài (tiêu chí 3).”"
 },
 "t9": {
  "type": "mcq",
  "label": "Luyện tập – Câu 2",
  "q": "Lí do nào ĐÚNG theo bốn tiêu chí?",
  "o": [
   "Không giao vì robot chăm ông bà còn vụng",
   "Không giao việc trò chuyện, an ủi ông bà vì ông bà cần tình cảm của người thân",
   "Không giao vì robot đắt"
  ],
  "a": 1,
  "k": "<b>B</b>. Không giao việc trò chuyện, an ủi ông bà vì ông bà cần tình cảm của người thân"
 },
 "t12": {
  "type": "match",
  "label": "Luyện tập – Câu 1",
  "q": "Bước nào chặn rủi ro nào?",
  "items": [
   [
    "1) ① Tự làm trước",
    1
   ],
   [
    "2) ③ Kiểm chứng với nguồn tin cậy",
    2
   ],
   [
    "3) ⑤ Ghi rõ phần tự làm, phần AI hỗ trợ",
    3
   ]
  ],
  "opts": [
   "a) Giữ tư duy, sáng tạo của em",
   "b) Không dùng thông tin sai",
   "c) Trung thực, có trách nhiệm"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c."
 },
 "t13": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "Nhiệm vụ: \"Kể tên 3 loại rác thải nhựa phổ biến.\" Ghi ô ① (em tự làm) và ④ (giữ hay sửa ý AI, vì sao).",
  "k": "Ví dụ: ① chai nhựa, túi ni lông, ống hút. AI (mô phỏng) thêm \"lon nhôm\" → ④ sửa: lon nhôm không phải nhựa (đối chiếu SGK KHTN)."
 },
 "t14": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Vì sao phải kiểm chứng?",
  "k": "Vì AI tạo sinh có thể đưa ra thông tin sai nhưng nghe rất thuyết phục, nên em phải đối chiếu với nguồn tin cậy; em là người chịu trách nhiệm với sản phẩm của mình."
 },
 "t15": {
  "type": "mcq",
  "label": "Vận dụng – Câu 2",
  "q": "Nguồn kiểm chứng phù hợp nhất cho số liệu trong bài?",
  "o": [
   "Hỏi lại chính chatbot đó",
   "Sách giáo khoa, trang của cơ quan nhà nước, hỏi thầy cô",
   "Bình luận trên mạng xã hội"
  ],
  "a": 1,
  "k": "<b>B</b>. Sách giáo khoa, trang của cơ quan nhà nước, hỏi thầy cô"
 },
 "t16": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Bây giờ em nghĩ…",
  "k": "Tự đánh giá: em giữ hay đổi ý, vì sao."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">AI hỗ trợ – con người quyết định</p><ul><li>Trong <b>giáo dục, y tế, nghệ thuật</b>, AI chỉ <b>hỗ trợ</b>.</li><li>Con người giữ phần cần <b>tình cảm, đạo đức, trách nhiệm</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Bốn tiêu chí AI không thay thế được con người</p><ul><li>(1) <b>Cảm xúc, sự tin cậy</b>; (2) <b>đạo đức, giá trị</b>.</li><li>(3) <b>Trách nhiệm</b>; (4) <b>dấu ấn sáng tạo</b> riêng của mỗi người.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Rủi ro khi lạm dụng AI tạo sinh</p><ul><li>Giảm <b>tư duy phản biện</b> và khả năng <b>sáng tạo</b> vì quen để AI nghĩ thay.</li><li>Dễ dùng phải <b>thông tin sai</b> do AI bịa ra.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Lĩnh vực của em</p><ul><li>Lí do con người không bị thay thế là <b>giá trị của con người</b>, không chỉ vì “AI chưa giỏi”.</li></ul><p class=\"gh\">Quy trình 5 bước dùng AI tạo sinh</p><ul><li><b>Tự làm trước → hỏi AI → kiểm chứng → quyết định → ghi rõ phần AI hỗ trợ</b>.</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Vì sao phải kiểm chứng?</p><ul><li>AI có thể <b>sai mà vẫn tự tin</b>; em <b>chịu trách nhiệm</b> với bài của mình.</li></ul><p class=\"gh\">Ghi nhớ</p><ul><li>AI <b>hỗ trợ</b>, <b>không thay thế</b> con người.</li><li>Luôn <b>kiểm chứng</b> đầu ra của AI.</li></ul>"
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
    return ["AI8B1." + id + " · " + t.label, v];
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
    "title": "Khởi động: Lời nhắn nào do AI viết?",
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
  "title": "Ba lĩnh vực: Giáo dục, Y tế, Nghệ thuật",
  "acts": [
   {
    "title": "Hoạt động 1: Ba lĩnh vực: Giáo dục, Y tế, Nghệ thuật",
    "tasks": [
     "t3",
     "t4",
     "t5"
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
  "title": "Bốn tiêu chí \"không nên giao\"",
  "acts": [
   {
    "title": "Hoạt động 2: Bốn tiêu chí \"không nên giao\"",
    "tasks": [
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
  "id": "phan-3",
  "code": "2.3",
  "step": "Bước 2 · Tiết 2",
  "title": "Hai bạn, hai cách làm",
  "acts": [
   {
    "title": "Hoạt động 3: Hai bạn, hai cách làm",
    "tasks": [
     "t10",
     "t11"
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
  "step": "Bước 3 · Tiết 1",
  "title": "Luyện tập",
  "acts": [
   {
    "title": "Luyện tập: Lĩnh vực của em",
    "tasks": [
     "t8",
     "t9"
    ]
   },
   {
    "title": "Luyện tập: Quy trình năm bước",
    "tasks": [
     "t12",
     "t13"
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
    "title": "Vận dụng: Vì sao phải kiểm chứng?",
    "tasks": [
     "t14",
     "t15"
    ]
   },
   {
    "title": "Vận dụng: Tổng kết",
    "tasks": [
     "t16"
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
window.LESSON = {STAGES, id: "ai8-bai1", title: "Bài 1. AI không thay thế con người và rủi ro khi lạm dụng AI tạo sinh", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
