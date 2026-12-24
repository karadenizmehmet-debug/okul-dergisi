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
IM.update(MAHeo0dL6GE='kemer-kubbe',MAHeo1HhfQE='orta-kuran',MAHeox6Atd4='alt-bayrak',MAHeo_E3Y1Q='okul-orta',MAHepXTsu3I='celal-hoca')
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
  # kenara dayanan ya da Canva'da 12 px dışarı taşan öğeler tam 3 mm taşma payına getirilir
  if -13<l<=0:l=-B
  if -13<t<=0:t=-B
  if 793.5<=r<807:r=794+B
  if 1122.5<=b<1140:b=1123+B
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
    # sayfanın üstünden taşan görsel yazdırırken kırpılmıyor; kırpmayı object-fit ile yap
    ims=f'left:{n(x)}px;top:{n(y)}px;width:{n(bw)}px;height:{n(bh)}px'
    if T_+y<-14 and min(bw/W,bh/H)<1.01:
      yuz=lambda q,a:n(100*q/a) if abs(a)>.01 else '50'
      ims=f'left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:{yuz(x,W-bw)}% {yuz(y,H-bh)}%'
    st=e['stroke'];bo=f'box-shadow:inset 0 0 0 {n(st["weight"])}px {st["color"]["color"]};' if st['weight'] else ''
    if IM.get(m['mediaId']) in YUVAR:bo+=f'border-radius:{YUVAR[IM[m["mediaId"]]]}px;'
    return f'<b style="{pos}{bo}"><img src="{src(m["mediaId"])}" alt="{html.escape(a)}" style="{ims}"></b>'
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
for i,p in enumerate(P,1):
  h=''.join(map(el,p['elements']))
  pages.append(h)
# içindekiler: başlık ve numaraya dokununca sayfaya gider
els=P[2]['elements'];nums=[(e,int(e['textRegions'][0]['characters'])) for e in els if e['type']=='text' and e['left']==380 and e['textRegions'][0]['characters'].isdigit()]
for e,no in nums:
  pages[2]+=f'<a data-git="{no}" style="left:380px;top:{n(e["top"]-6)}px;width:366px;height:38px"></a>'
pages[2]+='<a data-git="32" style="left:48px;top:790px;width:300px;height:108px"></a>'
js='/* Yankı 1. sayının Canva’daki son hâli (24 Aralık 2026). Sayfalar Canva tasarımından üretildi, elle değiştirme. */\nconst CVS='+json.dumps(pages,ensure_ascii=False)+''';
const cvS=i=>`<section class="sayfa cv" ${ozn()} data-no="${i+1}" aria-label="Sayfa ${i+1}"><div class="ic">${CVS[i]}</div></section>`;
TASARIM.canva={ad:'Yankı, son hâl',acik:'Canva’daki 36 sayfalık tasarımın aynısı',renk:'turkuaz',font:['400 20px Montserrat','700 20px Montserrat','400 20px "Open Sans"','700 20px "Open Sans"','italic 400 20px "Open Sans"','italic 700 20px "Open Sans"','400 20px Caveat','700 20px Caveat','400 20px Yesteryear'],sayfa:{},liste:CVS.map((_,i)=>()=>cvS(i)),onizle:1};
'''
open(os.path.join(os.path.dirname(__file__),'..','js','canva.js'),'w').write(js);print(len(js))
