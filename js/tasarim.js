/* Tasarımlar: her biri kendi kapağını, iç sayfa düzenlerini, yazı tipini ve varsayılan rengini taşır.
   Sayfa düzeni seçenekleri aynı alanları kullanır; tasarım değişince yazı ve fotoğraf kaybolmaz. */
const ustS=()=>`<span>${T('o.ad','Okul adı')}</span><span>${ust2()}</span>`;
const zem=(c='',ic='')=>`<div class="k zem ${c}" style="left:-3mm;top:-3mm;width:216mm;height:303mm">${ic}</div>`;
const yildizD=(x,y,r)=>{let d='';for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*.7654:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return d+'Z'};
/* sekiz köşeli yıldız ve haç döşemesi */
const cini=(b=24,c='')=>{const k='c'+(++kn),h=b/2;return`<svg class="desen ${c}" aria-hidden="true"><defs><pattern id="${k}" width="${b}mm" height="${b}mm" patternUnits="userSpaceOnUse" viewBox="0 0 100 100"><path d="${yildizD(50,50,50)}${yildizD(50,50,39)}${yildizD(50,50,15)}" fill="none" stroke="currentColor" stroke-width="2.4"/></pattern></defs><rect width="100%" height="100%" fill="url(#${k})"/></svg>`};
const kemer=()=>`<svg class="desen" viewBox="0 0 216 303" aria-hidden="true">${[['--pe',138],['--ha',116],['--ki',94],['--ac',76]].map(([r,q])=>`<path d="M${108-q} 303V203A${q} ${q} 0 0 1 ${108+q} 203V303Z" style="fill:var(${r})"/>`).join('')}</svg>`;
const ozet=()=>{const a=(I.editorMetin||[]).filter(x=>x.trim()).slice(1);return a.length?a.map(x=>`<p>${hece(x)}</p>`).join(''):duzen?'<p class="sonuk">Editör yazısının başı buraya kendiliğinden gelir.</p>':''};
const KAPAKLAR={
 isvicre:()=>zem('dolu')+`<div class="k sayino" style="${mm(12,58,70)}">${I.no}</div>`+R(77,88,136,212,'kapak','Kapak görseli')+logo(14,12,182)+K(77,72,118,0,ustS(),'logoalt')+K(15,178,56,56,ana(),'kapakana')+K(15,238,56,46,yan()),
 gazete:()=>K(15,10,180,0,ustS(),'logoalt')+logo(15,17,180)+K(15,59,180,0,`<span>${T('o.yer','İlçe, il')}</span><span>${T('o.tur','Öğrenci dergisi')}</span><span>Ücretsizdir</span>`,'gserit')+K(15,70,180,42,ana(),'kapakana')+R(15,116,118,104,'kapak','Kapak görseli')+K(139,116,56,104,yan(),'gyan')+K(15,226,180,0,`<h3>${kac(I.editorBaslik)||'Editörden'}</h3>`,'gozet')+`<div class="k kirp" style="${mm(15,235,180,44)}"><div class="metin c3">${ozet()}</div></div>`+K(15,281,180,0,'Devamı 4. sayfada','yazan sagy'),
 sade:()=>K(15,14,180,0,ustS(),'logoalt')+logo(15,24,180)+R(47,66,116,150,'kapak','Kapak görseli')+K(30,224,150,36,ana(),'kapakana')+K(15,272,180,0,yan()),
 riso:()=>zem('dolu')+R(-3,-3,216,230,'kapak','Kapak görseli')+`<div class="k nokta" style="${mm(110,6,97,97)}"></div><div class="k daire" style="${mm(116,150,90,90)}"></div>`+logo(12,226,186)+K(12,8,96,0,ustS(),'logoalt')+K(122,162,78,66,ana(),'kapakana')+K(12,276,186,0,yan()),
 cini:()=>zem('dolu',cini(27))+`<div class="k cicerce" style="${mm(9,9,192,279)}"></div>`+K(20,17,170,0,ustS(),'logoalt')+logo(22,25,166)+R(22,62,166,166,'kapak','Kapak görseli','yildizm')+K(24,232,162,30,ana(),'kapakana')+K(22,268,166,0,yan()),
 defter:()=>zem('kareli')+logo(20,16,172)+K(20,7,170,0,ustS(),'logoalt')+R(24,72,150,130,'kapak','Kapak görseli','egik')+K(14,206,104,50,ana(),'kapakana')+K(124,196,72,62,yan(),'yapiskan')+`<div class="k muhur" style="${mm(158,62,34,34)}"><b>${I.no}</b>sayı</div>`,
 retro:()=>zem('',kemer())+logo(12,14,186)+K(15,7,180,0,ustS(),'logoalt')+R(36,128,144,172,'kapak','Kapak görseli','kemerli')+K(20,216,176,46,ana(),'kapakana')+K(15,270,180,0,yan(),'rserit')
};
/* --- iç sayfa düzenleri --- */
const icBas=(c='b1 dev')=>K(15,20,180,26,'İçindekiler',c),icL=()=>icindekiler().map(([n,a,b])=>`<div data-git="${n}"><b>${n}</b><p><strong>${kac(a)}</strong>${kac(b)}</p></div>`).join('');
const hMetin=(i,x,y,w,h,c='')=>K(x,y,w,h,`<div class="gun">${T(`h${i}.g`,'Tarih')}</div><h3>${T(`h${i}.b`,'Haber başlığı')}</h3>${M(`h${i}.m`,'Haber metni',c)}<p class="alt">${T(`h${i}.a`,'Fotoğraf altı')}</p>`,'hb');
const hAna=()=>`<div class="gun">${T('h0.g','Tarih')}</div><h2>${T('h0.b','Ana haber başlığı')}</h2>`,kisaK=(x,y,w,h,c='')=>K(x,y,w,h,`<h3>Kısa kısa</h3>${ikili('kisa','Kısa haberler')}`,'kisa '+c);
const soruL=c=>L('ropSoru','Sorular ve cevaplar',([a,b])=>`<h3>${kac(a)}</h3><p>${hece(b)}</p>`,'metin rop '+c,'s');
const kutuN=(x,y,w)=>notK(x,y,w,0,'konuKutuBaslik',iz('konuKutu','m','Kutu maddeleri',()=>`<ul>${I.konuKutu.map(x=>`<li>${kac(x)}</li>`).join('')}</ul>`,'div'));
const SZ=(p,x,y,w,h,c='')=>K(x,y,w,h,`<p class="soz ${c}">${T(p,'Öne çıkan cümle')}</p>`);
const DUZEN={
 ic2:()=>S(3,'İçindekiler',icBas()+K(15,54,180,222,icL(),'icB')),
 ic3:()=>S(3,'',`<div class="k icC" style="left:-3mm;top:-3mm;width:216mm;height:303mm"><div class="kb">İçindekiler</div>${icindekiler().map(([n,a,b],i)=>`<div data-git="${n}" class="t${i%4}"><b>${n}</b><p><strong>${kac(a)}</strong>${kac(b)}</p></div>${i===1?G('konu','Kapak konusu görseli'):i===6?G('oyku','Öykü görseli'):i===8?G('rop','Röportaj fotoğrafı'):''}`).join('')}</div>`),
 ic4:()=>S(3,'İçindekiler',icBas('b1')+R(15,46,180,96,'konu','Kapak konusu görseli')+K(15,145,180,0,`<b>14</b> ${kac(I.konuBaslik)||'Kapak konusu'}`,'alt2')+K(15,158,180,118,icL(),'icind uc')),
 mu2:()=>S(5,'Müdürümüzden',K(15,20,180,46,T('mudurBaslik','Müdür yazısının başlığı'),'b1 dev')+R(15,74,56,76,'o:mudur','Müdür fotoğrafı')+K(15,153,56,0,`<b>${T('o.mudurAd','Müdürün adı')}</b><br>${T('o.mudurGorev','Görevi')}`,'imzali')+SZ('mudurSoz',15,176,56,96)+K(77,74,118,200,M('mudurMetin','Müdür yazısı','buyuk ilk'))),
 h8g:()=>S(8,'Okuldan haberler',K(15,20,180,24,T('haberBaslik','Haberlerin ana başlığı'),'b1 orta2')+K(15,50,56,226,hAna()+M('h0.m','Ana haber metni'),'hb')+R(77,50,118,124,'h0','Ana haber fotoğrafı')+K(77,176,118,0,T('h0.a','Fotoğraf altı'),'alt')+kisaK(77,192,118,82,'iki4')),
 h8t:()=>S(8,'',R(-3,-3,216,182,'h0','Ana haber fotoğrafı')+K(15,12,110,0,T('haberBaslik','Haberlerin ana başlığı'),'kagit etiket')+K(15,138,140,0,hAna(),'kagit hb')+K(15,182,180,0,T('h0.a','Fotoğraf altı'),'alt')+K(15,192,180,38,M('h0.m','Ana haber metni','c3'))+kisaK(15,234,180,42)),
 h9s:()=>S(9,'Okuldan haberler',[1,2,3,4].map((i,k)=>R(k%2?117:15,20+k*64,78,58,'h'+i,'Haber fotoğrafı')+hMetin(i,k%2?15:99,20+k*64,96,58)).join('')),
 h9b:()=>S(9,'Okuldan haberler',R(15,20,180,88,'h1','Haber fotoğrafı')+hMetin(1,15,111,180,46,'c2')+[2,3,4].map((i,k)=>R(15+k*62,164,56,42,'h'+i,'Haber fotoğrafı')+hMetin(i,15+k*62,208,56,68)).join('')),
 r12y:()=>S(12,'','<div class="k panel" style="left:-3mm;top:-3mm;width:105mm;height:303mm"></div>'+R(102,-3,111,303,'rop','Röportaj fotoğrafı')+K(13,30,80,190,T('ropBaslik','Röportaj başlığı'),'b1 dev panelyazi')+K(13,262,80,0,T('ropKisi','Kiminle konuşuldu'),'panelyazi kk3')),
 r12o:()=>S(12,'',R(30,20,150,150,'rop','Röportaj fotoğrafı','sekil')+K(20,180,170,74,T('ropBaslik','Röportaj başlığı'),'b1 dev orta2')+K(35,262,140,0,T('ropKisi','Kiminle konuşuldu'),'orta2 kk3')),
 r13y:()=>S(13,'Röportaj',R(139,-3,74,104,'rop2','İkinci fotoğraf')+K(139,102,56,0,T('ropAlt','Fotoğraf altı'),'alt')+K(15,20,118,40,T('ropGiris','Giriş cümlesi'),'giris')+K(15,62,118,10,T('ropYazan','Röportajı yapan'),'yazan')+K(15,76,118,200,soruL('c2'))+SZ('ropSoz',139,120,56,120),'darbas'),
 k14u:()=>S(14,'',K(15,18,180,112,T('konuBaslik','Kapak konusu başlığı'),'b1 dev2')+K(15,136,118,30,T('konuGiris','Giriş cümlesi'),'giris')+R(-3,172,216,128,'konu','Kapak konusu görseli')),
 k14c:()=>S(14,'',R(25,22,160,172,'konu','Kapak konusu görseli','cerc')+K(15,204,180,46,T('konuBaslik','Kapak konusu başlığı'),'b1 dev2 orta2')+K(35,254,140,28,T('konuGiris','Giriş cümlesi'),'giris orta2')),
 k15u:()=>S(15,'Kapak konusu',R(-3,-3,216,86,'konu2','Alt görsel')+K(15,87,180,0,T('konuYazan','Yazan'),'yazan')+K(15,97,180,116,M('konuMetin','Kapak konusu metni','c3 ilk iri'))+SZ('konuSoz',15,220,54,56)+kutuN(77,224,118),'gizbas'),
 o16y:()=>S(16,'Öykü',R(139,-3,74,190,'oyku','Öykü görseli')+K(15,20,118,58,T('oykuBaslik','Öykünün başlığı'),'b1 dev')+K(15,82,118,30,T('oykuGiris','Giriş cümlesi'),'giris')+K(139,190,56,20,T('oykuYazan','Yazan'),'yazan')+K(15,118,118,158,M('oykuMetin','Öykünün ilk bölümü','c2 ilk iri',0)),'darbas'),
 o17s:()=>S(17,'Öykü',R(-3,-3,216,96,'oyku2','Alt görsel')+SZ('oykuSoz',15,102,180,40,'buyuksoz')+K(15,150,180,126,M('oykuMetin2','Öykünün devamı','c3 iri')),'gizbas')
};
const D2=DUZEN;
/* renk: varsayılan; font: ölçümden önce yüklenecek yazı tipleri; sayfa: değişen sayfalar */
const TASARIM={
 kolaj:{ad:'Kolaj',acik:'Kesme kâğıt, bantlı notlar, büyük fotoğraf',renk:'kiremit',font:[],sayfa:{}},
 isvicre:{ad:'İsviçre',acik:'Katı ızgara, dev rakam, tek renk',renk:'kirmizi',font:['800 20px "Inter Tight"','500 20px "Inter Tight"'],sayfa:{3:D2.ic2,5:D2.mu2,8:D2.h8g,9:D2.h9s,12:D2.r12y,13:D2.r13y,14:D2.k14u,16:D2.o16y,17:D2.o17s}},
 gazete:{ad:'Gazete',acik:'Manşet, ince sütunlar, siyah beyaz foto',renk:'siyah',font:['900 20px "Playfair Display"','700 20px "Playfair Display"'],sayfa:{3:D2.ic4,5:D2.mu2,8:D2.h8g,9:D2.h9b,13:D2.r13y,14:D2.k14u,15:D2.k15u,16:D2.o16y}},
 sade:{ad:'Sade',acik:'Bol boşluk, ince serif, sakin sayfa',renk:'siyah',font:['500 20px "Cormorant Garamond"','italic 500 20px "Cormorant Garamond"'],sayfa:{3:D2.ic2,5:D2.mu2,9:D2.h9s,12:D2.r12o,14:D2.k14c,16:D2.o16y,17:D2.o17s}},
 riso:{ad:'Riso',acik:'İki renk baskı, nokta dokusu, iri şekiller',renk:'mor',font:['800 20px Unbounded'],sayfa:{3:D2.ic3,8:D2.h8t,9:D2.h9b,12:D2.r12y,13:D2.r13y,14:D2.k14u,17:D2.o17s}},
 cini:{ad:'Çini',acik:'Selçuklu yıldızı, çini rengi, yerel hava',renk:'turkuaz',font:['400 20px Marcellus'],sayfa:{3:D2.ic4,5:D2.mu2,9:D2.h9s,12:D2.r12o,14:D2.k14c,15:D2.k15u}},
 defter:{ad:'Defter',acik:'Kareli kâğıt, el yazısı, yapışkan not',renk:'lacivert',font:['400 20px "Patrick Hand"'],sayfa:{5:D2.mu2,12:D2.r12o,13:D2.r13y,14:D2.k14c,15:D2.k15u,16:D2.o16y}},
 retro:{ad:'Retro',acik:'Yuvarlak harfler, gökkuşağı şeritler',renk:'hardal',font:['400 20px "Maya Baslik"'],sayfa:{3:D2.ic3,5:D2.mu2,8:D2.h8t,9:D2.h9b,12:D2.r12o,13:D2.r13y,14:D2.k14u,17:D2.o17s}},
 klasik:{ad:'Klasik',acik:'Serif başlık, çerçeveli kapak, resmî duruş',renk:'bordo',font:['700 20px "Source Serif 4"'],sayfa:{3:D2.ic4,9:D2.h9s,13:D2.r13y,14:D2.k14c,16:D2.o16y}},
 canli:{ad:'Canlı',acik:'Renk blokları, dar ve iri başlık',renk:'lacivert',font:['800 20px "Barlow Condensed"','700 20px "Barlow Condensed"'],sayfa:{3:D2.ic3,8:D2.h8t,9:D2.h9b,12:D2.r12y,17:D2.o17s}}
};
Object.assign(KAPAK,KAPAKLAR);
SAYFALAR.forEach((f,i)=>SAYFALAR[i]=()=>(TASARIM[I.tasarim]?.sayfa[i+1]||f)());
/* sayfa listesi tasarıma göre: Yankı kendi 28 sayfasını taşır */
const SL=()=>TASARIM[I?.tasarim]?.liste||SAYFALAR;
const fontYukle=t=>Promise.all((TASARIM[t]?.font||[]).flatMap(f=>[document.fonts.load(f,'Aa'),document.fonts.load(f,'ŞğİĞış')])).catch(()=>{});
