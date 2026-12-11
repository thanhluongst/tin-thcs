/* Giáo dục AI lớp 8 · Bài 4. Nhận diện, phòng tránh rủi ro và phát triển AI có đạo đức. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai8-bai4 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "mcq",
  "label": "Khởi động – Câu 1",
  "q": "Em có chuyển tiền ngay không?",
  "o": [
   "Chuyển ngay vì đúng mặt, đúng giọng",
   "Không chuyển; gọi lại số điện thoại thường của anh hoặc hỏi người nhà để xác minh",
   "Gửi mã OTP để anh tự chuyển"
  ],
  "a": 1,
  "k": "<b>B</b>. Không chuyển; gọi lại số điện thoại thường của anh hoặc hỏi người nhà để xác minh"
 },
 "t2": {
  "type": "sort",
  "label": "Khởi động – Câu 2",
  "q": "Kẻ gian đã lấy những dữ liệu nào của anh họ để dựng cuộc gọi? Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Ảnh, video khuôn mặt",
    0
   ],
   [
    "Giọng nói",
    0
   ],
   [
    "Quyền đăng nhập tài khoản",
    0
   ],
   [
    "Điểm thi của em",
    1
   ]
  ],
  "k": "Nên chọn: Ảnh, video khuôn mặt; Giọng nói; Quyền đăng nhập tài khoản."
 },
 "t3": {
  "type": "open",
  "label": "Khởi động – Câu 3",
  "q": "Ngoài lừa đảo, AI còn có thể gây hại theo cách nào khác?",
  "k": "Hướng hợp lí: AI trả lời sai; đối xử không công bằng (thiên vị); lộ thông tin khi nhập vào chatbot."
 },
 "t4": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Khi dữ liệu huấn luyện gần như chỉ có ảnh nhóm A, máy…",
  "o": [
   "Nhận đúng mọi người như nhau",
   "Nhận sai nhiều với nhóm B – kết luận thiên vị",
   "Không chạy được"
  ],
  "a": 1,
  "k": "<b>B</b>. Nhận sai nhiều với nhóm B – kết luận thiên vị"
 },
 "t5": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Xếp sáu nhận định (sai) vào nhóm rủi ro liên quan",
  "cats": [
   "Dữ liệu, quyền riêng tư",
   "Thiên vị, kết luận sai",
   "Giả mạo do AI tạo"
  ],
  "items": [
   [
    "“Nhập ảnh căn cước vào chatbot để nhờ điền đơn cho nhanh cũng không sao.”",
    0
   ],
   [
    "“Máy tính thì khách quan, AI không thể thiên vị ai.”",
    1
   ],
   [
    "“Video có mặt người thật nói thì chắc chắn là thật.”",
    2
   ],
   [
    "“Chatbot trả lời tự tin thì chắc đúng.”",
    1
   ],
   [
    "“Ứng dụng miễn phí thì không thu dữ liệu gì của mình.”",
    0
   ],
   [
    "“Giọng nói qua điện thoại không thể làm giả.”",
    2
   ]
  ],
  "k": "<b>Dữ liệu, quyền riêng tư</b>: “Nhập ảnh căn cước vào chatbot để nhờ điền đơn cho nhanh cũng không sao.”; “Ứng dụng miễn phí thì không thu dữ liệu gì của mình.”. <b>Thiên vị, kết luận sai</b>: “Máy tính thì khách quan, AI không thể thiên vị ai.”; “Chatbot trả lời tự tin thì chắc đúng.”. <b>Giả mạo do AI tạo</b>: “Video có mặt người thật nói thì chắc chắn là thật.”; “Giọng nói qua điện thoại không thể làm giả.”."
 },
 "t6": {
  "type": "sort",
  "label": "Hoạt động 2 – Câu 1",
  "q": "Trạm 1: Thông tin này khi làm dự án học tập với AI thì…",
  "cats": [
   "Nhập được",
   "Thay bằng dữ liệu giả",
   "Không nhập"
  ],
  "items": [
   [
    "Chủ đề dự án: rác thải nhựa",
    0
   ],
   [
    "Họ tên, lớp của bạn trong khảo sát",
    1
   ],
   [
    "Mật khẩu tài khoản",
    2
   ],
   [
    "Ảnh khuôn mặt bạn khác",
    2
   ],
   [
    "Số liệu khảo sát đã bỏ tên",
    0
   ],
   [
    "Địa chỉ nhà của em",
    1
   ]
  ],
  "k": "<b>Nhập được</b>: Chủ đề dự án: rác thải nhựa; Số liệu khảo sát đã bỏ tên. <b>Thay bằng dữ liệu giả</b>: Họ tên, lớp của bạn trong khảo sát; Địa chỉ nhà của em. <b>Không nhập</b>: Mật khẩu tài khoản; Ảnh khuôn mặt bạn khác."
 },
 "t7": {
  "type": "sort",
  "label": "Hoạt động 2 – Câu 2",
  "q": "Trạm 2: Đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Dùng ảnh trên mạng cho bài thuyết trình cần ghi nguồn.",
    0
   ],
   [
    "Bài có dùng AI hỗ trợ thì không cần ghi nhận việc dùng AI.",
    1
   ],
   [
    "Tranh do AI vẽ theo phong cách một hoạ sĩ có thể đụng tới quyền của hoạ sĩ đó.",
    0
   ]
  ],
  "k": "Đúng: Dùng ảnh trên mạng cho bài thuyết trình cần ghi nguồn.; Tranh do AI vẽ theo phong cách một hoạ sĩ có thể đụng tới quyền của hoạ sĩ đó.."
 },
 "t8": {
  "type": "mcq",
  "label": "Hoạt động 2 – Câu 3",
  "q": "Thứ tự xử lí an toàn khi nhận tin nhắn xin tiền gấp?",
  "o": [
   "Chuyển – Hỏi – Kiểm",
   "Dừng – Hỏi – Kiểm",
   "Kiểm – Chuyển – Dừng"
  ],
  "a": 1,
  "k": "<b>B</b>. Dừng – Hỏi – Kiểm"
 },
 "t9": {
  "type": "open",
  "label": "Luyện tập – Câu 1",
  "q": "(1) Hai rủi ro và nhóm rủi ro; (2) hai biện pháp giảm thiểu",
  "k": "Ví dụ: lộ ảnh khuôn mặt HS (dữ liệu); nhận sai bạn đeo kính, da tối (thiên vị). Biện pháp: xin đồng ý của phụ huynh, có cách điểm danh thay thế, mã hoá và xoá ảnh định kì, kiểm thử với đủ nhóm HS."
 },
 "t10": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "(3) Quyết định của Hội đồng (Triển khai ngay / Triển khai có điều kiện / Không triển khai)",
  "k": "Không có đáp án duy nhất; cần lập luận dựa trên vấn đề đạo đức. Thường hợp lí: triển khai có điều kiện."
 },
 "t11": {
  "type": "sort",
  "label": "Luyện tập – Câu 3",
  "q": "Vấn đề đạo đức cần lưu ý khi phát triển AI Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Bảo mật thông tin",
    0
   ],
   [
    "Không cung cấp thông tin sai lệch",
    0
   ],
   [
    "Không xúc phạm người khác",
    0
   ],
   [
    "Làm càng nhanh càng tốt",
    1
   ]
  ],
  "k": "Nên chọn: Bảo mật thông tin; Không cung cấp thông tin sai lệch; Không xúc phạm người khác."
 },
 "x1": {
  "label": "Luyện tập – Câu 1",
  "type": "match",
  "q": "Ghép tình huống với nhóm rủi ro.",
  "items": [
   [
    "1) Video giả giọng hiệu trưởng thông báo nghỉ học",
    3
   ],
   [
    "2) Máy chấm điểm danh nhận sai bạn da sẫm",
    1
   ],
   [
    "3) Ứng dụng lấy danh bạ của em gửi cho bên quảng cáo",
    2
   ]
  ],
  "opts": [
   "a) Thiên vị, không công bằng",
   "b) Lộ, lạm dụng dữ liệu cá nhân",
   "c) Giả mạo, thông tin sai lệch"
  ],
  "ph": "Chọn…",
  "k": "1–c, 2–a, 3–b."
 },
 "x2": {
  "label": "Luyện tập – Câu 2",
  "type": "order",
  "q": "Sắp xếp cách xử lí khi nghi ngờ cuộc gọi video giả mạo.",
  "items": {
   "a": "Không chuyển tiền, không cung cấp mã OTP",
   "b": "Gọi lại bằng số điện thoại quen thuộc để xác minh",
   "c": "Báo người lớn",
   "d": "Báo cáo tài khoản, cảnh báo người thân"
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
  "k": "Dừng → Xác minh → Báo người lớn → Báo cáo."
 },
 "x3": {
  "label": "Luyện tập – Câu 3",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Dùng ảnh trên mạng cho dự án mà không ghi nguồn là đúng.",
    1
   ],
   [
    "Hỏi người thân một câu \"bí mật\" chỉ hai người biết giúp phát hiện cuộc gọi giả.",
    0
   ],
   [
    "Phát triển AI cần dữ liệu đa dạng để giảm thiên vị.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "t12": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Viết 3 điều khoản (bảo mật – không sai lệch – không xúc phạm)",
  "k": "Ví dụ: 1. Không nhập dữ liệu thật của bạn vào công cụ AI. 2. Kiểm chứng mọi thông tin AI đưa ra trước khi đưa vào sản phẩm. 3. Không dùng AI tạo ảnh, video chế giễu người khác."
 },
 "t13": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Bây giờ nếu nhận cuộc gọi đó, em sẽ…",
  "k": "Dừng (không chuyển tiền, không đọc OTP) – Hỏi (gọi số thường, hỏi người nhà) – Kiểm (xác minh qua kênh khác), rồi báo người lớn."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ba nhóm rủi ro</p><ul><li>Rủi ro về <b>quyền riêng tư</b>, <b>thông tin sai lệch</b> và <b>vi phạm bản quyền</b>.</li><li>Nguyên nhân gốc: AI <b>học từ dữ liệu</b> và có thể lưu, dùng lại dữ liệu người dùng nhập vào.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Phòng tránh</p><ul><li><b>Nhập ít</b>, không nhập thông tin thật của mình và người khác; chỉ nhập <b>khi được phép</b>.</li><li><b>Ghi nguồn</b>, ghi rõ việc dùng AI; gặp tình huống lạ: <b>Dừng → Hỏi → Kiểm</b>.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Đạo đức khi phát triển AI</p><ul><li><b>Bảo mật</b> thông tin người dùng.</li><li><b>Không</b> cung cấp thông tin <b>sai lệch</b>, <b>không xúc phạm</b> người khác.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Bản quy ước của lớp</p><ul><li>Quy ước tốt có điều khoản cho <b>cả ba</b> vấn đề đạo đức.</li></ul><p class=\"gh\">Ghi nhớ</p><ul><li><b>3 rủi ro – 3 cách phòng tránh – 3 vấn đề đạo đức</b>.</li></ul>"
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
    return ["AI8B4." + id + " · " + t.label, v];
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
    "title": "Khởi động: Cuộc gọi video lúc nửa đêm",
    "tasks": [
     "t1",
     "t2",
     "t3"
    ]
   }
  ]
 },
 {
  "id": "phan-1",
  "code": "2.1",
  "step": "Bước 2 · Tiết 1",
  "title": "Ba nhóm rủi ro",
  "acts": [
   {
    "title": "Hoạt động 1: Ba nhóm rủi ro",
    "tasks": [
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
  "title": "Ba trạm phòng tránh",
  "acts": [
   {
    "title": "Hoạt động 2: Ba trạm phòng tránh",
    "tasks": [
     "t6",
     "t7",
     "t8"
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
  "step": "Bước 3 · Tiết 2",
  "title": "Luyện tập",
  "acts": [
   {
    "title": "Luyện tập: Hội đồng thẩm định",
    "tasks": [
     "t9",
     "t10",
     "t11"
    ]
   },
   {
    "title": "Luyện tập: Nhận diện nhanh",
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
  "id": "van-dung",
  "code": "4",
  "step": "Bước 4 · Tiết 2",
  "title": "Vận dụng",
  "acts": [
   {
    "title": "Vận dụng: Bản quy ước của lớp",
    "tasks": [
     "t12"
    ]
   },
   {
    "title": "Vận dụng: Tổng kết",
    "tasks": [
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
 }
];
/* Mục "Ghi bài" (ghi:true) ở cuối mỗi bước không làm đổi số thứ tự các hoạt động */
STAGES.forEach(st => { const real = st.acts.filter(a => !a.ghi);
  st.acts.forEach(a => {
    if (a.ghi) { a.code = "✎"; a.id = "ghi-" + st.id; return; }
    const i = real.indexOf(a);
    a.code = real.length > 1 ? st.code + "." + (i + 1) : st.code; a.id = "hd-" + a.code.replace(/\./g, "-"); }); });
window.LESSON = {STAGES, id: "ai8-bai4", title: "Bài 4. Nhận diện, phòng tránh rủi ro và phát triển AI có đạo đức", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
