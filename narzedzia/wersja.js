// node narzedzia/wersja.js          sprawdza, czy numer wersji jest wszędzie ten sam
// node narzedzia/wersja.js 2.1.0    ustawia nowy numer i dopisuje nagłówek w CHANGELOG.md
const fs=require('fs'),path=require('path'),R=f=>path.join(__dirname,'..',f),rd=f=>fs.readFileSync(R(f),'utf8');
const M={'index.html':/(<meta name="version" content=")([\d.]+)/,'sw.js':/(WERSJA=')([\d.]+)/},n=process.argv[2];
const get=()=>({...Object.fromEntries(Object.entries(M).map(([f,r])=>[f,rd(f).match(r)?.[2]])),'CHANGELOG.md':rd('CHANGELOG.md').match(/^## ([\d.]+)/m)?.[1]});
if(n){const now=get()['index.html'].split('.').map(Number),w=n.split('.').map(Number);
  if(!/^\d+\.\d+\.\d+$/.test(n)||!((w[0]-now[0]||w[1]-now[1]||w[2]-now[2])>0)){console.log(`BŁĄD: ${n} nie jest wyższe niż ${now.join('.')}`);process.exit(1)}
  for(const f in M)fs.writeFileSync(R(f),rd(f).replace(M[f],(_,a)=>a+n));const d=new Date(),day=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
  fs.writeFileSync(R('CHANGELOG.md'),rd('CHANGELOG.md').replace(/^## /m,`## ${n} (${day})\n\n- TODO: opisz zmiany\n\n## `))}
const v=get(),ok=new Set(Object.values(v)).size===1,todo=/TODO/.test(rd('CHANGELOG.md'));
console.log((ok?'OK: wersja '+v['index.html']:'BŁĄD: różne wersje '+JSON.stringify(v))+(todo?' (w CHANGELOG.md zostało TODO)':''));process.exit(ok?0:1);
