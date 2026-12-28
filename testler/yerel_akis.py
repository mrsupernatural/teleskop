"""Yapay zekâsız yolun tamamı: sınıf kur, not yaz, hareketleri kontrol et, kaydı tamamla, izle, panoya geç, kapat ve aç. Claude yok, internet yok.  python3 testler/yerel_akis.py [tel]"""
import os,sys,re,asyncio,base64
from playwright.async_api import async_playwright
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=KOK+'/cikti';G=len(sys.argv)>1 and sys.argv[1]=='tel'
ADLAR='Fıstık,Pati,Limon,Zeytin,Bulut,Kiraz,Mavi,Tarçın,Badem,Papatya,Can,Su'.split(',')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        cx=await b.new_context(viewport={'width':390,'height':844} if G else {'width':1366,'height':768},is_mobile=G,has_touch=G,offline=True,accept_downloads=True)
        async def ac(h=''):
            pg=await cx.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:900]));pg.on('console',lambda m:print('LOG',m.text[:400]) if m.type=='error' and 'ERR_FILE' not in m.text else None)
            await pg.goto(f'file://{KOK}/dist/index.html?hold&q=1#{h}');await pg.wait_for_function('window.__ready',timeout=60000);return pg
        n=0
        async def cek(ad,sayfa=False):
            nonlocal n;n+=1;await pg.wait_for_timeout(150);await pg.screenshot(path=f'{C}/y_{"t" if G else ""}{n}_{ad}.png',full_page=G)
            if G:
                g=await pg.evaluate('document.documentElement.scrollWidth')
                if g>391: print('YANA KAYIYOR',ad,g)
        metin=lambda s='#sheet':pg.evaluate(f"document.querySelector('{s}').innerText")
        pg=await ac('sinifim');await pg.click('[data-do=kurs]');await pg.fill('#adl','\n'.join(ADLAR));await pg.click('[data-do=tamam]');await pg.fill('#sad','Papatyalar');await pg.click('[data-do=tamam]');await pg.wait_for_timeout(600);await cek('bos')
        # one: a judging word, a verb the rules do not have, a softened name
        await pg.fill('#not','fıstık çok sinirlendi bloklarını patiye fırlattı sonra patiye tırmandı kule yıkıldı pati ağladı fıstık patiye sarıldı');print('okunan |',await metin('#okn'));await pg.select_option('#yer','blok');await cek('not')
        await pg.click('[data-do=canli]');await pg.wait_for_timeout(200);await cek('okunan');print(await metin())
        await pg.click('[data-do=yap] >> nth=0');await pg.wait_for_timeout(100);print('seçildi |',(await metin('.har')).replace('\n',' | '))
        await pg.click('[data-do=ekac]');await pg.fill('#ekh','sonra güldü');await pg.click('[data-do=ekle]');await pg.wait_for_timeout(100);print('eklendi |',(await metin('.har')).replace('\n',' | '))
        await pg.click('[data-do=sec] >> nth=0');I=pg.locator('.soru input[data-q]:not([data-x])');await I.nth(0).fill('Bilerek yapmadım' if await I.count()>1 else 'Yanlarına gittim')
        if await I.count()>1: await I.nth(1).fill('Fıstık’ın yanına oturdum')
        await cek('sorular');await pg.click('[data-do=ileri]');await pg.wait_for_timeout(200);print(await metin());await cek('kayit')
        await pg.click('[data-do=kal] >> nth=0');await pg.click('[data-do=ok]');print('uyarı |',await metin('.uyari'));await pg.fill('#wolabilir','Fıstık arkadaşının gönlünü almak istiyor olabilir.');await pg.fill('#wsonra','Yarın ikisine birlikte bir kule kurduracağım.')
        k=pg.locator('#kodb input[type=checkbox]');print('kod',await k.count(),'işaretli',await pg.locator('#kodb input:checked').count())
        if await k.count(): await k.nth(0).check()
        await cek('kayit2');await pg.click('[data-do=ok]');await pg.wait_for_timeout(200)
        r=await pg.evaluate('''async()=>{const g=__g,W=ms=>new Promise(r=>setTimeout(r,ms)),L=[];g.clock.skip=false;let son='';for(let i=0;i<9000&&g.st.adim=='sahne';i++){const a=document.querySelector('#ask');if(!a.hidden)a.querySelector('button').click();g.tick(33);await g.flush();const c=document.querySelector('#cap').textContent;if(c&&c!=son){L.push(c);son=c}if(i%60==0)await W(4)}return[g.st.adim,L]}''');print('izlendi',r)
        await pg.evaluate("(async()=>{for(let i=0;i<400;i++){__g.tick(33);await __g.flush()}})()");await cek('son');print(await metin())
        await pg.click('[data-do=duz]');await pg.click('[data-do=har] >> nth=1');await pg.fill('#dz','Pati’ye baktı');await pg.click('[data-do=uygula]');await pg.wait_for_timeout(200);print('düzeltme |',(await metin('.har')).replace('\n',' | '));await cek('duzelt');await pg.click('[data-do=geri]');await pg.wait_for_timeout(200)
        await pg.click('[data-do=pan]');await pg.wait_for_timeout(7000);await cek('pano');print('pano |',(await metin('#pn')).replace('\n',' | ')[:1500])
        t=(await metin('#pn')).lower();print('panoda takma ad:',[a for a in ADLAR if re.search(r'(?<!\w)'+a.lower().replace('ı','ı')+r'(?!\w)',t)])
        for bol in['aile','eba','aysonu','rapor']:
            await pg.evaluate(f"__g.st.cb='{bol}';__g.git('cikti')");await pg.wait_for_timeout(250);print(bol,'|',await pg.evaluate("[...document.querySelectorAll('#met textarea')].map(t=>t.value).join('')||document.querySelector('#met').innerText.slice(0,500)"))
        await cek('rapor');await pg.close();pg=await ac();print('yeniden',await pg.evaluate("[__g.st.kendi,__g.st.notlar.length,__g.st.panolar.length,__g.st.sinif.ogren,__g.st.notlar[0].o?.gorulen]"))
        # two: the same unknown verb is remembered
        await pg.evaluate("__g.git('sinif')");await pg.fill('#not','Limon sandalyeye tırmandı');print('hatırladı |',await metin('#okn'));await pg.fill('#not','Kiraz bugün çok mutluydu');print('hareketsiz |',await metin('#okn'));await pg.click('[data-do=canli]');await pg.wait_for_timeout(200);await cek('hareketsiz');print(await metin())
        await pg.click('[data-do=ileri]');await pg.wait_for_timeout(100);print('uyarı |',await metin('.uyari'));await pg.click('[data-do=sec] >> nth=0');await pg.click('[data-do=ileri]');await pg.wait_for_timeout(100);print('cevapla |',(await metin('.kay')));await b.close()
asyncio.run(main())
