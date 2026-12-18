/* 📒 TỔNG KẾT BÀI (trang học sinh, nạp kèm từ dan-dat.js)
   Thầy cô bấm "✅ Chốt bài" ở trang Tổng quan → khoá "chot.bai" + mọi câu, ghi bài được mở.
   Máy học sinh hiện bảng: phần Ghi bài để chép vào vở + từng câu của em đúng/sai, câu sai chỉ chỗ cần sửa. */
(function(){
"use strict";
const LES = window.LESSON; if (!LES || window.GV || window.TongKet) return;
const esc = LES.esc || (s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c])));
const KEY = LES.key || (LES.id + "-v1");
const S = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch(e) { return {}; } };
let daHien = "", online = false, ON = false;
const css = document.createElement("style");
css.textContent = ".tk-nen{position:fixed;inset:0;z-index:60;background:#0008;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:20px 10px}"
  + ".tk-hop{background:#fff;color:#15302c;max-width:860px;width:100%;border-radius:16px;padding:16px 20px;box-shadow:0 20px 50px #0005}"
  + ".tk-hop h2{margin:0 0 4px;font-size:22px}.tk-hop h3{margin:16px 0 6px;font-size:18px;color:#0c665e}"
  + ".tk-ghi{border:2px solid #0c665e;border-radius:12px;padding:6px 14px;background:#f0fdfa}.tk-ghi .gh{font-weight:700;margin:8px 0 2px}"
  + ".tk-c{display:flex;gap:10px;align-items:flex-start;padding:7px 4px;border-bottom:1px solid #e2e8f0}.tk-c .i{font-size:20px;line-height:1}"
  + ".tk-c.ok .i{color:#15803d}.tk-c.sai .i{color:#b91c1c}.tk-c.chua .i{color:#92400e}.tk-c small{display:block;color:#475569}"
  + ".tk-c button,.tk-nut button{font:inherit;font-size:14px;padding:4px 10px;border:1px solid #94a3b8;border-radius:8px;background:#fff;cursor:pointer}"
  + ".tk-nut{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.tk-nut .pri{background:#0c665e;color:#fff;border-color:#0c665e}"
  + ".tk-so{display:flex;gap:14px;flex-wrap:wrap;font-weight:600;margin:6px 0}"
  + ".tk-mo{position:fixed;right:14px;bottom:70px;z-index:55;font:inherit;font-weight:700;padding:10px 14px;border:0;border-radius:999px;background:#0c665e;color:#fff;box-shadow:0 6px 20px #0004;cursor:pointer}";
document.head.appendChild(css);

function nhanCau(id){ const t = LES.TASKS[id] || {}; return String(t.label || id).replace(/<[^>]+>/g, ""); }
function cham(){
  const d = S(), out = [];
  LES.TASK_IDS.forEach(id => { let g = null; try { g = LES.grade(id, d); } catch(e) {}
    const nop = !!(d.sub && d.sub[id]);
    out.push({id, ten: nhanCau(id), loai: !g ? (nop ? "nop" : "chua") : g.ok ? "ok" : "sai", text: g ? g.text : "", nop}); });
  return out;
}
function ghiBai(){
  return Object.keys(LES.CONCEPTS || {}).filter(k => LES.CONCEPTS[k].ghi).map(k => LES.CONCEPTS[k].b || "").join("");
}
function den(id){ dong(); const s = document.querySelector('[data-task="' + id + '"]'); if (s) { s.scrollIntoView({behavior: "smooth", block: "center"}); s.style.outline = "3px solid #f59e0b"; setTimeout(() => { s.style.outline = ""; }, 4000); } }
function dong(){ const b = document.querySelector(".tk-nen"); if (b) b.remove(); }
function mo(){
  dong(); const C = cham(), n = k => C.filter(x => x.loai === k).length;
  const box = document.createElement("div"); box.className = "tk-nen"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Tổng kết bài");
  const ghi = ghiBai();
  box.innerHTML = '<div class="tk-hop"><h2>📒 Tổng kết bài: ' + esc(String(LES.title || "").replace(/<[^>]+>/g, "")) + "</h2>"
    + '<p>Thầy cô đã <b>chốt bài</b>. Em <b>chép phần Ghi bài vào vở</b>, rồi xem lại các câu của em: câu <b style="color:#b91c1c">✘</b> là chỗ cần sửa.</p>'
    + (ghi ? '<h3>✍️ Ghi bài (chép vào vở)</h3><div class="tk-ghi">' + ghi + "</div>" : "")
    + '<h3>🔎 Bài làm của em so với đáp án</h3><div class="tk-so"><span style="color:#15803d">✔ Đúng: ' + n("ok") + '</span><span style="color:#b91c1c">✘ Cần sửa: ' + n("sai") + "</span>"
    + '<span style="color:#92400e">… Chưa làm: ' + n("chua") + "</span>" + (n("nop") ? "<span>📝 Câu tự luận thầy cô xem: " + n("nop") + "</span>" : "") + "</div>"
    + C.map(x => '<div class="tk-c ' + (x.loai === "ok" ? "ok" : x.loai === "sai" ? "sai" : "chua") + '"><span class="i">' + ({ok: "✔", sai: "✘", chua: "…", nop: "📝"}[x.loai]) + "</span><div style=\"flex:1\"><b>" + esc(x.ten) + "</b>"
      + "<small>" + (x.loai === "ok" ? esc(x.text) || "Đúng" : x.loai === "sai" ? "Em làm: " + esc(x.text) + ". <b>Sai ở đây</b>: so với đáp án thầy cô đã chốt ngay dưới câu, sửa lại rồi bấm Nộp."
        : x.loai === "chua" ? "Em chưa làm câu này: làm rồi bấm Nộp." : "Câu tự luận: em đối chiếu với đáp án đã chốt và tự sửa nếu thiếu.") + "</small></div>"
      + (x.loai !== "ok" ? '<button type="button" data-den="' + esc(x.id) + '">✏️ Sửa câu này</button>' : "") + "</div>").join("")
    + '<div class="tk-nut"><button class="pri" type="button" data-lai>🔁 Em đã sửa, kiểm tra lại</button><button type="button" data-in>🖨 In / lưu PDF</button><button type="button" data-d>Đóng</button></div></div>';
  document.body.appendChild(box);
  box.querySelectorAll("[data-den]").forEach(b => b.onclick = () => den(b.dataset.den));
  box.querySelector("[data-lai]").onclick = mo;
  box.querySelector("[data-in]").onclick = () => window.print();
  box.querySelector("[data-d]").onclick = dong;
  box.addEventListener("click", e => { if (e.target === box) dong(); });
}
function nut(hien){ let b = document.querySelector(".tk-mo");
  if (!hien) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement("button"); b.type = "button"; b.className = "tk-mo"; b.textContent = "📒 Tổng kết bài"; b.onclick = mo; document.body.appendChild(b); } }
document.addEventListener("hs-rev", e => { const d = e.detail || {}, v = d.online && d.rev && d.rev["chot.bai"];
  online = !!d.online; ON = !!v; nut(ON);
  if (v && String(v) !== daHien) { daHien = String(v); const k = "tk-da|" + LES.id + "|" + v;
    let cu = null; try { cu = localStorage.getItem(k); localStorage.setItem(k, "1"); } catch(er) {}
    if (!cu) setTimeout(mo, 400); }
  if (!v) daHien = ""; });
window.TongKet = {mo};
})();
