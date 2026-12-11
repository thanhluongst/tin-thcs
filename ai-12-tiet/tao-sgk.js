/* Sinh bài AI kiểu SGK (trang HS + GV điều khiển) từ lan/<dir>/noidung.js + mophong.js + <dir>/them.js (bổ sung viết tay).
   Chạy: node ai-12-tiet/tao-sgk.js [ai7-bai1 ...]   (không đối số = mọi bài trừ ai6-bai1 làm tay) */
const fs=require('fs'),path=require('path');
const ROOT=__dirname, TPL=path.join(ROOT,'ai6-bai1');
const CDAI=JSON.parse(fs.readFileSync(path.join(ROOT,'..','cong-cu','ma-tran','chuyen-de-ai.json'),'utf8'));
const tplI=fs.readFileSync(path.join(TPL,'index.html'),'utf8').replace(/\r/g,''), tplG=fs.readFileSync(path.join(TPL,'giaovien.html'),'utf8').replace(/\r/g,'');
const fnsSrc=fs.readFileSync(path.join(TPL,'content.js'),'utf8').replace(/\r/g,'');
const FNS=fnsSrc.slice(fnsSrc.indexOf('const TASK_IDS'),fnsSrc.indexOf('const A=(t,ts,c)'));
const TAIL=fnsSrc.slice(fnsSrc.indexOf('/* Mục "Ghi bài"'));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const strip=s=>String(s||'').replace(/<[^>]+>/g,'');
const J=JSON.stringify;
/* viết tắt dùng trong them.js: M=trắc nghiệm, O=tự luận, S=xếp nhóm, D=đúng/sai, G=ghép, R=sắp thứ tự */
const HELP=`const M=(q,o,a,k)=>({type:'mcq',q,o,a,k:'<b>'+'ABCD'[a]+'</b>. '+k}),O=(q,k)=>({type:'open',q,k}),
S=(q,cats,items,k)=>({type:'sort',q,cats,items,k}),D=(q,items,k)=>({type:'sort',q:q||'Mỗi câu sau đúng hay sai?',cats:['Đúng','Sai'],items:items.map(x=>[x[0],x[1]?0:1]),k}),
G=(q,items,opts,ok,k)=>({type:'match',q,items:items.map((t,i)=>[(i+1)+') '+t,ok[i]]),opts:opts.map((o,i)=>'abcdefgh'[i]+') '+o),ph:'Chọn…',k}),
R=(q,arr,start,k)=>{const items={};arr.forEach((t,i)=>items['abcdefgh'[i]]=t);return {type:'order',q,items,start,ans:arr.map((t,i)=>'abcdefgh'[i]),k};};
`;
const LET='ABCDEFGH';

function load(dir){
  const n=fs.readFileSync(path.join(ROOT,'lan',dir,'noidung.js'),'utf8');
  const f=new Function('window','document',n+';return {BAI,STEPS,GHIBAI:typeof GHIBAI!=="undefined"?GHIBAI:null}');
  return f({}, {querySelector(){return null},querySelectorAll(){return[]}});
}
/* chuyển một câu kiểu LAN sang kiểu SGK */
function conv(q,lab){
  const L=lab, ans=q.ans;
  if(q.type==='single'){const k=q.ok!=null?`<b>${LET[q.ok]}</b>. ${q.opts[q.ok]}`+(q.why?' '+q.why:''):'';
    return q.ok!=null?{type:'mcq',label:L,q:q.q,o:q.opts,a:q.ok,k}:{type:'open',label:L,q:q.q+' ('+q.opts.join(' / ')+')',k:ans||'Học sinh nêu ý kiến, có lí do.'};}
  if(q.type==='multi'){if(!q.ok)return{type:'open',label:L,q:q.q+' '+q.opts.join('; '),k:ans||'Học sinh nêu ý kiến.'};
    return {type:'sort',label:L,q:(q.q||'')+' Xếp mỗi ý vào cột phù hợp.',cats:['Đúng / Nên chọn','Sai / Không chọn'],items:q.opts.map((o,i)=>[o,q.ok.includes(i)?0:1]),
      k:'Nên chọn: '+q.ok.map(i=>q.opts[i]).join('; ')+'.'};}
  if(q.type==='tf') return {type:'sort',label:L,q:q.q||'Mỗi câu sau đúng hay sai?',cats:['Đúng','Sai'],items:q.items.map(x=>[x.t,x.a==='T'?0:1]),
      k:'Đúng: '+q.items.filter(x=>x.a==='T').map(x=>strip(x.t)).join('; ')+'.'};
  if(q.type==='sort'){const keys=Object.keys(q.cols);return {type:'sort',label:L,q:q.q,cats:keys.map(k=>q.cols[k]),items:q.items.map(x=>[x.t,keys.indexOf(x.a)]),
      k:keys.map(k=>'<b>'+q.cols[k]+'</b>: '+q.items.filter(x=>x.a===k).map(x=>strip(x.t)).join('; ')).join('. ')+'.'};}
  if(q.type==='match'){const ab='abcdefgh';
    return {type:'match',label:L,q:q.q,items:q.items.map((t,i)=>[(i+1)+') '+strip(t),q.ok[i]+1]),opts:q.opts.map((o,i)=>ab[i]+') '+strip(o)),ph:'Chọn…',
      k:q.items.map((t,i)=>(i+1)+'–'+ab[q.ok[i]]).join(', ')+'.'};}
  if(q.type==='text'||q.type==='decl') return {type:'open',label:L,q:q.q||'Em khai báo việc sử dụng AI (nếu có).',k:ans||'Học sinh tự trình bày; GV nhận xét.'};
  return null;
}
function stageOf(hd){hd=hd||'';if(/Tổng kết/i.test(hd))return 'vd';if(/Mở đầu|Khởi động/i.test(hd))return 'kd';if(/Luyện tập/i.test(hd))return 'lt';if(/Vận dụng/i.test(hd))return 'vd';return 'ht';}
const tietOf=hd=>((hd||'').match(/Tiết\s*(\d)/)||[])[1];

function build(dir){
  const {BAI,STEPS,GHIBAI}=load(dir), lop=String(BAI.lop), so=String(BAI.so);
  const them=fs.existsSync(path.join(ROOT,dir,'them.js'))?new Function(HELP+fs.readFileSync(path.join(ROOT,dir,'them.js'),'utf8')+';return THEM')():{};
  const info=(CDAI[lop]||[]).find(x=>String(x.so)===so)||{ma:[],yc:{}};
  const ai=fs.readFileSync(path.join(ROOT,'assets','ai-lop.js'),'utf8');
  const TASKS={},CON={},sections=[],usedSims=new Set(),labs=new Set();
  let hasRobotLab=false;
  /* gom các bước thành phần */
  const steps=STEPS.filter(s=>s.qs&&s.k!=='wel');
  const real=steps;
  let nHT=0, tn=0;
  real.forEach((s,si)=>{
    const st=stageOf(s.hd), idx=STEPS.indexOf(s);
    const code=st==='kd'?'1':st==='lt'?'3':st==='vd'?'4':'2.'+(++nHT);
    const sid=st==='kd'?'mo-dau':st==='lt'?'luyen-tap':st==='vd'?'van-dung':'phan-'+nHT;
    let sec=sections.find(x=>x.id===sid);
    if(!sec){sec={id:sid,code,title:st==='kd'?'Khởi động':st==='lt'?'Luyện tập':st==='vd'?'Vận dụng':s.t,tiet:tietOf(s.hd),acts:[],ghi:[]};sections.push(sec);}
    const act={title:s.t.replace(/^(Luyện tập|Vận dụng)(\s*–\s*(Luyện tập|Vận dụng))?\s*:\s*/,''),hd:(s.hd||'').split('·')[0].trim(),reading:s.story||'',items:[],tasks:[]};
    let k=0;
    (s.qs||[]).forEach(q=>{
      if(q.type==='sim'){ if(/^lab_/.test(q.sim)) labs.add(q.sim.slice(4)); else {usedSims.add(q.sim);act.items.push({sim:q.sim});} return;}
      const id='t'+(++tn), t=conv(q,act.hd+' – Câu '+(++k));
      if(!t) return; TASKS[id]=t; act.items.push({task:id}); act.tasks.push(id);
    });
    sec.acts.push(act);
    /* ghi bài: lấy mục GHIBAI ứng với bước, nếu không có thì lấy key */
    if(st!=='kd'){const m=GHIBAI&&GHIBAI.muc.filter(x=>x.step===idx);
      let b='';(m&&m.length?m:[{h:s.t,it:s.key||[]}]).forEach(x=>{b+=`<p class="gh">${x.h}</p><ul>${(x.it||[]).map(i=>`<li>${i}</li>`).join('')}${x.flow?`<li>${x.flow.join(' → ')}</li>`:''}${x.tb?'':''}</ul>`;});
      sec.ghi.push(b);}
  });
  /* bổ sung viết tay: THEM={sid:[{after?,title,hd,reading,tasks:{id:{..}}}]} */
  Object.entries(them.acts||{}).forEach(([sid,arr])=>{let sec=sections.find(x=>x.id===sid);
    if(!sec){const m=sid.match(/^phan-(\d+)$/);sec={id:sid,code:sid==='luyen-tap'?'3':sid==='van-dung'?'4':'2',ord:arr.ord,title:arr.title||(sid==='luyen-tap'?'Luyện tập':sid==='van-dung'?'Vận dụng':sid),tiet:arr.tiet,acts:[],ghi:[]};
      const lt=sections.findIndex(x=>x.id==='luyen-tap'||x.id==='van-dung');sections.splice(lt<0?sections.length:lt,0,sec);}
    (arr.list||arr).forEach(a=>{const act={title:a.title,hd:a.hd||'Hoạt động',reading:a.reading||'',items:[],tasks:[]};
      Object.entries(a.tasks||{}).forEach(([id,t],i)=>{TASKS[id]=Object.assign({label:act.hd+' – Câu '+(i+1)},t);act.items.push({task:id});act.tasks.push(id);});
      if(a.html) act.items.unshift({html:a.html});
      if(a.pos==='first') sec.acts.unshift(act); else sec.acts.push(act);});
    if(arr.ghi) sec.ghi.push(arr.ghi);});
  /* đánh lại số hoạt động & mã câu theo thứ tự xuất hiện */
  sections.sort((a,b)=>{const o=x=>x.id==='mo-dau'?0:x.id==='luyen-tap'?90:x.id==='van-dung'?99:x.ord!=null?x.ord:+x.code.split('.')[1]||50;return o(a)-o(b);});
  {let h=0;sections.forEach(x=>{if(/^phan-/.test(x.id))x.code='2.'+(++h);});}
  let hn=0; const order=[];
  sections.forEach(sec=>sec.acts.forEach(a=>{if(sec.id!=='mo-dau'&&/^Hoạt động/.test(a.hd)) a.hd='Hoạt động '+(++hn);
    let k=0;a.tasks.forEach(id=>{TASKS[id].label=(sec.id==='mo-dau'?'Khởi động':sec.id==='luyen-tap'?'Luyện tập':sec.id==='van-dung'?'Vận dụng':a.hd)+' – Câu '+(++k);order.push(id);});}));
  const TS={};order.forEach(id=>TS[id]=TASKS[id]);
  /* phân tiết: nếu bài 2 tiết mà thiếu nhãn, chia đôi */
  const tiet=info.tiet||1;
  /* ghi bài */
  sections.forEach((sec,i)=>{if(sec.ghi.length){CON['g'+i]={ghi:true,t:'Ghi bài',b:sec.ghi.join('')};sec.g='g'+i;}});
  const lastG=[...sections].reverse().find(s=>s.g);
  if(GHIBAI){const tk=STEPS.findIndex(s=>/Tổng kết/i.test(s.t));const gm=GHIBAI.muc.filter(x=>x.step===tk||/Ghi nhớ/i.test(x.h));
    if(gm.length&&lastG){const b=gm.map(x=>`<p class="gh">${x.h}</p><ul>${(x.it||[]).map(i=>`<li>${i}</li>`).join('')}</ul>`).join('');if(!CON[lastG.g].b.includes(b))CON[lastG.g].b+=b;}}
  if(them.ghinho&&lastG) CON[lastG.g].b+=`<p class="gh">Ghi nhớ</p><ul>${them.ghinho.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  /* ghi bài viết tay (ghi-bai.js) thay bản sinh tự động */
  {const GB=require("./ghi-bai.js")[dir]; if(GB) Object.entries(GB).forEach(([k,t])=>{if(CON[k]) CON[k].b=require("./ghi-bai.js").toHtml(t);});}
  /* STAGES */
  const STAGES=sections.map(sec=>({id:sec.id,code:sec.code,step:(sec.id==='mo-dau'?'Bước 1':sec.id==='luyen-tap'?'Bước 3':sec.id==='van-dung'?'Bước 4':'Bước 2')+(tiet>1&&sec.tiet?' · Tiết '+sec.tiet:''),title:sec.title,
    acts:sec.acts.map(a=>({title:(sec.id==='mo-dau'?'Khởi động':sec.id==='luyen-tap'?'Luyện tập':sec.id==='van-dung'?'Vận dụng':a.hd)+': '+a.title,tasks:a.tasks})).concat(sec.g?[{title:'Ghi bài',tasks:[],concept:sec.g,ghi:true}]:[])}));
  const out=path.join(ROOT,dir); fs.mkdirSync(out,{recursive:true});
  const title=`Bài ${so}. ${BAI.ten}`;
  const content=`/* Giáo dục AI lớp ${lop} · ${title}. SINH TỰ ĐỘNG bằng ai-12-tiet/tao-sgk.js từ lan/${dir} + them.js – sửa nguồn rồi chạy lại. Tình huống giả định; mô phỏng chỉ để minh hoạ. */
(function(){
"use strict";
const TASKS = ${J(TS,null,1)};
const CONCEPTS = ${J(CON,null,1)};
${FNS.replace(/"AI6B1\." \+ id/,`"AI${lop}B${so}." + id`)}
const STAGES = ${J(STAGES,null,1)};
${TAIL.replace('id: "ai6-bai1", title: "Bài 1. AI do con người tạo ra và điều khiển"',`id: "${dir}", title: ${J(title)}`)}`;
  fs.writeFileSync(path.join(out,'content.js'),content);
  /* index.html */
  const tocA=sections.map(s=>`    <a href="#${s.id}" data-stage="${s.id}"><span class="sn">${s.code}</span> ${esc(s.title)}</a>`).join('\n');
  const goals=info.ma.map(c=>`<li>${esc(String(info.yc[c]||'').split(/(?<=\.)\s/)[0])} <b>(${c})</b></li>`).join('');
  const lesRow=(ai.match(new RegExp(`\\[${so},'[^']*','([^']*)','([^']*)'\\]`))||[]);
  const tietTxt=lop==='6'?'':`Tiết AI ${lesRow[1]||''} · Tuần ${lesRow[2]||''}`;
  const LABI=fs.readFileSync(path.join(ROOT,'assets','labs.js'),'utf8');
  const labHtml=[...labs].map(k=>{const m=LABI.match(new RegExp(k+":\\{u:'([^']*)',ic:'([^']*)',t:'([^']*)',d:'([^']*)'"));return m?`<p class="lab-card"><a class="btn primary" href="../${m[1]}" target="_blank" rel="noopener">${m[2]} ${m[3]}</a> <span>${m[4]}</span></p>`:'';}).join('');
  let body='';
  sections.forEach(sec=>{
    body+=`    <section class="part" id="${sec.id}">\n      <div class="part-head"><div class="eyebrow">${STAGES.find(x=>x.id===sec.id).step}</div><h2><span class="sn">${sec.code}</span> ${esc(sec.title)}</h2></div>\n`;
    sec.acts.forEach(a=>{let n=0;
      body+=`      <div class="act">\n        <div class="act-tag"><b>${sec.id==='mo-dau'?'Khởi động':sec.id==='luyen-tap'?'Luyện tập':sec.id==='van-dung'?'Vận dụng':a.hd}</b> ${esc(strip(a.title))}</div>\n`;
      if(a.reading) body+=`        <div class="reading">${a.reading}</div>\n`;
      a.items.forEach(it=>{
        if(it.sim) body+=`        <figure class="fig simwrap"><div class="simslot" data-sim="${it.sim}"></div></figure>\n`;
        else if(it.html) body+=`        ${it.html}\n`;
        else body+=`        <div data-task="${it.task}" data-n="${++n}"></div>\n`;});
      if(sec.id==='luyen-tap'&&labHtml&&a===sec.acts[0]) body+=`        <div class="reading sgk-box"><b>🎮 Phòng trải nghiệm (làm thêm):</b>${labHtml}</div>\n`;
      body+=`      </div>\n`;});
    if(sec.g) body+=`      <div class="act act-ghi"><div class="act-tag"><b>Ghi bài</b> ${esc(sec.title)}</div><div class="reading">Sau khi thầy cô chốt, em chép nội dung dưới đây vào vở.</div><div data-concept="${sec.g}"></div></div>\n`;
    body+=`    </section>\n`;});
  const fix=s=>s
    .replace(/<title>[^<]*<\/title>/,`<title>${esc(BAI.ten)} · AI ${lop}</title>`)
    .replace(/Trang giáo viên · AI 6 Bài 1/g,`Trang giáo viên · AI ${lop} Bài ${so}`)
    .replace(/Giáo dục AI 6 · Bài 1\. AI do con người tạo ra và điều khiển/g,`Giáo dục AI ${lop} · ${esc(title)}`)
    .replace(/Giáo dục AI lớp 6 · Tiết AI 1–2 · Tuần 12–13/g,`Giáo dục AI lớp ${lop}${tietTxt?' · '+tietTxt:''}`)
    .replace(/<b>1<\/b><\/div><h1><span class="sr-only">Bài 1\. <\/span>[^<]*<\/h1>/,`<b>${so}</b></div><h1><span class="sr-only">Bài ${so}. </span>${esc(BAI.ten)}</h1>`)
    .replace(/<ul><li>Nêu được AI do con người.*?<\/ul>/s,`<ul>${goals}</ul>`)
    .replace(/<div class="flow" aria-label="AI">.*?<\/div>/s,'')
    .replace(/(<nav class="toc"[\s\S]*?)(    <a href="#mo-dau"[\s\S]*?van-dung<\/a>|    <a href="#mo-dau"[\s\S]*?Vận dụng<\/a>)/,(m,a)=>a+tocA)
    .replace(/Giáo dục AI lớp 6<\/a>|Giáo dục AI lớp 6/g,`Giáo dục AI lớp ${lop}`)
    .replace(/href="\.\.\/\?lop=6"/g,`href="../?lop=${lop}"`)
    .replace(/Nhóm 3 – 6A1/g,`Nhóm 3 – ${lop}A1`).replace(/6A1-T1/g,`${lop}A1-T1`)
    .replace(/content\.js\?v=\d+/,'content.js?v='+Date.now()%100000);
  let I=fix(tplI);
  I=I.replace(/    <section class="part" id="mo-dau">[\s\S]*<\/section>\n/,body);
  I=I.replace('<script src="robot.js?v=1"></script>',`<link rel="stylesheet" href="../assets/sgk-sim.css?v=1"><script src="../assets/sgk-sim.js?v=1"></script><script src="mophong.js?v=${Date.now()%100000}"></script><script>mountSims(document)</script>`);
  fs.writeFileSync(path.join(out,'index.html'),I);
  fs.writeFileSync(path.join(out,'giaovien.html'),fix(tplG));
  {const m=fs.readFileSync(path.join(ROOT,'lan',dir,'mophong.js'),'utf8');fs.writeFileSync(path.join(out,'mophong.js'),'/* Chép từ lan/'+dir+'/mophong.js (phần SIMS) – chỉ để minh hoạ */\n'+m.slice(m.indexOf('const SIMS={')));}
  const nT=Object.keys(TS).length;
  return `${dir}: ${tiet} tiết, ${sections.length} phần, ${nT} câu (${(nT/tiet).toFixed(1)}/tiết), ${usedSims.size} mô phỏng, lab: ${[...labs].join(',')||'-'}`;
}
let dirs=process.argv.slice(2);
if(!dirs.length) dirs=fs.readdirSync(path.join(ROOT,'lan')).filter(d=>d!=='ai6-bai1');
dirs.forEach(d=>{try{console.log(build(d))}catch(e){console.log(d,'LỖI',e.message)}});
