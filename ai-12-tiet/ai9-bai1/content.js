/* Giáo dục AI lớp 9 · Bài 1. Thách thức, tác động và thiên vị của AI đối với xã hội. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai9-bai1 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Em chọn phương án nào? (Ra mắt ngay, lỗi sửa sau / Kiểm thử xong rồi mới ra mắt / Ra mắt cho một nhóm nhỏ có người lớn giám sát)",
  "k": "Ý kiến cá nhân – không có đáp án duy nhất; cần lí do gắn với an toàn người dùng."
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Ý kiến của em về thách thức \"ưu tiên phát triển nhanh hay an toàn người dùng\"",
  "k": "Ví dụ: Em chọn kiểm thử xong vì lời khuyên sức khoẻ sai có thể gây hại thật cho tuổi teen, lỗi lặp lại với rất nhiều người; đổi mới không được đánh đổi bằng an toàn."
 },
 "t3": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Bốn dấu hiệu khiến tác động của AI lớn Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Nhiều người chịu ảnh hưởng cùng lúc",
    0
   ],
   [
    "Tự động, nhanh",
    0
   ],
   [
    "Áp cùng một quy tắc cho mọi trường hợp",
    0
   ],
   [
    "Khó nhận ra, khó sửa khi sai",
    0
   ],
   [
    "Máy chạy bằng điện",
    1
   ]
  ],
  "k": "Nên chọn: Nhiều người chịu ảnh hưởng cùng lúc; Tự động, nhanh; Áp cùng một quy tắc cho mọi trường hợp; Khó nhận ra, khó sửa khi sai."
 },
 "t4": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Câu nào là DẪN CHỨNG (không chỉ là ví dụ)?",
  "o": [
   "\"AI có thể điều khiển đèn giao thông\"",
   "\"Theo báo ngày 13/12/2025, Hà Nội vận hành trung tâm điều khiển đèn tín hiệu theo thời gian thực\"",
   "\"Em nghĩ AI rất mạnh\""
  ],
  "a": 1,
  "k": "<b>B</b>. \"Theo báo ngày 13/12/2025, Hà Nội vận hành trung tâm điều khiển đèn tín hiệu theo thời gian thực\""
 },
 "x1": {
  "label": "Hoạt động 2 – Câu 1",
  "type": "match",
  "q": "Ghép tình huống với thách thức.",
  "items": [
   [
    "1) Chatbot sức khoẻ ra mắt khi chưa kiểm thử",
    4
   ],
   [
    "2) Tổng đài tự động thay nhân viên trả lời điện thoại",
    1
   ],
   [
    "3) Xe tự lái gây tai nạn, các bên đổ lỗi cho nhau",
    2
   ],
   [
    "4) Ứng dụng thu thập giọng nói khi người dùng chưa đồng ý",
    3
   ]
  ],
  "opts": [
   "a) Việc làm",
   "b) Trách nhiệm",
   "c) Dữ liệu, riêng tư",
   "d) Tốc độ hay an toàn"
  ],
  "ph": "Chọn…",
  "k": "1–d, 2–a, 3–b, 4–c."
 },
 "x2": {
  "label": "Hoạt động 2 – Câu 2",
  "type": "mcq",
  "q": "Với chatbot sức khoẻ cho tuổi teen, cách làm có trách nhiệm là…",
  "o": [
   "Ra mắt ngay để giành thị phần.",
   "Kiểm thử kĩ, có chuyên gia y tế duyệt, ghi rõ giới hạn rồi mới ra mắt.",
   "Không bao giờ ra mắt."
  ],
  "a": 1,
  "k": "<b>B</b>. Ưu tiên <b>an toàn</b> với lĩnh vực ảnh hưởng sức khoẻ."
 },
 "t5": {
  "type": "mcq",
  "label": "Hoạt động 3 – Câu 1",
  "q": "Vì sao hồ sơ có chữ \"đội bóng nữ\" bị điểm thấp hơn?",
  "o": [
   "Vì người đó kém hơn",
   "Vì AI học lại thành kiến từ dữ liệu cũ",
   "Ngẫu nhiên"
  ],
  "a": 1,
  "k": "<b>B</b>. Vì AI học lại thành kiến từ dữ liệu cũ"
 },
 "t6": {
  "type": "match",
  "label": "Hoạt động 3 – Câu 2",
  "q": "Ghép khái niệm",
  "items": [
   [
    "1) Thành kiến",
    1
   ],
   [
    "2) Thiên vị của AI",
    2
   ]
  ],
  "opts": [
   "a) Cách nhìn định sẵn, không công bằng của con người về một nhóm người",
   "b) AI cho kết quả lệch, bất lợi cho một nhóm người một cách có hệ thống"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b."
 },
 "t7": {
  "type": "open",
  "label": "Luyện tập – Câu 1",
  "q": "Nếu rất nhiều người dùng những ảnh này thì sao? Đề xuất một cách giảm thiên vị.",
  "k": "Cách nhìn \"nghề này của nam, nghề kia của nữ\" bị củng cố, ảnh hưởng lựa chọn nghề của học sinh. Giảm: dữ liệu đa dạng, kiểm tra kết quả theo nhóm, người dùng phản hồi."
 },
 "t8": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "Quay lại tình huống công ty X: ý kiến của em có thay đổi không?",
  "k": "Tự đánh giá."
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
    "Thiên vị của AI thường đến từ dữ liệu huấn luyện bị lệch.",
    0
   ],
   [
    "AI là máy nên luôn khách quan.",
    1
   ],
   [
    "Tác động của AI lớn vì nó áp dụng cho rất nhiều người cùng lúc.",
    0
   ],
   [
    "Sửa thiên vị chỉ cần xoá AI đi.",
    1
   ]
  ],
  "k": "Đúng: câu 1, 3."
 },
 "x4": {
  "label": "Luyện tập – Câu 2",
  "type": "mcq",
  "q": "Công cụ AI duyệt hồ sơ vay vốn từ chối nhiều người ở vùng nông thôn hơn dù thu nhập như nhau. Đây là…",
  "o": [
   "Thiên vị theo vùng miền.",
   "Kết quả công bằng.",
   "Lỗi đánh máy."
  ],
  "a": 0,
  "k": "<b>A</b>. Cùng điều kiện nhưng kết quả khác → <b>thiên vị</b>."
 },
 "x5": {
  "label": "Luyện tập – Câu 3",
  "type": "order",
  "q": "Sắp xếp các bước giảm thiên vị cho công cụ chấm hồ sơ.",
  "items": {
   "a": "Kiểm tra kết quả theo từng nhóm (nam/nữ, vùng miền)",
   "b": "Tìm nguyên nhân trong dữ liệu",
   "c": "Bổ sung, cân bằng dữ liệu; bỏ đặc điểm không liên quan",
   "d": "Kiểm tra lại, có con người duyệt kết quả"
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
  "k": "Đo → Tìm nguyên nhân → Sửa dữ liệu → Kiểm tra lại."
 },
 "x6": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Nêu một ứng dụng AI ở địa phương em (giao thông, y tế, nông nghiệp…), một tác động tích cực và một rủi ro.",
  "k": "Ví dụ: Camera AI phạt nguội – tích cực: giảm vi phạm; rủi ro: nhận sai biển số, lộ hình ảnh người dân."
 },
 "x7": {
  "label": "Vận dụng – Câu 2",
  "type": "mcq",
  "q": "Dẫn chứng tốt cho một nhận định về AI cần…",
  "o": [
   "Có nguồn, số liệu, sự việc cụ thể.",
   "Là cảm nghĩ của em.",
   "Được nhiều người chia sẻ."
  ],
  "a": 0,
  "k": "<b>A</b>. Dẫn chứng = <b>sự việc có nguồn</b>."
 },
 "x8": {
  "label": "Vận dụng – Câu 3",
  "type": "open",
  "q": "Viết một đề xuất (1–2 câu) gửi nhà phát triển AI để giảm thiên vị.",
  "k": "Ví dụ: Thu thập dữ liệu đủ các nhóm, công bố kết quả kiểm tra theo nhóm, có kênh khiếu nại."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Bốn dấu hiệu AI tác động lớn</p><ul><li>AI ảnh hưởng <b>nhiều người</b>, chạy <b>tự động, nhanh</b>.</li><li>Áp <b>cùng một quy tắc</b> cho mọi người và lỗi <b>khó nhận ra</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Thách thức của AI với xã hội</p><ul><li><b>Tốc độ / an toàn</b>, <b>dữ liệu</b> cá nhân.</li><li><b>Việc làm</b> thay đổi, <b>trách nhiệm</b> khi AI sai.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Thành kiến – thiên vị</p><ul><li><b>Thành kiến</b>: cách nhìn định sẵn, không công bằng về một nhóm người.</li><li>AI học lại thành kiến <b>từ dữ liệu</b> → gây <b>bất công hàng loạt</b> (thiên vị).</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li>Xem kết quả theo từng nhóm.</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Vận dụng</p><ul><li>Đánh giá AI cần <b>dẫn chứng</b>, không cảm tính.</li><li>Giảm thiên vị bằng <b>dữ liệu cân bằng</b> và <b>kiểm tra kết quả theo từng nhóm</b>.</li></ul>"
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
    return ["AI9B1." + id + " · " + t.label, v];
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
    "title": "Khởi động: Ra mắt sớm hay an toàn trước?",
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
  "title": "Vì sao tác động của AI lớn?",
  "acts": [
   {
    "title": "Hoạt động 1: Vì sao tác động của AI lớn?",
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
  "title": "Thách thức khi phát triển AI",
  "acts": [
   {
    "title": "Hoạt động 2: Đọc hiểu: Bốn thách thức",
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
  "title": "Thành kiến và thiên vị",
  "acts": [
   {
    "title": "Hoạt động 3: Thành kiến và thiên vị",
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
    "title": "Luyện tập: Luyện tập – Vận dụng",
    "tasks": [
     "t7",
     "t8"
    ]
   },
   {
    "title": "Luyện tập: Nhận diện thiên vị",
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
    "title": "Vận dụng: Tác động ở địa phương",
    "tasks": [
     "x6",
     "x7",
     "x8"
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
window.LESSON = {STAGES, id: "ai9-bai1", title: "Bài 1. Thách thức, tác động và thiên vị của AI đối với xã hội", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
