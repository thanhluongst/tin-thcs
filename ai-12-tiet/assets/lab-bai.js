/* Gắn thẻ "Phòng thí nghiệm AI" phù hợp vào đầu phần Luyện tập của bài (dữ liệu: labs.js LAB_BAI/LABS) */
(function(){
  var m=/(ai\d-bai\d+)\/(?:index\.html|giaovien\.html)?$/.exec(location.pathname); if(!m||typeof LAB_BAI==='undefined') return;
  var X=LABS[LAB_BAI[m[1]]]; var sec=document.getElementById('luyen-tap'); if(!X||!X.u||!sec) return;
  var a=document.createElement('a'); a.href='../'+X.u; a.target='_blank'; a.rel='noopener';
  a.style.cssText='display:flex;gap:14px;align-items:center;margin:0 0 14px;padding:14px 18px;border-radius:16px;color:#fff;text-decoration:none;background:linear-gradient(135deg,'+(X.c1||'#4f46e5')+','+(X.c2||'#7c3aed')+');box-shadow:0 6px 18px rgba(0,0,0,.15)';
  a.innerHTML='<span style="font-size:38px">'+X.ic+'</span><span><b style="font-size:17px">🧪 Phòng thí nghiệm: '+X.t+'</b><br><span style="opacity:.92;font-size:14px">'+(X.d||'')+'</span><br><b style="font-size:13px">▶ Bấm để mở (tab mới) – mô phỏng chỉ để minh hoạ</b></span>';
  var h=sec.querySelector('h2,h3,.part-h,header'); if(h&&h.parentNode===sec) h.after(a); else sec.prepend(a);
})();
