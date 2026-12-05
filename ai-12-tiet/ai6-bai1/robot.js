/* Mô phỏng robot phân loại quả – chỉ để minh hoạ. <div data-robot="trong|laptrinh|kiemtra"> */
(function(){
"use strict";
const FR=[{e:"🍎",n:"táo",c:"đỏ",h:"tròn"},{e:"🍅",n:"cà chua",c:"đỏ",h:"tròn"},{e:"🍌",n:"chuối",c:"vàng",h:"dài"},{e:"🍋",n:"chanh",c:"vàng",h:"tròn"},{e:"🍐",n:"lê",c:"xanh",h:"tròn"},{e:"🥒",n:"dưa leo",c:"xanh",h:"dài"}];
const BASK=[{e:"🍎",n:"Rổ táo",k:"táo"},{e:"🍌",n:"Rổ chuối",k:"chuối"},{e:"🍐",n:"Rổ lê",k:"lê"}];
/* Quy tắc: trả về chỉ số rổ (0..2) */
const RULES={
  none:{t:"(Chưa có quy tắc)",f:()=>Math.floor(Math.random()*3)},
  mau:{t:"Theo MÀU: đỏ → rổ táo, vàng → rổ chuối, xanh → rổ lê",f:x=>({"đỏ":0,"vàng":1,"xanh":2})[x.c]},
  hinh:{t:"Theo HÌNH: tròn → rổ táo, dài → rổ chuối",f:x=>x.h==="tròn"?0:1},
  dulieu:{t:"Học từ 100 ảnh mỗi loại quả (có cả ảnh cà chua)",f:x=>({"táo":0,"chuối":1,"lê":2})[x.n]??-1}
};
const css=`.rb{border:2px solid #b2dfdb;border-radius:14px;background:linear-gradient(#e0f7fa,#fff);padding:12px;display:grid;gap:10px;font-size:15px}
.rb-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.rb-top select{font:inherit;padding:5px 8px;border-radius:8px;max-width:100%}
.rb-belt{position:relative;height:84px;background:repeating-linear-gradient(90deg,#455a64 0 18px,#546e7a 18px 36px);border-radius:10px;overflow:hidden}
.rb-belt.run{animation:rbm .6s linear infinite}@keyframes rbm{to{background-position:36px 0}}
.rb-bot{position:absolute;right:8px;top:6px;font-size:52px;transition:transform .2s}.rb-bot.think{transform:rotate(-12deg) scale(1.08)}
.rb-q{position:absolute;left:10px;top:18px;display:flex;gap:6px;font-size:38px}
.rb-bas{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.rb-b{border:2px dashed #8d6e63;border-radius:0 0 30px 30px;background:#fff8e1;min-height:96px;padding:6px;text-align:center}
.rb-b h4{margin:0 0 4px;font-size:14px}.rb-b .in{font-size:30px;line-height:1.2;display:flex;flex-wrap:wrap;justify-content:center;gap:2px}
.rb-b .in span{cursor:default;transition:transform .2s}.rb-b .in span.bad{outline:3px solid #e53935;border-radius:50%}
.rb.ck .rb-b .in span{cursor:pointer}.rb.ck .rb-b .in span:hover{transform:scale(1.25)}
.rb-msg{min-height:1.5em;font-weight:600;text-align:center}.rb-msg.ok{color:#2e7d32}.rb-msg.no{color:#c62828}
.rb-fly{position:fixed;font-size:38px;pointer-events:none;transition:all .55s cubic-bezier(.4,1.4,.6,1);z-index:50}
.rb-tb{border-collapse:collapse;width:100%;font-size:14px}.rb-tb td,.rb-tb th{border:1px solid #cfd8dc;padding:3px 6px;text-align:center}
.rb-note{font-size:12px;color:#607d8b;text-align:right}`;
if(!document.getElementById("rb-css")){const s=document.createElement("style");s.id="rb-css";s.textContent=css;document.head.appendChild(s);}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let AC;function beep(f,d){try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.value=.06;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d);}catch(e){}}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

function Robot(root){
  const mode=root.dataset.robot, ck=mode==="kiemtra";
  const opts=mode==="laptrinh"?["mau","hinh","dulieu"]:["none"];
  root.className="rb"+(ck?" ck":"");
  root.innerHTML=`<div class="rb-top">${mode==="laptrinh"?`<label><b>Quy tắc em cài cho robot:</b> <select>${opts.map(k=>`<option value="${k}">${RULES[k].t}</option>`).join("")}</select></label>`:ck?`<b>Robot đã xếp xong theo màu. Em là cô bán hàng: bấm vào quả bị xếp nhầm để lấy ra.</b>`:`<b>Robot vừa bật lên – chưa ai cài quy tắc.</b>`}
   ${ck?`<button class="btn primary" data-go type="button">🛒 Mang ra chợ</button>`:`<button class="btn primary" data-go type="button">▶ Chạy robot</button>`}<button class="btn" data-rs type="button">↺ Làm lại</button></div>
   <div class="rb-belt"><div class="rb-q"></div><div class="rb-bot">🤖</div></div>
   <div class="rb-bas">${BASK.map(b=>`<div class="rb-b"><h4>${b.e} ${b.n}</h4><div class="in"></div></div>`).join("")}</div>
   <div class="rb-msg" aria-live="polite"></div>
   ${mode==="laptrinh"?`<table class="rb-tb"><thead><tr><th>Lần</th><th>Quy tắc</th><th>Xếp đúng</th><th>Xếp nhầm</th></tr></thead><tbody></tbody></table>`:""}
   <div class="rb-note">Mô phỏng chỉ để minh hoạ · tình huống giả định</div>`;
  const $=s=>root.querySelector(s), q=$(".rb-q"), bot=$(".rb-bot"), belt=$(".rb-belt"), msg=$(".rb-msg"), ins=[...root.querySelectorAll(".rb-b .in")];
  let busy=false, runs=0;
  const say=(t,c)=>{msg.textContent=t;msg.className="rb-msg"+(c?" "+c:"");};
  function reset(){busy=false;belt.classList.remove("run");ins.forEach(i=>i.innerHTML="");q.innerHTML="";
    if(ck){/* rổ đã xếp sẵn theo màu: có lẫn cà chua (đỏ) trong rổ táo, chanh (vàng) trong rổ chuối, dưa leo (xanh) trong rổ lê */
      const put=(i,arr)=>arr.forEach(n=>{const f=FR.find(x=>x.n===n),s=document.createElement("span");s.textContent=f.e;s.title=f.n;s.dataset.n=n;ins[i].appendChild(s);});
      put(0,shuffle(["táo","táo","cà chua","táo","cà chua"]));put(1,shuffle(["chuối","chanh","chuối"]));put(2,shuffle(["lê","dưa leo","lê"]));
      say("Có quả bị xếp nhầm! Hãy tìm và lấy ra.");}
    else {q.innerHTML=shuffle([...FR,...FR]).slice(0,8).map(f=>`<span>${f.e}</span>`).join("");say("Bấm ▶ Chạy robot.");}}
  if(ck) root.addEventListener("click",e=>{const s=e.target.closest(".rb-b .in span");if(!s)return;
    const i=ins.indexOf(s.parentNode), good=BASK[i].k===s.dataset.n;
    if(good){s.classList.add("bad");beep(200,.15);say("Quả "+s.title+" đúng rổ rồi, không cần lấy ra!","no");setTimeout(()=>s.classList.remove("bad"),600);}
    else {beep(880,.1);s.style.transform="scale(0)";setTimeout(()=>s.remove(),200);say("Đã lấy "+s.title+" ra. Còn quả nào nhầm không?","ok");}});
  async function run(){
    if(ck){const left=ins.flatMap((b,i)=>[...b.children].filter(s=>BASK[i].k!==s.dataset.n));
      if(left.length){left.forEach(s=>s.classList.add("bad"));beep(160,.4);say("Ôi! Còn "+left.length+" quả nhầm (khoanh đỏ). Khách mua nhầm – người bán chịu trách nhiệm!","no");}
      else {beep(660,.1);setTimeout(()=>beep(990,.2),120);say("Tuyệt! Con người kiểm tra kĩ trước khi bán – rổ quả đã đúng.","ok");}
      return;}
    if(busy)return; if(!q.children.length)reset(); busy=true; belt.classList.add("run");
    const key=mode==="laptrinh"?$("select").value:"none", R=RULES[key]; let ok=0,bad=0;
    say(key==="none"?"Robot… không biết phải làm gì 🤔":"Robot đang xếp theo quy tắc của em…");
    while(q.children.length){
      const s=q.firstElementChild, f=FR.find(x=>x.e===s.textContent);
      bot.classList.add("think");await wait(250);bot.classList.remove("think");
      let bi=R.f(f); const unk=bi===-1||bi==null; if(unk) bi=0;
      const r1=s.getBoundingClientRect(), r2=ins[bi].getBoundingClientRect(), fl=document.createElement("span");
      fl.className="rb-fly";fl.textContent=f.e;fl.style.left=r1.left+"px";fl.style.top=r1.top+"px";document.body.appendChild(fl);s.remove();
      await wait(20);fl.style.left=(r2.left+r2.width/2-18)+"px";fl.style.top=(r2.top+20)+"px";await wait(560);fl.remove();
      if(unk){bad++;beep(140,.15);continue;}/* quả lạ không có rổ: bỏ ra ngoài */
      const t=document.createElement("span");t.textContent=f.e;t.title=f.n;ins[bi].appendChild(t);
      const right=BASK[bi].k===f.n; if(right){ok++;beep(700,.06);} else {bad++;t.classList.add("bad");beep(180,.12);}
    }
    belt.classList.remove("run");busy=false;
    if(key==="none") say("Robot xếp lung tung: AI không tự biết phải làm gì.","no");
    else say(`Xếp đúng ${ok}, nhầm ${bad}. ${bad?"Quả khoanh đỏ bị xếp nhầm – thử quy tắc khác!":"Rất tốt!"}`,bad?"no":"ok");
    if(mode==="laptrinh"){runs++;const tb=$("tbody");tb.insertAdjacentHTML("beforeend",`<tr><td>${runs}</td><td>${RULES[key].t.split(":")[0]}</td><td>${ok}</td><td>${bad}</td></tr>`);while(tb.rows.length>6)tb.deleteRow(0);}
  }
  $("[data-go]").addEventListener("click",run); $("[data-rs]").addEventListener("click",reset);
  if(mode==="laptrinh") $("select").addEventListener("change",reset);
  reset();
}
document.querySelectorAll("[data-robot]").forEach(Robot);
})();
