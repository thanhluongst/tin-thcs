/* Giáo dục AI lớp 7 · Bài 3. Quyền tự chủ của con người khi tương tác với AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai7-bai3 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Em có để cả hai việc tự động không? (Có, cả hai / Sửa chính tả thì được; xoá tệp thì em cần tự quyết định / Không việc nào)",
  "k": "Dự đoán – sẽ đối chiếu sau mô phỏng."
 },
 "t2": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "AI được phép tự động thực hiện khi… Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Hậu quả nếu sai là nhỏ",
    0
   ],
   [
    "Có thể hoàn tác (làm lại) được",
    0
   ],
   [
    "Người dùng xem lại hoặc tắt được",
    0
   ],
   [
    "Thao tác càng quan trọng càng nên tự động",
    1
   ]
  ],
  "k": "Nên chọn: Hậu quả nếu sai là nhỏ; Có thể hoàn tác (làm lại) được; Người dùng xem lại hoặc tắt được."
 },
 "t3": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Thao tác này…",
  "cats": [
   "AI tự động được",
   "Con người trực tiếp quyết định"
  ],
  "items": [
   [
    "Gạch chân lỗi chính tả",
    0
   ],
   [
    "Xoá vĩnh viễn ảnh gia đình",
    1
   ],
   [
    "Chặn tệp nghi có virus vào khu cách li",
    0
   ],
   [
    "Chuyển tiền từ tài khoản ngân hàng",
    1
   ],
   [
    "Gợi ý từ tiếp theo khi gõ",
    0
   ],
   [
    "Chọn trường cấp 3 để nộp hồ sơ",
    1
   ]
  ],
  "k": "<b>AI tự động được</b>: Gạch chân lỗi chính tả; Chặn tệp nghi có virus vào khu cách li; Gợi ý từ tiếp theo khi gõ. <b>Con người trực tiếp quyết định</b>: Xoá vĩnh viễn ảnh gia đình; Chuyển tiền từ tài khoản ngân hàng; Chọn trường cấp 3 để nộp hồ sơ."
 },
 "t4": {
  "type": "mcq",
  "label": "Luyện tập – Câu 1",
  "q": "Em xử lí thế nào?",
  "o": [
   "Đồng ý cho tiện",
   "Chỉ nhận gợi ý; em cùng bố mẹ xem xét và tự quyết định",
   "Xoá ứng dụng ngay không cần suy nghĩ"
  ],
  "a": 1,
  "k": "<b>B</b>. Chỉ nhận gợi ý; em cùng bố mẹ xem xét và tự quyết định"
 },
 "t5": {
  "type": "open",
  "label": "Luyện tập – Câu 2",
  "q": "Vì sao cần bảo vệ quyền tự chủ khi quyết định việc quan trọng?",
  "k": "Vì quyết định ảnh hưởng lớn tới bản thân, gia đình; AI không hiểu hết mong muốn, hoàn cảnh; con người phải chịu trách nhiệm và có quyền lựa chọn."
 },
 "x1": {
  "label": "Luyện tập – Câu 1",
  "type": "sort",
  "q": "Mỗi câu sau đúng hay sai?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Gợi ý sửa chính tả có thể để tự động vì em vẫn xem lại được.",
    0
   ],
   [
    "Để ứng dụng tự xoá ảnh \"không cần\" mà không hỏi là an toàn.",
    1
   ],
   [
    "Việc quan trọng (chọn môn học, tiêu tiền) cần con người tự quyết.",
    0
   ]
  ],
  "k": "Đúng: câu 1, 3."
 },
 "x2": {
  "label": "Luyện tập – Câu 2",
  "type": "mcq",
  "q": "Ứng dụng mua sắm đề nghị \"AI tự đặt mua khi thấy giảm giá\". Em chọn…",
  "o": [
   "Bật, vì tiện.",
   "Không bật; mỗi lần mua cần người lớn xem và đồng ý.",
   "Bật và cho AI dùng thẻ của bố mẹ."
  ],
  "a": 1,
  "k": "<b>B</b>. Tiêu tiền là việc <b>quan trọng</b>, khó hoàn tác → con người tự quyết."
 },
 "t6": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Kể 1 tính năng nên để tự động và 1 tính năng em sẽ tắt / tự quyết. Giải thích.",
  "k": "Ví dụ: để tự động kiểm tra chính tả (hoàn tác được); tắt \"tự động gửi ảnh lên mạng\" vì ảnh là dữ liệu cá nhân, khó thu hồi."
 },
 "t7": {
  "type": "open",
  "label": "Vận dụng – Câu 2",
  "q": "Đối chiếu với dự đoán ở Hoạt động 1",
  "k": "Tự đánh giá."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">AI được tự động khi</p><ul><li>Việc có <b>hậu quả nhỏ</b> và <b>hoàn tác được</b> (VD: gợi ý từ khi gõ phím).</li><li>Người dùng <b>xem lại được</b> và <b>tắt được</b> chức năng tự động.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Con người phải quyết định</p><ul><li>Việc quan trọng: <b>tiền bạc, học tập, sức khoẻ, quan hệ</b> với người khác.</li><li>Với các việc này, AI chỉ <b>gợi ý</b>, em <b>cân nhắc</b> và hỏi người lớn.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ghi nhớ</p><ul><li><b>AI gợi ý – em làm chủ</b>: em giữ <b>quyền tự chủ</b> khi dùng AI.</li></ul>"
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
    return ["AI7B3." + id + " · " + t.label, v];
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
    "title": "Khởi động: Hai thao tác tự động",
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
  "title": "Khi nào được tự động?",
  "acts": [
   {
    "title": "Hoạt động 1: Khi nào được tự động?",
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
    "title": "Luyện tập: Bảo vệ quyền tự chủ",
    "tasks": [
     "t4",
     "t5"
    ]
   },
   {
    "title": "Luyện tập: Tự động hay tự quyết?",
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
    "title": "Vận dụng: Vận dụng",
    "tasks": [
     "t6",
     "t7"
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
window.LESSON = {STAGES, id: "ai7-bai3", title: "Bài 3. Quyền tự chủ của con người khi tương tác với AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
