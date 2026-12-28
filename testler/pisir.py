import os;KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));CIKTI=KOK+'/cikti';os.makedirs(CIKTI,exist_ok=True)
import asyncio,json,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        pg=await (await b.new_context(viewport={'width':800,'height':500},offline=True)).new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:900]))
        await pg.goto(f'file://{KOK}/dist/index.html?hold&q=0');await pg.wait_for_function('window.__ready',timeout=120000)
        o=await pg.evaluate('''async()=>{const r={};for(const o of [...__g.HAZIR,...__g.ORNEK]){const q=await __g.resimle(o);const k=async(u,w)=>{const i=new Image();i.src=u;await i.decode();const c=document.createElement('canvas');c.width=w;c.height=Math.round(w*i.height/i.width);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.8)};r[o.id]={a:await k(q.a,o.cocuk=='deniz'?760:900),b:await k(q.b,480)}}return r}''')
        json.dump(o,open(f'{KOK}/src/onkare.json','w'));print({k:(len(v['a'])//1024,len(v['b'])//1024) for k,v in o.items()});await b.close()
asyncio.run(main())
