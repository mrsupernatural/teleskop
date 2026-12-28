import os;KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));CIKTI=KOK+'/cikti';os.makedirs(CIKTI,exist_ok=True)
import asyncio,sys,json
from playwright.async_api import async_playwright
CASES=json.load(open(f'{CIKTI}/cases.json',encoding='utf8'))
MOCK='''window.__q=[];window.__sent=[];window.__saved=[];const f=async()=>({text:'',truncated:false});f.json=async(p,o)=>{window.__sent.push(p);const a=window.__q.shift();await new Promise(r=>setTimeout(r,30));if(o?.signal?.aborted)throw{code:'cancelled'};if(a&&a.__err)throw{code:a.__err,message:'x'};const t=JSON.stringify(a);o?.onText?.({text:t,delta:t});return a};f.limits=async()=>({});window.claude={use:async k=>k=='sample'?f:k=='downloads'?{save:async r=>{const u=new Uint8Array(await r.data.arrayBuffer());let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));window.__saved.push([r.filename,btoa(s)]);return{status:'saved'}}}:null}'''
G="for(let i=0;i<3200&&__g.st.adim!='son';i++){if(!document.querySelector('#ask').hidden)document.querySelector('#ask button').click();__g.tick(16);await __g.flush();if(i%100==0)await new Promise(r=>setTimeout(r,10))};await new Promise(r=>setTimeout(r,1100));"
async def main():
    want=sys.argv[1:]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
        cx=await b.new_context(viewport={'width':1366,'height':768},offline=True);await cx.add_init_script(MOCK);pg=await cx.new_page()
        pg.on('console',lambda m:print('  LOG',m.type,m.text[:400]) if m.type in('error','log') and 'GPU stall' not in m.text else None);pg.on('pageerror',lambda e:print('  ERR',str(e)[:900]))
        await pg.goto(f'file://{KOK}/dist/index.html?hold&q=1');await pg.wait_for_function('window.__ready',timeout=120000)
        for c in CASES:
            if want and c['id'] not in want: continue
            print('==',c['id'])
            r=await pg.evaluate('''async c=>{const g=__g,s=g.st,W=ms=>new Promise(r=>setTimeout(r,ms));s.kuyruk=null;g.git('sinif');s.not=c.not;s.elle=0;s.kim=[];g.bas(1);window.__sent=[];window.__q=[...c.cevap];if(c.kim){s.kim=c.kim;s.elle=1}{const n=g.notAl();if(n)await g.claudeBas(n)}await W(60);await g.flush();const out={kim:s.kim,sorular:s.o?.sorular,adim1:s.adim};
              (c.sec||[]).forEach((x,i)=>{const q=s.o?.sorular[i];if(!q)return;if(q.sec)q.c=[].concat(x);else q.yaz=x});return out}''',c)
            print('  soru',json.dumps(r,ensure_ascii=False)[:900])
            if r['adim1']=='soru': await pg.screenshot(path=f"{CIKTI}/l_{c['id']}_1.png")
            r=await pg.evaluate('''async()=>{const g=__g,s=g.st,W=ms=>new Promise(r=>setTimeout(r,ms));document.querySelector('[data-do=ileri]')?.click();await W(120);await g.flush();const o=s.o||{};return{adim:s.adim,uyari:document.querySelector('.uyari')?.textContent,gorulen:o.gorulen,olabilir:o.olabilir,kodlar:o.kodlar,atilan:o.atilan,kareler:o.kareler,sahne:o.sahne,sent:window.__sent.map(x=>x.length),ad:window.__sent.map(p=>(p.match(/yağmur|deniz|nehir|güneş|toprak|bulut|defne|poyraz/gi)||[]).filter(x=>!0).length)}}''')
            print('  kayit',json.dumps(r,ensure_ascii=False)[:2400])
            if r['adim']!='kayit': continue
            await pg.screenshot(path=f"{CIKTI}/l_{c['id']}_2.png")
            r=await pg.evaluate('''async()=>{const g=__g,s=g.st,W=ms=>new Promise(r=>setTimeout(r,ms));document.querySelector('[data-do=ok]').click();await W(80);await g.flush();'''+G+'''await W(200);const o=s.o;return{adim:s.adim,pano:o.pano,pg:o.pg,po:o.po,aile:o.aile,eba:o.eba,n:o.eba?.length,rapor:o.rapor}}''')
            print('  cikti',json.dumps(r,ensure_ascii=False)[:1500])
            d=await pg.evaluate('''async()=>{const g=__g;g.st.a4=null;g.st.cb='a4';g.cikti();for(let i=0;i<120;i++){await new Promise(r=>setTimeout(r,200));if(document.querySelector('#met .b1')&&!document.querySelector('#met .b1').disabled)break}return g.st.a4?g.st.a4.toDataURL('image/jpeg',.8):null}''')
            import base64
            if d: open(f"{CIKTI}/l_{c['id']}_a4.jpg",'wb').write(base64.b64decode(d.split(',')[1]))
            await pg.screenshot(path=f"{CIKTI}/l_{c['id']}_3.png")
            if c.get('pdf'):
                await pg.evaluate("async()=>{document.querySelector('#met .b1').click();await new Promise(r=>setTimeout(r,900))}")
                s=await pg.evaluate('window.__saved.pop()');open(f'{CIKTI}/'+s[0],'wb').write(base64.b64decode(s[1]));print('  pdf',s[0],len(s[1])*3//4)
        await b.close()
asyncio.run(main())
