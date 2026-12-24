/* Veri: yayındaki sürüm repodan (veri/), düzenlenen taslak bu cihazdan (IndexedDB) okunur */
const DEPO={sahip:'karadenizmehmet-debug',ad:'okul-dergisi',dal:'main'};
let vt=null;const vtAc=()=>vt??=new Promise((t,r)=>{const q=indexedDB.open('okul-dergisi',1);q.onupgradeneeded=()=>{q.result.createObjectStore('kayit');q.result.createObjectStore('resim')};q.onsuccess=()=>t(q.result);q.onerror=()=>r(q.error)});
const vtIs=async(d,k,f)=>{const v=await vtAc();return new Promise((t,r)=>{const i=v.transaction(d,k),q=f(i.objectStore(d));i.oncomplete=()=>t(q?.result);i.onerror=i.onabort=()=>r(i.error)})};
const yazK=(k,v)=>vtIs('kayit','readwrite',s=>s.put(v,k)),silK=k=>vtIs('kayit','readwrite',s=>s.delete(k));
const yazR=(k,v)=>vtIs('resim','readwrite',s=>s.put(v,k)),okuR=k=>vtIs('resim','readonly',s=>s.get(k));
const hepsi=async()=>{try{const[k,v]=await Promise.all([vtIs('kayit','readonly',s=>s.getAllKeys()),vtIs('kayit','readonly',s=>s.getAll())]);return k.map((x,i)=>[x,v[i]])}catch{return[]}};
/* İki taraf (panel ve repo) aynı kaydı değiştirince: taban ortak eski hâl. Yalnız bu cihazda değişen alanlar korunur, gerisi repodan gelir. */
const ILK='2026-12-10T19:30:00Z',OZEL=['taban','temel','degisti','yayin','zaman'];let cakisma=0;
const ayni=(a,b)=>JSON.stringify(a)===JSON.stringify(b),nes=x=>x&&typeof x==='object'&&!Array.isArray(x);
const birles=(t,y,u,ad='')=>{if(ayni(y,u)||ayni(t,y))return u;if(ayni(t,u))return y;const d=ad==='resim'&&[y,u].every(Array.isArray);if(d||nes(y)&&nes(u)){const o=d?[]:{},tt=t||{};for(const k of new Set([...Object.keys(tt),...Object.keys(y),...Object.keys(u)])){const s=birles(tt[k],y[k],u[k],k==='resim'?k:'');if(s!==undefined)o[k]=s}if(d)for(let i=0;i<o.length;i++)o[i]??=['',''];return o}cakisma++;return y};
const yalin=v=>{const o=structuredClone(v);OZEL.forEach(k=>delete o[k]);return o};
const birlesKayit=(v,u)=>{const b=birles(yalin(v.taban),yalin(v),yalin(u));return{...b,zaman:u.zaman,temel:u.zaman,taban:yalin(u),degisti:v.degisti}};
const OK=new Map,SY=new Map;/* okul kimliği -> okul; 'okul-no' -> {m: künye bilgisi, v: veri} */
const getir=async u=>{const c=await fetch(u,{cache:'no-store'});if(!c.ok)throw Error(c.status);return c.json()};
const yukle=async()=>{let l={okullar:[],sayilar:[]},hata=0;try{l=await getir('veri/liste.json')}catch{hata=1}OK.clear();SY.clear();
 l.okullar.forEach(o=>OK.set(o.id,{...o,yayin:o.zaman}));l.sayilar.forEach(s=>SY.set(s.okul+'-'+s.no,{m:s,yayin:s.zaman}));
 for(const[k,v]of await hepsi()){if(k.startsWith('okul:')){const u=OK.get(v.id);if(!u){OK.set(v.id,v);continue}if(!v.degisti){if((v.zaman||'')>u.zaman)OK.set(v.id,{...v,yayin:v.zaman});continue}
   const tm=v.temel??v.zaman??'';if(u.zaman>tm){v.taban??=tm===ILK?(await getir('veri/ilk/liste.json').catch(()=>null))?.okullar.find(o=>o.id===v.id):null;if(v.taban){const b=birlesKayit(v,u);await yazK(k,b);OK.set(v.id,{...b,yayin:u.zaman});continue}}OK.set(v.id,{...v,yayin:u.zaman})}
  else{const a=k.slice(5),y=SY.get(a);if(y&&!v.degisti&&(v.zaman||'')<y.yayin)continue;SY.set(a,{m:{okul:v.okul,no:v.no,tarih:v.tarih},v,yayin:y?.yayin,yeni:!!(y&&v.degisti&&y.yayin>(v.temel||''))})}}for(const[k,o]of OK)if(!o.degisti)ASIL.set(k,yalin(o));return hata};const ASIL=new Map;
const resimAc=async o=>{for(const g of Object.values(o?.g||{}))if(g?.src&&!g.src.startsWith('gorsel/')&&!RES.has(g.src)){const b=await okuR(g.src.replace(/^img:/,'')).catch(()=>null);if(b)RES.set(g.src,URL.createObjectURL(b))}};
const sayiVer=async a=>{const s=SY.get(a);if(!s)return null;if(!s.v){s.v=await getir(`veri/${a}.json`)}else if(s.yeni){const v=s.v;v.taban??=v.temel===ILK?await getir(`veri/ilk/${a}.json`).catch(()=>null):null;if(v.taban){const u=await getir(`veri/${a}.json`);cakisma=0;s.v=birlesKayit(v,u);s.eski=false;await yazK('sayi:'+a,s.v);bildir(cakisma?`Yeni eklenenler alındı. ${cakisma} yer iki tarafta da değişmişti, senin yazdığın kaldı.`:'Yeni eklenenler senin değişikliklerinle birleştirildi.')}else s.eski=true;s.yeni=false}
 /* Canva'daki son hâl geldi: cihazdaki eski taslak bir kez yeni tasarıma geçer, yazıları korunur; sonra seçilen tasarım kalır */
 if(a==='sck-1'&&!hal('canvaGecis')){if(s.v.tasarim!=='canva'){s.v.tasarim='canva';s.v.renk='turkuaz';if(s.v.degisti)await yazK('sayi:'+a,s.v).catch(()=>{})}halK('canvaGecis','1')}
 if(!s.v.degisti)s.asil=yalin(s.v);await resimAc(s.v);await resimAc(OK.get(s.m.okul));return s.v};
const birlestir=v=>({...v,o:OK.get(v.okul)});
const BOS=(okul,no,tarih,yil,tasarim,renk)=>({okul,no,tarih,yil,tasarim,renk,g:{},h0:{},h1:{},h2:{},h3:{},h4:{},siir0:{},siir1:{},resim:[],kelimeler:[],kapakYan:[]});
const saklaS=async v=>{const a=v.okul+'-'+v.no,s=SY.get(a)||{m:{okul:v.okul,no:v.no}};if(!v.degisti||!v.taban){v.temel=v.degisti?v.temel??'':s.yayin||'';if(s.asil&&!v.degisti)v.taban=s.asil}v.degisti=new Date().toISOString();s.v=v;s.m.tarih=v.tarih;SY.set(a,s);await yazK('sayi:'+a,v)};
const saklaO=async o=>{if(!o.degisti){o.temel=o.yayin||'';if(ASIL.has(o.id))o.taban=ASIL.get(o.id)}o.degisti=new Date().toISOString();OK.set(o.id,o);const{yayin,...k}=o;await yazK('okul:'+o.id,k)};
/* fotoğraf: yönünü düzelt, baskıya yetecek boya küçült */
const resimEkle=async f=>{if(!f.type.startsWith('image/'))throw Error('Bu dosya bir görsel değil.');let b;try{b=await createImageBitmap(f,{imageOrientation:'from-image'})}catch{throw Error('Bu görsel açılamadı. JPG veya PNG olarak dene.')}
 const o=Math.min(1,2600/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*o);c.height=Math.round(b.height*o);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality='high';x.drawImage(b,0,0,c.width,c.height);
 const j=await new Promise(t=>c.toBlob(t,'image/jpeg',.87)),id=Date.now().toString(36)+Math.random().toString(36).slice(2,7);await yazR(id,j);RES.set('img:'+id,URL.createObjectURL(j));return{src:'img:'+id,x:50,y:50,pw:c.width,ph:c.height,kucuk:Math.max(b.width,b.height)<1200}};
const b64=b=>new Promise((t,r)=>{const f=new FileReader;f.onload=()=>t(f.result);f.onerror=()=>r(f.error);f.readAsDataURL(b)});
const imgler=n=>Object.values(n?.g||{}).filter(g=>g?.src?.startsWith('img:'));
/* yedek: tek dosyada metin + görsel */
const yedekYap=async(okul,v)=>{const r={};for(const g of[...imgler(okul),...imgler(v)])r[g.src.slice(4)]=await b64(await okuR(g.src.slice(4)));return new Blob([JSON.stringify({tur:'okul-dergisi-yedek',okul,sayi:v||null,resim:r})],{type:'application/json'})};
const yedekAl=async f=>{const y=JSON.parse(await f.text());if(y.tur!=='okul-dergisi-yedek'||!/^[a-z0-9]+$/.test(y.okul?.id||''))throw Error('Bu dosya bir dergi yedeği değil.');for(const[k,u]of Object.entries(y.resim||{}))if(/^[a-z0-9]+$/.test(k)&&/^data:image\/jpeg;base64,/.test(u))await yazR(k,await(await fetch(u)).blob());await saklaO(y.okul);if(y.sayi){y.sayi.no=Math.max(1,y.sayi.no|0);y.sayi.okul=y.okul.id;await saklaS(y.sayi)}return y};
/* GitHub'a tek commit olarak yayınla. Anahtar hiçbir yere kaydedilmez. */
const yayinla=async(a,anahtar,bilgi)=>{const s=SY.get(a);let v=structuredClone(s.v??await sayiVer(a)),okul=structuredClone(OK.get(v.okul));const kok=`https://api.github.com/repos/${DEPO.sahip}/${DEPO.ad}/`;
 const ap=async(y,o)=>{const c=await fetch(kok+y,{...o,cache:'no-store',headers:{Authorization:'Bearer '+anahtar,Accept:'application/vnd.github+json'}});if(c.status===404&&o?.bos)return null;if(!c.ok)throw Error({401:'Anahtar geçersiz veya süresi dolmuş.',403:'Anahtarın bu repoya yazma izni yok.',404:'Repo bulunamadı veya anahtar bu repoyu kapsamıyor.',409:'Repo o anda değişti, yeniden dene.',422:'Repo o anda değişti, yeniden dene.'}[c.status]||'GitHub hatası: '+c.status);return c.json()};
 const gonder=(y,g)=>ap(y,{method:'POST',body:JSON.stringify(g)}),metin=x=>JSON.stringify(x,null,1);
 bilgi('Repoya bağlanılıyor');const bas=(await ap('git/ref/heads/'+DEPO.dal)).object.sha,agac=(await ap('git/commits/'+bas)).tree.sha,dosya=[];
 const coz=h=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(h.content.replace(/\s/g,'')),c=>c.charCodeAt(0)))),liste=coz(await ap('contents/veri/liste.json?ref='+bas));cakisma=0;
 /* repoda bu arada yeni bir şey varsa üstüne yazma, birleştir */
 const us=await ap(`contents/veri/${a}.json?ref=${bas}`,{bos:1}),uv=us&&coz(us),uo=liste.okullar.find(x=>x.id===okul.id);if(uv&&!v.degisti&&uv.zaman>=(v.zaman||''))v=uv;else if(uv&&v.taban&&uv.zaman>(v.temel||''))v=birlesKayit(v,uv);if(uo&&!okul.degisti&&uo.zaman>=(okul.zaman||''))okul={...uo};else if(uo&&okul.taban&&uo.zaman>(okul.temel||''))okul=birlesKayit(okul,uo);
 const is=[...imgler(okul).map(g=>[g,okul.id]),...imgler(v).map(g=>[g,a])];let n=0;for(const[g,k]of is){bilgi(`Görseller yükleniyor: ${++n}/${is.length}`);const id=g.src.slice(4),b=await okuR(id);if(!b)continue;const u=await gonder('git/blobs',{content:(await b64(b)).split(',')[1],encoding:'base64'}),yol=`veri/${k}/${id}.jpg`;await yazR(yol,b);RES.set(yol,RES.get(g.src)||URL.createObjectURL(b));dosya.push({path:yol,mode:'100644',type:'blob',sha:u.sha});g.src=yol}
 const z=new Date().toISOString();for(const x of[v,okul]){OZEL.forEach(q=>delete x[q]);x.zaman=z}
 const oi=liste.okullar.findIndex(x=>x.id===okul.id);oi<0?liste.okullar.push(okul):liste.okullar[oi]=okul;liste.sayilar=liste.sayilar.filter(x=>x.okul+'-'+x.no!==a);liste.sayilar.push({okul:v.okul,no:v.no,tarih:v.tarih,zaman:z});
 dosya.push({path:`veri/${a}.json`,mode:'100644',type:'blob',content:metin(v)},{path:'veri/liste.json',mode:'100644',type:'blob',content:metin(liste)});
 bilgi('Yayınlanıyor');const t=await gonder('git/trees',{base_tree:agac,tree:dosya}),c=await gonder('git/commits',{message:`${okul.kisa}: ${v.no}. sayı yayınlandı`,tree:t.sha,parents:[bas]});await ap('git/refs/heads/'+DEPO.dal,{method:'PATCH',body:JSON.stringify({sha:c.sha})});
 /* bu cihazdaki kayıt artık yayındakiyle aynı */
 await yazK('sayi:'+a,v);SY.set(a,{m:{okul:v.okul,no:v.no,tarih:v.tarih},v,yayin:z,asil:yalin(v)});await yazK('okul:'+okul.id,okul);OK.set(okul.id,{...okul,yayin:z});ASIL.set(okul.id,yalin(okul));return cakisma};
