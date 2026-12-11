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
const gIhtiyac=(m,ek='',y)=>gUz(m)/17+pList(m).reduce((t,p)=>t+(Array.isArray(p)?(al(p[0])||[]).slice(p[1],p[2]).length*2.2:0),0)+ek.replace(/<[^>]+>/g,'').length/17+(y?12:0);
/* her tasarımın iç sayfa düzeni: sütun, fotoğraf çerçevesi, fotoğraf yeri, aralık */
const PROFIL={
 kolaj:{cer:'polar',bos:9,yer:'ust'},isvicre:{cer:'duz',bos:3,yer:'yan'},gazete:{cer:'cizgi',bos:4,yer:'yan'},sade:{cer:'duz',bos:8,yer:'ust'},riso:{cer:'golge',bos:9,yer:'ust'},
 cini:{cer:'cerc',bos:8,yer:'ust'},defter:{cer:'bant',bos:10,yer:'ust'},retro:{cer:'yuv',bos:6,yer:'ust'},klasik:{cer:'ince',bos:6,yer:'yan'},canli:{cer:'yuv',bos:6,yer:'ust'},
 editoryal:{cer:'duz',bos:4,yer:'yan'},renkli:{cer:'polar',bos:9,yer:'ust'},akademi:{cer:'golge',bos:8,yer:'ust'},serit:{cer:'cerc',bos:7,yer:'ust'},firca:{cer:'yuv',bos:6,yer:'ust'}};
const PF=()=>({cer:'duz',bos:6,yer:'ust',...PROFIL[I.tasarim]});
const FR=(i=0)=>`fr-${PF().cer} ${i%2?'fa':'fb'}`;
/* fotoğraf kendi oranında: çerçeve görselin oranına göre kurulur, hiçbir şey kırpılmaz */
const RF=(x,y,w,h,g,e,i)=>`<figure class="k r gnat ${FR(i)}" style="${mm(x,y,w,h)}">${G(g,e)}</figure>`;
const gIlk=(m)=>{const p=pList(m),i=p.findIndex(q=>Array.isArray(q));if(i<0)return null;const[q,a0,b0]=p[i],l=al(q)||[],k=l.slice(a0,b0).findIndex(x=>x.trim()&&!x.startsWith('# '));if(k<0)return null;return{yan:iz(q,'P','Yazı',()=>`<p>${hece(l[a0+k])}</p>`,'div','giris gir2'),m:[...p.slice(0,i),...(k>0?[[q,a0,a0+k]]:[]),[q,a0+k+1,b0],...p.slice(i+1)]}};
const gYazi=(no,b,t,m,f,y,ek='',mh=110)=>{const P=PF(),im=f?gBoy(f):null,yaz=y?`<p class="yazan">${AB(y[0],y[1])}</p>`:'',bas=K(15,20,180,26,BAS(t),'b1');
 if(!im)return GS(no,b,bas+K(15,50,180,228,`<div class="gtx">${gMetin(m)}${ek}${yaz}</div>`,'buyut'));
 if(P.yer==='yan'){let w=56,h=w/im.ar;if(h>90){h=90;w=h*im.ar}const il=!ek&&gIlk(m),mm2=il?il.m:m;return GS(no,b,bas+RF(139+(56-w)/2,50,w,h,f,'Fotoğraf',0)+K(139,50+h+7,56,221-h,`<div class="gyan2">${il?il.yan:ek}${yaz}</div>`)+K(15,50,118,228,`<div class="gtx gtx2">${gMetin(mm2)}</div>`,'buyut'))}
 const need=gIhtiyac(m,ek,y),hmax=Math.max(45,Math.min(mh,222-need));let w=Math.min(180,im.w120),h=w/im.ar;if(h>hmax){h=hmax;w=h*im.ar}
 if(w>=168){const x=15+(180-w)/2;return GS(no,b,bas+RF(x,50,w,h,f,'Fotoğraf',0)+K(15,50+h+7,180,221-h,`<div class="gtx">${gMetin(m)}${ek}${yaz}</div>`,'buyut'))}
 w=Math.min(w,96,im.w120);h=w/im.ar;if(h>110){h=110;w=h*im.ar}
 /* yanı boş kalmasın: yazının başı fotoğrafın yanından akar, kalanı altta iki sütun */
 const yanW=180-w-8,kap=h*17*(yanW/180)*.92,[m1,m2]=bolMetin(m,kap);
 return GS(no,b,bas+RF(15,50,w,h,f,'Fotoğraf',0)+K(15+w+8,50,yanW,h,`<div class="gtx gtx1">${gMetin(m1)}</div>`,'buyut')+K(15,50+h+7,180,221-h,`<div class="gtx">${gMetin(m2)}${ek}${yaz}</div>`,'buyut'))};
/* yazıyı karakter sayısına göre ikiye böler (paragraf sınırında) */
const bolMetin=(m,c)=>{const p=pList(m),a=[],b=[];let t=0,gec=false;for(const q of p){if(typeof q==='string'){(gec?b:a).push(q);continue}const l=al(q[0])||[],e=Math.min(q[2],l.length);let i=q[1];if(!gec){while(i<e&&t+l[i].length<=c){t+=l[i].length;i++}if(i>q[1])a.push([q[0],q[1],i]);if(i<e){gec=true;b.push([q[0],i,q[2]])}}else b.push(q)}return[a,b]};
/* galeri: satırlara yaslanmış, her fotoğraf kendi oranında; alt yazı fotoğrafın altında */
const yasla=(L,x0,y0,W,H,gap,capH)=>{const n=L.length;let en=null;
 for(let m=0;m<1<<(n-1);m++){const rows=[[0]];for(let i=1;i<n;i++)(m>>(i-1)&1)?rows.push([i]):rows.at(-1).push(i);
  let tot=gap*(rows.length-1),ceza=0;const hs=rows.map(r=>{const A=r.reduce((t,i)=>t+L[i].ar,0),h=(W-gap*(r.length-1))/A;tot+=h+(r.some(i=>L[i].cap)?capH:0);if(h>140)ceza+=(h-140)*2;if(h<38)ceza+=(38-h)*3;return h});
  const ort=hs.reduce((x,y)=>x+y,0)/hs.length,sap=hs.reduce((x,y)=>x+Math.abs(y-ort),0)/hs.length,sk=(tot<=H?(H-tot)*1.4:(tot-H)*2.2)+ceza+sap*.5;if(!en||sk<en.sk)en={sk,rows,hs,tot}}
 const{rows,hs,tot}=en,capT=rows.reduce((t,r)=>t+(r.some(i=>L[i].cap)?capH:0),0),gT=gap*(rows.length-1),sc=tot>H?(H-capT-gT)/(tot-capT-gT):1,ek=tot<H?Math.min(14,(H-tot)/Math.max(1,rows.length-1)):0,o=[];let y=y0+(tot<H?Math.max(0,(H-tot-ek*(rows.length-1))/2):0);
 rows.forEach((r,j)=>{const h=hs[j]*sc,rw=r.reduce((t,i)=>t+L[i].ar*h,0)+gap*(r.length-1);let x=x0+(W-rw)/2;r.forEach(i=>{o[i]=[x,y,L[i].ar*h,h];x+=L[i].ar*h+gap});y+=h+(r.some(i=>L[i].cap)?capH:0)+gap+ek});return o};
const gFotolar=(l,x0,y0,W,H)=>{const P=PF(),L=l.map(([g,a])=>({ar:gBoy(g).ar,cap:!!(a&&(duzen||dolu(al(a))))})),R0=yasla(L,x0,y0,W,H,P.bos,9);return l.map(([g,a],i)=>{const[x,y,w,h]=R0[i];return RF(x,y,w,h,g,'Fotoğraf',i)+(L[i].cap?`<div class="k galt" style="${mm(x,y+h+1.6,w,7)}">${T(a,'Fotoğraf altı')}</div>`:'')}).join('')};
const gGaleri=(no,b,t,l)=>{const y0=t?50:22;return GS(no,b,(t?K(15,20,180,24,BAS(t),'b1'):'')+gFotolar(l,15,y0,180,278-y0))};
const gDevam=(no,b,m,y,fot=[])=>{const yaz=y?`<p class="yazan">${AB(y[0],y[1])}</p>`:'';if(!fot.length)return GS(no,b,K(15,20,180,258,`<div class="gtx">${gMetin(m)}${yaz}</div>`,'buyut'));
 const need=Math.min(205,gIhtiyac(m,'',y)*1.14),fy=20+need+8;return GS(no,b,K(15,20,180,need,`<div class="gtx">${gMetin(m)}${yaz}</div>`,'buyut')+gFotolar(fot.map(g=>[g,'']),15,fy,180,278-fy))};
/* şiir */
const gSiir=(no,b,s,f,arka)=>{const im=gBoy(f),siir=`<div class="gs2 gs3">${kitaH(kitalar(s+'.d'))}</div><p class="yazan">${AB(s+'.yazan',s+'.gorev','Şair')}</p>`;
 if(arka){const h=Math.min(170,216/im.ar);return GS(no,b,R(-3,-3,216,h,f,'Şiir sayfası fotoğrafı','gnat')+`<div class="k gsp" style="${mm(30,h-26,150,0)}"><h2>${T(s+'.ad','Şiirin adı')}</h2>${kitaH(kitalar(s+'.d'))}<p class="yazan">${AB(s+'.yazan',s+'.gorev','Şair')}</p></div>`,'gsarka')}
 let w=Math.min(110,im.w120),h=w/im.ar;if(h>80){h=80;w=h*im.ar}return GS(no,b,RF(15,20,w,h,f,'Fotoğraf',1)+K(15+w+8,20,180-w-8,h,`<h2>${T(s+'.ad','Şiirin adı')}</h2>`,'b1')+K(15,20+h+8,180,250-h,`<div class="siir">${siir}</div>`))};
/* İstiklal Marşı: on kıta; bayrak fotoğrafı kendi oranında */
const gMars=no=>{const im=gBoy('mars'),h=Math.min(130,216/im.ar);return GS(no,'',R(-3,-3,216,h,'mars','Marş sayfası görseli','gmf gnat')+`<div class="k gmb" style="${mm(15,h-34,180,0)}"><h2>İstiklal Marşı</h2><p>Mehmet Âkif Ersoy</p></div>`+K(15,h+5,180,280-h-5,`<div class="gm10">${MARS10.join('\n').split('\n\n').map((k,i)=>`<div class="kt"><b>${i+1}</b>${k.split('\n').map(kac).join('<br>')}</div>`).join('')}</div><p class="gmn">Türkiye Büyük Millet Meclisinde 12 Mart 1921’de millî marş olarak kabul edilmiştir.</p>`,'gmk'),'gmars')};
const gTam=(no,b,g)=>GS(no,'',R(-3,-3,216,303,g,'Sayfa görseli','gtam'),'gizbas');
const gKapak=k=>{const e=I;I={...I,kapakBaslik:I.kapakSoz,kapakAlt:I.o.kapakAlt,kapakYan:(I.kapakSag||[]).slice(0,3).map(x=>[x,'']),editorMetin:(I.mudurMetin||[]).filter(p=>!p.startsWith('# ')),editorBaslik:'Okul müdürümüzden'};try{return(KAPAK[k]||KAPAK.kolaj)()}finally{I=e}};
const GPM=[
 {f:n=>S(n,'',gKapak(I.tasarim),'kapak').replace(/data-y="kapakBaslik"/g,'data-y="kapakSoz"').replace(/data-y="kapakAlt"/g,'data-y="o.kapakAlt"').replace(/data-y="kapakYan" data-t="2"/g,'data-y="kapakSag" data-t="m"').replace('Devamı 4. sayfada','Devamı 3. sayfada')},
 {f:n=>GS(n,'Künye',K(15,20,180,30,'Künye','b1')+K(15,56,180,212,kunyeH(),'gk')+K(15,270,180,0,`<p class="kk">${T('o.kunyeNot','Künye notu')}</p>`))},
 {f:n=>GS(n,'İçindekiler',K(15,20,180,26,'İçindekiler','b1 dev')+K(15,54,180,222,YTOC(GPM).map(([a,b,s])=>`<div data-git="${s}"><b>${a}</b><p><strong>${kac(b)}</strong></p></div>`).join(''),'icB gic'))},
 {t:()=>'İstiklal Marşı',f:n=>gMars(n)},
 {t:()=>'Okul Müdürünün Yazısı',f:n=>gYazi(n,'Müdürümüzden','=Okul Müdürümüzden',['mudurMetin'],'o:mudur',['o.mudurAd','o.mudurGorev'],'',68)},
 {t:()=>I.o.adBolum,f:n=>gYazi(n,I.o.adBolum,'o.adBaslik',['o.adMetin','o.adMetin2'],'o:ad',0,`<p class="giris">${T('o.adTarih','Yılları')}</p><div class="soz">${D('o.adSoz','Alıntı dizeler')}</div><p class="yazan">${T('o.adSozYazan','Şair')}</p>`)},
 {t:()=>I.o.adBolum,f:n=>gYazi(n,I.o.adBolum,'o.ad',['o.okulMetin',`<h3 class="gkh">Kadromuz</h3>${ikili('o.kadro','Kadro','bilgi gkad')}`],'o:kadro',0,'',46)},
 {t:()=>'Yazabiliyor musunuz?',f:n=>gSiir(n,'Yazabiliyor musunuz?','siir0','siir0')},
 {t:()=>al('okulBaslik'),f:n=>gGaleri(n,al('okulBaslik'),'okulBaslik',[0,1,2,3,4,5,6].map(i=>['ok'+i,'ok.'+i]))},
 {t:()=>al('okulBaslik'),f:n=>gGaleri(n,al('okulBaslik'),'',[7,8,9,10,11,12,13].map(i=>['ok'+i,'ok.'+i]))},
 {t:()=>al('turkceBaslik'),f:n=>gYazi(n,'Yazı','turkceBaslik',['turkceMetin','turkceMetin2','turkceMetin3'],'turkce',['turkceYazan','turkceGorev'])},
 {t:()=>al('etkBaslik'),f:n=>gGaleri(n,al('etkBaslik'),'etkBaslik',[0,1,2,3,4].map(i=>['etk'+i,'etk.'+i]))},
 {t:()=>al('etkBaslik'),f:n=>gGaleri(n,al('etkBaslik'),'etkBaslik2',[5,6,7,8,9,10].map(i=>['etk'+i,'etk.'+i]))},
 {t:()=>al('etkBaslik'),f:n=>gGaleri(n,al('etkBaslik'),'etkBaslik3',[11,12,13,14,15,16].map(i=>['etk'+i,'etk.'+i]))},
 {t:()=>'Bir Hikâye',f:n=>gYazi(n,'Bir hikâye','hikayeBaslik',['hikayeMetin'],'hikaye',['hikayeYazan','hikayeSinif'],'',60)},
 {t:()=>al('kitapBaslik'),f:n=>GS(n,'Kitaplık',K(15,20,180,26,T('kitapBaslik','Başlık'),'b1')+K(15,50,86,40,`<p class="soz">${T('kitapSoz','Alıntı')}</p><p class="yazan">${T('kitapSozYazan','Alıntının sahibi')}</p>`)+K(107,50,88,46,YM('kitapGiris','Giriş','metin'))+RF(15,94,56,56/gBoy('kitap0').ar,'kitap0','Kitap kapağı',0)+K(15,100+56/gBoy('kitap0').ar,56,178-56/gBoy('kitap0').ar,iz('kitap','3','Kitaplar (Ad | Alt başlık | Konusu)',()=>{const k=I.kitap[0];return k?`<h3>${kac(k[0])} ${kac(k[1])}</h3><p>${hece(k[2])}</p>`:''},'div','metin gkit'))+RF(77,94,56,56/gBoy('kitap1').ar,'kitap1','Kitap kapağı',1)+K(77,100+56/gBoy('kitap1').ar,56,178-56/gBoy('kitap1').ar,iz('kitap','3','Kitaplar (Ad | Alt başlık | Konusu)',()=>{const k=I.kitap[1];return k?`<h3>${kac(k[0])} ${kac(k[1])}</h3><p>${hece(k[2])}</p>`:''},'div','metin gkit'))+RF(139,94,56,56/gBoy('kitap2').ar,'kitap2','Kitap kapağı',2)+K(139,100+56/gBoy('kitap2').ar,56,178-56/gBoy('kitap2').ar,iz('kitap','3','Kitaplar (Ad | Alt başlık | Konusu)',()=>{const k=I.kitap[2];return k?`<h3>${kac(k[0])} ${kac(k[1])}</h3><p>${hece(k[2])}</p>`:''},'div','metin gkit')))},
 {t:()=>'Bir Şiir',f:n=>gSiir(n,'Bir şiir','siir1','siir1',1)},
 {t:()=>al('anlaBaslik'),f:n=>gYazi(n,'Yazı','anlaBaslik',['anlaMetin'],'anla',['anlaYazan','anlaGorev'])},
 {t:()=>al('sanalBaslik'),f:n=>gYazi(n,'Yazı','sanalBaslik',['sanalMetin',['sanalMetin2','a',.5]],'sanal',0)},
 {t:()=>al('sanalBaslik'),f:n=>gDevam(n,al('sanalBaslik'),[['sanalMetin2','b',.5],'sanalMetin3'],['sanalYazan','sanalGorev'],['sanal1','sanal2'])},
 {t:()=>al('tarihBaslik'),f:n=>gYazi(n,'Yazı','tarihBaslik',['tarihMetin','tarihMetin2','tarihMetin3'],'tarih',['tarihYazan','tarihGorev'],'',70)},
 {t:()=>al('bulmacaBaslik'),f:n=>GS(n,al('bulmacaBaslik'),K(15,14,180,264,BUL(),'bilgi1'))},
 {t:()=>al('matBaslik'),f:n=>GS(n,al('matBaslik'),K(15,16,180,262,MATH(),'bilgi1'))},
 {t:()=>al('gulBaslik'),f:n=>gGaleri(n,al('gulBaslik'),'gulBaslik',[0,1,2,3,4,5].map(i=>['gul'+i,'']))},
 {t:()=>al('imanBaslik'),f:n=>GS(n,al('imanBaslik'),K(12,13,186,272,`<div class="im">${IMAN1()}</div>`,'bilgi1'))},
 {t:()=>al('imanBaslik'),f:n=>GS(n,al('imanBaslik'),K(12,13,186,272,`<div class="im im2">${IMAN2()}</div>`,'bilgi1'))},
 {t:()=>al('kuranBaslik'),f:n=>GS(n,al('kuranBaslik'),K(15,14,180,264,KUR(),'bilgi1'))},
 {f:n=>S(n,'',logo(15,20,180)+R(65,80,80,118,'o:logo','Okul logosu','gtam')+K(15,220,180,0,`<p class="giris">${kac(I.o.ad)}<br>${T('o.adres','Okul adresi')}</p>`)+K(15,262,180,0,`<p class="yazan">${kac(I.tarih)}, ${I.no}. sayı</p>`),'kapak')}
];
const GP=GPM.map((p,i)=>()=>p.f(i+1));
