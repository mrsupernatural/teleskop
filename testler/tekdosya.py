import asyncio,sys,glob
from playwright.async_api import async_playwright
import os;K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        pg=await (await b.new_context(viewport={'width':1366,'height':768},offline=True)).new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:900]))
        f=glob.glob(K+'/cikti/ind_Pano*.html')[0];await pg.goto('file://'+f+'?q=2');await pg.wait_for_function('window.__ready',timeout=60000);await pg.wait_for_timeout(1200)
        await pg.screenshot(path=K+'/cikti/p_tek.png')
        await pg.click('.photo [data-p=oyna] >> nth=0');await pg.wait_for_timeout(6000);await pg.screenshot(path=K+'/cikti/p_tek2.png')
        print(await pg.evaluate("[!!document.querySelector('.yerinde #stage'),document.querySelector('#pn .bar').textContent]"));await pg.keyboard.press('Escape');await pg.wait_for_timeout(1000)
        await pg.pdf(path=K+'/cikti/baski.pdf',prefer_css_page_size=True,print_background=True)
        # dragging with the mouse in edit mode
        await pg.goto('file://'+K+'/dist/index.html?hold&q=2#pano');await pg.wait_for_function('window.__ready',timeout=120000);await pg.wait_for_timeout(1500)
        await pg.evaluate("__g.islem('duzenle')");await pg.wait_for_timeout(500);A="__g.pano().alt.map(a=>a.t).join()+'|'+__g.pano().L.map(o=>o.ad).join()"
        print(await pg.evaluate(A))
        async def tasi(a,c):
            r=[await (await pg.query_selector(f'[data-id="{x}"] .pc')).bounding_box() for x in (a,c)]
            await pg.mouse.move(r[0]['x']+r[0]['width']/2,r[0]['y']+r[0]['height']*.6);await pg.mouse.down();await pg.mouse.move(r[1]['x']+r[1]['width']/2+3,r[1]['y']+r[1]['height']*.6,steps=6);await pg.mouse.up();await pg.wait_for_timeout(400)
        await tasi('sonra','kars');print(await pg.evaluate(A));ids=await pg.evaluate("__g.pano().L.map(o=>'an:'+o.uid)");await tasi(ids[2],ids[0]);print(await pg.evaluate(A),await pg.evaluate("!!document.querySelector('.secili')"))
        await b.close()
asyncio.run(main())
