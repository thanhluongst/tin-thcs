/* Giáo dục AI lớp 6 · Bài 1. AI do con người tạo ra và điều khiển (Tiết AI 1–2). Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = {
  kd:{type:"mcq", label:"Khởi động – Robot mới bật", q:"Robot phân loại quả vừa bật lên, chưa ai cài quy tắc. Khi chạy, robot làm gì?",
    o:["Tự xếp đúng mọi quả vào rổ.","Không biết phải làm gì, xếp lung tung.","Tự lên mạng học cách xếp."], a:1,
    k:"<b>B</b>. Chưa được con người cài quy tắc, robot <b>không biết phải làm gì</b>. AI không tự sinh ra hiểu biết."},
  kd2:{type:"open", label:"Khởi động – Câu 2", q:"Kể một máy móc hoặc ứng dụng em từng thấy tự làm được việc (robot hút bụi, loa trợ lí, bản đồ chỉ đường…). Theo em, nó tự biết làm hay có người dạy?",
    k:"Ví dụ: robot hút bụi tự đi khắp nhà. Nó <b>không tự biết</b>: kĩ sư đã <b>lập trình</b> và cài sẵn cách tránh vật cản."},
  q1:{type:"mcq", label:"Hoạt động 1 – Câu 1", q:"Em thử 3 quy tắc khác nhau cho robot. Kết quả xếp quả phụ thuộc vào điều gì?",
    o:["May rủi.","Quy tắc và dữ liệu do con người đưa cho robot.","Màu sơn của robot."], a:1,
    k:"<b>B</b>. Robot làm đúng theo <b>quy tắc, dữ liệu</b> con người đưa vào. Quy tắc khác → kết quả khác."},
  q2:{type:"order", label:"Hoạt động 1 – Câu 2", q:"Sắp xếp các việc con người làm để tạo ra robot phân loại quả (dùng nút ↑ ↓).",
    items:{a:"Xác định nhiệm vụ: xếp quả vào đúng rổ",b:"Chuẩn bị dữ liệu: ảnh các loại quả",c:"Lập trình, dạy robot nhận ra quả",d:"Chạy thử, sửa lỗi",e:"Đưa vào sử dụng, theo dõi"},
    start:["c","e","a","d","b"], ans:["a","b","c","d","e"],
    k:"<b>a → b → c → d → e</b>. Mọi khâu đều do <b>con người</b> làm."},
  q2b:{type:"mcq", label:"Đọc hiểu – AI học từ đâu?", q:"Robot \"Học từ ảnh\" xếp đúng táo, chuối, lê nhưng không biết đặt cà chua vào đâu. Vì sao?",
    o:["Robot bị hỏng.","Dữ liệu con người đưa cho robot không có ảnh cà chua và cũng không có rổ cà chua.","Cà chua không phải là quả."], a:1,
    k:"<b>B</b>. AI chỉ biết những gì có trong <b>dữ liệu</b> con người chuẩn bị. Thiếu dữ liệu → AI không làm được."},
  q5:{type:"match", label:"Hoạt động 2 – Câu 1", q:"Ghép mỗi người với công việc của họ khi làm ra robot phân loại quả.",
    items:[["1) Kĩ sư lập trình",2],["2) Người chuẩn bị dữ liệu",1],["3) Người kiểm thử",4],["4) Người dùng (cô bán hàng)",3]],
    opts:["a) Chụp ảnh, ghi tên đúng cho từng loại quả","b) Viết chương trình cho robot","c) Dùng robot, kiểm tra rổ quả trước khi bán","d) Chạy thử nhiều lần, tìm lỗi để sửa"], ph:"Chọn công việc…",
    k:"1–b, 2–a, 3–d, 4–c. Làm ra AI cần <b>nhiều người</b>, mỗi người một việc."},
  q6:{type:"mcq", label:"Hoạt động 2 – Câu 2", q:"Người chuẩn bị dữ liệu ghi nhầm 20 ảnh cà chua thành \"táo\". Robot học xong sẽ thế nào?",
    o:["Vẫn xếp đúng vì robot thông minh.","Hay xếp cà chua vào rổ táo.","Tự phát hiện ảnh ghi nhầm."], a:1,
    k:"<b>B</b>. Dữ liệu sai → AI học sai. Chất lượng AI <b>phụ thuộc vào con người</b> chuẩn bị dữ liệu."},
  q3:{type:"mcq", label:"Hoạt động 3 – Câu 1", q:"Robot xếp nhầm quả cà chua vào rổ táo. Ai cần kiểm tra và chịu trách nhiệm trước khi mang rổ ra chợ?",
    o:["Robot.","Người dùng robot (cô bán hàng).","Không ai cả."], a:1,
    k:"<b>B</b>. <b>Con người kiểm tra</b> kết quả, <b>quyết định</b> và <b>chịu trách nhiệm</b>. AI chỉ là công cụ."},
  q4:{type:"open", label:"Hoạt động 3 – Câu 2", q:"Vì sao robot nhầm cà chua với táo? Con người cần làm gì để robot bớt nhầm?",
    k:"Cà chua cũng <b>đỏ, tròn</b> giống táo; quy tắc chỉ dựa vào màu nên robot nhầm. Con người <b>thêm dữ liệu, sửa quy tắc</b> và luôn <b>kiểm tra lại</b>."},
  q7:{type:"mcq", label:"Hoạt động 4 – Tình huống 1", q:"Ứng dụng bản đồ gợi ý đi qua một con đường. Bố thấy đường đó đang ngập nước sâu. Bố nên làm gì?",
    o:["Cứ đi theo bản đồ vì máy luôn đúng.","Chọn đường khác an toàn hơn; bố là người quyết định.","Tắt máy và không bao giờ dùng bản đồ nữa."], a:1,
    k:"<b>B</b>. AI chỉ <b>gợi ý</b>. Người dùng nhìn thực tế, <b>tự quyết định</b> và chịu trách nhiệm."},
  q8:{type:"mcq", label:"Hoạt động 4 – Tình huống 2", q:"Cô giáo dùng phần mềm dịch câu \"Chúc mừng sinh nhật\" sang tiếng Anh để in thiệp tặng khách nước ngoài. Cô nên làm gì trước khi in?",
    o:["In ngay, không cần xem lại.","Kiểm tra lại bản dịch (tra từ điển, hỏi người biết tiếng Anh).","Nhờ phần mềm tự in."], a:1,
    k:"<b>B</b>. Kết quả AI có thể sai → <b>kiểm tra trước khi dùng</b>."},
  lt1:{type:"sort", label:"Luyện tập – Câu 1", q:"Việc nào do con người làm, việc nào do công cụ AI làm?", cats:["Con người","Công cụ AI"],
    items:[["Đặt quy tắc cho robot",0],["Xếp quả theo quy tắc rất nhanh",1],["Kiểm tra rổ quả trước khi bán",0],["Gợi ý đường đi trên bản đồ",1],["Chọn có đi theo gợi ý hay không",0],["Chịu trách nhiệm khi có sai sót",0]],
    k:"Con người: đặt quy tắc, kiểm tra, chọn, chịu trách nhiệm. AI: xếp quả nhanh, gợi ý đường đi."},
  lt2:{type:"mcq", label:"Luyện tập – Câu 2", q:"Câu nào đúng?",
    o:["AI tự nghĩ ra việc để làm.","AI thay con người quyết định mọi việc.","AI do con người tạo ra để hỗ trợ một nhiệm vụ cụ thể."], a:2,
    k:"<b>C</b>. AI do con người tạo ra, làm <b>nhiệm vụ cụ thể</b> con người giao."},
  lt3:{type:"sort", label:"Luyện tập – Câu 3", q:"Mỗi câu sau đúng hay sai?", cats:["Đúng","Sai"],
    items:[["Robot hút bụi tự nghĩ ra việc dọn nhà.",1],["Dữ liệu sai làm AI cho kết quả sai.",0],["Khi AI gợi ý, em vẫn cần suy nghĩ trước khi làm theo.",0],["Nếu AI làm sai thì không ai chịu trách nhiệm.",1],["Làm ra một AI cần nhiều người cùng làm.",0]],
    k:"Đúng: câu 2, 3, 5. Sai: câu 1, 4."},
  lt4:{type:"open", label:"Luyện tập – Câu 4", q:"Em trai em nói: \"Máy nói gì cũng đúng, cứ làm theo là được!\". Em sẽ giải thích với em trai thế nào?",
    k:"Máy (AI) do con người làm ra, học từ dữ liệu nên <b>có thể sai</b>. Mình cần <b>kiểm tra</b>, hỏi người lớn và <b>tự quyết định</b>."},
  vd1:{type:"open", label:"Vận dụng", q:"Kể một công cụ có AI ở nhà em (bản đồ, trợ lí ảo, dịch…). Nó làm gì? Ai giao việc? Ai kiểm tra kết quả?",
    k:"Ví dụ: Bản đồ gợi ý đường – bố giao việc khi nhập địa chỉ – bố xem đường có hợp lí rồi mới đi."},
  vd2:{type:"open", label:"Vận dụng – Thẻ ghi nhớ", q:"Nhóm em làm một thẻ ghi nhớ \"3 việc khi dùng AI\" để dán ở góc học tập (viết 3 việc, mỗi việc 1 dòng).",
    k:"Ví dụ: ① <b>Hỏi</b> người lớn trước khi dùng. ② <b>Kiểm tra</b> kết quả AI đưa ra. ③ <b>Tự quyết định</b>, AI chỉ gợi ý."}
};
const CONCEPTS = {
  c1:{t:"AI do con người tạo ra", b:"<ul><li>AI <b>không tự sinh ra</b>. Con người <b>xác định nhiệm vụ, chuẩn bị dữ liệu, lập trình, chạy thử</b> rồi mới đưa AI vào dùng.</li><li>AI làm <b>nhiệm vụ cụ thể</b> theo quy tắc, dữ liệu con người đưa vào.</li></ul>"},
  c2:{t:"Con người điều khiển AI", b:"<ul><li>AI có thể <b>sai</b>. Người dùng phải <b>kiểm tra</b> kết quả.</li><li><b>Con người quyết định cuối cùng</b> và <b>chịu trách nhiệm</b>; AI là <b>công cụ hỗ trợ</b>.</li></ul>"},
  g2:{ghi:true, t:"Ghi bài", b:"<p class=\"gh\">1. AI do con người tạo ra</p><ul><li>Quy trình làm ra AI: <b>Nhiệm vụ → Dữ liệu → Lập trình → Chạy thử → Sử dụng</b>.</li><li>AI chỉ làm được <b>nhiệm vụ cụ thể</b> mà con người giao cho nó.</li></ul>"},
  g2b:{ghi:true, t:"Ghi bài", b:"<p class=\"gh\">2. Những người làm ra AI</p><ul><li>Kĩ sư <b>lập trình</b>, người chuẩn bị <b>dữ liệu</b>, người <b>kiểm thử</b> và người <b>dùng</b> đều góp phần làm ra AI.</li><li>Dữ liệu chuẩn bị <b>sai</b> thì AI học sai và làm <b>sai</b>.</li></ul>"},
  g3:{ghi:true, t:"Ghi bài", b:"<p class=\"gh\">3. Con người điều khiển AI</p><ul><li>AI là <b>công cụ hỗ trợ</b>, làm nhanh nhưng <b>có thể sai</b>.</li><li><b>Con người</b> kiểm tra kết quả, <b>quyết định</b> và <b>chịu trách nhiệm</b>: AI gợi ý – người quyết định.</li></ul>"},
  g4:{ghi:true, t:"Ghi bài", b:"<p class=\"gh\">Luyện tập</p><ul><li>Việc của người: <b>giao việc, kiểm tra, chịu trách nhiệm</b>.</li><li>Việc của AI: <b>làm nhanh</b> phần việc được giao.</li></ul>"},
  g5:{ghi:true, t:"Ghi bài", b:"<p class=\"gh\">Ghi nhớ</p><ul><li>AI <b>do con người tạo ra</b> và chỉ <b>hỗ trợ</b> con người.</li><li>Người dùng luôn là người <b>quyết định</b> cuối cùng.</li></ul>"}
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
    return ["AI6B1." + id + " · " + t.label, v];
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
const A=(t,ts,c)=>({title:t,tasks:ts,concept:c}), G=c=>({title:"Ghi bài",tasks:[],concept:c,ghi:true});
const STAGES = [
 {id:"mo-dau",code:"1",step:"Bước 1 · Tiết 1",title:"Khởi động",acts:[A("Robot phân loại quả",["kd","kd2"])]},
 {id:"phan-1",code:"2.1",step:"Bước 2 · Tiết 1",title:"AI do con người tạo ra",acts:[A("Hoạt động 1: Em là người lập trình",["q1","q2"]),A("Đọc hiểu: AI học từ dữ liệu",["q2b"],"c1"),G("g2")]},
 {id:"phan-2",code:"2.2",step:"Bước 2 · Tiết 1",title:"Những người làm ra AI",acts:[A("Hoạt động 2: Mỗi người một việc",["q5","q6"]),G("g2b")]},
 {id:"phan-3",code:"2.3",step:"Bước 2 · Tiết 2",title:"Con người điều khiển AI",acts:[A("Hoạt động 3: Ai quyết định cuối cùng?",["q3","q4"],"c2"),A("Hoạt động 4: Khi AI gợi ý sai",["q7","q8"]),G("g3")]},
 {id:"luyen-tap",code:"3",step:"Bước 3 · Tiết 2",title:"Luyện tập",acts:[A("Ai giao việc, ai làm, ai kiểm tra?",["lt1","lt2","lt3","lt4"]),G("g4")]},
 {id:"van-dung",code:"4",step:"Bước 4 · Tiết 2",title:"Vận dụng",acts:[A("AI ở nhà em",["vd1","vd2"]),G("g5")]}
];
/* Mục "Ghi bài" (ghi:true) ở cuối mỗi bước không làm đổi số thứ tự các hoạt động */
STAGES.forEach(st => { const real = st.acts.filter(a => !a.ghi);
  st.acts.forEach(a => {
    if (a.ghi) { a.code = "✎"; a.id = "ghi-" + st.id; return; }
    const i = real.indexOf(a);
    a.code = real.length > 1 ? st.code + "." + (i + 1) : st.code; a.id = "hd-" + a.code.replace(/\./g, "-"); }); });
window.LESSON = {STAGES, id: "ai6-bai1", title: "Bài 1. AI do con người tạo ra và điều khiển", TASKS, CONCEPTS, TASK_IDS, L, grade, countSub, summary, esc, NX_MAU, NX_CHUNG, autoComment,
  notePh: "Ví dụ: Nhóm 2 thử 3 quy tắc, thấy robot nhầm cà chua khi xếp theo màu…",
  commentPh: "Ví dụ: Nhóm nêu đúng con người kiểm tra và chịu trách nhiệm."};
})();
