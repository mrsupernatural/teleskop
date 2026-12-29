"""İki çocuk iç içe duruyor mu? Uydurma notlardaki her adımın sonunda aradaki uzaklığı ölçer: python3 testler/mesafe.py"""
import asyncio,json,os,re
from playwright.async_api import async_playwright
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AD='Yağmur Deniz Güneş Nehir Toprak Bulut Defne Poyraz'.lower().split()
N=[t for f in ('calisma','sinav','sinav2','sinav3','kisiler') for x in json.load(open(f'{KOK}/testler/notlar_{f}.json',encoding='utf8')) for t in [x.get('not') or x.get('n') or x.get('m')] if sum(a in t.lower() for a in AD)>1 or re.search('arkadaş|çocu[kğ]',t)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        pg=await b.new_page(viewport={'width':900,'height':560});pg.on('pageerror',lambda e:print('ERR',str(e)[:600]));await pg.goto(f'file://{KOK}/dist/index.html?hold&q=0');await pg.wait_for_function('window.__ready',timeout=60000)
        n=k=0
        for c in N:
            try: r=await pg.evaluate('''async m=>{const g=__g;g.st.not=m;g.st.elle=0;g.bas(1);const n=g.notAl();if(!n)return[];await g.canlandir(n);const o=g.st.o;o.adimlar.forEach(s=>s.yap||='dursun');document.querySelector('[data-do=ileri]').click();const s=g.st.o.sahne;if(!s||(s.kisiler||[]).filter(k=>(k.id||k)!='ogretmen').length<2)return[];const A=s.adimlar,out=[];for(let i=0;i<A.length;i++){await g.frames({...s,adimlar:A.slice(0,i+1)},[i],[[80,50]]);const L=g.W.cast.filter(d=>!d.A&&d.root.visible).map(d=>[d.root.position.x,d.root.position.z]);let m=9;for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++)m=Math.min(m,Math.hypot(L[a][0]-L[b][0],L[a][1]-L[b][1]));out.push([A[i].kim+':'+A[i].yap+(A[i].kime?'>'+A[i].kime:''),+m.toFixed(2)])}return out}''',c)
            except Exception as e: print('HATA',c[:80],str(e)[:300]);continue
            for ad,m in r:
                n+=1
                if m<.62 and 'fisilda' not in ad and 'saril' not in ad: k+=1;print(m,ad,'|',c[:90])
        print('adım',n,'yakın',k);await b.close()
asyncio.run(main())
