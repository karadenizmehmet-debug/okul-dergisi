/* Diğer tasarımlar: Yankı içeriğini (28 sayfa, aynı sıra) kendi görünümleriyle dizer */
const GS=(no,b,ic,c='')=>S(no,b,ic,c).replace(/(<div class="folyo[^"]*"><b>)\d+(<\/b>)/,`$1${no-2}$2`);
const BAS=t=>t.startsWith('=')?kac(t.slice(1)):T(t,'Başlık');
/* yazı: fotoğraf boşluğu doldurur, yazı altından akar; yazı uzunsa fotoğraf küçülür, sayfa sığar */
const gYazi=(no,b,t,m,f,y,ek='')=>GS(no,b,K(15,20,180,26,BAS(t),'b1')+K(15,50,180,228,`<div class="gfx">${f?`<figure class="r gph">${G(f,'Fotoğraf')}</figure>`:''}<div class="gtx">${m.map(p=>p[0]==='<'?p:YM(p,'Yazı','metin')).join('')}${ek}${y?`<p class="yazan">${AB(y[0],y[1])}</p>`:''}</div></div>`));
/* galeri: düzensiz mozaik, alt yazılar fotoğrafın üstünde */
const mozaik=(x,y,w,h,n,t,o=[])=>{if(n<2){o.push([x,y,w,h]);return o}const r=rast(t),d=4,dik=w>h*1.05,n1=Math.max(1,Math.round(n*.38)),k=Math.min(.7,Math.max(.32,n1/n+.12+(r(9)-4)*.012));if(dik){const a=(w-d)*k;mozaik(x,y,a,h,n1,t*7+1,o);mozaik(x+a+d,y,w-a-d,h,n-n1,t*7+2,o)}else{const a=(h-d)*k;mozaik(x,y,w,a,n1,t*7+3,o);mozaik(x,y+a+d,w,h-a-d,n-n1,t*7+4,o)}return o};
const gGaleri=(no,b,t,l,c='')=>{const y0=t?48:20,R0=mozaik(15,y0,180,278-y0,l.length,no*13+5);return GS(no,b,(t?K(15,20,180,24,BAS(t),'b1'):'')+l.map(([g,a],i)=>{const[x,y,w,h]=R0[i];return R(x,y,w,h,g,'Fotoğraf',c)+(a&&(duzen||dolu(al(a)))?`<div class="k gcap" style="${mm(x,y+h-12,w,12)}">${T(a,'Fotoğraf altı')}</div>`:'')}).join(''))};
/* şiir: büyük fotoğraf; arka plan fotoğrafında tam sayfa */
const gSiir=(no,b,s,f,arka)=>arka?GS(no,b,R(-3,-3,216,303,f,'Şiir sayfası fotoğrafı')+`<div class="k gsp" style="${mm(30,40,150,0)}"><h2>${T(s+'.ad','Şiirin adı')}</h2>${kitaH(kitalar(s+'.d'))}<p class="yazan">${AB(s+'.yazan',s+'.gorev','Şair')}</p></div>`,'gsarka'):GS(no,b,K(15,20,180,26,`<h2>${T(s+'.ad','Şiirin adı')}</h2>`,'b1')+K(15,50,180,228,`<div class="gfx"><figure class="r gph">${G(f,'Fotoğraf')}</figure><div class="siir"><div class="gs2 gs3">${kitaH(kitalar(s+'.d'))}</div><p class="yazan">${AB(s+'.yazan',s+'.gorev','Şair')}</p></div></div>`));
/* İstiklal Marşı: on kıta */
const gMars=no=>GS(no,'',R(-3,-3,216,108,'mars','Marş sayfası görseli','gmf')+`<div class="k gmb" style="${mm(15,66,180,0)}"><h2>İstiklal Marşı</h2><p>Mehmet Âkif Ersoy</p></div>`+K(15,114,180,164,`<div class="gm10">${MARS10.join('\n').split('\n\n').map((k,i)=>`<div class="kt"><b>${i+1}</b>${k.split('\n').map(kac).join('<br>')}</div>`).join('')}</div><p class="gmn">Türkiye Büyük Millet Meclisinde 12 Mart 1921’de millî marş olarak kabul edilmiştir.</p>`,'gmk'),'gmars');
const gTam=(no,b,g)=>GS(no,'',R(-3,-3,216,303,g,'Sayfa görseli','gtam'),'gizbas');
const gKapak=k=>{const e=I;I={...I,kapakBaslik:I.kapakSoz,kapakAlt:I.o.kapakAlt,kapakYan:(I.kapakSag||[]).slice(0,3).map(x=>[x,'']),editorMetin:(I.mudurMetin||[]).filter(p=>!p.startsWith('# ')),editorBaslik:'Okul müdürümüzden'};try{return(KAPAK[k]||KAPAK.kolaj)()}finally{I=e}};
const GP=[
 ()=>S(1,'',gKapak(I.tasarim),'kapak').replace(/data-y="kapakBaslik"/g,'data-y="kapakSoz"').replace(/data-y="kapakAlt"/g,'data-y="o.kapakAlt"').replace(/data-y="kapakYan" data-t="2"/g,'data-y="kapakSag" data-t="m"').replace('Devamı 4. sayfada','Devamı 3. sayfada'),
 ()=>GS(2,'Künye',K(15,20,180,30,'Künye','b1')+K(15,56,180,212,kunyeH(),'gk')+K(15,270,180,0,`<p class="kk">${T('o.kunyeNot','Künye notu')}</p>`)),
 ()=>GS(3,'İçindekiler',K(15,20,180,26,'İçindekiler','b1 dev')+K(15,54,180,222,YTOC().map(([n,a,s])=>`<div data-git="${s}"><b>${n}</b><p><strong>${kac(a)}</strong></p></div>`).join(''),'icB')),
 ()=>gMars(4),
 ()=>gYazi(5,'Müdürümüzden','=Okul Müdürümüzden',['mudurMetin'],'o:mudur',['o.mudurAd','o.mudurGorev']),
 ()=>gYazi(6,I.o.adBolum,'o.adBaslik',['o.adMetin','o.adMetin2'],'o:ad',0,`<p class="giris">${T('o.adTarih','Yılları')}</p><div class="soz">${D('o.adSoz','Alıntı dizeler')}</div><p class="yazan">${T('o.adSozYazan','Şair')}</p>`),
 ()=>gYazi(7,I.o.adBolum,'o.ad',['o.okulMetin',`<h3 class="gkh">Kadromuz</h3>${ikili('o.kadro','Kadro','bilgi gkad')}`],'o:kadro',0),
 ()=>gSiir(8,'Yazabiliyor musunuz?','siir0','siir0'),
 ()=>gGaleri(9,al('okulBaslik'),'okulBaslik',[0,1,2,3,4,5,6].map(i=>['ok'+i,'ok.'+i])),
 ()=>gGaleri(10,al('okulBaslik'),'',[7,8,9,10,11,12,13].map(i=>['ok'+i,'ok.'+i])),
 ()=>gYazi(11,'Yazı','turkceBaslik',['turkceMetin','turkceMetin2','turkceMetin3'],'turkce',['turkceYazan','turkceGorev']),
 ()=>gGaleri(12,al('etkBaslik'),'etkBaslik',[0,1,2,3,4].map(i=>['etk'+i,'etk.'+i])),
 ()=>gGaleri(13,al('etkBaslik'),'etkBaslik2',[5,6,7,8,9,10].map(i=>['etk'+i,'etk.'+i])),
 ()=>gGaleri(14,al('etkBaslik'),'etkBaslik3',[11,12,13,14,15,16].map(i=>['etk'+i,'etk.'+i])),
 ()=>gYazi(15,'Bir hikâye','hikayeBaslik',['hikayeMetin'],'hikaye',['hikayeYazan','hikayeSinif']),
 ()=>GS(16,'Kitaplık',K(15,20,180,30,T('kitapBaslik','Başlık'),'b1')+K(15,54,118,0,`<p class="soz">${T('kitapSoz','Alıntı')}</p><p class="yazan">${T('kitapSozYazan','Alıntının sahibi')}</p>`)+K(139,54,56,50,YM('kitapGiris','Giriş','metin'))+[0,1,2].map(i=>R(15+i*62,110,56,78,'kitap'+i,'Kitap kapağı')+K(15+i*62,192,56,84,iz('kitap','3','Kitaplar (Ad | Alt başlık | Konusu)',()=>{const k=I.kitap[i];return k?`<h3>${kac(k[0])} ${kac(k[1])}</h3><p>${hece(k[2])}</p>`:''},'div','metin'))).join('')),
 ()=>gSiir(17,'Bir şiir','siir1','siir1',1),
 ()=>gYazi(18,'Yazı','anlaBaslik',['anlaMetin'],'anla',['anlaYazan','anlaGorev']),
 ()=>gYazi(19,'Yazı','sanalBaslik',['sanalMetin','sanalMetin2'],'sanal',0),
 ()=>GS(20,al('sanalBaslik'),K(15,20,180,184,YM('sanalMetin3','Yazının devamı','metin c2'))+K(15,206,180,0,`<p class="yazan">${AB('sanalYazan','sanalGorev')}</p>`)+R(15,222,87,54,'sanal1','Fotoğraf')+R(108,222,87,54,'sanal2','Fotoğraf')),
 ()=>gYazi(21,'Yazı','tarihBaslik',['tarihMetin','tarihMetin2','tarihMetin3'],'tarih',['tarihYazan','tarihGorev']),
 ()=>GS(22,al('bulmacaBaslik'),K(15,14,180,264,BUL(),'bilgi1')),()=>GS(23,al('matBaslik'),K(15,16,180,262,MATH(),'bilgi1')),
 ()=>gGaleri(24,al('gulBaslik'),'gulBaslik',[0,1,2,3,4,5].map(i=>['gul'+i,'']),'gtam'),
 ()=>GS(25,al('imanBaslik'),K(12,13,186,272,`<div class="im">${IMAN1()}</div>`,'bilgi1')),()=>GS(26,al('imanBaslik'),K(12,13,186,272,`<div class="im im2">${IMAN2()}</div>`,'bilgi1')),()=>GS(27,al('kuranBaslik'),K(15,14,180,264,KUR(),'bilgi1')),
 ()=>S(28,'',logo(15,20,180)+R(65,80,80,118,'o:logo','Okul logosu','gtam')+K(15,220,180,0,`<p class="giris">${kac(I.o.ad)}<br>${T('o.adres','Okul adresi')}</p>`)+K(15,262,180,0,`<p class="yazan">${kac(I.tarih)}, ${I.no}. sayı</p>`),'kapak')
];
