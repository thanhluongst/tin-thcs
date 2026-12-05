/* Âm thanh tự tổng hợp (Web Audio, không cần file) + pháo giấy + gọi máy chủ — dùng chung cho trang học sinh và giáo viên */
const FX = (() => {
  let c = null, on = true; try { on = localStorage.getItem("dua-am") !== "tat"; } catch(e) {}
  const ac = () => { if (!c) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; c = new A(); } if (c.state === "suspended") c.resume(); return c; };
  function tone(f, t0, d, type, v, f2){ const x = ac(); if (!x) return; const t = x.currentTime + t0, o = x.createOscillator(), g = x.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v || .14, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(x.destination); o.start(t); o.stop(t + d + .05); }
  const S = {
    dem: () => tone(660, 0, .18, "square", .08),
    di: () => { tone(990, 0, .45, "square", .09); tone(1320, .05, .4, "triangle", .06); },
    dung: () => { tone(784, 0, .12, "triangle", .12); tone(1175, .1, .25, "triangle", .12); },
    sai: () => { tone(220, 0, .3, "sawtooth", .07, 140); },
    rao: () => { tone(520, 0, .1, "triangle", .1); tone(520, .14, .1, "triangle", .1); },
    nhat: () => [523, 659, 784, 1047, 1319].forEach((f, k) => tone(f, k * .11, .4, "triangle", .12)),
    vao: () => { tone(523, 0, .1, "triangle", .1); tone(784, .09, .18, "triangle", .1); }
  };
  return {play(n){ if (on) try { S[n] && S[n](); } catch(e) {} }, get on(){ return on; },
    toggle(){ on = !on; try { localStorage.setItem("dua-am", on ? "bat" : "tat"); } catch(e) {} return on; }};
})();
document.addEventListener("pointerdown", () => { try { FX.play(""); } catch(e) {} }, {once: true});

function confetti(n){
  const cv = document.createElement("canvas"); cv.className = "fxcanvas"; document.body.appendChild(cv);
  const W = cv.width = innerWidth, H = cv.height = innerHeight, g = cv.getContext("2d");
  const col = ["#e53935", "#f4b400", "#43a047", "#1e88e5", "#8e24aa", "#fb8c00", "#ec407a"];
  const P = [...Array(n || 180)].map(() => ({x: W / 2 + (Math.random() - .5) * W * .6, y: H * .3, vx: (Math.random() - .5) * 15, vy: -Math.random() * 14 - 4,
    r: Math.random() * 6 + 4, c: col[Math.floor(Math.random() * col.length)], a: Math.random() * 6, va: (Math.random() - .5) * .3}));
  const t0 = performance.now();
  (function fr(t){ const k = (t - t0) / 3000; g.clearRect(0, 0, W, H);
    P.forEach(p => { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; g.save(); g.globalAlpha = Math.max(0, 1 - k);
      g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; g.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); g.restore(); });
    if (k < 1) requestAnimationFrame(fr); else cv.remove(); })(t0);
}
async function goi(action, p){
  const r = await fetch("/dua/api", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(Object.assign({action}, p || {}))});
  const j = await r.json(); if (!j.ok) throw new Error(j.error || "Lỗi máy chủ"); return j;
}
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, ch => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[ch]));
const fmt = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
/* nền đồi núi (SVG tự vẽ) */
const DOI = "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="100" preserveAspectRatio="none" viewBox="0 0 400 100"><path d="M0 100 L0 60 Q50 10 110 55 Q160 20 220 50 Q290 0 340 45 Q370 30 400 60 L400 100Z" fill="#81c784"/><path d="M0 100 L0 80 Q70 45 140 78 Q220 50 300 80 Q350 62 400 80 L400 100Z" fill="#66bb6a"/><circle cx="60" cy="72" r="9" fill="#388e3c"/><rect x="58" y="78" width="4" height="12" fill="#6d4c41"/><circle cx="262" cy="70" r="11" fill="#2e7d32"/><rect x="260" y="78" width="4" height="14" fill="#6d4c41"/></svg>') + "\")";
