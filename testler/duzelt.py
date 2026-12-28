"""Düzeltme adımı: yalnızca seçilen hareket değişmeli, uydurma söz geri çevrilmeli, gerçek ad gitmemeli."""
import os,re,json,asyncio
from playwright.async_api import async_playwright
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));CIKTI=KOK+'/cikti'
src=open(KOK+'/testler/canli.py',encoding='utf8').read();MOCK=re.search(r"MOCK='''(.*?)'''",src,re.S).group(1);G=re.search(r'^G="(.*)"$',src,re.M).group(1)
C=next(c for c in json.load(open(CIKTI+'/cases.json',encoding='utf8')) if c['id']=='el')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        cx=await b.new_context(viewport={'width':1366,'height':768},offline=True);await cx.add_init_script(MOCK);pg=await cx.new_page()
        pg.on('pageerror',lambda e:print('  ERR',str(e)[:900]))
        await pg.goto(f'file://{KOK}/dist/index.html?hold&q=2');await pg.wait_for_function('window.__ready',timeout=120000)
        r=await pg.evaluate('''async c=>{const g=__g,s=g.st,W=ms=>new Promise(r=>setTimeout(r,ms));s.not=c.not;s.elle=0;g.bas(1);window.__q=[...c.cevap];{const n=g.notAl();if(n)await g.claudeBas(n)}await W(60);await g.flush();document.querySelector('[data-do=ileri]')?.click();await W(120);await g.flush();document.querySelector('[data-do=ok]').click();await W(80);await g.flush();'''+G+'''
         const once=JSON.parse(JSON.stringify(s.o.sahne.adimlar)),R={once:once.map(x=>x.yap)};document.querySelector('[data-do=duz]').click();await W(60);document.querySelectorAll('[data-do=har]')[1].click();for(let i=0;i<60;i++){g.tick(16);await g.flush()}g.put();g.draw();return R}''',C)
        print(r);await pg.screenshot(path=CIKTI+'/duz1.png')
        for ad,soz,cevap in(
          ('uydurma','Masayı Poyraz sildi.',[{'adimlar':[{'kim':'Ayaz','yap':'sil','nesne':'masa','alinti':'bezi yere attı','satir':1}],'satirlar':[]}]),
          ('doğru','Masayı Poyraz sildi, Nehir ona bezi verdi.',[{'adimlar':[{'kim':'Emir','yap':'ver','kime':'Ayaz','nesne':'bez','alinti':'ona bezi verdi','satir':1},{'kim':'Ayaz','yap':'sil','nesne':'masa','alinti':'Masayı Ayaz sildi','satir':1}],'satirlar':[[1,'Sonra Emir bezi Ayaz’a verdi, Ayaz masayı sildi.']]},C['cevap'][2]])):
            r=await pg.evaluate('''async([soz,cevap])=>{const g=__g,s=g.st,W=ms=>new Promise(r=>setTimeout(r,ms));window.__sent=[];window.__q=cevap;document.querySelector('#dz').value=soz;document.querySelector('[data-do=uygula]').click();await W(250);await g.flush();const u=document.querySelector('.uyari')?.textContent;return{uyari:u,adimlar:s.o.sahne.adimlar.map(x=>[x.kim,x.yap,x.kime||'',x.alinti,x.dur||0]),gorulen:s.o.gorulen,kareler:s.o.kareler,ad:window.__sent.map(p=>(p.split('Şu JSON')[0].match(/yağmur|deniz|nehir|güneş|toprak|bulut|defne|poyraz/gi)||[]).length)}}''',[soz,cevap])
            print('==',ad,json.dumps(r,ensure_ascii=False));await pg.screenshot(path=f'{CIKTI}/duz_{ad[0]}.png')
        r=await pg.evaluate('''async()=>{const g=__g,s=g.st,W=ms=>new Promise(r=>setTimeout(r,ms)),A=()=>s.o.sahne.adimlar.map(x=>x.yap+(x.dur?'*':''));const o=[A()];document.querySelector('[data-do=arka]').click();await W(30);o.push(A());document.querySelector('[data-do=cikar]').click();await W(30);o.push(A());return o}''');print('elle',r)
        await b.close()
asyncio.run(main())
