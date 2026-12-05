# Chụp "sản phẩm hoàn chỉnh" từng hoạt động của bài AI kiểu SGK để chèn vào KHBD.
# Cần máy chủ tĩnh ở http://localhost:8765 (gốc tin-thcs). Chạy: python ai-12-tiet/chup-sanpham.py [ai6-bai1 ...]
import sys, os, re, glob
from playwright.sync_api import sync_playwright

GOC = os.path.dirname(os.path.abspath(__file__))
DIRS = sys.argv[1:] or sorted(os.path.basename(os.path.dirname(p)) for p in glob.glob(os.path.join(GOC, "ai*-bai*", "content.js")))

DIEN = r"""() => {
  const Ls = window.LESSON, key = Ls.key || (Ls.id + "-v1");
  const S = {name:"Nhóm 1", ans:{}, sub:{}, mcq:{}, sort:{}, match:{}, order:{}, t:Date.now(), rev:{}, note:{}, teacher:false, groups:{}, active:"g1", ngroups:8};
  const txt = h => { const d = document.createElement("div"); d.innerHTML = h || ""; return d.textContent.trim(); };
  for (const id of Ls.TASK_IDS) { const t = Ls.TASKS[id]; if (!t) continue;
    if (t.type === "mcq") S.mcq[id] = t.a;
    else if (t.type === "sort") { S.sort[id] = {}; t.items.forEach((x, i) => S.sort[id][i] = x[1]); }
    else if (t.type === "match") { S.match[id] = {}; t.items.forEach((x, i) => S.match[id][i] = String(x[1])); }
    else if (t.type === "order") S.order[id] = t.ans.slice();
    else S.ans[id] = txt(t.k).slice(0, 300);
    S.sub[id] = true; S.rev[id] = true; }
  localStorage.setItem(key, JSON.stringify(S)); return key; }"""

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 900, "height": 1000})
    for d in DIRS:
        url = "http://localhost:8765/ai-12-tiet/%s/" % d
        pg.goto(url); pg.wait_for_load_state("networkidle")
        pg.evaluate(DIEN); pg.reload(); pg.wait_for_load_state("networkidle")
        # chạy mô phỏng: bấm nút ▶ đầu tiên trong mỗi mô phỏng
        for btn in pg.query_selector_all(".act button"):
            try:
                t = btn.inner_text()
                if re.match(r"^\s*(▶|🛒)", t) and btn.is_visible(): btn.click(timeout=1000)
            except Exception: pass
        pg.wait_for_timeout(6000)
        out = os.path.join(GOC, d, "khbd"); os.makedirs(out, exist_ok=True)
        for f in glob.glob(os.path.join(out, "*.jpg")): os.remove(f)
        pg.add_style_tag(content="nav,.tabs,.stage-nav,.fab,.float,[class*=float],[class*=sticky]{visibility:hidden!important}")
        pg.evaluate("""() => { for (const e of document.querySelectorAll('body *')) { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') e.style.visibility = 'hidden'; } }""")
        ghi = pg.evaluate("() => window.LESSON.STAGES.flatMap(s => s.acts.map(a => !!a.ghi))")
        acts = [a for a in pg.query_selector_all(".act") if not a.evaluate("e => !!e.closest('#theo-doi,#app,[hidden]')")]
        n = 0
        for i, a in enumerate(acts):
            if i < len(ghi) and ghi[i]: continue
            if not a.is_visible(): continue
            box = a.bounding_box()
            if not box or box["height"] < 40: continue
            a.screenshot(path=os.path.join(out, "h%d.jpg" % i), type="jpeg", quality=62)
            n += 1
        print(d, len(acts), len(ghi), n)
    b.close()
