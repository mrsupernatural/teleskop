import os;KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));CIKTI=KOK+'/cikti';os.makedirs(CIKTI,exist_ok=True)
import asyncio,sys,base64
from playwright.async_api import async_playwright
# usage: sheet.py out.png "js returning after __g.run" [q]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        pg=await (await b.new_context(viewport={'width':640,'height':360},offline=True)).new_page()
        pg.on('console',lambda m:print('LOG',m.type,m.text[:500]) if m.type in('error','log') else None);pg.on('pageerror',lambda e:print('ERR',str(e)[:900]))
        await pg.goto(f'file://{KOK}/cikti/sahne.html?q='+(sys.argv[3] if len(sys.argv)>3 else '1'));await pg.wait_for_function('window.__ready',timeout=120000)
        r=await pg.evaluate('async()=>{'+sys.argv[2]+'}');print('t',r)
        d=await pg.evaluate("window.__C.toDataURL('image/jpeg',.85)");open(sys.argv[1],'wb').write(base64.b64decode(d.split(',')[1]));await b.close()
asyncio.run(main())
