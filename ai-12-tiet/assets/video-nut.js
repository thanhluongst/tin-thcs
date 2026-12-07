(function(){var m=location.pathname.match(/ai(\d)-bai(\d+)/);if(!m||typeof VIDEO_AI=="undefined")return;var id=VIDEO_AI[m[1]+"-"+m[2]];if(!id)return;
var b=document.createElement("button");b.type="button";b.innerHTML="🎬 <b>Video bài học</b> <span style=\"font-weight:400;opacity:.9\">– xem cùng cả lớp ở đầu tiết</span>";b.style.cssText="display:block;margin:12px auto 0;max-width:900px;width:calc(100% - 24px);text-align:left;background:#dc2626;color:#fff;border:0;border-radius:12px;padding:10px 16px;font:15px system-ui;cursor:pointer";
var o=document.createElement("div");o.style.cssText="display:none;position:fixed;inset:0;z-index:100000;background:#000c;align-items:center;justify-content:center;flex-direction:column;gap:10px";
o.innerHTML='<div style="width:min(92vw,160vh);aspect-ratio:16/9"><iframe style="width:100%;height:100%;border:0;border-radius:10px" allow="autoplay;fullscreen;picture-in-picture" allowfullscreen></iframe></div><div><a href="https://youtu.be/'+id+'" target="_blank" style="color:#fff;margin-right:18px">▶ Mở trên YouTube</a><button style="padding:8px 16px;border-radius:8px;border:0;cursor:pointer">✕ Đóng</button></div>';
var f=o.querySelector("iframe");b.onclick=function(){f.src="https://www.youtube-nocookie.com/embed/"+id+"?rel=0&autoplay=1";o.style.display="flex"};
o.onclick=function(e){if(e.target==o||e.target.tagName=="BUTTON"){o.style.display="none";f.src=""}};
var h=document.querySelector("header.hero")||document.querySelector("header");if(h)h.after(b);else document.body.prepend(b);document.body.append(o)})();

/* Video khởi động (Shorts 9:16) gắn vào hoạt động Khởi động */
(function(){var m=location.pathname.match(/ai(\d)-bai(\d+)/);if(!m||typeof VIDEO_KD=="undefined")return;var id=VIDEO_KD[m[1]+"-"+m[2]];if(!id)return;
var s=document.getElementById("mo-dau");if(!s)return;var h=s.querySelector(".part-head");
var d=document.createElement("div");d.className="kd-video";d.style.cssText="margin:10px 0 14px;text-align:center";
d.innerHTML='<div style="font-weight:700;margin-bottom:6px">🎬 Video khởi động – xem rồi trả lời câu hỏi</div><div style="position:relative;width:min(100%,340px);aspect-ratio:9/16;margin:0 auto;border-radius:14px;overflow:hidden;background:#000 url(https://i.ytimg.com/vi/'+id+'/hqdefault.jpg) center/cover;cursor:pointer"><span style="position:absolute;inset:0;display:grid;place-items:center;font-size:64px;color:#fff;text-shadow:0 2px 8px #000">▶</span></div><a href="https://youtube.com/shorts/'+id+'" target="_blank" rel="noopener" style="font-size:14px">Mở trên YouTube</a>';
var box=d.children[1];box.onclick=function(){box.innerHTML='<iframe style="width:100%;height:100%;border:0" src="https://www.youtube-nocookie.com/embed/'+id+'?rel=0&autoplay=1" allow="autoplay;fullscreen" allowfullscreen></iframe>';};
if(h)h.after(d);else s.prepend(d)})();
