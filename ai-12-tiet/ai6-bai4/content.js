/* Giáo dục AI lớp 6 · Bài 4. Mặt tốt, mặt hạn chế và giới hạn của AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai6-bai4 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Vì sao ứng dụng \"đoán\" trúng sở thích của Bình?",
  "o": [
   "Phép màu",
   "Nhờ dữ liệu về những video Bình đã xem",
   "Ngẫu nhiên hoàn toàn"
  ],
  "a": 1,
  "k": "<b>B</b>. Nhờ dữ liệu về những video Bình đã xem"
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Lúc đầu em nghĩ: tính năng gợi ý video tốt hay không tốt?",
  "k": "Dự đoán, không chấm."
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Xem càng nhiều một loại thì…",
  "o": [
   "Gợi ý càng đa dạng",
   "Gợi ý bị thu hẹp và dễ xem lâu hơn",
   "Không đổi gì"
  ],
  "a": 1,
  "k": "<b>B</b>. Gợi ý bị thu hẹp và dễ xem lâu hơn"
 },
 "t4": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Mặt tốt hay hạn chế?",
  "cats": [
   "Mặt tốt",
   "Hạn chế"
  ],
  "items": [
   [
    "Gợi ý đúng sở thích",
    0
   ],
   [
    "Tiết kiệm thời gian tìm kiếm",
    0
   ],
   [
    "Chỉ thấy một loại nội dung",
    1
   ],
   [
    "Dễ xem quá giờ, ảnh hưởng giấc ngủ",
    1
   ]
  ],
  "k": "<b>Mặt tốt</b>: Gợi ý đúng sở thích; Tiết kiệm thời gian tìm kiếm. <b>Hạn chế</b>: Chỉ thấy một loại nội dung; Dễ xem quá giờ, ảnh hưởng giấc ngủ."
 },
 "t5": {
  "type": "sort",
  "label": "Hoạt động 2 – Câu 1",
  "q": "Tác động này…",
  "cats": [
   "Tích cực",
   "Tiêu cực"
  ],
  "items": [
   [
    "Bản đồ gợi ý đường tránh tắc giúp bố đi làm đúng giờ",
    0
   ],
   [
    "Em chơi trò chơi được gợi ý đến khuya",
    1
   ],
   [
    "Ứng dụng dịch giúp bà đọc hướng dẫn thuốc nhập khẩu",
    0
   ],
   [
    "Quảng cáo nhắm theo sở thích làm em đòi mua đồ",
    1
   ],
   [
    "Trợ lí ảo nhắc lịch uống thuốc cho ông",
    0
   ],
   [
    "Tin giả do AI tạo khiến cả nhà hoang mang",
    1
   ]
  ],
  "k": "<b>Tích cực</b>: Bản đồ gợi ý đường tránh tắc giúp bố đi làm đúng giờ; Ứng dụng dịch giúp bà đọc hướng dẫn thuốc nhập khẩu; Trợ lí ảo nhắc lịch uống thuốc cho ông. <b>Tiêu cực</b>: Em chơi trò chơi được gợi ý đến khuya; Quảng cáo nhắm theo sở thích làm em đòi mua đồ; Tin giả do AI tạo khiến cả nhà hoang mang."
 },
 "x1": {
  "label": "Hoạt động 3 – Câu 1",
  "type": "sort",
  "q": "Việc nào AI làm tốt, việc nào con người làm tốt hơn?",
  "cats": [
   "AI làm tốt",
   "Con người làm tốt hơn"
  ],
  "items": [
   [
    "Sắp xếp 10 000 tấm ảnh theo ngày",
    0
   ],
   [
    "An ủi bạn đang buồn",
    1
   ],
   [
    "Dịch nhanh một câu đơn giản",
    0
   ],
   [
    "Quyết định phạt hay tha cho một bạn đến trễ vì giúp người bị ngã",
    1
   ],
   [
    "Tìm từ sai chính tả trong bài",
    0
   ]
  ],
  "k": "AI: việc lặp lại, nhiều dữ liệu. Con người: cảm xúc, hoàn cảnh, quyết định công bằng."
 },
 "x2": {
  "label": "Hoạt động 3 – Câu 2",
  "type": "mcq",
  "q": "Vì sao AI gợi ý video có thể làm em xem quá lâu?",
  "o": [
   "AI muốn em học giỏi.",
   "AI được thiết kế để giữ em xem tiếp, không biết em đang mệt hay có bài tập.",
   "AI không bao giờ gợi ý video."
  ],
  "a": 1,
  "k": "<b>B</b>. AI <b>không hiểu hoàn cảnh</b> của em → em tự <b>đặt giới hạn</b>."
 },
 "x3": {
  "label": "Hoạt động 3 – Câu 3",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "AI có cảm xúc giống con người.",
    1
   ],
   [
    "AI có thể sai khi gặp tình huống lạ.",
    0
   ],
   [
    "AI làm việc lặp lại rất nhanh.",
    0
   ],
   [
    "AI biết cả những điều không có trong dữ liệu.",
    1
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "t6": {
  "type": "sort",
  "label": "Hoạt động 4 – Câu 1",
  "q": "Giới hạn của AI so với con người Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Không có trải nghiệm cảm xúc thật",
    0
   ],
   [
    "Chỉ tạo ra từ dữ liệu đã có",
    0
   ],
   [
    "Không nắm hết hoàn cảnh cụ thể",
    0
   ],
   [
    "Tính toán chậm hơn người",
    1
   ]
  ],
  "k": "Nên chọn: Không có trải nghiệm cảm xúc thật; Chỉ tạo ra từ dữ liệu đã có; Không nắm hết hoàn cảnh cụ thể."
 },
 "t7": {
  "type": "open",
  "label": "Luyện tập – Câu 1",
  "q": "Ghi 1 mặt tốt – 1 hạn chế – 1 cách dùng hợp lí",
  "k": "Ví dụ: Gợi ý video – tốt: tìm nhanh video học vẽ; hạn chế: dễ xem quá giờ; cách dùng: đặt hẹn giờ 30 phút, tự tìm chủ đề cần học."
 },
 "t8": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "Bây giờ em nghĩ…",
  "k": "Tự đánh giá: tính năng AI nào cũng có hai mặt, cần dùng có mục đích và giới hạn."
 },
 "x4": {
  "label": "Luyện tập – Câu 1",
  "type": "mcq",
  "q": "Em đã xem video 1 tiếng, ứng dụng vẫn gợi ý tiếp. Em nên…",
  "o": [
   "Xem tiếp đến khi hết gợi ý.",
   "Dừng lại, làm việc khác; đặt hẹn giờ cho lần sau.",
   "Xoá ứng dụng của bố mẹ."
  ],
  "a": 1,
  "k": "<b>B</b>. Con người <b>tự quyết định</b>, không để gợi ý điều khiển mình."
 },
 "x5": {
  "label": "Luyện tập – Câu 2",
  "type": "open",
  "q": "Nêu 1 mặt tốt và 1 hạn chế của ứng dụng bản đồ chỉ đường.",
  "k": "Tốt: tìm đường nhanh, báo kẹt xe. Hạn chế: có thể chỉ vào đường cấm, ngập; người dùng phụ thuộc, không nhớ đường."
 },
 "x6": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Cùng người thân thống nhất 2 quy tắc dùng ứng dụng có AI trong nhà (thời gian, nội dung…).",
  "k": "Ví dụ: Mỗi ngày xem video không quá 30 phút; tắt tự động phát; xem cùng người lớn."
 },
 "x7": {
  "label": "Vận dụng – Câu 2",
  "type": "mcq",
  "q": "Câu nào thể hiện cách nhìn đúng về AI?",
  "o": [
   "AI hoàn toàn tốt.",
   "AI hoàn toàn xấu.",
   "AI có mặt tốt, mặt hạn chế; con người dùng sao cho hợp lí."
  ],
  "a": 2,
  "k": "<b>C</b>. AI có <b>hai mặt</b>."
 },
 "x8": {
  "label": "Vận dụng – Câu 3",
  "type": "open",
  "q": "Bây giờ, em nghĩ tính năng gợi ý video tốt hay không tốt? Vì sao?",
  "k": "Có cả hai mặt; tốt hay không tuỳ cách người dùng sử dụng."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Hai mặt của gợi ý video</p><ul><li>Mặt tốt: AI gợi ý video <b>hợp sở thích</b>, giúp em tìm nội dung nhanh.</li><li>Mặt hạn chế: dễ <b>xem quá lâu</b>, chỉ thấy <b>một kiểu nội dung</b>, ảnh hưởng học tập và sức khoẻ.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Tác động hai chiều</p><ul><li>AI vừa có <b>lợi ích</b> vừa có <b>tác hại</b>, tuỳ cách con người sử dụng.</li><li>Dùng AI <b>có mục đích</b>, đặt <b>giới hạn thời gian</b> và <b>kiểm tra lại</b> kết quả.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Giới hạn của AI</p><ul><li>AI <b>nhanh</b>, xử lí được <b>nhiều dữ liệu</b>.</li><li>Nhưng AI <b>không có cảm xúc</b>, <b>không hiểu hoàn cảnh</b> như người và <b>có thể sai</b>.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Giới hạn của AI</p><ul><li>AI chỉ tạo ra nội dung <b>từ dữ liệu đã học</b>, không có cảm xúc thật.</li><li>AI <b>không nắm hết hoàn cảnh</b> nên việc quan trọng cần người quyết định.</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li>Dùng AI có mục đích và giới hạn.</li></ul>"
 },
 "g6": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Vận dụng</p><ul><li>AI có <b>hai mặt</b> → em dùng <b>có giới hạn</b>, con người <b>quyết định</b>.</li></ul><p class=\"gh\">Ghi nhớ</p><ul><li>Dùng AI <b>có mục đích</b> và <b>có giới hạn</b>.</li></ul>"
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
    return ["AI6B4." + id + " · " + t.label, v];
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
    "title": "Khởi động: Ứng dụng đoán gì?",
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
  "title": "Hai mặt của tính năng gợi ý video",
  "acts": [
   {
    "title": "Hoạt động 1: Hai mặt của tính năng gợi ý video",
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
  "title": "AI tác động tới em và gia đình",
  "acts": [
   {
    "title": "Hoạt động 2: AI tác động tới em và gia đình",
    "tasks": [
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
  "id": "phan-x",
  "code": "2.3",
  "step": "Bước 2 · Tiết 2",
  "title": "AI có giới hạn",
  "acts": [
   {
    "title": "Hoạt động 3: Đọc hiểu: AI không hiểu như con người",
    "tasks": [
     "x1",
     "x2",
     "x3"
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
  "title": "AI hay con người phù hợp hơn?",
  "acts": [
   {
    "title": "Hoạt động 4: AI hay con người phù hợp hơn?",
    "tasks": [
     "t6"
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
    "title": "Luyện tập: AI trong nhà em",
    "tasks": [
     "t7",
     "t8"
    ]
   },
   {
    "title": "Luyện tập: Dùng AI hợp lí",
    "tasks": [
     "x4",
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
 },
 {
  "id": "van-dung",
  "code": "4",
  "step": "Bước 4 · Tiết 2",
  "title": "Vận dụng",
  "acts": [
   {
    "title": "Vận dụng: Thoả thuận gia đình",
    "tasks": [
     "x6",
     "x7",
     "x8"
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
window.LESSON = {STAGES, id: "ai6-bai4", title: "Bài 4. Mặt tốt, mặt hạn chế và giới hạn của AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
