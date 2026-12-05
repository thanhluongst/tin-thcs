(function(){var m=location.pathname.match(/ai(\d)-bai(\d+)/);if(!m||typeof VIDEO_AI=="undefined")return;var id=VIDEO_AI[m[1]+"-"+m[2]];if(!id)return;
var b=document.createElement("button");b.textContent="🎬 Video bài học";b.style.cssText="position:fixed;left:14px;bottom:14px;z-index:99999;background:#dc2626;color:#fff;border:0;border-radius:999px;padding:10px 16px;font:600 15px system-ui;box-shadow:0 4px 14px #0004;cursor:pointer";
var o=document.createElement("div");o.style.cssText="display:none;position:fixed;inset:0;z-index:100000;background:#000c;align-items:center;justify-content:center;flex-direction:column;gap:10px";
o.innerHTML='<div style="width:min(92vw,160vh);aspect-ratio:16/9"><iframe style="width:100%;height:100%;border:0;border-radius:10px" allow="autoplay;fullscreen;picture-in-picture" allowfullscreen></iframe></div><div><a href="https://youtu.be/'+id+'" target="_blank" style="color:#fff;margin-right:18px">▶ Mở trên YouTube</a><button style="padding:8px 16px;border-radius:8px;border:0;cursor:pointer">✕ Đóng</button></div>';
var f=o.querySelector("iframe");b.onclick=function(){f.src="https://www.youtube-nocookie.com/embed/"+id+"?rel=0&autoplay=1";o.style.display="flex"};
o.onclick=function(e){if(e.target==o||e.target.tagName=="BUTTON"){o.style.display="none";f.src=""}};
document.body.append(b,o)})();
