/* Tạo tong-quan/bai.js: mã bài → thư mục, tên bài, số câu (chạy: node cong-cu/tao-ds-bai.js) */
const fs = require("fs"), path = require("path"), vm = require("vm");
const goc = path.join(__dirname, ".."), out = {};
function quet(d){ for (const f of fs.readdirSync(d, {withFileTypes: true})) { if (!f.isDirectory() || /^(\.|node_modules|chung|may-chu-lan)/.test(f.name)) continue;
  const p = path.join(d, f.name), c = path.join(p, "content.js");
  if (fs.existsSync(c) && fs.existsSync(path.join(p, "giaovien.html"))) { try {
    const w = {}; w.window = w; w.document = {querySelector(){return null}, getElementById(){return null}, documentElement:{}, addEventListener(){}};
    vm.runInNewContext(fs.readFileSync(c, "utf8"), Object.assign(w, {console, location: {search: ""}, localStorage: {getItem(){return null}}, navigator: {}}), {timeout: 2000});
    const L = w.LESSON; if (L && L.id) out[L.id] = [path.relative(goc, p).replace(/\\/g, "/"), String(L.title || L.ten || "").replace(/<[^>]+>/g, ""), (L.TASK_IDS || []).length, (L.TASK_IDS || []).concat(Object.keys(L.CONCEPTS || {}))];
  } catch (e) { console.error("Bỏ qua", f.name, e.message); } }
  else if (d === goc || f.name === "ai-12-tiet" || f.name === "stem") quet(p); } }
quet(goc);
fs.writeFileSync(path.join(goc, "tong-quan", "bai.js"), "/* Tự tạo bởi cong-cu/tao-ds-bai.js: mã bài → [thư mục, tên, số câu, khoá chốt] */\nwindow.DS_BAI = " + JSON.stringify(out, null, 0).replace(/\],/g, "],\n") + ";\n");
console.log(Object.keys(out).length, "bài");
