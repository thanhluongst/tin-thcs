/* Giáo dục AI lớp 9 · Bài 4. Kiến tạo AI công bằng bằng dữ liệu đa dạng. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai9-bai4 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Em đoán vì sao?",
  "k": "Có nhiều lí do (ồn, micro…); một nguyên nhân là dữ liệu huấn luyện thiếu giọng vùng miền, người lớn tuổi – sẽ kiểm tra bằng số liệu."
 },
 "t2": {
  "type": "mcq",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Thu \"dữ liệu dễ lấy nhất\" (học sinh thành phố) thì…",
  "o": [
   "Mọi nhóm đều tốt như nhau",
   "Nhóm bị bỏ sót bị nhận sai nhiều – AI không công bằng",
   "Không ảnh hưởng"
  ],
  "a": 1,
  "k": "<b>B</b>. Nhóm bị bỏ sót bị nhận sai nhiều – AI không công bằng"
 },
 "t3": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 2",
  "q": "AI công bằng cần công bằng về… Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Cơ hội: ai cũng được phục vụ",
    0
   ],
   [
    "Kết quả: độ chính xác không chênh lệch lớn giữa các nhóm",
    0
   ],
   [
    "Quy trình: cách thu thập, kiểm thử minh bạch",
    0
   ],
   [
    "Chỉ cần đúng với đa số",
    1
   ]
  ],
  "k": "Nên chọn: Cơ hội: ai cũng được phục vụ; Kết quả: độ chính xác không chênh lệch lớn giữa các nhóm; Quy trình: cách thu thập, kiểm thử minh bạch."
 },
 "t4": {
  "type": "sort",
  "label": "Luyện tập – Câu 1",
  "q": "Cách làm này…",
  "cats": [
   "Bảo đảm công bằng",
   "Dễ thiên vị, bỏ sót"
  ],
  "items": [
   [
    "Thu đủ các nhóm: vùng miền, tuổi, giới",
    0
   ],
   [
    "Chỉ thu giọng các bạn trong lớp mình cho nhanh",
    1
   ],
   [
    "Xin đồng ý trước khi ghi âm",
    0
   ],
   [
    "Kiểm thử độ chính xác riêng cho từng nhóm",
    0
   ],
   [
    "Lấy giọng nói trên mạng không hỏi ai",
    1
   ],
   [
    "Bổ sung mẫu cho nhóm đang bị nhận sai nhiều",
    0
   ]
  ],
  "k": "<b>Bảo đảm công bằng</b>: Thu đủ các nhóm: vùng miền, tuổi, giới; Xin đồng ý trước khi ghi âm; Kiểm thử độ chính xác riêng cho từng nhóm; Bổ sung mẫu cho nhóm đang bị nhận sai nhiều. <b>Dễ thiên vị, bỏ sót</b>: Chỉ thu giọng các bạn trong lớp mình cho nhanh; Lấy giọng nói trên mạng không hỏi ai."
 },
 "t5": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "Kế hoạch thu thập dữ liệu công bằng của nhóm (3 ý)",
  "k": "Ví dụ: (1) thu đủ học sinh 4 khối, phụ huynh, ông bà, giọng nhiều vùng; (2) xin đồng ý, không lưu tên; (3) kiểm thử theo từng nhóm, nhóm nào thấp thì thu thêm."
 },
 "x1": {
  "label": "Luyện tập – Câu 1",
  "type": "mcq",
  "q": "Trợ lí giọng nói đúng 95% với học sinh thành phố, 60% với học sinh nông thôn. Cách đánh giá đúng là…",
  "o": [
   "Trung bình khá tốt, không cần sửa.",
   "Chênh lệch lớn giữa các nhóm → chưa công bằng, cần thêm dữ liệu giọng nông thôn.",
   "Bỏ học sinh nông thôn ra khỏi hệ thống."
  ],
  "a": 1,
  "k": "<b>B</b>. Phải xem kết quả <b>theo từng nhóm</b>."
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
    "Thu dữ liệu dễ lấy nhất là đủ.",
    1
   ],
   [
    "Dữ liệu cần đại diện cho mọi nhóm người dùng.",
    0
   ],
   [
    "Phải xin phép khi thu giọng nói.",
    0
   ]
  ],
  "k": "Đúng: câu 2, 3."
 },
 "x3": {
  "label": "Vận dụng – Câu 1",
  "type": "open",
  "q": "Nếu làm AI nhận dạng chữ viết tay, nhóm em sẽ thu dữ liệu từ những ai để công bằng?",
  "k": "Nhiều lứa tuổi, nam/nữ, người viết tay trái/phải, chữ đẹp/xấu, các vùng miền; xin phép người viết."
 },
 "x4": {
  "label": "Vận dụng – Câu 2",
  "type": "mcq",
  "q": "Ai cần tham gia góp ý để AI công bằng hơn?",
  "o": [
   "Chỉ kĩ sư.",
   "Đại diện các nhóm người dùng khác nhau.",
   "Không ai cả."
  ],
  "a": 1,
  "k": "<b>B</b>. Lắng nghe <b>đủ các nhóm</b> người dùng."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Vì sao cần dữ liệu đa dạng</p><ul><li>Dữ liệu <b>dễ lấy nhất</b> thường <b>bỏ sót</b> nhóm người cần phục vụ → AI làm sai với nhóm đó.</li><li>AI công bằng cần công bằng về <b>cơ hội</b>, <b>kết quả</b> và <b>quy trình</b>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Thu thập dữ liệu công bằng</p><ul><li><b>Đủ các nhóm → đa dạng → xin đồng ý</b> người có dữ liệu.</li><li>Cuối cùng <b>kiểm thử theo từng nhóm</b> để phát hiện chỗ AI còn thiên vị.</li></ul>"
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
    return ["AI9B4." + id + " · " + t.label, v];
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
    "title": "Khởi động: Trợ lí giọng nói nhận sai",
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
  "title": "Xem kết quả theo từng nhóm",
  "acts": [
   {
    "title": "Hoạt động 1: Xem kết quả theo từng nhóm",
    "tasks": [
     "t2",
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
    "title": "Luyện tập: Thu thập dữ liệu công bằng",
    "tasks": [
     "t4",
     "t5"
    ]
   },
   {
    "title": "Luyện tập: Kiểm tra công bằng",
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
    "title": "Vận dụng: Áp dụng vào dự án",
    "tasks": [
     "x3",
     "x4"
    ]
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
window.LESSON = {STAGES, id: "ai9-bai4", title: "Bài 4. Kiến tạo AI công bằng bằng dữ liệu đa dạng", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
