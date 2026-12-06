/* Nút chuyển vai trên trang bài AI: Học sinh | Giáo viên (giáo viên đăng nhập bằng mã ở trang giáo viên) */
(function(){
  var gv=/giaovien\.html$/.test(location.pathname), q=location.search.indexOf('buoi=')>=0;
  if(q&&!gv) return; /* học sinh vào bằng link buổi học của thầy cô: không hiện */
  var d=document.createElement('div');
  d.style.cssText='position:fixed;top:54px;right:12px;z-index:60;display:flex;background:#fff;border:1px solid #cbd5e1;border-radius:999px;padding:3px;box-shadow:0 4px 14px rgba(0,0,0,.12);font:600 13px system-ui,sans-serif';
  function b(t,h,on){return '<a href="'+h+'" style="padding:5px 12px;border-radius:999px;text-decoration:none;'+(on?'background:#0f766e;color:#fff':'color:#334155')+'">'+t+'</a>';}
  d.innerHTML=b('👩‍🎓 Học sinh','index.html',!gv)+b('👩‍🏫 Giáo viên','giaovien.html',gv);
  document.body.appendChild(d);
})();
