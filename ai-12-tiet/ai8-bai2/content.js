/* Giáo dục AI lớp 8 · Bài 2. Nhận diện nguy cơ AI theo dõi và thao túng người dùng. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai8-bai2 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Em đoán chị K đang thế nào?",
  "k": "Ý đoán chấp nhận được: chị K sắp thi vào lớp 10, đang áp lực, thường thức khuya. Chỉ từ vài dấu vết đã đoán được khá nhiều!"
 },
 "t2": {
  "type": "mcq",
  "label": "Khởi động – Câu 2",
  "q": "Nếu em đoán được từ 4 dấu vết, hệ thống AI có hàng nghìn dấu vết thì sao?",
  "o": [
   "Không đoán được gì",
   "Đoán được nhiều hơn và có thể dùng để tác động tới chị K",
   "Chỉ đoán được tên chị K"
  ],
  "a": 1,
  "k": "<b>B</b>. Đoán được nhiều hơn và có thể dùng để tác động tới chị K"
 },
 "t3": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Quan sát: người chỉ bấm theo gợi ý thì sau nhiều lượt…",
  "o": [
   "Được xem nhiều chủ đề hơn",
   "Số chủ đề giảm dần, bị đề xuất một chiều và dễ xem lâu hơn dự định",
   "Không thay đổi gì"
  ],
  "a": 1,
  "k": "<b>B</b>. Số chủ đề giảm dần, bị đề xuất một chiều và dễ xem lâu hơn dự định"
 },
 "t4": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Thông báo “Còn 3 video hay nữa!” đúng lúc em định tắt máy là dấu hiệu của…",
  "o": [
   "Thu thập dữ liệu minh bạch",
   "Bị thao túng hành động",
   "Bị mất mật khẩu"
  ],
  "a": 1,
  "k": "<b>B</b>. Bị thao túng hành động"
 },
 "t5": {
  "type": "match",
  "label": "Hoạt động 2 – Câu 1",
  "q": "Xếp chuỗi dữ liệu vị trí của Khang",
  "items": [
   [
    "1) Thu thập",
    1
   ],
   [
    "2) Phân tích",
    2
   ],
   [
    "3) Sử dụng",
    3
   ],
   [
    "4) Tác động",
    4
   ]
  ],
  "opts": [
   "a) Ứng dụng ghi vị trí mỗi ngày",
   "b) AI đoán nhà, trường, giờ Khang ra khỏi nhà",
   "c) Gửi quảng cáo quán ăn gần trường lúc tan học",
   "d) Khang tiêu tiền theo gợi ý, lộ nơi ở nếu dữ liệu bị bán"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c, 4–d."
 },
 "t6": {
  "type": "mcq",
  "label": "Hoạt động 2 – Câu 2",
  "q": "Quan sát mô phỏng: điều gì làm hệ thống \"biết\" về Khang nhiều nhất?",
  "o": [
   "Cấp nhiều quyền và dùng nhiều ngày",
   "Màu điện thoại",
   "Tên ứng dụng"
  ],
  "a": 0,
  "k": "<b>A</b>. Cấp nhiều quyền và dùng nhiều ngày"
 },
 "t7": {
  "type": "match",
  "label": "Luyện tập – Câu 1",
  "q": "Tình huống nào là hiện tượng nào?",
  "items": [
   [
    "1) Ứng dụng đèn pin đòi quyền vị trí, danh bạ và không nói để làm gì.",
    1
   ],
   [
    "2) Mạng xã hội chỉ hiện bài cùng một quan điểm với em đã thích.",
    2
   ],
   [
    "3) Trò chơi báo “Chỉ còn 5 phút ưu đãi!” mỗi tối khi em định đi ngủ.",
    3
   ],
   [
    "4) Em muốn xoá ảnh đã gửi lên ứng dụng chỉnh mặt nhưng không có cách nào xoá.",
    4
   ]
  ],
  "opts": [
   "a) 1. Bị theo dõi mà không biết",
   "b) 2. Đề xuất một chiều",
   "c) 3. Thao túng hành động",
   "d) 4. Mất quyền kiểm soát dữ liệu"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c, 4–d."
 },
 "t8": {
  "type": "sort",
  "label": "Luyện tập – Câu 2",
  "q": "Thu thập minh bạch hay hiện tượng kiểm soát? (Đúng = minh bạch, chấp nhận được)",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Ứng dụng bản đồ xin quyền vị trí, nói rõ để chỉ đường, cho tắt bất cứ lúc nào.",
    0
   ],
   [
    "Ứng dụng học tiếng Anh âm thầm bật micro khi không dùng.",
    1
   ],
   [
    "Ứng dụng cho xem và tải về dữ liệu đã lưu về em.",
    0
   ]
  ],
  "k": "Đúng: Ứng dụng bản đồ xin quyền vị trí, nói rõ để chỉ đường, cho tắt bất cứ lúc nào.; Ứng dụng cho xem và tải về dữ liệu đã lưu về em.."
 },
 "t9": {
  "type": "sort",
  "label": "Vận dụng – Câu 1",
  "q": "Tình huống của Linh có những hiện tượng nào? Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "1. Bị theo dõi mà không biết",
    0
   ],
   [
    "2. Đề xuất một chiều",
    0
   ],
   [
    "3. Thao túng hành động",
    0
   ],
   [
    "4. Mất quyền kiểm soát dữ liệu",
    0
   ]
  ],
  "k": "Nên chọn: 1. Bị theo dõi mà không biết; 2. Đề xuất một chiều; 3. Thao túng hành động; 4. Mất quyền kiểm soát dữ liệu."
 },
 "t10": {
  "type": "open",
  "label": "Vận dụng – Câu 2",
  "q": "Em chọn một hành động giữ quyền tự chủ và viết một câu sẽ nói với Linh.",
  "k": "Ví dụ: Tắt quyền vị trí và thông báo của ứng dụng; nói với Linh: “Thông báo 22 giờ là để giữ chân cậu, cứ học theo kế hoạch của mình thôi.” Báo bố mẹ, thầy cô khi không xoá được tài khoản."
 },
 "t11": {
  "type": "mcq",
  "label": "Vận dụng – Câu 3",
  "q": "Việc em cam kết làm khi thấy dấu hiệu bị theo dõi, thao túng?",
  "o": [
   "Bỏ qua cho nhanh",
   "Kiểm tra, tắt quyền không cần thiết, hỏi người lớn tin cậy",
   "Đăng dữ liệu của bạn để thử"
  ],
  "a": 1,
  "k": "<b>B</b>. Kiểm tra, tắt quyền không cần thiết, hỏi người lớn tin cậy"
 },
 "t12": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Bây giờ em nghĩ: ứng dụng có thể dùng 4 dấu vết của chị K để làm gì?",
  "k": "Ví dụ: gửi quảng cáo khoá luyện thi lúc 1 giờ sáng, gợi ý thêm nhạc buồn để giữ chân – đó là thao túng."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Đề xuất một chiều, thao túng</p><ul><li>AI chọn <b>nội dung</b> và <b>thời điểm</b> gửi để <b>giữ chân</b> người dùng lâu nhất.</li><li>Xem mãi một kiểu nội dung → suy nghĩ <b>một chiều</b>, dễ bị <b>thao túng</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Chuỗi dữ liệu</p><ul><li><b>Thu thập → Phân tích → Sử dụng → Tác động</b> trở lại người dùng.</li><li>Mỗi lượt xem, bấm thích, tìm kiếm đều là <b>dữ liệu</b> về em.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Bốn hiện tượng AI kiểm soát người dùng</p><ul><li><b>Theo dõi</b> hành vi (vị trí, lịch sử xem) và <b>đề xuất một chiều</b>.</li><li><b>Gây nghiện</b> (cuộn mãi, thông báo liên tục) và <b>thao túng</b> lựa chọn, cảm xúc.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Giữ quyền tự chủ</p><ul><li><b>Tắt quyền không cần</b> (vị trí, micro), <b>chủ động chọn</b> nội dung, <b>đặt giờ dùng</b>.</li><li>Thấy bất thường → <b>hỏi người lớn</b>.</li></ul><p class=\"gh\">Ghi nhớ</p><ul><li>Nhận ra dấu hiệu bị theo dõi, thao túng để <b>tự bảo vệ</b> mình.</li></ul>"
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
    return ["AI8B2." + id + " · " + t.label, v];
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
    "title": "Khởi động: Đoán xem chị K đang thế nào?",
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
  "title": "Hai người dùng, một hệ thống",
  "acts": [
   {
    "title": "Hoạt động 1: Hai người dùng, một hệ thống",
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
  "step": "Bước 2",
  "title": "Dấu vết dữ liệu của Khang",
  "acts": [
   {
    "title": "Hoạt động 2: Dấu vết dữ liệu của Khang",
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
  "id": "luyen-tap",
  "code": "3",
  "step": "Bước 3",
  "title": "Luyện tập",
  "acts": [
   {
    "title": "Luyện tập: Thám tử dấu hiệu",
    "tasks": [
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
 },
 {
  "id": "van-dung",
  "code": "4",
  "step": "Bước 4",
  "title": "Vận dụng",
  "acts": [
   {
    "title": "Vận dụng: Tình huống của Linh",
    "tasks": [
     "t9",
     "t10",
     "t11"
    ]
   },
   {
    "title": "Vận dụng: Tổng kết",
    "tasks": [
     "t12"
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
window.LESSON = {STAGES, id: "ai8-bai2", title: "Bài 2. Nhận diện nguy cơ AI theo dõi và thao túng người dùng", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
