"""Kod ekleme: arama, listeden ekleme, elle yazma, dayanak seçme; panoya ve A4'e geçiyor mu?"""
import os,json,asyncio
from playwright.async_api import async_playwright
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));CIKTI=KOK+'/cikti'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        for n,(w,h) in enumerate([(1366,768),(390,844)]):
            pg=await (await b.new_context(viewport={'width':w,'height':h},offline=True,is_mobile=w<900,has_touch=w<900)).new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:700]))
            await pg.goto(f'file://{KOK}/dist/index.html?hold&q=2');await pg.wait_for_function('window.__ready',timeout=120000)
            if n==0:
                r=await pg.evaluate("()=>['denge','sayma','E1.3','mab7','azim','empati','renk karıştırma','sıra bekleme','paylaşma','kitap','şarkı','makas','eğilim','OB','zzz'].map(q=>q+' → '+__g.kodAra(q,'',__g.KAD).slice(0,4).map(k=>k[0]+' '+k[1].slice(0,44)).join(' | '))");print('\n'.join(r))
            await pg.evaluate("(()=>{const g=__g,o=g.ORNEK.find(o=>o.id=='deniz');g.st.notlar=g.st.notlar.filter(n=>n.hz!='deniz');g.st.panolar=[];g.st.not=o.not;g.bas(1);g.canlandir(g.notAl())})()");await pg.wait_for_timeout(200);await pg.click('[data-do=ileri]');await pg.wait_for_timeout(200)
            await pg.click('#kodb [data-z=ac]');await pg.fill('#kq','azim');await pg.wait_for_timeout(150);await pg.screenshot(path=f'{CIKTI}/k{n}a.png')
            await pg.fill('#kq','E1.2');await pg.click('.kl [data-e="E1.2"]');await pg.select_option('#kodb select >> nth=-1',index=3)
            await pg.click('#kodb [data-z=ac]');await pg.click('#kodb [data-z=kendi]');await pg.fill('#kk','OKUL.1');await pg.fill('#km','Çözümün sonucunu gerekçesiyle açıklar.');await pg.screenshot(path=f'{CIKTI}/k{n}b.png');await pg.click('[data-z=yaz]');await pg.wait_for_timeout(150);await pg.uncheck('#kc0');await pg.screenshot(path=f'{CIKTI}/k{n}c.png')
            print(n,await pg.evaluate("[JSON.stringify(__g.st.o.kodlar),document.documentElement.scrollWidth<=innerWidth+1]"))
            await pg.click('[data-do=ok]');await pg.wait_for_timeout(200)
            r=await pg.evaluate("async()=>{const o=__g.st.o;__g.st.a4=null;__g.st.cb='a4';__g.cikti();const v=(__g.panoAc(__g.st.co),__g.panoVeri());__g.cikti2?.();__g.git('cikti');for(let i=0;i<150&&!__g.st.a4;i++)await new Promise(r=>setTimeout(r,200));return{pano:v.anlar.at(-1).kod,eba:o.eba,ku:document.querySelectorAll('.dt nav button').length,a4:__g.st.a4?.toDataURL('image/jpeg',.8)}}")
            import base64;open(f'{CIKTI}/k{n}_a4.jpg','wb').write(base64.b64decode((r.pop('a4') or ',').split(',')[1]));print(r)
            await pg.click('[data-b=kod]');await pg.screenshot(path=f'{CIKTI}/k{n}d.png')
        await b.close()
asyncio.run(main())
