/* Diğer tasarımlar: Yankı içeriğini (28 sayfa, aynı sıra) kendi görünümleriyle dizer */
const GS=(no,b,ic,c='')=>S(no,b,ic,c).replace(/(<div class="folyo[^"]*"><b>)\d+(<\/b>)/,`$1${no-2}$2`);
const BAS=t=>t.startsWith('=')?kac(t.slice(1)):T(t,'Başlık');
const gYazi=(no,b,t,m,f,y,ek='')=>GS(no,b,K(15,20,180,30,BAS(t),'b1')+K(15,56,118,220,m.map(p=>p[0]==='<'?p:YM(p,'Yazı','metin')).join(''))+(f?R(139,56,56,74,f,'Fotoğraf'):'')+K(139,136,56,y?108:140,ek)+(y?K(139,250,56,26,`<p class="yazan">${AB(y[0],y[1])}</p>`):''));
const gGaleri=(no,b,t,l,c='')=>{const n=l.length,tek=n%2,sat=Math.ceil(n/2),h=(226-8)/sat;return GS(no,b,(t?K(15,20,180,24,BAS(t),'b1'):'')+l.map(([g,a],i)=>{const j=i-tek,x=i<tek?15:15+(j%2)*93,y=50+(i<tek?0:Math.floor(j/2)+tek)*h,w=i<tek?180:87;return R(x,y,w,h-(a?10:3),g,'Fotoğraf',c)+(a?K(x,y+h-9.5,w,0,T(a,'Fotoğraf altı'),'alt'):'')}).join(''))};
const gSiir=(no,b,s,f)=>GS(no,b,R(15,20,56,56,f,'Fotoğraf')+K(77,20,118,56,`<h2>${T(s+'.ad','Şiirin adı')}</h2>`,'b1')+K(15,82,180,194,`<div class="gs2 gs3">${kitaH(kitalar(s+'.d'))}</div><p class="yazan">${AB(s+'.yazan',s+'.gorev','Şair')}</p>`,'siir'));
const gTam=(no,b,g)=>GS(no,'',R(-3,-3,216,303,g,'Sayfa görseli','gtam'),'gizbas');
const gKapak=k=>{const e=I;I={...I,kapakBaslik:I.kapakSoz,kapakAlt:I.o.kapakAlt,kapakYan:(I.kapakSag||[]).slice(0,3).map(x=>[x,'']),editorMetin:(I.mudurMetin||[]).filter(p=>!p.startsWith('# ')),editorBaslik:'Okul müdürümüzden'};try{return(KAPAK[k]||KAPAK.kolaj)()}finally{I=e}};
const GP=[
 ()=>S(1,'',gKapak(I.tasarim),'kapak').replace(/data-y="kapakBaslik"/g,'data-y="kapakSoz"').replace(/data-y="kapakAlt"/g,'data-y="o.kapakAlt"').replace(/data-y="kapakYan" data-t="2"/g,'data-y="kapakSag" data-t="m"').replace('Devamı 4. sayfada','Devamı 3. sayfada'),
 ()=>GS(2,'Künye',K(15,20,180,30,'Künye','b1')+K(15,56,180,212,kunyeH(),'gk')+K(15,270,180,0,`<p class="kk">${T('o.kunyeNot','Künye notu')}</p>`)),
 ()=>GS(3,'İçindekiler',K(15,20,180,26,'İçindekiler','b1 dev')+K(15,54,180,222,YTOC().map(([n,a,s])=>`<div data-git="${s}"><b>${n}</b><p><strong>${kac(a)}</strong></p></div>`).join(''),'icB')),
 ()=>SAYFALAR[1]().replace('data-no="2"','data-no="4"'),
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
 ()=>gSiir(17,'Bir şiir','siir1','siir1'),
 ()=>gYazi(18,'Yazı','anlaBaslik',['anlaMetin'],'anla',['anlaYazan','anlaGorev']),
 ()=>gYazi(19,'Yazı','sanalBaslik',['sanalMetin','sanalMetin2'],'sanal',0),
 ()=>GS(20,al('sanalBaslik'),K(15,20,180,184,YM('sanalMetin3','Yazının devamı','metin c2'))+K(15,206,180,0,`<p class="yazan">${AB('sanalYazan','sanalGorev')}</p>`)+R(15,222,87,54,'sanal1','Fotoğraf')+R(108,222,87,54,'sanal2','Fotoğraf')),
 ()=>gYazi(21,'Yazı','tarihBaslik',['tarihMetin','tarihMetin2','tarihMetin3'],'tarih',['tarihYazan','tarihGorev']),
 ()=>GS(22,al('bulmacaBaslik'),K(15,14,180,264,BUL(),'bilgi1')),()=>GS(23,al('matBaslik'),K(15,16,180,262,MATH(),'bilgi1')),
 ()=>gGaleri(24,al('gulBaslik'),'gulBaslik',[0,1,2,3,4,5].map(i=>['gul'+i,'']),'gtam'),
 ()=>GS(25,al('imanBaslik'),K(12,13,186,272,`<div class="im">${IMAN1()}</div>`,'bilgi1')),()=>GS(26,al('imanBaslik'),K(12,13,186,272,`<div class="im im2">${IMAN2()}</div>`,'bilgi1')),()=>GS(27,al('kuranBaslik'),K(15,14,180,264,KUR(),'bilgi1')),
 ()=>S(28,'',logo(15,20,180)+R(65,80,80,118,'o:logo','Okul logosu','gtam')+K(15,220,180,0,`<p class="giris">${kac(I.o.ad)}<br>${T('o.adres','Okul adresi')}</p>`)+K(15,262,180,0,`<p class="yazan">${kac(I.tarih)}, ${I.no}. sayı</p>`),'kapak')
];
