/* Hình 12 con giáp tự vẽ bằng SVG (nhìn ngang, quay mặt sang phải), kiểu chạy và "tuyệt chiêu" riêng của từng con.
   CG.ve(id, mauThan, mauPhu, phuKien) → chuỗi <svg>;  CG.hat(lop, x, y, id) → hạt hiệu ứng khi tăng tốc. */
const CG = (() => {
  const INFO = [
    {id: "ty",   ten: "Tý",   vat: "Chuột", a: "#9e9e9e", b: "#f8bbd0", chieu: "Lẻn nhanh như chớp",  kieu: "Chạy lon ton thoăn thoắt", chuc: "Nhanh như chuột — vượt mọi rào!"},
    {id: "suu",  ten: "Sửu",  vat: "Trâu",  a: "#6d4c41", b: "#efe6d2", chieu: "Trâu húc bụi mù",     kieu: "Bước chắc nịch, đầm đầm",   chuc: "Chăm như trâu, chắc chắn thắng!"},
    {id: "dan",  ten: "Dần",  vat: "Hổ",    a: "#fb8c00", b: "#fff3e0", chieu: "Hổ vồ chớp nhoáng",   kieu: "Vồ từng bước dài",          chuc: "Oai phong như hổ!"},
    {id: "mao",  ten: "Mão",  vat: "Mèo",   a: "#ffb74d", b: "#ffffff", chieu: "Mèo rắc sao lấp lánh", kieu: "Nhún nhảy uyển chuyển",     chuc: "Nhẹ nhàng mà về nhất!"},
    {id: "thin", ten: "Thìn", vat: "Rồng",  a: "#2e7d32", b: "#ffd54f", chieu: "Rồng phun lửa",       kieu: "Bay lượn uốn khúc",         chuc: "Rồng bay phượng múa!"},
    {id: "ti",   ten: "Tỵ",   vat: "Rắn",   a: "#7cb342", b: "#fff59d", chieu: "Rắn lướt cỏ",         kieu: "Trườn uốn lượn",            chuc: "Lướt êm mà nhanh!"},
    {id: "ngo",  ten: "Ngọ",  vat: "Ngựa",  a: "#8d6e63", b: "#3e2723", chieu: "Ngựa phi như gió",    kieu: "Phi nước đại",              chuc: "Mã đáo thành công!"},
    {id: "mui",  ten: "Mùi",  vat: "Dê",    a: "#bcaaa4", b: "#ffffff", chieu: "Bông len bay",        kieu: "Nhảy tưng tưng",            chuc: "Hiền lành mà giỏi giang!"},
    {id: "than", ten: "Thân", vat: "Khỉ",   a: "#a1887f", b: "#ffe0b2", chieu: "Khỉ nhào lộn",        kieu: "Chạy hai chân, vung tay",   chuc: "Lanh lợi như khỉ!"},
    {id: "dau",  ten: "Dậu",  vat: "Gà",    a: "#ff8f00", b: "#c62828", chieu: "Gà gáy, lông bay",    kieu: "Vừa chạy vừa vỗ cánh",      chuc: "Gà gáy báo tin vui!"},
    {id: "tuat", ten: "Tuất", vat: "Chó",   a: "#c69c6d", b: "#5d4037", chieu: "Chó săn in dấu chân", kieu: "Chạy vẫy đuôi",             chuc: "Trung thành, tận tụy, về đích!"},
    {id: "hoi",  ten: "Hợi",  vat: "Lợn",   a: "#f8bbd0", b: "#f06292", chieu: "Heo đất rải tiền vàng", kieu: "Lạch bạch lắc lư",         chuc: "Phú quý đủ đầy!"}
  ];
  const BY = Object.fromEntries(INFO.map(x => [x.id, x]));
  const PK = [["", "Không"], ["non", "Nón lá"], ["khan", "Khăn quàng"], ["kinh", "Kính râm"], ["vuong", "Vương miện"], ["no", "Nơ hồng"], ["hoa", "Hoa cài"]];
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  /* năm → can chi (2020 = Canh Tý) */
  const nam = y => ({can: CAN[((y - 4) % 10 + 10) % 10], giap: INFO[((y - 4) % 12 + 12) % 12]});

  const O = 'stroke="#2b2b2b" stroke-width="2" stroke-linejoin="round"';
  const dark = h => { const n = parseInt(h.slice(1), 16), f = v => Math.round(v * .6).toString(16).padStart(2, "0"); return "#" + f(n >> 16) + f(n >> 8 & 255) + f(n & 255); };
  const E = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + .9}" fill="#fff" stroke="#2b2b2b" stroke-width="1"/><circle cx="${x + .7}" cy="${y}" r="${r * .62}" fill="#1b1b1b"/><circle cx="${x + 1.3}" cy="${y - .8}" r="${r * .22}" fill="#fff"/>`;
  const L = (x, y, len, w, c, k) => `<rect class="${k}" x="${x - w / 2}" y="${y}" width="${w}" height="${len}" rx="${w / 2}" fill="${c}" stroke="#2b2b2b" stroke-width="1.6"/>`;
  const H = (d, c, w) => `<path d="${d}" fill="none" stroke="#2b2b2b" stroke-width="${w + 3}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

  /* mỗi con: hàm vẽ + điểm neo (đỉnh đầu t, mắt e, cổ n) cho phụ kiện */
  const SH = {
    ty: (a, b) => [H("M32 64 Q14 72 7 52", a, 2.5) + L(40, 70, 12, 5, a, "c2") + L(48, 70, 12, 5, a, "c1") + L(64, 70, 12, 5, a, "c1") + L(72, 70, 12, 5, a, "c2")
      + `<ellipse cx="55" cy="62" rx="26" ry="15" fill="${a}" ${O}/><ellipse cx="58" cy="69" rx="15" ry="5" fill="${b}"/>`
      + `<circle cx="76" cy="44" r="9" fill="${a}" ${O}/><circle cx="76" cy="44" r="5" fill="${b}"/>`
      + `<path d="M72 50 Q80 42 90 48 L104 58 Q96 66 82 66 Q70 64 72 50Z" fill="${a}" ${O}/><circle cx="104" cy="58" r="3" fill="#e91e63"/>`
      + E(88, 53, 2.8) + `<path d="M99 61 l11 -3 M99 62 l11 3" stroke="#444" stroke-width="1"/>`, [82, 45], [88, 53], [72, 62]],
    suu: (a, b) => [H("M22 50 Q13 60 16 72", dark(a), 2.5) + `<circle cx="16" cy="73" r="4" fill="${dark(a)}"/>`
      + L(32, 62, 18, 8, a, "c2") + L(42, 62, 18, 8, a, "c1") + L(64, 62, 18, 8, a, "c1") + L(74, 62, 18, 8, a, "c2")
      + `<ellipse cx="52" cy="56" rx="32" ry="19" fill="${a}" ${O}/><ellipse cx="50" cy="66" rx="18" ry="6" fill="${dark(a)}" opacity=".35"/>`
      + H("M81 43 Q70 32 78 24", b, 4.5) + H("M93 42 Q100 30 107 31", b, 4.5)
      + `<ellipse cx="76" cy="47" rx="7" ry="3.5" transform="rotate(-20 76 47)" fill="${a}" ${O}/><ellipse cx="88" cy="52" rx="14" ry="13" fill="${a}" ${O}/>`
      + `<ellipse cx="99" cy="59" rx="9" ry="7" fill="${b}" ${O}/><circle cx="102" cy="58" r="1.5" fill="#333"/><circle cx="97" cy="60" r="1.5" fill="#333"/>` + E(89, 48, 2.8), [88, 40], [89, 48], [76, 61]],
    dan: (a, b) => [H("M24 56 Q8 52 10 34", a, 4.5) + `<path d="M12 44 l5 1 M10 38 l5 0" stroke="#2b2b2b" stroke-width="2.5"/>`
      + L(32, 62, 15, 7, a, "c2") + L(42, 62, 15, 7, a, "c1") + L(64, 62, 15, 7, a, "c1") + L(74, 62, 15, 7, a, "c2")
      + `<ellipse cx="52" cy="58" rx="30" ry="14" fill="${a}" ${O}/><ellipse cx="54" cy="66" rx="18" ry="5" fill="${b}"/>`
      + `<path d="M38 46 l3 9 M48 44 l2 11 M58 44 l-1 11 M68 46 l-3 9" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>`
      + `<circle cx="80" cy="41" r="5" fill="${a}" ${O}/><circle cx="94" cy="40" r="5" fill="${a}" ${O}/><circle cx="88" cy="52" r="14" fill="${a}" ${O}/>`
      + `<ellipse cx="96" cy="58" rx="8" ry="6" fill="${b}"/><path d="M98 53 l5 0 l-2.5 3z" fill="#333"/><path d="M84 40 l1 5 M89 39 l0 5" stroke="#2b2b2b" stroke-width="2"/>` + E(92, 49, 2.6), [88, 39], [92, 49], [76, 58]],
    mao: (a, b) => [H("M28 58 Q10 56 13 36 Q15 28 22 30", a, 4.5)
      + L(36, 64, 15, 5, a, "c2") + L(44, 64, 15, 5, a, "c1") + L(62, 64, 15, 5, a, "c1") + L(70, 64, 15, 5, a, "c2")
      + `<ellipse cx="52" cy="60" rx="26" ry="13" fill="${a}" ${O}/><ellipse cx="54" cy="67" rx="15" ry="4.5" fill="${b}"/>`
      + `<path d="M74 43 L76 27 L85 38Z" fill="${a}" ${O}/><path d="M86 38 L95 26 L97 43Z" fill="${a}" ${O}/><path d="M77 39 L77.5 32 L82 37Z" fill="${b}"/>`
      + `<circle cx="85" cy="50" r="13" fill="${a}" ${O}/><ellipse cx="93" cy="55" rx="6" ry="4.5" fill="${b}"/><path d="M95 52 l3 0 l-1.5 2z" fill="#e91e63"/>`
      + `<path d="M92 56 l12 -2 M92 57 l12 2" stroke="#444" stroke-width="1"/>` + E(89, 48, 2.8), [85, 37], [89, 48], [73, 58]],
    thin: (a, b) => [L(36, 62, 11, 5, a, "c1") + L(64, 59, 11, 5, a, "c2")
      + `<path d="M8 66 Q22 44 38 60 T68 56 Q78 52 84 46" fill="none" stroke="#2b2b2b" stroke-width="17" stroke-linecap="round"/>`
      + `<path d="M8 66 Q22 44 38 60 T68 56 Q78 52 84 46" fill="none" stroke="${a}" stroke-width="13" stroke-linecap="round"/>`
      + `<path d="M12 68 Q24 50 38 64 T68 60" fill="none" stroke="${b}" stroke-width="3" stroke-dasharray="3 3"/>`
      + [[20, 49], [38, 52], [54, 49], [70, 47]].map(([x, y]) => `<path d="M${x - 4} ${y + 3} L${x} ${y - 6} L${x + 4} ${y + 3}Z" fill="${b}" ${O}/>`).join("")
      + H("M86 38 Q84 26 78 22", b, 2.5) + H("M92 37 Q95 26 91 19", b, 2.5)
      + `<path d="M80 40 Q92 33 104 42 L111 48 Q104 55 92 54 Q80 54 80 40Z" fill="${a}" ${O}/><path d="M106 51 Q115 56 112 65" fill="none" stroke="${b}" stroke-width="2"/>`
      + `<circle cx="109" cy="46" r="1.3" fill="#333"/>` + E(94, 43, 2.6), [90, 34], [94, 43], [81, 50]],
    ti: (a, b) => [`<path d="M8 76 Q22 60 34 74 T58 74 T82 70 Q90 66 92 62" fill="none" stroke="#2b2b2b" stroke-width="15" stroke-linecap="round"/>`
      + `<path d="M8 76 Q22 60 34 74 T58 74 T82 70 Q90 66 92 62" fill="none" stroke="${a}" stroke-width="11" stroke-linecap="round"/>`
      + [[18, 70], [30, 72], [44, 76], [58, 74], [70, 72], [82, 69]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${b}"/>`).join("")
      + `<path d="M108 62 l8 0 l3 -2.5 M116 62 l3 2.5" fill="none" stroke="#e53935" stroke-width="1.6"/>`
      + `<ellipse cx="98" cy="60" rx="11" ry="8" fill="${a}" ${O}/>` + E(101, 57, 2.4), [97, 52], [101, 57], [88, 64]],
    ngo: (a, b) => [H("M26 46 Q8 52 12 72", b, 6)
      + L(32, 58, 26, 6, a, "c2") + L(40, 58, 26, 6, a, "c1") + L(64, 58, 26, 6, a, "c1") + L(72, 58, 26, 6, a, "c2")
      + `<ellipse cx="52" cy="52" rx="28" ry="14" fill="${a}" ${O}/><path d="M68 46 L80 25 L91 30 L82 55Z" fill="${a}" ${O}/>`
      + `<path d="M84 21 l2 -8 l4 7z" fill="${a}" ${O}/><ellipse cx="95" cy="33" rx="14" ry="8" transform="rotate(25 95 33)" fill="${a}" ${O}/>`
      + `<path d="M80 22 Q71 34 68 48 L75 46 Q77 34 85 27Z" fill="${b}"/><circle cx="104" cy="40" r="1.4" fill="#333"/>` + E(91, 29, 2.4), [87, 21], [91, 29], [77, 44]],
    mui: (a, b) => {
      const C = [[34, 54, 10], [44, 47, 11], [56, 47, 11], [67, 52, 10], [50, 60, 12], [37, 62, 9], [64, 62, 9]];
      return [L(36, 62, 18, 5, a, "c2") + L(44, 62, 18, 5, a, "c1") + L(62, 62, 18, 5, a, "c1") + L(70, 62, 18, 5, a, "c2")
      + C.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${b}" ${O}/>`).join("") + C.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 1}" fill="${b}"/>`).join("")
      + `<ellipse cx="77" cy="44" rx="6" ry="3" transform="rotate(-15 77 44)" fill="${a}" ${O}/>` + H("M82 38 Q76 28 84 26 Q90 28 86 34", dark(a), 2.5)
      + `<path d="M86 57 L91 71 L95 57Z" fill="${b}" ${O}/><ellipse cx="87" cy="48" rx="10" ry="12" fill="${a}" ${O}/><circle cx="94" cy="55" r="1.2" fill="#333"/>` + E(90, 45, 2.5), [87, 36], [90, 45], [77, 56]]; },
    than: (a, b) => [H("M50 66 Q30 72 28 54 Q28 43 37 46 Q42 49 38 54", a, 3.5)
      + L(54, 70, 15, 6, a, "c1") + L(64, 70, 15, 6, a, "c2") + L(52, 48, 18, 5, a, "c1")
      + `<ellipse cx="58" cy="60" rx="14" ry="16" fill="${a}" ${O}/><ellipse cx="61" cy="63" rx="8" ry="10" fill="${b}"/>`
      + L(66, 48, 18, 5, a, "c2") + `<circle cx="53" cy="33" r="5.5" fill="${b}" ${O}/><circle cx="64" cy="34" r="13" fill="${a}" ${O}/>`
      + `<ellipse cx="69" cy="37" rx="9" ry="8" fill="${b}"/><path d="M68 42 q3 2 6 0" fill="none" stroke="#333" stroke-width="1.3"/>` + E(70, 33, 2.4), [64, 21], [70, 33], [60, 47]],
    dau: (a, b) => [`<path d="M38 50 Q20 30 30 16 Q36 34 46 44Z" fill="${b}" ${O}/><path d="M38 54 Q16 46 17 30 Q28 42 44 48Z" fill="${b}" ${O}/>`
      + L(54, 68, 16, 3.5, "#f9a825", "c1") + L(64, 68, 16, 3.5, "#f9a825", "c2")
      + `<path d="M68 48 Q72 38 78 40 L82 48Z" fill="${a}" ${O}/><ellipse cx="58" cy="56" rx="22" ry="16" fill="${a}" ${O}/>`
      + `<ellipse class="canh" cx="55" cy="55" rx="12" ry="8" fill="${b}" ${O}/>`
      + `<path d="M72 28 q2 -7 5 -2 q2 -7 5 -1 q3 -5 4 2 Z" fill="#e53935" ${O}/><circle cx="78" cy="36" r="10" fill="${a}" ${O}/>`
      + `<path d="M87 33 L96 37 L87 40Z" fill="#fbc02d" ${O}/><ellipse cx="85" cy="45" rx="2.5" ry="4" fill="#e53935"/>` + E(81, 34, 2.3), [77, 25], [81, 34], [72, 46]],
    tuat: (a, b) => [H("M26 54 Q13 46 16 33", a, 4.5)
      + L(34, 62, 15, 6, a, "c2") + L(42, 62, 15, 6, a, "c1") + L(62, 62, 15, 6, a, "c1") + L(70, 62, 15, 6, a, "c2")
      + `<ellipse cx="52" cy="58" rx="27" ry="13" fill="${a}" ${O}/><ellipse cx="46" cy="54" rx="8" ry="6" fill="${b}"/>`
      + `<ellipse cx="86" cy="48" rx="13" ry="12" fill="${a}" ${O}/><ellipse cx="98" cy="54" rx="9" ry="6" fill="${a}" ${O}/><circle cx="106" cy="52" r="3" fill="#2b2b2b"/>`
      + `<path d="M98 59 q2 6 5 1" fill="#ef5350" stroke="#2b2b2b" stroke-width="1"/>`
      + `<ellipse cx="80" cy="51" rx="5" ry="10" transform="rotate(15 80 51)" fill="${b}" ${O}/>` + E(89, 45, 2.6), [86, 36], [89, 45], [74, 57]],
    hoi: (a, b) => [`<path d="M24 54 q-7 -2 -5 -7 q4 -3 5 2 q0 5 -7 4" fill="none" stroke="${dark(a)}" stroke-width="2.2"/>`
      + L(34, 68, 11, 8, a, "c2") + L(44, 68, 11, 8, a, "c1") + L(64, 68, 11, 8, a, "c1") + L(74, 68, 11, 8, a, "c2")
      + `<ellipse cx="55" cy="56" rx="32" ry="19" fill="${a}" ${O}/><circle cx="88" cy="52" r="15" fill="${a}" ${O}/>`
      + `<path d="M80 39 L84 28 L93 38Z" fill="${b}" ${O}/><ellipse cx="102" cy="56" rx="6" ry="7" fill="${b}" ${O}/>`
      + `<ellipse cx="101" cy="54" rx="1.2" ry="2" fill="#333"/><ellipse cx="104" cy="58" rx="1.2" ry="2" fill="#333"/><circle cx="91" cy="59" r="3.2" fill="#ec407a" opacity=".45"/>` + E(92, 48, 2.6), [88, 37], [92, 48], [74, 57]]
  };
  function phuKien(k, t, e, n){
    const [x, y] = t, [ex, ey] = e, [nx, ny] = n;
    if (k === "non") return `<path d="M${x - 17} ${y + 3} L${x} ${y - 14} L${x + 17} ${y + 3} Q${x} ${y + 7} ${x - 17} ${y + 3}Z" fill="#f1d58a" ${O}/><path d="M${x - 8} ${y - 1} L${x} ${y - 14} L${x + 8} ${y - 1}" fill="none" stroke="#c9a54e" stroke-width="1"/>`;
    if (k === "vuong") return `<path d="M${x - 9} ${y + 1} L${x - 10} ${y - 9} L${x - 4.5} ${y - 4} L${x} ${y - 12} L${x + 4.5} ${y - 4} L${x + 10} ${y - 9} L${x + 9} ${y + 1}Z" fill="#ffd54f" ${O}/><circle cx="${x}" cy="${y - 3}" r="1.8" fill="#e53935"/>`;
    if (k === "no") return `<g transform="translate(${x + 6} ${y - 1})"><path d="M0 0 L-9 -6 L-9 6Z M0 0 L9 -6 L9 6Z" fill="#f06292" ${O}/><circle r="3" fill="#ec407a" stroke="#2b2b2b" stroke-width="1.5"/></g>`;
    if (k === "hoa") return `<g transform="translate(${x + 4} ${y - 2})">${[0, 72, 144, 216, 288].map(d => `<circle cx="${Math.cos(d / 57.3) * 4.5}" cy="${Math.sin(d / 57.3) * 4.5}" r="3.3" fill="#ff80ab" stroke="#2b2b2b" stroke-width="1"/>`).join("")}<circle r="2.6" fill="#ffd54f"/></g>`;
    if (k === "kinh") return `<path d="M${ex - 5} ${ey - 1} L${ex - 15} ${ey - 3}" stroke="#111" stroke-width="1.8"/><ellipse cx="${ex + 1}" cy="${ey}" rx="5.5" ry="4.5" fill="#1a1a1a" fill-opacity=".9" stroke="#111" stroke-width="1.2"/><path d="M${ex - 1} ${ey - 2} l3 0" stroke="#90caf9" stroke-width="1.2"/>`;
    if (k === "khan") return `<path d="M${nx - 6} ${ny + 2} l-9 11 l7 2Z" fill="#c62828" ${O}/><path d="M${nx - 8} ${ny - 5} Q${nx} ${ny + 3} ${nx + 8} ${ny - 5} L${nx + 8} ${ny + 1} Q${nx} ${ny + 9} ${nx - 8} ${ny + 1}Z" fill="#e53935" ${O}/>`;
    return "";
  }
  function ve(id, a, b, k){
    const f = SH[id] || SH.ty, i = BY[id] || INFO[0];
    const [s, t, e, n] = f(a || i.a, b || i.b);
    return `<svg class="cg kieu-${id}" viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg"><g class="than">${s}${phuKien(k, t, e, n)}</g></svg>`;
  }
  /* hạt tuyệt chiêu (khi tăng tốc): lop = phần tử position:relative, x,y = px trong lop */
  function hat(lop, x, y, id){
    const s = document.createElement("i"); s.className = "hat hat-" + id;
    s.style.left = x + "px"; s.style.top = (y + (Math.random() - .5) * 18) + "px";
    s.style.setProperty("--dy", ((Math.random() - .5) * 30) + "px");
    lop.appendChild(s); setTimeout(() => s.remove(), 900);
  }
  return {INFO, BY, PK, nam, ve, hat};
})();
