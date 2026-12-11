/* Diğer tasarımlar: Yankı içeriğini (28 sayfa, aynı sıra) kendi görünümleriyle dizer */
const GS=(no,b,ic,c='')=>S(no,b,ic,c).replace(/(<div class="folyo[^"]*"><b>)\d+(<\/b>)/,`$1${no-2}$2`);
const BAS=t=>t.startsWith('=')?kac(t.slice(1)):T(t,'Başlık');
/* yazı: fotoğraf kendi oranında, kesilmez; küçük dosyalar baskıda net kalacak boydan büyük gösterilmez */
const gBoy=f=>{const v=gor(f);return v?.pw?{ar:v.pw/v.ph,w120:v.pw/120*25.4}:{ar:1.5,w120:180}};
const bolK=(p,r)=>{const l=(al(p)||[]).map(x=>x.length),t=l.reduce((a,b)=>a+b,0);let c=0,i=0;while(i<l.length-1&&c+l[i]<=t*r)c+=l[i++];return Math.max(1,i)};
const pList=m=>m.map(p=>!Array.isArray(p)?(p[0]==='<'?p:[p,0,99]):p[1]==='a'?[p[0],0,bolK(p[0],p[2])]:p[1]==='b'?[p[0],bolK(p[0],p[2]),99]:p);
const YMs=(p,a,b,e)=>iz(p,'P',e,()=>(al(p)||[]).slice(a,b).filter(x=>x.trim()).map(x=>x.startsWith('# ')?`<h4>${kac(x.slice(2))}</h4>`:x.startsWith('> ')?`<p class="al">${kac(x.slice(2)).replace(/\n/g,'<br>')}</p>`:`<p>${hece(x)}</p>`).join(''),'div','ym metin');
const gMetin=m=>pList(m).map(p=>typeof p==='string'?p:YMs(p[0],p[1],p[2],'Yazı')).join('');
const gUz=m=>pList(m).reduce((t,p)=>t+(typeof p==='string'?p.replace(/<[^>]+>/g,'').length:(al(p[0])||[]).slice(p[1],p[2]).join('').length),0);
const gIhtiyac=(m,ek='',y)=>gUz(m)/21+ek.replace(/<[^>]+>/g,'').length/21+(y?10:0);
/* fotoğraf yüksekliği yazıya göre ayarlanır: yazı uzunsa fotoğraf alçalır, kısaysa büyür; yazı 9 puntonun altına inmez */
const gYazi=(no,b,t,m,f,y,ek='',mh=110)=>{const im=f?gBoy(f):null,yaz=y?`<p class="yazan">${AB(y[0],y[1])}</p>`:'',bas=K(15,20,180,26,BAS(t),'b1');
 if(im&&im.ar>=1.15&&im.w120>=140){const w=Math.min(180,im.w120),nat=w/im.ar,need=gIhtiyac(m,ek,y),h=Math.max(Math.min(nat*.6,60),Math.min(mh,nat,222-need));const x=w<170?15:15+(180-w)/2,ww=w<170?180:w;return GS(no,b,bas+R(x,50,ww,h,f,'Fotoğraf','gfoto')+K(15,50+h+6,180,222-h,`<div class="gtx">${gMetin(m)}${ek}${yaz}</div>`,'buyut'))}
 if(im){const w=Math.min(78,im.w120),h=Math.min(Math.min(mh,100),w/im.ar);let yan=ek+yaz,mm2=m;if(!ek){const p=pList(m),i=p.findIndex(q=>Array.isArray(q));if(i>=0){const[q,a0,b0]=p[i],ilk=(al(q)||[]).slice(a0,b0).findIndex(x=>x.trim()&&!x.startsWith('# '));if(ilk>=0){yan=iz(q,'P','Yazı',()=>`<p>${hece((al(q)||[])[a0+ilk])}</p>`,'div','giris gir2');mm2=[...p.slice(0,i),...(ilk>0?[[q,a0,a0+ilk]]:[]),[q,a0+ilk+1,b0],...p.slice(i+1)]}}}
  return GS(no,b,bas+R(15,50,w,h,f,'Fotoğraf','gfoto')+K(15+w+7,50,180-w-7,h,`<div class="gyan">${yan}</div>`)+K(15,50+h+6,180,222-h,`<div class="gtx">${gMetin(mm2)}${ek?'':yaz}</div>`,'buyut'))}
 return GS(no,b,bas+K(15,50,180,228,`<div class="gtx">${gMetin(m)}${ek}${yaz}</div>`,'buyut'))};
const gDevam=(no,b,m,y,fot=[])=>{const yaz=y?`<p class="yazan">${AB(y[0],y[1])}</p>`:'';if(!fot.length)return GS(no,b,K(15,20,180,258,`<div class="gtx">${gMetin(m)}${yaz}</div>`,'buyut'));
 const need=Math.min(200,gIhtiyac(m,'',y)),fy=20+need+6,fh=278-fy,fw=(180-6*(fot.length-1))/fot.length;return GS(no,b,K(15,20,180,need,`<div class="gtx">${gMetin(m)}${yaz}</div>`,'buyut')+fot.map((g,i)=>R(15+i*(fw+6),fy,fw,fh,g,'Fotoğraf','gfoto')).join(''))};
/* galeri: düzensiz mozaik, alt yazılar fotoğrafın üstünde */
const mozaik=(x,y,w,h,n,t,o=[])=>{if(n<2){o.push([x,y,w,h]);return o}const r=rast(t),d=4,dik=w>h*1.05,n1=Math.max(1,Math.round(n*.38)),k=Math.min(.7,Math.max(.32,n1/n+.12+(r(9)-4)*.012));if(dik){const a=(w-d)*k;mozaik(x,y,a,h,n1,t*7+1,o);mozaik(x+a+d,y,w-a-d,h,n-n1,t*7+2,o)}else{const a=(h-d)*k;mozaik(x,y,w,a,n1,t*7+3,o);mozaik(x,y+a+d,w,h-a-d,n-n1,t*7+4,o)}return o};
const gGaleri=(no,b,t,l,c='')=>{const y0=t?48:20,R0=mozaik(15,y0,180,278-y0,l.length,no*13+5);return GS(no,b,(t?K(15,20,180,24,BAS(t),'b1'):'')+l.map(([g,a],i)=>{const[x,y,w,h]=R0[i];const v=a&&(duzen||dolu(al(a)));return R(x,y,w,v?h-9:h,g,'Fotoğraf',c)+(v?`<div class="k galt" style="${mm(x,y+h-8,w,8)}">${T(a,'Fotoğraf altı')}</div>`:'')}).join(''))};
/* şiir: büyük fotoğraf; arka plan fotoğrafında tam sayfa */
const gSiir=(no,b,s,f,arka)=>arka?GS(no,b,R(-3,-3,216,303,f,'Şiir sayfası fotoğrafı')+`<div class="k gsp" style="${mm(30,40,150,0)}"><h2>${T(s+'.ad','Şiirin adı')}</h2>${kitaH(kitalar(s+'.d'))}<p class="yazan">${AB(s+'.yazan',s+'.gorev','Şair')}</p></div>`,'gsarka'):GS(no,b,K(15,20,180,26,`<h2>${T(s+'.ad','Şiirin adı')}</h2>`,'b1')+K(15,50,180,228,`<div class="gfx"><figure class="r gph">${G(f,'Fotoğraf')}</figure><div class="siir"><div class="gs2 gs3">${kitaH(kitalar(s+'.d'))}</div><p class="yazan">${AB(s+'.yazan',s+'.gorev','Şair')}</p></div></div>`));
/* İstiklal Marşı: on kıta */
const gMars=no=>GS(no,'',R(-3,-3,216,108,'mars','Marş sayfası görseli','gmf')+`<div class="k gmb" style="${mm(15,66,180,0)}"><h2>İstiklal Marşı</h2><p>Mehmet Âkif Ersoy</p></div>`+K(15,114,180,164,`<div class="gm10">${MARS10.join('\n').split('\n\n').map((k,i)=>`<div class="kt"><b>${i+1}</b>${k.split('\n').map(kac).join('<br>')}</div>`).join('')}</div><p class="gmn">Türkiye Büyük Millet Meclisinde 12 Mart 1921’de millî marş olarak kabul edilmiştir.</p>`,'gmk'),'gmars');
const gTam=(no,b,g)=>GS(no,'',R(-3,-3,216,303,g,'Sayfa görseli','gtam'),'gizbas');
const gKapak=k=>{const e=I;I={...I,kapakBaslik:I.kapakSoz,kapakAlt:I.o.kapakAlt,kapakYan:(I.kapakSag||[]).slice(0,3).map(x=>[x,'']),editorMetin:(I.mudurMetin||[]).filter(p=>!p.startsWith('# ')),editorBaslik:'Okul müdürümüzden'};try{return(KAPAK[k]||KAPAK.kolaj)()}finally{I=e}};
const GPM=[
 {f:n=>S(n,'',gKapak(I.tasarim),'kapak').replace(/data-y="kapakBaslik"/g,'data-y="kapakSoz"').replace(/data-y="kapakAlt"/g,'data-y="o.kapakAlt"').replace(/data-y="kapakYan" data-t="2"/g,'data-y="kapakSag" data-t="m"').replace('Devamı 4. sayfada','Devamı 3. sayfada')},
 {f:n=>GS(n,'Künye',K(15,20,180,30,'Künye','b1')+K(15,56,180,212,kunyeH(),'gk')+K(15,270,180,0,`<p class="kk">${T('o.kunyeNot','Künye notu')}</p>`))},
 {f:n=>GS(n,'İçindekiler',K(15,20,180,26,'İçindekiler','b1 dev')+K(15,54,180,222,YTOC(GPM).map(([a,b,s])=>`<div data-git="${s}"><b>${a}</b><p><strong>${kac(b)}</strong></p></div>`).join(''),'icB gic'))},
 {t:()=>'İstiklal Marşı',f:n=>gMars(n)},
 {t:()=>'Okul Müdürünün Yazısı',f:n=>gYazi(n,'Müdürümüzden','=Okul Müdürümüzden',['mudurMetin'],'o:mudur',['o.mudurAd','o.mudurGorev'],'',68)},
 {t:()=>I.o.adBolum,f:n=>gYazi(n,I.o.adBolum,'o.adBaslik',['o.adMetin','o.adMetin2'],'o:ad',0,`<p class="giris">${T('o.adTarih','Yılları')}</p><div class="soz">${D('o.adSoz','Alıntı dizeler')}</div><p class="yazan">${T('o.adSozYazan','Şair')}</p>`)},
 {t:()=>I.o.adBolum,f:n=>gYazi(n,I.o.adBolum,'o.ad',['o.okulMetin',`<h3 class="gkh">Kadromuz</h3>${ikili('o.kadro','Kadro','bilgi gkad')}`],'o:kadro',0,'',58)},
 {t:()=>'Yazabiliyor musunuz?',f:n=>gSiir(n,'Yazabiliyor musunuz?','siir0','siir0')},
 {t:()=>al('okulBaslik'),f:n=>gGaleri(n,al('okulBaslik'),'okulBaslik',[0,1,2,3,4,5,6].map(i=>['ok'+i,'ok.'+i]))},
 {t:()=>al('okulBaslik'),f:n=>gGaleri(n,al('okulBaslik'),'',[7,8,9,10,11,12,13].map(i=>['ok'+i,'ok.'+i]))},
 {t:()=>al('turkceBaslik'),f:n=>gYazi(n,'Yazı','turkceBaslik',['turkceMetin','turkceMetin2','turkceMetin3'],'turkce',['turkceYazan','turkceGorev'])},
 {t:()=>al('etkBaslik'),f:n=>gGaleri(n,al('etkBaslik'),'etkBaslik',[0,1,2,3,4].map(i=>['etk'+i,'etk.'+i]))},
 {t:()=>al('etkBaslik'),f:n=>gGaleri(n,al('etkBaslik'),'etkBaslik2',[5,6,7,8,9,10].map(i=>['etk'+i,'etk.'+i]))},
 {t:()=>al('etkBaslik'),f:n=>gGaleri(n,al('etkBaslik'),'etkBaslik3',[11,12,13,14,15,16].map(i=>['etk'+i,'etk.'+i]))},
 {t:()=>'Bir Hikâye',f:n=>gYazi(n,'Bir hikâye','hikayeBaslik',['hikayeMetin'],'hikaye',['hikayeYazan','hikayeSinif'],'',60)},
 {t:()=>al('kitapBaslik'),f:n=>GS(n,'Kitaplık',K(15,20,180,26,T('kitapBaslik','Başlık'),'b1')+K(15,50,86,40,`<p class="soz">${T('kitapSoz','Alıntı')}</p><p class="yazan">${T('kitapSozYazan','Alıntının sahibi')}</p>`)+K(107,50,88,40,YM('kitapGiris','Giriş','metin'))+R(15,94,56,52,'kitap0','Kitap kapağı','gfoto')+K(15,152,56,126,iz('kitap','3','Kitaplar (Ad | Alt başlık | Konusu)',()=>{const k=I.kitap[0];return k?`<h3>${kac(k[0])} ${kac(k[1])}</h3><p>${hece(k[2])}</p>`:''},'div','metin gkit'))+R(77,94,56,52,'kitap1','Kitap kapağı','gfoto')+K(77,152,56,126,iz('kitap','3','Kitaplar (Ad | Alt başlık | Konusu)',()=>{const k=I.kitap[1];return k?`<h3>${kac(k[0])} ${kac(k[1])}</h3><p>${hece(k[2])}</p>`:''},'div','metin gkit'))+R(139,94,56,52,'kitap2','Kitap kapağı','gfoto')+K(139,152,56,126,iz('kitap','3','Kitaplar (Ad | Alt başlık | Konusu)',()=>{const k=I.kitap[2];return k?`<h3>${kac(k[0])} ${kac(k[1])}</h3><p>${hece(k[2])}</p>`:''},'div','metin gkit')))},
 {t:()=>'Bir Şiir',f:n=>gSiir(n,'Bir şiir','siir1','siir1',1)},
 {t:()=>al('anlaBaslik'),f:n=>gYazi(n,'Yazı','anlaBaslik',['anlaMetin'],'anla',['anlaYazan','anlaGorev'])},
 {t:()=>al('sanalBaslik'),f:n=>gYazi(n,'Yazı','sanalBaslik',['sanalMetin',['sanalMetin2','a',.5]],'sanal',0)},
 {t:()=>al('sanalBaslik'),f:n=>gDevam(n,al('sanalBaslik'),[['sanalMetin2','b',.5],'sanalMetin3'],['sanalYazan','sanalGorev'],['sanal1','sanal2'])},
 {t:()=>al('tarihBaslik'),f:n=>gYazi(n,'Yazı','tarihBaslik',['tarihMetin','tarihMetin2','tarihMetin3'],'tarih',['tarihYazan','tarihGorev'],'',70)},
 {t:()=>al('bulmacaBaslik'),f:n=>GS(n,al('bulmacaBaslik'),K(15,14,180,264,BUL(),'bilgi1'))},
 {t:()=>al('matBaslik'),f:n=>GS(n,al('matBaslik'),K(15,16,180,262,MATH(),'bilgi1'))},
 {t:()=>al('gulBaslik'),f:n=>gGaleri(n,al('gulBaslik'),'gulBaslik',[0,1,2,3,4,5].map(i=>['gul'+i,'']),'gtam')},
 {t:()=>al('imanBaslik'),f:n=>GS(n,al('imanBaslik'),K(12,13,186,272,`<div class="im">${IMAN1()}</div>`,'bilgi1'))},
 {t:()=>al('imanBaslik'),f:n=>GS(n,al('imanBaslik'),K(12,13,186,272,`<div class="im im2">${IMAN2()}</div>`,'bilgi1'))},
 {t:()=>al('kuranBaslik'),f:n=>GS(n,al('kuranBaslik'),K(15,14,180,264,KUR(),'bilgi1'))},
 {f:n=>S(n,'',logo(15,20,180)+R(65,80,80,118,'o:logo','Okul logosu','gtam')+K(15,220,180,0,`<p class="giris">${kac(I.o.ad)}<br>${T('o.adres','Okul adresi')}</p>`)+K(15,262,180,0,`<p class="yazan">${kac(I.tarih)}, ${I.no}. sayı</p>`),'kapak')}
];
const GP=GPM.map((p,i)=>()=>p.f(i+1));
