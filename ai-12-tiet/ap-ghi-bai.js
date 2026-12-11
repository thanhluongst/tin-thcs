/* Ghi phần Ghi bài trong ghi-bai.js vào content.js của từng bài. Chạy: node ai-12-tiet/ap-ghi-bai.js */
const fs=require('fs'),path=require('path'),G=require('./ghi-bai.js');
let n=0;
for(const dir of Object.keys(G)){const f=path.join(__dirname,dir,'content.js');let s=fs.readFileSync(f,'utf8');
  for(const [k,txt] of Object.entries(G[dir])){const b=JSON.stringify(G.toHtml(txt));
    const re1=new RegExp('("'+k+'": \\{\\s*"ghi": true,\\s*"t": "Ghi bài",\\s*"b": )"(?:[^"\\\\]|\\\\.)*"');
    const re2=new RegExp('(\\b'+k+':\\{ghi:true, t:"Ghi bài", b:)\'[^\']*\'');
    if(re1.test(s)) s=s.replace(re1,(m,p)=>p+b); else if(re2.test(s)) s=s.replace(re2,(m,p)=>p+b); else {console.log('KHÔNG THẤY',dir,k);continue;}
    n++;}
  fs.writeFileSync(f,s);}
console.log('đã thay',n,'mục');
