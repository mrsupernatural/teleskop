import os;KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));CIKTI=KOK+'/cikti';os.makedirs(CIKTI,exist_ok=True)
import asyncio,sys,json
from playwright.async_api import async_playwright
# pn.py W H q name js name js ...
async def main():
    W,H=int(sys.argv[1]),int(sys.argv[2]);url=sys.argv[3];rest=sys.argv[4:]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        cx=await b.new_context(viewport={'width':W,'height':H},offline=True,has_touch=W<900,is_mobile=W<900,accept_downloads=True);pg=await cx.new_page()
        pg.on('console',lambda m:print('LOG',m.text[:400]) if m.type=='error' else None);pg.on('pageerror',lambda e:print('ERR',str(e)[:900]));D=[];pg.on('download',lambda d:D.append(d))
        await pg.goto(url);await pg.wait_for_function('window.__ready',timeout=120000)
        for i in range(0,len(rest),2):
            r=await pg.evaluate('async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));'+rest[i+1]+'}')
            if r is not None: print(rest[i],json.dumps(r,ensure_ascii=False)[:1500])
            if not rest[i].startswith('-'): await pg.screenshot(path=f'{CIKTI}/p_{rest[i]}.png',timeout=120000,full_page=W<900)
        for d in D: await d.save_as(f'{CIKTI}/ind_'+d.suggested_filename);print('indi',d.suggested_filename)
        await b.close()
asyncio.run(main())
