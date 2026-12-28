"""MEB Okul Öncesi Eğitim Programı PDF'inden kod listesini kurar.
python3 -I araclar/kodlar.py program.pdf   ->  src/kodlar.json   [kod, ifade, alan, en alt düzey mi, üst başlık]
Alan kodları yaş grubuna göre değişir: src/kodlar.json 60-72 ay ve ortak bileşenler, src/kodlaryas.json {"36": [...], "48": [...]} yalnızca alan kodları."""
import json,os,re,sys
import pdfplumber
F=sys.argv[1];KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ALAN={'TADB':'tr','TAOB':'tr','TAKB':'tr','TAEOB':'tr','MAB':'mat','FAB':'fen','SAB':'sos','HSAB':'har','SNAB':'san','MDB':'muz','MSB':'muz','MÇB':'muz','MHB':'muz'}
HARF='abcçdefgğhıijk';kodlar=[];sorun=[];YK={'36-48':[],'48-60':[],'60-72':kodlar}
def satirlar(ws):
    L=[]
    for w in sorted(ws,key=lambda w:(w['top'],w['x0'])):
        if L and abs(L[-1][-1]['top']-w['top'])<3.5: L[-1].append(w)
        else: L.append([w])
    return ' '.join(' '.join(x['text'] for x in sorted(l,key=lambda w:w['x0'])) for l in L)
def duz(s): return re.sub(r'\s+',' ',s).replace('10’ a','10’a').strip()
with pdfplumber.open(F) as pdf:
    metin=[p.extract_text() or '' for p in pdf.pages]
    # Ek-1: alan tabloları. Her hücre renkli bir kutu
    for p,m in zip(pdf.pages,metin):
        ilk=m.strip().split('\n')[:2]
        yas=next((y for y in YK if any(f'({y} AY)' in l and 'ALAN' in l for l in ilk)),None)
        if not yas: continue
        hedef=YK[yas]
        ws=[w for w in p.extract_words(x_tolerance=1.5,y_tolerance=2) if w.get('upright',True)]
        kod=[w for w in ws if re.match(r'^[A-ZÇ]{2,5}\.\d+\.$',w['text'])]
        if not kod: continue
        ust=next(w for w in ws if w['text']=='Süreç')['bottom']+2;harf=[w for w in ws if re.match(r'^[a-zçğıöşü]\.$',w['text']) and w['x0']>kod[0]['x0']+60]
        bx=min(w['x0'] for w in harf);harf=sorted([w for w in harf if abs(w['x0']-bx)<9],key=lambda w:w['top'])
        R=[r for r in p.rects if r['height']>8 and r['width']>40 and r['width']<p.width*.75]
        def kutu(w):
            b=sorted([r for r in R if r['x0']-3<=w['x0']<=r['x1']+3 and r['top']-2<=w['top'] and w['bottom']<=r['bottom']+2],key=lambda r:r['width']*r['height']);return b[0] if b else None
        icinde=lambda w,b:b['top']-2<=w['top'] and w['bottom']<=b['bottom']+2
        for k in sorted(kod,key=lambda w:w['top']):
            b=kutu(k);c=k['text'][:-1];a=ALAN[c.split('.')[0]]
            ad=duz(re.sub(r'^\S+\s*','',satirlar([w for w in ws if kod[0]['x0']-6<=w['x0']<bx-3 and w['top']>ust and icinde(w,b)])))
            hedef.append([c,ad,a,0,'']);hs=[]
            for h in [h for h in harf if b['top']-2<=h['top']<=b['bottom']+1]:
                hb=kutu(h);t=duz(re.sub(r'^\S+\s*','',satirlar([w for w in ws if w['x0']>=bx-3 and w['top']>ust and icinde(w,hb)])))
                hs.append(h['text'][:-1]);t=t if t.endswith('.') else t+'.';hedef.append([f'{c}.{hs[-1]}',t,a,1,ad])
                if len(t)<6: sorun.append((yas,c,hs[-1],t))
            if ''.join(hs)!=HARF[:len(hs)]: sorun.append((yas,c,hs))
    # Ek-11, 12, 13, 14: her kutudaki metin kod numarasına göre bölünür
    D=re.compile(r'((?:SDB\d\.\d\.SB\d\.\s?G\d+|SDB\d\.\d\.SB\d|OB\d\.\d\.SB\d|OB\d\.\d|D\d+\.\d+\.\d+|D\d+\.\d+|E\d\.\d))\.?\s*');BUL={};SDB={};DG={}
    for p,m in zip(pdf.pages,metin):
        if not re.search(r'EK-1[1234] |BECERİLERİ \(SDB|BİRLEŞİK BECERİLER|ERDEM|OKURYAZARLI[ĞK]',m) or p.page_number<190 or p.page_number>206: continue
        for r in p.rects:
            if r['height']<8 or r['width']<40 or r['width']>p.width*.6: continue
            t=duz((p.crop((max(0,r['x0']),max(0,r['top']),min(p.width,r['x1']),min(p.height,r['bottom']))).extract_text(x_tolerance=1.5) or '').replace('\n',' '))
            q=D.split(t)
            for c,x in zip(q[1::2],q[2::2]):
                c=re.sub(r'\s','',c);x=duz(x)
                if len(x)>len(BUL.get(c,'')) and not D.search(x): BUL[c]=x
        for n,ad in re.findall(r'\bD(\d+)\.\n?\s*\n?([A-ZÇĞİÖŞÜ]{4,}(?: ?[A-ZÇĞİÖŞÜ]{4,})?)',m): DG[n]=ad
        for l in m.split('\n'):
            q=re.match(r'^OB(\d)\. (.+)$',l.strip())
            if q: DG['OB'+q[1]]=q[2]
    BUL={c:x.replace('ı̇','i').replace('- ','-') if c.startswith('SDB') else x for c,x in BUL.items()}
# başlıklar: tabloda dik ya da büyük harfle yazılı olanlar, sayfaya bakılarak yazıldı (s. 193-206)
DEGER='Adalet,Aile Bütünlüğü,Çalışkanlık,Dostluk,Duyarlılık,Dürüstlük,Estetik,Mahremiyet,Merhamet,Mütevazılık,Özgürlük,Sabır,Sağlıklı Yaşam,Saygı,Sevgi,Sorumluluk,Tasarruf,Temizlik,Vatanseverlik,Yardımseverlik'.split(',')
SDBAS={'SDB1.1':'Kendini Tanıma (Öz Farkındalık)','SDB1.2':'Kendini Düzenleme (Öz Düzenleme)','SDB2.1':'İletişim','SDB2.2':'İş Birliği','SDB2.3':'Sosyal Farkındalık','SDB3.1':'Uyum','SDB3.3':'Sorumlu Karar Verme'}
OBAS={'OB1':'Bilgi Okuryazarlığı','OB2':'Dijital Okuryazarlık','OB3':'Finansal Okuryazarlık','OB4':'Görsel Okuryazarlık','OB5':'Kültür Okuryazarlığı','OB6':'Vatandaşlık Okuryazarlığı','OB7':'Veri Okuryazarlığı','OB8':'Sürdürülebilirlik Okuryazarlığı'}
sira=lambda c:[int(x) if x.isdigit() else x for x in re.findall(r'\d+|[A-Z]+',c)]
nokta=lambda t:t if t.endswith('.') else t+'.'
for c,ad in SDBAS.items():
    kodlar.append([c,ad,'sd',0,''])
    for k in sorted((k for k in BUL if k.startswith(c+'.')),key=sira): kodlar.append([k,nokta(BUL[k]) if '.G' in k else BUL[k],'sd',1 if '.G' in k else 0,ad])
for k in sorted((k for k in BUL if k[0]=='E'),key=sira): kodlar.append([k,BUL[k],'e',1,{'1':'Benlik Eğilimleri','2':'Sosyal Eğilimler','3':'Entelektüel Eğilimler'}[k[1]]])
for i,ad in enumerate(DEGER,1):
    kodlar.append([f'D{i}',ad,'d',0,''])
    for k in sorted((k for k in BUL if k.startswith(f'D{i}.')),key=sira): kodlar.append([k,nokta(BUL[k]) if k.count('.')==2 else BUL[k],'d',1 if k.count('.')==2 else 0,ad])
for c,ad in OBAS.items():
    kodlar.append([c,ad,'ob',0,''])
    for k in sorted((k for k in BUL if k.startswith(c+'.')),key=sira): kodlar.append([k,BUL[k],'ob',1 if '.SB' in k else 0,ad])
tek={k[0] for k in kodlar};assert len(tek)==len(kodlar);assert not [q for q in sorun if q[0]=='60-72'],sorun;print('sorun',sorun)
# sıra atlayan numara var mı
for on in {re.sub(r'\d+$','',c) for c in tek if re.search(r'\d$',c)}:
    n=sorted(int(c[len(on):]) for c in tek if c.startswith(on) and c[len(on):].isdigit())
    if n!=list(range(1,len(n)+1)): print('numara atlıyor',on,n)
eski=json.load(open(KOK+'/src/kodlar.json',encoding='utf8')) if '--karsilastir' in sys.argv else []
Y={k[0]:k for k in kodlar};sade=lambda s:re.sub(r'[^\w]','',s).lower()
for k in eski:
    if k[0] not in Y: print('ESKİDE VAR YENİDE YOK',k[:2])
    elif sade(Y[k[0]][1])!=sade(k[1]): print('FARKLI',k[0],'|',k[1],'|',Y[k[0]][1])
with open(KOK+'/src/kodlar.json','w',encoding='utf8') as f: f.write('[\n'+',\n'.join(json.dumps(k,ensure_ascii=False,separators=(',',':')) for k in kodlar)+'\n]\n')
print(len(kodlar),'kod,',sum(k[3] for k in kodlar),'en alt düzey');import collections;print(collections.Counter(k[2] for k in kodlar))

kucuk={y[:2]:YK[y] for y in ('36-48','48-60')}
for y,L in kucuk.items(): assert len({k[0] for k in L})==len(L),y;print(y,len(L),collections.Counter(k[2] for k in L))
with open(KOK+'/src/kodlaryas.json','w',encoding='utf8') as f: f.write('{'+',\n'.join(json.dumps(y)+':[\n'+',\n'.join(json.dumps(k,ensure_ascii=False,separators=(',',':')) for k in L)+'\n]' for y,L in kucuk.items())+'}\n')
