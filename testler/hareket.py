"""Bir cümlenin hareketlerini tepe anında resme çeker: python3 testler/hareket.py "Nehir Deniz’e sarıldı “özür dilerim” dedi" [yer]"""
import os,sys,asyncio,base64
from playwright.async_api import async_playwright
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        pg=await b.new_page(viewport={'width':1280,'height':760});pg.on('pageerror',lambda e:print('ERR',str(e)[:600]));await pg.goto(f'file://{KOK}/dist/index.html?hold&q=2');await pg.wait_for_function('window.__ready',timeout=60000)
        for n,c in enumerate(sys.argv[1].split('|')):
            r=await pg.evaluate('''async([m,y])=>{const g=__g;g.st.not=m;g.st.elle=0;g.bas(1);g.st.f.yer=y;const n=g.notAl();await g.canlandir(n);const o=g.st.o;o.adimlar.forEach(s=>s.yap||='dursun');document.querySelector('[data-do=ileri]').click();const A=g.st.o.sahne.adimlar,R=await g.frames(g.st.o.sahne,A.map((_,i)=>i),A.map(()=>[800,470]));return A.map((a,i)=>[a.kim+':'+a.yap,R[i]?.toDataURL('image/jpeg',.85)])}''',[c,sys.argv[2] if len(sys.argv)>2 else 'blok'])
            for i,(ad,u) in enumerate(r):
                if u: open(f'{KOK}/cikti/h_{n}_{i}.jpg','wb').write(base64.b64decode(u.split(',')[1]))
                print(n,i,ad,bool(u))
        await b.close()
asyncio.run(main())
