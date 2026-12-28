"""Bir sahneyi baştan sona oynatır, süresini ölçer ve kareleri tek resme döker.
film.py kule,nehir cikti/film.jpg [aralık_ms] [genişlik yükseklik]"""
import os,sys,json,base64,asyncio
from playwright.async_api import async_playwright
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDS=sys.argv[1].split(',');OUT=sys.argv[2];ADIM=int(sys.argv[3]) if len(sys.argv)>3 else 2000
W,H=(int(sys.argv[4]),int(sys.argv[5])) if len(sys.argv)>5 else (960,600)
JS='''async([ids,every])=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),R=[],rows=[];const cap=document.querySelector('.cap')||document.querySelector('#cap');
for(const id of ids){const o=JSON.parse(JSON.stringify([...__g.ORNEK,...__g.HAZIR].find(o=>o.id==id)));const pn=__g.pano1(o.cocuk,[{...o,tarih:'28 Aralık',uid:undefined}]);__g.st.panolar.push(pn);__g.panoAc(pn.L[0]);await W(700);__g.izle(0);
 const cv=document.querySelector('#gl'),box=document.querySelector('#stage').getBoundingClientRect();let t=0,last=-1e9,ask=0,steps=[],prev='';const row=[];
 for(;t<60000;){__g.tick(16);t+=16;await new Promise(r=>setTimeout(r));const c=cap?.textContent||'';if(c&&c!=prev){prev=c;steps.push([c,+(t/1000).toFixed(1)])}
  const b=[...document.querySelectorAll('.baski button')].find(b=>b.offsetParent&&/Göster/.test(b.textContent)),end=!document.querySelector('.baski .iz').hidden;
  if(t-last>=every||b&&!ask||end){last=t;__g.put();__g.draw();const k=document.createElement('canvas');k.width=360;k.height=Math.round(360*cv.height/cv.width);const g=k.getContext('2d');g.drawImage(cv,0,0,k.width,k.height);
   document.querySelectorAll('#stage .soz').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||getComputedStyle(e).opacity=='0')return;const s=360/box.width;g.fillStyle='#fff';g.fillRect((r.left-box.left)*s,(r.top-box.top)*s,r.width*s,r.height*s);g.fillStyle='#000';g.font='9px sans-serif';g.fillText(e.textContent,(r.left-box.left)*s+4,(r.top-box.top)*s+12)});row.push([k,(b?'SORU ':'')+(t/1000).toFixed(1)+' '+c])}
  if(b&&!ask){ask=1;for(let q=0;q<90;q++){__g.tick(16);await new Promise(r=>setTimeout(r))}__g.put();__g.draw();const k=document.createElement('canvas');k.width=360;k.height=row[0][0].height;k.getContext('2d').drawImage(cv,0,0,k.width,k.height);row.push([k,'SORU beklerken']);b.click();await W(30)}
  if(end)break}
 R.push([id,+(t/1000).toFixed(1),steps]);rows.push(row);__g.odaKapat();await W(150)}
 const n=Math.max(...rows.map(r=>r.length)),h=rows[0][0][0].height+20,C=document.createElement('canvas');C.width=364*Math.min(n,7);const L=[];for(const r of rows)for(let i=0;i<r.length;i+=7)L.push(r.slice(i,i+7));C.height=h*L.length;const g=C.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,C.width,C.height);g.font='13px sans-serif';L.forEach((r,y)=>r.forEach(([k,t],x)=>{g.drawImage(k,x*364,y*h);g.fillStyle='#000';g.fillText(t,x*364+3,y*h+h-5)}));
 return[R,C.toDataURL('image/jpeg',.86)]}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        pg=await (await b.new_context(viewport={'width':W,'height':H},offline=True)).new_page()
        pg.on('console',lambda m:print('LOG',m.text[:400]) if m.type=='error' else None);pg.on('pageerror',lambda e:print('ERR',str(e)[:900]))
        await pg.goto(f'file://{KOK}/dist/index.html?hold&q=2');await pg.wait_for_function('window.__ready',timeout=120000)
        r,d=await pg.evaluate(JS,[IDS,ADIM]);open(OUT,'wb').write(base64.b64decode(d.split(',')[1]))
        for q in r: print(q[0],q[1],'sn',json.dumps(q[2],ensure_ascii=False))
        await b.close()
asyncio.run(main())
