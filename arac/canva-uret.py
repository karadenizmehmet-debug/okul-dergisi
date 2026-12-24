import json,html,re,sys,os
P=json.load(open(sys.argv[1]))['design_content']['pages']
# Canva'da aynı anda iki düzenleme çakışınca ikilenen numaralar (Canva'da düzeltildi)
for e in P[2]['elements']:
  for r in e.get('textRegions')or[]:
    r['characters']=re.sub(r'(?<!\d)(\d\d)\1$',r'\1',r['characters'])
import math
def lh(f):return math.floor(f['fontSize']*f['lineHeight']+1e-6) if f['lineHeight']>1.0 else f['fontSize']*f['lineHeight']
Y='gorsel/yanki/'
IM=dict(MAHd7KwRqUo='bina',MAHc2zmv6a8='logo',MAGruCuHVns='mars',MAHd7FAmclA='guvercin',MAHd7MLHGO4='hikaye',MAHd7IMoLtg='bayrak',MAHeni74Wn8='manzara',MAG2ywhT9C8='sema',MAHdVv34PJU='okur',MAGvTFWUJV0='gungor',MAGrk0kTgs0='karakas',MAGrjUt9yYg='sehit',MAHc8MFpEXU='pekmezci',MAHc8rrs1hw='oyun1',MAHc8l6rfVc='oyun2',MAHc2rmSna8='kadro',MAG9KtmWO4Q='kitap2',MAG9KpqJIu8='kitap3',MAG9KrgWYlc='kitap1',MAGrumEA2RM='gul1',MAGrumaQxjk='gul2',MAGrutyYtKY='gul5',MAGrunK71n4='gul4',MAGrujiD4OE='gul6',MAGruq6M_='gul3')
IM.update(MAHeoiRXZKw='kopru',MAHeogm3seA='anit',MAHeoqGkX9A='mushaf',MAHeog9LQQA='bant-kabe',MAHeonO7V5c='bant-kubbe',MAHeoihGwNE='bant-kuran',MAHeokzC2pE='bant-bayrak',MAHeosSLVr4='bant-suleymaniye',MAHeooQY9RQ='destek-basegmez-orta',MAHeopoGhA4='destek-yaman')
IM.update(MAHeo0dL6GE='kemer-kubbe',MAHeo1HhfQE='orta-kuran',MAHeox6Atd4='alt-bayrak',MAHeo_E3Y1Q='okul-orta',MAHeo3GTGP4='dikey-suleymaniye')
OKU={'bant-kabe':'kabe-oku','bant-kubbe':'kubbe-oku','bant-kuran':'kuran-oku','bant-bayrak':'bayrak-oku','bant-suleymaniye':'suleymaniye-oku','kemer-kubbe':'kubbe-oku','orta-kuran':'kuran-oku','alt-bayrak':'bayrak-oku','dikey-suleymaniye':'suleymaniye-oku'}
PNG={'kemer-kubbe'};YUVAR={'okul-orta':14}  # köşe yuvarlaklığı Canva okumasında gelmiyor
IM['MAHc259-Gng']='mudur';IM['MAGruq6M-00']='gul3'
def media(e):return (e.get('fill')or{}).get('media')
for pg,ns in{10:['okul01','okul00','okul02','okul04','okul03','okul05'],11:['okul06','okul07','okul08','okul09','okul12','okul11','okul13','okul10'],13:['etk00','etk01','etk02','etk03','etk04'],14:['etk05','etk06','etk07','etk08','etk09','etk10'],15:['etk11','etk13','etk12','etk14','etk15','etk16']}.items():
  l=[e for e in P[pg-1]['elements'] if media(e)];l.sort(key=lambda e:(round(e['top']),e['left']))
  for e,n in zip(l,ns,strict=True):IM[media(e)['mediaId']]=n
def src(m):return 'gorsel/okul-bina-icindekiler.jpg' if m=='MAHd7FYWato' else Y+IM[m]+('.png' if IM[m] in PNG else '.jpg')
FN={'YAFdtQi73Xs':'m','YAFdJt8dAY0':'o','YAHNdTKbNkE':'y','YALBs2ploWQ':'c','YACgEZ1cb1Q':'a'}
n=lambda v:('%.2f'%v).rstrip('0').rstrip('.') or '0'
esc=lambda s:html.escape(s,quote=False)
def pal(rs):return FN[rs[0]['formatting']['fontRef'].split(',')[0]]
def spans(rs):
  o='';b=rs[0]['formatting']
  for r in rs:
    f=r['formatting'];s=''
    if f['color']!=b['color']:s+='color:'+f['color']+';'
    if f['fontSize']!=b['fontSize']:s+=f'font-size:{n(f["fontSize"])}px;'
    if f['fontWeight']!=b['fontWeight']:s+='font-weight:'+('700' if f['fontWeight']=='bold' else '400')+';'
    if f['fontStyle']!=b['fontStyle']:s+='font-style:'+f['fontStyle']+';'
    c=f"{FN[f['fontRef'].split(',')[0]]}";cl=f' class="c{c}"' if c!=pal(rs) else ''
    t=esc(r['characters']);o+=f'<span{cl} style="{s}">{t}</span>' if s or cl else t
  return o
def tst(rs):
  f=rs[0]['formatting'];s=f'font-size:{n(f["fontSize"])}px;line-height:{n(lh(f))}px;color:{f["color"]};'
  if f['fontWeight']=='bold':s+='font-weight:700;'
  if f['fontStyle']=='italic':s+='font-style:italic;'
  if f['letterSpacing']:s+=f'letter-spacing:{f["letterSpacing"]}em;'
  a=f['textAlign']
  if a!='start':s+='text-align:'+{'end':'right'}.get(a,a)+';'
  return s
def bleed(e):
  l,t,w,h=e['left'],e['top'],e['width'],e['height'];r,b=l+w,t+h;B=11.4
  if w<3 or h<3:return l,t,w,h
  if l<=0:l-=B
  if t<=0:t-=B
  if r>=793.5:r+=B
  if b>=1122.5:b+=B
  return l,t,r-l,b-t
kn=0
def el(e):
  global kn
  op='' if e.get('opacity',1)==1 else f'opacity:{n(e["opacity"])};'
  if e['type']=='group':return ''.join(map(el,e['children']))
  if e['type']=='line':
    a,b=e['start'],e['end'];w=e['stroke']['weight'];c=e['stroke']['color']['color']
    if a['top']==b['top']:x,y,W,H=min(a['left'],b['left']),a['top']-w/2,abs(b['left']-a['left']),w
    else:x,y,W,H=a['left']-w/2,min(a['top'],b['top']),w,abs(b['top']-a['top']);assert a['left']==b['left']
    return f'<i style="left:{n(x)}px;top:{n(y)}px;width:{n(W)}px;height:{n(H)}px;background:{c}"></i>'
  L,T_,W,H=bleed(e);pos=f'left:{n(L)}px;top:{n(T_)}px;width:{n(W)}px;height:{n(H)}px;{op}'
  if e['type']=='text':
    rs=e['textRegions']
    if not''.join(r['characters'] for r in rs).strip():return''
    f=rs[0]['formatting'];mt=(1.2*f['fontSize']-lh(f))/2
    return f'<p class="c{pal(rs)}" style="left:{n(e["left"])}px;top:{n(e["top"]+mt)}px;width:{n(e["width"])}px;{op}{tst(rs)}">{spans(rs)}</p>'
  if e['type']=='rect':
    m=media(e);b=m['imageBox'];k=max(W/e['width'],H/e['height']);a=(m.get('altText')or{}).get('text')or''
    bw,bh=b['width']*k,b['height']*k;x=(b['left']+b['width']/2-e['width']/2)*k+W/2-bw/2;y=(b['top']+b['height']/2-e['height']/2)*k+H/2-bh/2
    x=min(0,max(x,W-bw));y=min(0,max(y,H-bh))
    st=e['stroke'];bo=f'box-shadow:inset 0 0 0 {n(st["weight"])}px {st["color"]["color"]};' if st['weight'] else ''
    if IM.get(m['mediaId']) in YUVAR:bo+=f'border-radius:{YUVAR[IM[m["mediaId"]]]}px;'
    return f'<b style="{pos}{bo}"><img src="{src(m["mediaId"])}" alt="{html.escape(a)}" style="left:{n(x)}px;top:{n(y)}px;width:{n(bw)}px;height:{n(bh)}px"></b>'
  ps=e['paths'];p=ps[0];d=p['d'];box=d=='M 0 0 H 100 V 100 H 0 Z';circ=d.startswith('M 50 0 A 50 50')and d.count('A')==2
  rs=[r for c in e['textContents'] for r in c['textRegions']];tx=''
  if ''.join(r['characters'] for r in rs).strip():tx=f'<p class="c{pal(rs)}" style="{tst(rs)}">{spans(rs)}</p>'
  if box or circ:
    s=pos+f'background:{p["fill"]["color"]["color"]};';w=p['stroke']['weight']
    if w:s+=f'border:{n(w)}px solid {p["stroke"]["color"]["color"]};'
    if circ:s+='border-radius:50%;'
    elif p['cornerRounding']:s+=f'border-radius:{n(p["cornerRounding"])}px;'
    return f'<u style="{s}">{tx}</u>'
  v=e['viewBox']
  return f'<svg style="{pos}" viewBox="{n(v["left"])} {n(v["top"])} {n(v["width"])} {n(v["height"])}" preserveAspectRatio="none" aria-hidden="true">'+''.join(f'<path d="{re.sub(r"(?<=[A-Z]) | (?=[A-Z])","",q["d"])}" fill="{q["fill"]["color"]["color"]}"'+(f' stroke="{q["stroke"]["color"]["color"]}" stroke-width="{n(q["stroke"]["weight"])}"' if q['stroke']['weight'] else '')+'/>' for q in ps)+'</svg>'
pages=[]
TOC={}
for i,p in enumerate(P,1):
  h=''.join(map(el,p['elements']))
  pages.append(h)
# içindekiler: başlık ve numaraya dokununca sayfaya gider
els=P[2]['elements'];nums=[(e,int(e['textRegions'][0]['characters'])) for e in els if e['type']=='text' and e['left']==380 and e['textRegions'][0]['characters'].isdigit()]
nav=[]
for e,no in nums:
  near=[x for x in els if x['type']=='text' and x['left']==434 and -2<=x['top']-e['top']<30];near.sort(key=lambda x:x['top'])
  t=[x['textRegions'][0]['characters'] for x in near];nav.append((no,t[0],t[1] if len(t)>1 else ''))
  pages[2]+=f'<a data-git="{no}" style="left:380px;top:{n(e["top"]-6)}px;width:366px;height:38px"></a>'
nav.append((32,'İmam Hatiplerin Hikâyesi','1913’ten günümüze bir eğitim yolculuğu'));pages[2]+='<a data-git="32" style="left:48px;top:790px;width:300px;height:108px"></a>'
# --- telefonda okuma ---
COL={4,5,6,9,12,16,19,23,24,26,27,28,29,30,32};GOM={1,20,21,36};ATLA={35}
def txt(rs):return''.join(r['characters'] for r in rs)
def para(e,first):
  rs=e['textRegions'];f=rs[0]['formatting'];s=txt(rs).strip();fs=f['fontSize'];bold=f['fontWeight']=='bold'
  if s in('','“',':)','?'):return'',first  # süs baloncukları okuma görünümüne girmez
  k=pal(rs)
  if k=='y' and fs>=40 or (i in(25,31) and re.fullmatch(r'\d{1,2}',s)):return'',first
  if k=='y':return f'<p class="cimza">{esc(s)}</p>',first
  if k=='a':return f'<p class="carap" lang="ar" dir="rtl">{esc(s)}</p>',first
  if fs>=26 and k=='m' and first:return f'<h2>{esc(re.sub(chr(10)," ",s))}</h2>',False
  if k=='m' and bold and (fs>=14 or i==25 or i==8 and fs>=14) and len(s)<130:return f'<h3>{esc(s).replace(chr(10),"<br>" if len(rs)>1 or i in(6,8) else " ")}</h3>',first
  if k=='m' and bold and f['letterSpacing']>0 and len(s)<70:return f'<p class="cek">{esc(s)}</p>',first
  just=f['textAlign']=='justify';out='';
  body=''
  for r in rs:
    g=r['formatting'];t=esc(r['characters'])
    if g['fontWeight']=='bold' and not(bold and len(rs)==1):t=re.sub(r'([^\n]+)',r'<b>\1</b>',t)
    if g['fontStyle']=='italic' and k=='o' and len(rs)>1:t=re.sub(r'([^\n]+)',r'<em>\1</em>',t)
    body+=t
  ps=re.split(r'\n+' if just else r'\n\s*\n',body.strip())
  for q in ps:
    q=q.strip()
    if not q:continue
    if just and re.fullmatch(r'<b>[^<]{2,80}</b>',q):out+='<h3>'+q[3:-4]+'</h3>'
    else:out+='<p>'+q.replace('\n','<br>')+'</p>'
  return out,first
def inside(a,b):return b['left']-2<=a['left'] and a['left']+a['width']<=b['left']+b['width']+2 and b['top']-2<=a['top']<=b['top']+b['height']
oku=[];last=''
for i,p in enumerate(P,1):
  if i in ATLA:continue
  if i==34:  # destekçiler: fotoğraf, firma adı, teşekkür
    h='';ms=sorted([e for e in p['elements'] if e['type']=='rect'],key=lambda e:e['top'])
    for m in ms:
      ad=media(m)['altText']['text']
      ts=[txt(e['textRegions']) for e in sorted(p['elements'],key=lambda e:e['top']) if e['type']=='text' and m['top']<=e['top']<m['top']+m['height']]
      h+=f'<figure><img src="{src(media(m)["mediaId"])}" alt="{esc(ad)}" loading="lazy"></figure><h3>{esc(ad)}</h3><p>{esc(ts[-1].replace(chr(10)," "))}</p>'
    oku.append(f'<article id="b34"><p class="kicker">SPONSOR</p><h2>Destekçilerimiz</h2>{h}</article>');last='SPONSOR';continue
  if i in GOM:oku.append(f'<article id="b{i}" class="cgom"><div class="cvg">@@{i}@@</div></article>');continue
  if i==3:
    oku.append('<article id="b3"><h2>İçindekiler</h2><nav>'+''.join(f'<button data-git="{a}"><b>{a:02d}</b><span><strong>{esc(b)}</strong>{esc(c)}</span></button>' for a,b,c in nav)+'</nav></article>');continue
  kunye=lambda e:e['type']=='text' and i in(23,24,25,30,31,33) and e['textRegions'][0]['formatting']['fontSize']<=9.6 and re.search('Foto(ğraf|:)|fotoğraf',txt(e['textRegions']))
  E=[];tab=''
  for e in p['elements']:
    if e['type']=='shape':
      rs=[r for c in e['textContents'] for r in c['textRegions']]
      if not txt(rs).strip():continue
      if e['top']==0 and e['height']==44:tab=txt(rs);continue
      e={**e,'type':'text','textRegions':rs}
    if e['type'] not in('text','rect') or e['top']>1040 and not kunye(e):continue
    E.append(e)
  ims=[e for e in E if e['type']=='rect'];cap={}
  for t in [e for e in E if e['type']=='text']:
    for m in ims:
      if inside(t,m) and i in(10,11,13,14,15):cap[id(m)]=txt(t['textRegions']);E.remove(t);break
  # görselin altındaki küçük yazı ve kapak fotoğrafının künyesi resim yazısıdır
  for t in [e for e in E if e['type']=='text']:
    if t['textRegions'][0]['formatting']['fontSize']>9.6:continue
    for m in ims:
      alti=0<=t['top']-m['top']-m['height']<14 and abs(t['left']-m['left'])<4
      if alti or kunye(t):cap[id(m)]=txt(t['textRegions']);E.remove(t);break
  def row(l):
    o=[];
    for e in sorted(l,key=lambda e:e['top']):
      if o and e['top']-o[-1][0]['top']<=9:o[-1].append(e)
      else:o.append([e])
    return [e for g in o for e in sorted(g,key=lambda e:e['left'])]
  # rakam/etiket çiftleri birlikte okunsun
  cift=[]
  alt={6:850,7:340,30:890,32:890}.get(i)
  if alt:
    ust_=500 if i==7 else 1040
    k=[e for e in E if alt<e['top']<ust_];
    for e in k:E.remove(e)
    for x in sorted({round(e['left']) for e in k}):cift.append([e for e in sorted(k,key=lambda e:e['top']) if round(e['left'])==x])
  if i in COL:
    out=[];buf=[]
    def flush():
      out.extend(sorted([b for b in buf if b['left']<390],key=lambda e:e['top'])+sorted([b for b in buf if b['left']>=390],key=lambda e:e['top']));buf.clear()
    for e in sorted(E,key=lambda e:e['top']):
      wide=e['width']>400
      if wide:flush();out.append(e)
      else:buf.append(e)
    flush()
  elif i in(25,31):
    cards=[e for e in p['elements'] if e['type']=='shape' and 150<e['width']<360 and e['height']>60];used=set();out=[]
    head=[e for e in row(E) if not any(inside(e,c) for c in cards)]
    out=[e for e in head if e['top']<=200]
    for c in row(cards):out+=[e for e in sorted(E,key=lambda e:e['top']) if inside(e,c)]
    out+=[e for e in head if e['top']>=200]
  else:out=row(E)
  if cift:
    c=[e for g in cift for e in g]
    if i==7:
      j=next(n for n,e in enumerate(out) if e['top']>500);out[j:j]=c
    else:out+=c
  # yazar/konu görseli başlığın hemen altına
  erk=[e for e in out if e['type']=='rect' and (e['top']<260 and i in(5,12,16,28) or i in(24,25,31,33))]
  first=True;h=''
  # başlık öne
  big=[e for e in out if e['type']=='text' and pal(e['textRegions'])=='m' and e['textRegions'][0]['formatting']['fontSize']>=26 and e['top']<420 and len(txt(e['textRegions']))<70]
  if big:out.remove(big[0]);out.insert(0,big[0])
  for e in erk:out.remove(e);out.insert(1,e)
  for e in out:
    if e['type']=='rect':
      c=cap.get(id(e));m=media(e)['mediaId']
      if m=='MAHc2zmv6a8':continue
      s_=src(m);a_=IM.get(m);s_=Y+OKU[a_]+'.jpg' if a_ in OKU else s_
      h+=f'<figure{" class=ckit" if i==17 else ""}><img src="{s_}" alt="{esc((media(e).get("altText")or{}).get("text") or c or "")}" loading="lazy">'+(f'<figcaption>{esc(c)}</figcaption>' if c else'')+'</figure>'
    else:
      a,first=para(e,first);h+=a
  k=f'<p class="kicker">{esc(tab)}</p>' if tab and tab!=last else'';last=tab
  oku.append(f'<article id="b{i}"{"" if k else " class=cdev"}>{k}{h}</article>')
js='/* Yankı 1. sayının Canva’daki son hâli (24 Aralık 2026). Sayfalar Canva tasarımından üretildi, elle değiştirme. */\nconst CVS='+json.dumps(pages,ensure_ascii=False)+';\nconst CVO='+json.dumps(''.join(oku),ensure_ascii=False)+''';
const cvS=i=>`<section class="sayfa cv" ${ozn()} data-no="${i+1}" aria-label="Sayfa ${i+1}"><div class="ic">${CVS[i]}</div></section>`;
TASARIM.canva={ad:'Yankı, son hâl',acik:'Canva’daki 36 sayfalık tasarımın aynısı',renk:'turkuaz',font:['400 20px Montserrat','700 20px Montserrat','400 20px "Open Sans"','700 20px "Open Sans"','italic 400 20px "Open Sans"','italic 700 20px "Open Sans"','400 20px Caveat','700 20px Caveat','400 20px Yesteryear'],sayfa:{},liste:CVS.map((_,i)=>()=>cvS(i)),oku:()=>`<div id="okuic" class="cvoku" ${ozn()}>${CVO.replace(/@@(\\d+)@@/g,(_,n)=>cvS(n-1))}</div>`,onizle:1};
/* okuma görünümünde bütün hâlde duran sayfaları ekran enine sığdır */
const cvSig=()=>document.querySelectorAll('.cvg').forEach(g=>{const o=g.clientWidth/(210*96/25.4);g.style.height=297*96/25.4*o+'px';g.firstElementChild.style.transform=`scale(${o}) translate(-3mm,-3mm)`});
addEventListener('resize',cvSig);
'''
open(os.path.join(os.path.dirname(__file__),'..','js','canva.js'),'w').write(js);print(len(js))
