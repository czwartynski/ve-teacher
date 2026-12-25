// node narzedzia/paczka.js   testy, kontrola wersji i kluczy, potem pobierz/ve-teacher.zip do wgrania na hosting
const {execFileSync:run}=require('child_process'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');process.chdir(root);
const F=['index.html','sw.js','manifest.webmanifest','.htaccess','ikona-180.png','ikona-192.png','ikona-512.png'],step=(c,a)=>{try{process.stdout.write(run(c,a,{encoding:'utf8'}))}catch(e){console.log(e.stdout||e.message);console.log('PRZERWANE, paczka nie powstała');process.exit(1)}};
step('node',['narzedzia/wersja.js']);if(/TODO/.test(fs.readFileSync('CHANGELOG.md','utf8'))){console.log('PRZERWANE: uzupełnij opis zmian w CHANGELOG.md');process.exit(1)}
if(/AIza[\w-]{20}|sk-[\w-]{20}/.test(fs.readFileSync('index.html','utf8'))){console.log('PRZERWANE: w index.html jest klucz API');process.exit(1)}
step('node',['testy/uruchom.js']);
const v=fs.readFileSync('index.html','utf8').match(/name="version" content="([\d.]+)/)[1],z='pobierz/ve-teacher.zip';fs.mkdirSync('pobierz',{recursive:true});fs.rmSync(z,{force:true});step('python3',['-m','zipfile','-c',z,...F]);console.log(`Gotowe: ${z}, wersja ${v}`);
