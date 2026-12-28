"""Bir ay boyunca kullanan öğretmen: on iki not, bir çocuğun üç anı, bir etkinlikte üç çocuk, kaydı düzeltme, yedek uyarısı, indirilen pano. Claude yok.  python3 testler/yerel_ay.py [tel]"""
import os,sys,re,asyncio
from playwright.async_api import async_playwright
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=KOK+'/cikti';G=len(sys.argv)>1 and sys.argv[1]=='tel'
ADLAR='Fıstık,Pati,Limon,Zeytin,Kiraz,Tarçın,Badem,Papatya,Lokum,Boncuk,Fındık,Turna,Çınar,Kestane,Mercan,Üzüm,Pamuk,Ceviz,Susam,Nane'.split(',')
NOT=[('Pamuk kuleyi üç kez kurdu kule yıkıldı yeniden yaptı','blok','Kule','02'),('Pamuk yapbozun parçasını taktı uymadı parçayı çevirdi oldu','mat','Yapboz','09'),('Pamuk ipten atladı düştü tekrar denedi, “bu sefer oldu” dedi','acik','Bahçe','16'),
 ('Ceviz masaya peçete dağıttı 6 tane saydı','beslenme','Sofra kurma','10'),('Susam tabakları taşıdı','beslenme','Sofra kurma','10'),('Nane “ben de yardım edeyim” dedi bardakları koydu','beslenme','Sofra kurma','10'),
 ('Üzüm öğretmenim bak uzamış dedi çiçeği suladı','fen','','11'),('Çınar’ın montunu Turna tuttu','gune','','14'),('Fındık bugün çok mutsuzdu','toplanma','','15'),('Lokum davul çaldı Boncuk dans etti','muzik','','17')]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        cx=await b.new_context(viewport={'width':390,'height':844} if G else {'width':1366,'height':768},is_mobile=G,has_touch=G,offline=True,accept_downloads=True);pg=await cx.new_page()
        pg.on('pageerror',lambda e:print('ERR',str(e)[:900]));pg.on('console',lambda m:print('LOG',m.text[:400]) if m.type=='error' and 'ERR_FILE' not in m.text else None);D=[];pg.on('download',lambda d:D.append(d))
        await pg.goto(f'file://{KOK}/dist/index.html?hold&q=1#sinifim');await pg.wait_for_function('window.__ready',timeout=60000)
        metin=lambda s='#sheet':pg.evaluate(f"document.querySelector('{s}')?.innerText||''")
        async def cek(ad): await pg.wait_for_timeout(200);await pg.screenshot(path=f'{C}/m_{"t" if G else ""}{ad}.png')
        async def izle(): return await pg.evaluate('''async()=>{const g=__g,W=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<9000&&g.st.adim=='sahne';i++){const a=document.querySelector('#ask');if(!a.hidden)a.querySelector('button').click();g.tick(40);await g.flush();if(i%60==0)await W(3)}return g.st.adim}''')
        await pg.click('[data-do=kurs]');await pg.fill('#adl','\n'.join(ADLAR));await pg.click('[data-do=tamam]');await pg.fill('#sad','Papatyalar');await pg.click('[data-do=tamam]');await pg.wait_for_timeout(700)
        ay=await pg.evaluate("new Date().toISOString().slice(0,8)")
        for m,y,e,g in NOT:
            await pg.fill('#not',m);await pg.select_option('#yer',y);await pg.fill('#etk',e);await pg.fill('#gun',ay+g);k=await pg.evaluate("__g.st.kim.map(i=>__g.kid(i).ad)");await pg.click('[data-do=kaydet]');await pg.wait_for_timeout(60);print(k,'|',m)
        await cek('1_not');print('yedek |',await metin('#ipucu'));await pg.click('nav [data-v=ay]' if not G else '[data-v=ay]');await cek('2_ay')
        async def sec(L):
            for i in L:
                await pg.click(f'.fis[data-n="{i}"]');await pg.click('[data-a=sec]')
        I=await pg.evaluate('__g.st.notlar.map(n=>n.id)');await sec(I[:3]);await cek('3_secim');await pg.click('[data-a=yap]');await pg.wait_for_timeout(150)
        for j in range(3):
            print(f'--- {j+1}. an',(await metin('.sirano')),'|',(await metin('.har')).split('Ne yaptı')[0].replace('\n',' ')[:260])
            while await pg.locator('[data-do=yap]').count(): await pg.click('[data-do=yap] >> nth=0');await pg.wait_for_timeout(60)
            await pg.click('[data-do=ileri]');await pg.wait_for_timeout(120);await pg.fill('#wolabilir','Yeniden denemekten hoşlanıyor olabilir.');await pg.fill('#wsonra',['Başka malzemeyle de kurdurmayı deneyeceğim.','Zor bir yapboz vereceğim.','İpi daha uzun bırakacağım.'][j])
            if j==0: await cek('4_kayit')
            await pg.click('#kodb input >> nth=0') if await pg.locator('#kodb input').count() else None;print('gördükleri',(await metin('.kay')).replace('\n×','').replace('\n',' '));await pg.click('[data-do=ok]');await pg.wait_for_timeout(250)
        await pg.wait_for_timeout(9000);await cek('5_pano');print('pano |',(await metin('#pn')).replace('\n',' | ')[:1900])
        await pg.click('[data-v=ay]');await sec(I[3:6]);await pg.click('[data-a=yap]')
        for j in range(3): await pg.click('[data-do=ileri]');await pg.wait_for_timeout(100);await pg.click('[data-do=ok]');await pg.wait_for_timeout(200)
        await pg.wait_for_timeout(9000);await cek('6_etkinlik');print('etkinlik |',(await metin('#pn')).replace('\n',' | ')[:1300]);t=(await metin('#pn')).lower();print('takma ad:',[a for a in ADLAR if re.search(r'(?<!\w)'+a.lower()+r'(?!\w)',t)])
        await pg.click('[data-p=indir]');await pg.wait_for_timeout(2500);await pg.click('[data-v=ay]');await pg.click(f'.fis[data-n="{I[0]}"]');await cek('7_ay2');await pg.click('[data-a=kyt]');await pg.fill('#wolabilir','Tabanı düşünmeye başlamış olabilir.');await pg.fill('#wpano','Yıkılınca ne yapıyor?');await cek('8_duzelt');await pg.click('[data-do=ok]');print('düzeltildi |',await metin('.uyari'),await pg.evaluate("[__g.panoVeri(__g.st.panolar[0]).anlar[0].yorum,__g.st.notlar[0].s]"))
        await pg.click('[data-v=sinif]');await pg.fill('#not','Pamuk çiçeği kokladı');print('hatırlatma |',(await metin('#kim')).replace('\n',' '));await cek('9_hatirlat')
        await pg.fill('#not','Fındık bugün çok mutsuzdu');await pg.wait_for_timeout(50);print('yorum |',await metin('#okn'))
        await pg.click('[data-v=panolar]');await pg.wait_for_timeout(500);await cek('10_panolar')
        for d in D: await d.save_as(f'{C}/m_indi.html');print('indi',d.suggested_filename,[a for a in ADLAR if re.search(r'(?<![\w#-])'+a.lower()+r'(?!\w)',re.search(r'id="pd">(.*?)</script>',open(f'{C}/m_indi.html',encoding='utf8').read(),re.S).group(1).lower().replace('"sym":"'+a.lower(),''))])
        await b.close()
asyncio.run(main())
