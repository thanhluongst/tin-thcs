/* Hàm tiện ích cho mô phỏng AI trên trang kiểu SGK (chép từ may-chu-lan/lop/mophong.js) + âm thanh FX gọn. */
const SIMCACHE={};
function _el(h){const d=document.createElement('div'); d.innerHTML=h.trim(); return d.firstElementChild;}
function _seg(n,opts,v){return `<div class="sseg" data-n="${n}">${opts.map(([k,l])=>`<button type="button" data-v="${k}" class="${k===v?'on':''}">${l}</button>`).join('')}</div>`;}
function _wireSeg(root,cb){root.querySelectorAll('.sseg').forEach(g=>g.querySelectorAll('button').forEach(b=>b.onclick=()=>{g.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on'); if(window.FX) FX.play('tick'); cb(g.dataset.n,b.dataset.v);}));}
function _shell(t,guide,body){return `<div class="sim"><div class="sim-h"><span class="sim-tag">🔬 Phòng thí nghiệm mô phỏng</span><h3>${t}</h3></div><p class="sim-guide">${guide}</p>${body}<p class="sim-note">Mô phỏng chỉ để minh hoạ, các con số là giả định.</p></div>`;}
function histTable(e,hist,cls){const t=e.querySelector('.sim-hist'); const head=t.querySelector('tr').outerHTML;
  t.innerHTML=head+hist.map((h,k)=>`<tr><td>${hist.length-k}</td>${h.map((v,j)=>`<td class="${cls(v,j)}">${v}</td>`).join('')}</tr>`).join('');}
function mountSims(root){root.querySelectorAll('.simslot').forEach(s=>{const id=s.dataset.sim; if(!SIMS[id]) return; let e=SIMCACHE[id]; if(!e){e=SIMS[id](); SIMCACHE[id]=e;} s.replaceWith(e);});}
window.FX=window.FX||(function(){let A;const T={tick:[880,.04],ding:[1046,.25],whoosh:[300,.18],ok:[784,.15],bad:[160,.25]};
 return {play(n){try{A=A||new AudioContext();const [f,d]=T[n]||T.tick,o=A.createOscillator(),g=A.createGain();o.frequency.value=f;if(n==='whoosh')o.frequency.exponentialRampToValueAtTime(900,A.currentTime+d);g.gain.setValueAtTime(.07,A.currentTime);g.gain.exponentialRampToValueAtTime(.001,A.currentTime+d);o.connect(g);g.connect(A.destination);o.start();o.stop(A.currentTime+d);}catch(e){}}};})();
