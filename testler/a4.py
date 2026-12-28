import os;KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));CIKTI=KOK+'/cikti';os.makedirs(CIKTI,exist_ok=True)
import asyncio,sys,base64
from playwright.async_api import async_playwright
async def main():
    ids=sys.argv[1:]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        pg=await (await b.new_context(viewport={'width':1000,'height':600},offline=True)).new_page()
        pg.on('console',lambda m:print('LOG',m.type,m.text[:600]) if m.type in('error','log') and 'GPU stall' not in m.text else None);pg.on('pageerror',lambda e:print('ERR',str(e)[:1200]))
        await pg.goto(f'file://{KOK}/dist/index.html?hold&q=0');await pg.wait_for_function('window.__ready',timeout=120000)
        for i in ids:
            d=await pg.evaluate('''async id=>{const g=__g,o=g.ORNEK.find(x=>x.id==id);g.clock.paused=false;const r=await g.frames(o.sahne,o.kareler,g.boyut(o.kareler.length));const c=await g.ciz(o,o.kareler.map(i=>({resim:r[i],yazi:g.altyazi(o.sahne.adimlar[i].alinti)})),{tarih:g.bugunY(),sym:g.kid(o.cocuk).sym,sinif:g.SINIF});return c.toDataURL('image/jpeg',.82)}''',i)
            open(f'{CIKTI}/a4_{i}.jpg','wb').write(base64.b64decode(d.split(',')[1]));print(i,'ok',flush=True)
        await b.close()
asyncio.run(main())
