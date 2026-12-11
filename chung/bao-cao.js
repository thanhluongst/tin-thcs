/* Phân loại bài theo chương trình + tải file báo cáo kèm bài làm học sinh (CSV mở bằng Excel).
   Dùng chung cho trang mục lục (index.html) và thong-ke-gv.html. */
(function(){
"use strict";
const CT = {sgk: "Tin học (SGK)", ai: "Giáo dục AI 12 tiết", stem: "STEM"};
const CT_ORDER = ["sgk", "ai", "stem"];
function loai(bai){
  bai = String(bai || "");
  let m = /^ai([6-9])-bai(\d+)/.exec(bai); if (m) return {ct: "ai", khoi: m[1], so: +m[2]};
  m = /^stem-tin([6-9])/.exec(bai); if (m) return {ct: "stem", khoi: m[1], so: 0};
  m = /^tin([6-9])-bai(\d+)/.exec(bai); if (m) return {ct: "sgk", khoi: m[1], so: +m[2]};
  m = /([6-9])/.exec(bai); return {ct: /^stem/.test(bai) ? "stem" : "sgk", khoi: m ? m[1] : "?", so: 0};
}
function ten(bai, BY_ID){
  const b = BY_ID && BY_ID[bai]; if (b) return "Tin " + b.lop + " – Bài " + b.so + ". " + b.ten;
  const l = loai(bai);
  if (l.ct === "ai") return "AI " + l.khoi + " – Bài " + l.so;
  const ST = {"stem-tin6-robot-tuoi-cay": "Robot tưới cây cho vườn trường", "stem-tin7-bang-vuon-rau": "Báo cáo vườn rau sạch", "stem-tin8-trinh-chieu-binh-loc": "Giới thiệu bình lọc nước tái chế", "stem-tin9-trien-lam-luoc-su": "Triển lãm lược sử công cụ tính toán"};
  if (ST[bai]) return "STEM " + l.khoi + " – " + ST[bai];
  if (l.ct === "stem") { const s = bai.replace(/^stem-tin[6-9]-/, "").replace(/-/g, " "); return "STEM " + l.khoi + " – " + s.charAt(0).toUpperCase() + s.slice(1); }
  return bai;
}
/* thứ tự: chương trình → khối → số bài */
const key = bai => { const l = loai(bai); return CT_ORDER.indexOf(l.ct) * 1e4 + (+l.khoi || 9) * 1e3 + l.so; };
function lopOf(buoi){ const m = /^([6-9])([A-Z][A-Z0-9]*)/.exec(String(buoi || "").toUpperCase()); return m ? m[1] + m[2] : ""; }

const q = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
function save(name, lines){
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["﻿" + lines.join("\r\n")], {type: "text/csv;charset=utf-8"}));
  a.download = name.replace(/[^\w.\-]+/g, "-") + "-" + new Date().toISOString().slice(0, 10) + ".csv"; a.click();
}
/* list: [{bai, buoi}] → gọi API.getClass từng buổi, một dòng cho mỗi nhóm/HS, cột "Bài làm" gồm mọi câu đã nộp */
async function tai(list, name, pin, BY_ID, onProgress){
  const head = ["Chương trình", "Khối", "Lớp", "Bài", "Mã bài", "Mã buổi", "Nhóm / Học sinh", "Nộp lúc", "Câu đã nộp", "Đúng", "Sai", "Lời khen", "Nhận xét của GV", "Bài làm"];
  const lines = [head.map(q).join(",")];
  let i = 0;
  for (const it of list) {
    onProgress && onProgress(++i, list.length);
    const docs = await API.getClass(it.bai, it.buoi, pin);
    const l = loai(it.bai);
    docs.sort((a, b) => String(a.group).localeCompare(String(b.group), "vi", {numeric: true})).forEach(d => {
      const data = d.data || {}, sub = Object.keys(data.sub || {}).filter(k => data.sub[k]).length, cols = d.cols || data.cols || [];
      let dung = 0, sai = 0; cols.forEach(c => { const s = String(c[1] || ""); if (/✓\s*$/.test(s)) dung++; else if (/✗\s*$/.test(s)) sai++; });
      const nx = d.nx || {}, khen = Object.keys(nx).filter(k => k.indexOf("like.") === 0 && nx[k]).length;
      const nxt = Object.keys(nx).filter(k => k.indexOf("like.") !== 0 && nx[k]).map(k => k + ": " + nx[k]).join(" | ");
      const bl = cols.length ? cols.map(c => c[0] + ": " + c[1]).join(" | ")
        : Object.keys(data).filter(f => f !== "sub" && data[f] && typeof data[f] === "object").map(f => Object.keys(data[f]).map(k => k + ": " + (typeof data[f][k] === "string" ? data[f][k] : JSON.stringify(data[f][k]))).join(" | ")).filter(Boolean).join(" | ");
      lines.push([CT[l.ct], l.khoi, lopOf(it.buoi), ten(it.bai, BY_ID), it.bai, it.buoi, d.group || d.name || "", d.t ? new Date(d.t).toLocaleString("vi-VN") : "",
        sub, dung, sai, khen, nxt, bl.slice(0, 30000)].map(q).join(","));
    });
  }
  save(name, lines);
  return lines.length - 1;
}
window.BAO_CAO = {CT, CT_ORDER, loai, ten, key, lopOf, tai};
})();
