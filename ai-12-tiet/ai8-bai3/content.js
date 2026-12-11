/* Giáo dục AI lớp 8 · Bài 3. Vai trò và trách nhiệm của các bên trong hệ sinh thái AI. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/ai8-bai3 + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
 "t1": {
  "type": "open",
  "label": "Khởi động – Câu 1",
  "q": "Theo em, lỗi này của ai? (Của chatbot / Của công ty làm ra chatbot / Của bạn Tuấn / Của nhiều bên)",
  "k": "Dự đoán – chưa công bố đáp án ở hoạt động này."
 },
 "t2": {
  "type": "open",
  "label": "Khởi động – Câu 2",
  "q": "Vì sao em nghĩ vậy?",
  "k": "Đây là dự đoán, chưa chấm đúng sai. Đối chiếu ở Hoạt động 2.2: bạn Tuấn phải chịu trách nhiệm vì đã quyết định nộp nguyên văn mà không kiểm tra."
 },
 "t3": {
  "type": "mcq",
  "label": "Khởi động – Câu 3",
  "q": "Quan sát mô phỏng (chạy ít nhất 3 lần với các lựa chọn khác nhau): cách nào làm số bài sai đến tay cô giáo ít nhất?",
  "o": [
   "Chỉ cần công ty dùng dữ liệu tốt hơn",
   "Tuấn kiểm tra lại trước khi nộp (kết hợp dữ liệu tốt)",
   "Hỏi chatbot thêm vài lần cho chắc",
   "Không có cách nào vì AI luôn đúng"
  ],
  "a": 1,
  "k": "<b>B</b>. Tuấn kiểm tra lại trước khi nộp (kết hợp dữ liệu tốt)"
 },
 "t4": {
  "type": "sort",
  "label": "Hoạt động 1 – Câu 1",
  "q": "Bấm chọn \"Người phát triển\" hoặc \"Người dùng\" cho từng việc",
  "cats": [
   "Người phát triển",
   "Người dùng"
  ],
  "items": [
   [
    "Chọn dữ liệu về sách để huấn luyện chatbot.",
    0
   ],
   [
    "Viết câu hỏi gửi chatbot.",
    1
   ],
   [
    "Đối chiếu câu trả lời với danh mục sách của thư viện trước khi dùng.",
    1
   ],
   [
    "Sửa lỗi khi chatbot gợi ý sách không có trong thư viện.",
    0
   ],
   [
    "Quyết định có đưa tên sách chatbot gợi ý vào bài thuyết trình hay không.",
    1
   ],
   [
    "Công khai chatbot thu thập dữ liệu gì của người hỏi.",
    0
   ],
   [
    "Báo lỗi cho thư viện khi thấy câu trả lời sai.",
    1
   ],
   [
    "Đặt giới hạn để chatbot không trả lời nội dung không phù hợp lứa tuổi.",
    0
   ]
  ],
  "k": "<b>Người phát triển</b>: Chọn dữ liệu về sách để huấn luyện chatbot.; Sửa lỗi khi chatbot gợi ý sách không có trong thư viện.; Công khai chatbot thu thập dữ liệu gì của người hỏi.; Đặt giới hạn để chatbot không trả lời nội dung không phù hợp lứa tuổi.. <b>Người dùng</b>: Viết câu hỏi gửi chatbot.; Đối chiếu câu trả lời với danh mục sách của thư viện trước khi dùng.; Quyết định có đưa tên sách chatbot gợi ý vào bài thuyết trình hay không.; Báo lỗi cho thư viện khi thấy câu trả lời sai.."
 },
 "t5": {
  "type": "open",
  "label": "Hoạt động 1 – Câu 2",
  "q": "Một việc chỉ người phát triển quyết định:",
  "k": "Ví dụ: chọn dữ liệu huấn luyện; đặt giới hạn an toàn; sửa lỗi của chatbot; công khai việc thu thập dữ liệu."
 },
 "t6": {
  "type": "open",
  "label": "Hoạt động 1 – Câu 3",
  "q": "Một việc chỉ người dùng quyết định:",
  "k": "Ví dụ: hỏi chatbot điều gì; kiểm tra câu trả lời; quyết định có dùng kết quả hay không; báo lỗi."
 },
 "t7": {
  "type": "mcq",
  "label": "Hoạt động 2 – Câu 1",
  "q": "Quan sát mô phỏng: khi em thay đổi bất kì hành vi nào ở cả 3 thẻ, cột của “Công cụ AI” luôn ở mức nào?",
  "o": [
   "Luôn bằng 0: công cụ AI không chịu trách nhiệm, trách nhiệm thuộc về con người, tổ chức",
   "Tăng lên khi AI làm sai",
   "Luôn bằng cột của người dùng",
   "Cao nhất trong các bên"
  ],
  "a": 0,
  "k": "<b>A</b>. Luôn bằng 0: công cụ AI không chịu trách nhiệm, trách nhiệm thuộc về con người, tổ chức"
 },
 "t8": {
  "type": "sort",
  "label": "Hoạt động 2 – Câu 2",
  "q": "(1) Bên nào có thể phải chịu trách nhiệm? Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Người sử dụng",
    0
   ],
   [
    "Nhà cung cấp",
    1
   ],
   [
    "Người phát triển",
    1
   ],
   [
    "Chính công cụ AI",
    1
   ]
  ],
  "k": "Nên chọn: Người sử dụng."
 },
 "t9": {
  "type": "mcq",
  "label": "Hoạt động 2 – Câu 3",
  "q": "(2) Hành vi hoặc thiếu sót cụ thể:",
  "o": [
   "Tạo và đăng ảnh giả mạo người khác khi chưa được đồng ý.",
   "Ứng dụng AI ghép ảnh quá đẹp nên ai cũng tin.",
   "Nhóm lớp có quá nhiều thành viên."
  ],
  "a": 0,
  "k": "<b>A</b>. Tạo và đăng ảnh giả mạo người khác khi chưa được đồng ý."
 },
 "t10": {
  "type": "sort",
  "label": "Hoạt động 2 – Câu 4",
  "q": "(1) Bên nào có thể phải chịu trách nhiệm? Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Người sử dụng",
    1
   ],
   [
    "Nhà cung cấp",
    0
   ],
   [
    "Người phát triển",
    1
   ],
   [
    "Chính công cụ AI",
    1
   ]
  ],
  "k": "Nên chọn: Nhà cung cấp."
 },
 "t11": {
  "type": "mcq",
  "label": "Hoạt động 2 – Câu 5",
  "q": "(2) Hành vi hoặc thiếu sót cụ thể:",
  "o": [
   "Người hỏi đặt câu hỏi chưa hay.",
   "Đưa thông tin sai về sức khoẻ và không sửa khi đã được phản ánh.",
   "Chatbot trả lời quá nhanh."
  ],
  "a": 1,
  "k": "<b>B</b>. Đưa thông tin sai về sức khoẻ và không sửa khi đã được phản ánh."
 },
 "t12": {
  "type": "sort",
  "label": "Hoạt động 2 – Câu 6",
  "q": "(1) Bên nào có thể phải chịu trách nhiệm? Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Người sử dụng",
    1
   ],
   [
    "Nhà cung cấp",
    0
   ],
   [
    "Người phát triển",
    0
   ],
   [
    "Chính công cụ AI",
    1
   ]
  ],
  "k": "Nên chọn: Nhà cung cấp; Người phát triển."
 },
 "t13": {
  "type": "mcq",
  "label": "Hoạt động 2 – Câu 7",
  "q": "(2) Hành vi hoặc thiếu sót cụ thể:",
  "o": [
   "Học sinh dùng ứng dụng quá nhiều.",
   "AI tự quyết định lưu dữ liệu.",
   "Thu thập, lưu dữ liệu cá nhân không thông báo và không bảo vệ dữ liệu."
  ],
  "a": 2,
  "k": "<b>C</b>. Thu thập, lưu dữ liệu cá nhân không thông báo và không bảo vệ dữ liệu."
 },
 "t14": {
  "type": "open",
  "label": "Hoạt động 2 – Câu 8",
  "q": "(3) Câu hỏi cá nhân: Có thể nói \"tại AI\" được không? Vì sao?",
  "k": "Không thể. AI là công cụ do con người làm ra và sử dụng; người quyết định tạo, đăng tải, cung cấp phải chịu trách nhiệm theo quy định của pháp luật, có thể nhiều bên cùng chịu."
 },
 "t15": {
  "type": "mcq",
  "label": "Hoạt động 3 – Câu 1",
  "q": "Bản nào thể hiện trách nhiệm giải trình?",
  "o": [
   "Bản 1",
   "Bản 2"
  ],
  "a": 1,
  "k": "<b>B</b>. Bản 2"
 },
 "t16": {
  "type": "sort",
  "label": "Hoạt động 3 – Câu 2",
  "q": "Chọn 4 việc thể hiện trách nhiệm giải trình khi dùng AI: Xếp mỗi ý vào cột phù hợp.",
  "cats": [
   "Đúng / Nên chọn",
   "Sai / Không chọn"
  ],
  "items": [
   [
    "Cho biết sản phẩm có sử dụng AI và sử dụng ở phần nào.",
    0
   ],
   [
    "Nói rõ công cụ AI đã dùng khi được hỏi.",
    0
   ],
   [
    "Không ghi gì về AI để bài trông như tự làm hoàn toàn.",
    1
   ],
   [
    "Tự kiểm tra tính chính xác của nội dung AI tạo ra, ghi nguồn đối chiếu.",
    0
   ],
   [
    "Chép nguyên văn vì AI đã kiểm tra giúp rồi.",
    1
   ],
   [
    "Chịu trách nhiệm với sản phẩm cuối cùng, sửa khi phát hiện sai.",
    0
   ]
  ],
  "k": "Nên chọn: Cho biết sản phẩm có sử dụng AI và sử dụng ở phần nào.; Nói rõ công cụ AI đã dùng khi được hỏi.; Tự kiểm tra tính chính xác của nội dung AI tạo ra, ghi nguồn đối chiếu.; Chịu trách nhiệm với sản phẩm cuối cùng, sửa khi phát hiện sai.."
 },
 "t17": {
  "type": "mcq",
  "label": "Luyện tập – Câu 1",
  "q": "Quan sát mô phỏng: trường hợp nào video giả lan đến ít người nhất?",
  "o": [
   "Nhiều người kiểm chứng trước khi chia sẻ, trang mạng gỡ sớm và có nhãn “nội dung AI”",
   "Không ai kiểm chứng, không gỡ video",
   "Chỉ cần nhiều người xem video",
   "Ai cũng chia sẻ thật nhanh để mọi người cùng biết"
  ],
  "a": 0,
  "k": "<b>A</b>. Nhiều người kiểm chứng trước khi chia sẻ, trang mạng gỡ sớm và có nhãn “nội dung AI”"
 },
 "t18": {
  "type": "sort",
  "label": "Luyện tập – Câu 2",
  "q": "Phần A. Đúng (Đ) hay sai (S)?",
  "cats": [
   "Đúng",
   "Sai"
  ],
  "items": [
   [
    "Kết quả AI tạo ra sai thì AI phải chịu trách nhiệm.",
    1
   ],
   [
    "Người dùng quyết định có dùng kết quả của AI hay không.",
    0
   ],
   [
    "Người phát triển quyết định dữ liệu dùng để huấn luyện công cụ AI.",
    0
   ],
   [
    "Chỉ người phát triển mới phải chịu trách nhiệm pháp lí khi công cụ AI gây hậu quả.",
    1
   ],
   [
    "Dùng AI tạo ảnh giả mạo người khác rồi đăng lên mạng có thể vi phạm pháp luật.",
    0
   ],
   [
    "Đã khai báo có dùng AI thì không cần kiểm tra lại nội dung.",
    1
   ],
   [
    "Khi được hỏi, em cần nói rõ đã dùng công cụ AI nào và ở phần nào.",
    0
   ]
  ],
  "k": "Đúng: Người dùng quyết định có dùng kết quả của AI hay không.; Người phát triển quyết định dữ liệu dùng để huấn luyện công cụ AI.; Dùng AI tạo ảnh giả mạo người khác rồi đăng lên mạng có thể vi phạm pháp luật.; Khi được hỏi, em cần nói rõ đã dùng công cụ AI nào và ở phần nào.."
 },
 "t19": {
  "type": "match",
  "label": "Luyện tập – Câu 3",
  "q": "Phần B. Mỗi bên có hành vi hoặc thiếu sót gì?",
  "items": [
   [
    "1) Người tạo video",
    1
   ],
   [
    "2) Trang mạng đăng tải",
    2
   ],
   [
    "3) Người chia sẻ lại",
    3
   ],
   [
    "4) Nhà cung cấp công cụ",
    4
   ]
  ],
  "opts": [
   "a) Tạo nội dung giả mạo giọng nói của người khác",
   "b) Không kiểm tra nguồn, chậm gỡ nội dung giả",
   "c) Lan truyền tin khi chưa kiểm chứng",
   "d) Cần có biện pháp ngăn lạm dụng công cụ",
   "e) Không có trách nhiệm gì"
  ],
  "ph": "Chọn…",
  "k": "1–a, 2–b, 3–c, 4–d."
 },
 "t20": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Phiếu khai báo và cam kết",
  "k": "Bản khai báo đạt khi có đủ: có/không dùng AI; công cụ đã dùng; dùng ở phần nào; nguồn đã kiểm tra; phần tự làm; ít nhất 3 cam kết."
 },
 "t21": {
  "type": "open",
  "label": "Vận dụng – Câu 1",
  "q": "Lúc đầu em nghĩ…",
  "k": "Tự đánh giá, không chấm đúng sai."
 },
 "t22": {
  "type": "open",
  "label": "Vận dụng – Câu 2",
  "q": "Bây giờ em nghĩ… Điều gì làm em thay đổi (hoặc giữ) ý kiến?",
  "k": "Mong đợi: nêu được trách nhiệm thuộc về con người, không đổ cho AI, có lí do từ hoạt động đã học."
 }
};
const CONCEPTS = {
 "g1": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Người phát triển và người dùng</p><ul><li>Người <b>phát triển</b> làm ra AI; người <b>dùng</b> quyết định dùng kết quả AI vào việc gì.</li><li>Quyết định và trách nhiệm với kết quả thuộc về <span class=\"red\">con người</span>.</li></ul>"
 },
 "g2": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ai chịu trách nhiệm khi AI gây hậu quả?</p><ul><li>Tuỳ lỗi mà <b>người sáng tạo</b>, <b>nhà cung cấp</b> hay <b>người dùng</b> chịu trách nhiệm; có thể nhiều bên cùng chịu.</li><li><span class=\"red\">Không đổ lỗi cho AI</span>: AI là công cụ do con người làm ra và sử dụng.</li></ul>"
 },
 "g3": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Trách nhiệm giải trình khi dùng AI</p><ul><li><b>Khai báo</b> bài có dùng AI, dùng ở phần nào, công cụ gì.</li><li><b>Tự kiểm tra</b>, ghi nguồn đối chiếu và <b>chịu trách nhiệm</b> với sản phẩm cuối cùng.</li></ul>"
 },
 "g4": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Ứng phó nội dung giả mạo do AI tạo</p><ul><li>Thấy tin lạ: <b>Dừng lại → Kiểm chứng → Báo người lớn</b>; mỗi người chia sẻ lại đều có trách nhiệm.</li><li>Gặp ảnh, video, tin nhắn giả mạo: <b>không chia sẻ</b>, báo ngay thầy cô, cha mẹ.</li></ul>"
 },
 "g5": {
  "ghi": true,
  "t": "Ghi bài",
  "b": "<p class=\"gh\">Mẫu khai báo dùng AI</p><ul><li>Mỗi bài có dùng AI đều ghi: <b>công cụ – phần AI hỗ trợ – phần em tự làm – cách kiểm chứng</b>.</li></ul><p class=\"gh\">Ghi nhớ</p><ul><li>AI là công cụ; <b>con người quyết định và chịu trách nhiệm</b>.</li><li>Kiểm tra trước khi dùng – kiểm chứng trước khi chia sẻ – <b>khai báo trung thực</b>.</li></ul>"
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
    return ["AI8B3." + id + " · " + t.label, v];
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
    "title": "Khởi động: Lỗi này của ai?",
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
  "title": "Hai vai trò",
  "acts": [
   {
    "title": "Hoạt động 1: Hai vai trò",
    "tasks": [
     "t4",
     "t5",
     "t6"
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
  "title": "Ai chịu trách nhiệm?",
  "acts": [
   {
    "title": "Hoạt động 2: Ai chịu trách nhiệm?",
    "tasks": [
     "t7",
     "t8",
     "t9",
     "t10",
     "t11",
     "t12",
     "t13",
     "t14"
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
  "title": "Trách nhiệm giải trình",
  "acts": [
   {
    "title": "Hoạt động 3: Trách nhiệm giải trình",
    "tasks": [
     "t15",
     "t16"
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
    "title": "Luyện tập: Luyện tập",
    "tasks": [
     "t17",
     "t18",
     "t19"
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
    "title": "Vận dụng: Khai báo & cam kết",
    "tasks": [
     "t20"
    ]
   },
   {
    "title": "Vận dụng: Tổng kết",
    "tasks": [
     "t21",
     "t22"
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
window.LESSON = {STAGES, id: "ai8-bai3", title: "Bài 3. Vai trò và trách nhiệm của các bên trong hệ sinh thái AI", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
