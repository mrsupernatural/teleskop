/* the AI-free path over all invented notes: nothing may appear that the teacher did not write. node testler/yerel.mjs [-v n] */
import {buildSync} from 'esbuild';import fs from 'fs';import os from 'os';import path from 'path';
const f=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'y')),'y.mjs');
buildSync({stdin:{contents:"export * from './src/yerel.js';export * from './src/kural.js';export {KIDS} from './src/cast.js';export {FIIL} from './src/fiil.js';",resolveDir:process.cwd()},bundle:true,format:'esm',platform:'node',outfile:f,loader:{'.json':'json'}});
/* the colours come with canvas textures, never drawn here */const bos0=new Proxy(function(){},{get:(_,k)=>k==Symbol.toPrimitive?()=>0:k=='data'?new Uint8ClampedArray(4):bos0,apply:()=>bos0,set:()=>true});globalThis.document={createElement:()=>bos0,createElementNS:()=>bos0};
const {oku1,kayit1,cikti1,denetle,adVar,tirnak,nz,tumu,KIDS,FIIL,bul,yabanciAd,yazimOner,yazimUygula}=await import(f);
const N=[...JSON.parse(fs.readFileSync('testler/notlar_calisma.json')),...JSON.parse(fs.readFileSync('testler/notlar_sinav.json')),...JSON.parse(fs.readFileSync('testler/notlar_sinav2.json')),...JSON.parse(fs.readFileSync('testler/notlar_sinav3.json'))],v=process.argv.indexOf('-v'),say=v>0?+process.argv[v+1]||20:0;let hata=0;const er=(n,t)=>{hata++;console.log('HATA',t,'|',n)};
const yn=process.argv.indexOf('--not');if(yn>0)N.splice(0,N.length,{not:process.argv[yn+1]});let i=0,bos=0;const {kimler}=await import(f);
for(const q of N){const m=q.not||q.n||q.m;i++;try{const k=kimler(m)[0]||KIDS[0].id,n={id:'n',k,kim:[k],m,yer:['blok','sanat','','acik','fen'][i%5],etk:'',a:[]},r=oku1(n);let o={cocuk:k,not:m,...r};
 for(const s of o.sorular){if(s.y)s.c=[s.sec[0]];else if(s.soz&&i%3==0)s.yaz='ben de yapmak istiyorum';else if(s.ben)s.yaz='Yanında durdum'}
 if(!o.adimlar.some(a=>a.yap!='-')&&!o.sorular.some(q=>q.y)){bos++;continue}
 o=kayit1(o,n);cikti1(o,n,'3 Aralık');const T=nz(tumu(o));
 for(const s of o.sahne.adimlar){if(!bul(tumu(o),s.alinti))er(m,'alıntı notta yok: '+s.alinti);if(!FIIL[s.yap])er(m,'adı olmayan hareket '+s.yap);if(s.soz&&!T.includes(nz(s.soz)))er(m,'söz notta yok: '+s.soz);if(!s.kim)er(m,'kim yok');if(s.satir<0||s.satir>=o.gorulen.length)er(m,'satır yok')}
 for(const x of o.gorulen.flatMap(tirnak))if(!T.includes(nz(x)))er(m,'tırnaktaki söz notta yok: '+x);
 for(const[ok,t]of denetle(o))if(!ok)er(m,'denetim: '+t+' '+JSON.stringify(o.gorulen));
 if(o.kodlar.some(c=>c[2]))er(m,'işaretli kod');for(const x of['eba','olm','yap','sira','mektup'])if(/^\p{Lu}/u.test('A')&&KIDS.some(k=>new RegExp('(?<!\\p{L})'+k.ad+'(?!\\p{L})','u').test(o[x])))er(m,'ad geçiyor: '+o[x]);if(o.eba.length>200)er(m,'EBA uzun '+o.eba.length);
 if(o.kareler.some(k=>k>=o.sahne.adimlar.length)||!o.kareler.length)er(m,'kare');
 if(i<=say||yn>0)console.log('\n'+i+' '+m+'\n  '+o.gorulen.join('\n  ')+'\n  sahne '+o.sahne.yer+' | '+o.sahne.adimlar.map(s=>`${s.kim}:${s.yap}${s.nesne?'('+s.nesne+')':''}${s.kime?'→'+s.kime:''}${s.dur?'*':''}`).join(', ')+'\n  kod '+o.kodlar.map(c=>c[0]).join(' ')+' | '+o.tahmin+'\n  eba '+o.eba);
}catch(e){er(m,e.stack.split('\n').slice(0,3).join(' '))}}
/* judging words that have to be noticed, and names that are not on the class list */
if(yn<0){for(const w of['çok başarılıydı','inat etti','şımardı','kıskandı','heyecanlandı','çekingen davrandı','mızmızlandı','yaramazlık yaptı','keyif aldı','hiperaktif davrandı','sinirlendi','çok mutluydu'])if(!oku1({m:'Nehir '+w}).yorum.length)er(w,'yorum sözü görülmedi');
 for(const[t,b]of[['Ahmet Nehir’e topu attı',1],['bugün zeynep Nehir ile oynadı',1],['ahmete topu attı',1],['Bahçede oynadı. Sonra Nehir güldü.',0],['23 Nisan’da Nehir şiir okudu',0]])if(!!yabanciAd(t)!=!!b)er(t,'gerçek ad uyarısı yanlış');for(const x of N)if(yabanciAd(x.not))er(x.not,'gereksiz ad uyarısı: '+yabanciAd(x.not));
 /* spelling offers: none for well written notes, and a child's words in quotation marks stay */
 for(const x of N)if(yazimOner(x.not).length)er(x.not,'gereksiz yazım önerisi: '+yazimOner(x.not).join(' '));const yk='Cocuk yerıne ğeldi, “yanlıs bu” dedi';if(yazimUygula(yk,yazimOner(yk))!='Çocuk yerine ğeldi, “yanlıs bu” dedi')er(yk,'yazım: '+yazimUygula(yk,yazimOner(yk)))}
console.log(`${N.length} not, hareketsiz ${bos}, hata ${hata}`);process.exit(hata?1:0);
