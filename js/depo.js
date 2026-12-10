/* Veri: yayındaki sürüm repodan (veri/), düzenlenen taslak bu cihazdan (IndexedDB) okunur */
const DEPO={sahip:'karadenizmehmet-debug',ad:'okul-dergisi',dal:'main'};
let vt=null;const vtAc=()=>vt??=new Promise((t,r)=>{const q=indexedDB.open('okul-dergisi',1);q.onupgradeneeded=()=>{q.result.createObjectStore('kayit');q.result.createObjectStore('resim')};q.onsuccess=()=>t(q.result);q.onerror=()=>r(q.error)});
const vtIs=async(d,k,f)=>{const v=await vtAc();return new Promise((t,r)=>{const i=v.transaction(d,k),q=f(i.objectStore(d));i.oncomplete=()=>t(q?.result);i.onerror=i.onabort=()=>r(i.error)})};
const yazK=(k,v)=>vtIs('kayit','readwrite',s=>s.put(v,k)),silK=k=>vtIs('kayit','readwrite',s=>s.delete(k));
const yazR=(k,v)=>vtIs('resim','readwrite',s=>s.put(v,k)),okuR=k=>vtIs('resim','readonly',s=>s.get(k));
const hepsi=async()=>{try{const[k,v]=await Promise.all([vtIs('kayit','readonly',s=>s.getAllKeys()),vtIs('kayit','readonly',s=>s.getAll())]);return k.map((x,i)=>[x,v[i]])}catch{return[]}};
const OK=new Map,SY=new Map;/* okul kimliği -> okul; 'okul-no' -> {m: künye bilgisi, v: veri} */
const getir=async u=>{const c=await fetch(u,{cache:'no-store'});if(!c.ok)throw Error(c.status);return c.json()};
const yukle=async()=>{let l={okullar:[],sayilar:[]},hata=0;try{l=await getir('veri/liste.json')}catch{hata=1}OK.clear();SY.clear();
 l.okullar.forEach(o=>OK.set(o.id,{...o,yayin:o.zaman}));l.sayilar.forEach(s=>SY.set(s.okul+'-'+s.no,{m:s,yayin:s.zaman}));
 for(const[k,v]of await hepsi()){if(k.startsWith('okul:'))OK.set(v.id,{...v,yayin:OK.get(v.id)?.yayin});else{const a=k.slice(5),y=SY.get(a);SY.set(a,{m:{okul:v.okul,no:v.no,tarih:v.tarih},v,yayin:y?.yayin,eski:y&&v.temel&&y.yayin>v.temel})}}return hata};
const resimAc=async o=>{for(const g of Object.values(o?.g||{}))if(g?.src?.startsWith('img:')&&!RES.has(g.src)){const b=await okuR(g.src.slice(4)).catch(()=>null);if(b)RES.set(g.src,URL.createObjectURL(b))}};
const sayiVer=async a=>{const s=SY.get(a);if(!s)return null;s.v??=await getir(`veri/${a}.json`);await resimAc(s.v);await resimAc(OK.get(s.m.okul));return s.v};
const birlestir=v=>({...v,o:OK.get(v.okul)});
const BOS=(okul,no,tarih,yil,tasarim,renk)=>({okul,no,tarih,yil,tasarim,renk,g:{},h0:{},h1:{},h2:{},h3:{},h4:{},siir0:{},siir1:{},resim:[],kelimeler:[],kapakYan:[]});
const saklaS=async v=>{const a=v.okul+'-'+v.no,s=SY.get(a)||{m:{okul:v.okul,no:v.no}};v.temel??=s.yayin||'';v.degisti=new Date().toISOString();s.v=v;s.m.tarih=v.tarih;SY.set(a,s);await yazK('sayi:'+a,v)};
const saklaO=async o=>{o.degisti=new Date().toISOString();OK.set(o.id,o);const{yayin,...k}=o;await yazK('okul:'+o.id,k)};
/* fotoğraf: yönünü düzelt, baskıya yetecek boya küçült */
const resimEkle=async f=>{if(!f.type.startsWith('image/'))throw Error('Bu dosya bir görsel değil.');let b;try{b=await createImageBitmap(f,{imageOrientation:'from-image'})}catch{throw Error('Bu görsel açılamadı. JPG veya PNG olarak dene.')}
 const o=Math.min(1,2600/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*o);c.height=Math.round(b.height*o);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality='high';x.drawImage(b,0,0,c.width,c.height);
 const j=await new Promise(t=>c.toBlob(t,'image/jpeg',.87)),id=Date.now().toString(36)+Math.random().toString(36).slice(2,7);await yazR(id,j);RES.set('img:'+id,URL.createObjectURL(j));return{src:'img:'+id,x:50,y:50,kucuk:Math.max(b.width,b.height)<1200}};
const b64=b=>new Promise((t,r)=>{const f=new FileReader;f.onload=()=>t(f.result);f.onerror=()=>r(f.error);f.readAsDataURL(b)});
const imgler=n=>Object.values(n?.g||{}).filter(g=>g?.src?.startsWith('img:'));
/* yedek: tek dosyada metin + görsel */
const yedekYap=async(okul,v)=>{const r={};for(const g of[...imgler(okul),...imgler(v)])r[g.src.slice(4)]=await b64(await okuR(g.src.slice(4)));return new Blob([JSON.stringify({tur:'okul-dergisi-yedek',okul,sayi:v||null,resim:r})],{type:'application/json'})};
const yedekAl=async f=>{const y=JSON.parse(await f.text());if(y.tur!=='okul-dergisi-yedek'||!/^[a-z0-9]+$/.test(y.okul?.id||''))throw Error('Bu dosya bir dergi yedeği değil.');for(const[k,u]of Object.entries(y.resim||{}))if(/^[a-z0-9]+$/.test(k)&&/^data:image\/jpeg;base64,/.test(u))await yazR(k,await(await fetch(u)).blob());await saklaO(y.okul);if(y.sayi){y.sayi.no=Math.max(1,y.sayi.no|0);y.sayi.okul=y.okul.id;await saklaS(y.sayi)}return y};
/* GitHub'a tek commit olarak yayınla. Anahtar hiçbir yere kaydedilmez. */
const yayinla=async(a,anahtar,bilgi)=>{const s=SY.get(a),v=structuredClone(s.v??await sayiVer(a)),okul=structuredClone(OK.get(v.okul)),kok=`https://api.github.com/repos/${DEPO.sahip}/${DEPO.ad}/`;
 const ap=async(y,o)=>{const c=await fetch(kok+y,{...o,cache:'no-store',headers:{Authorization:'Bearer '+anahtar,Accept:'application/vnd.github+json'}});if(!c.ok)throw Error({401:'Anahtar geçersiz veya süresi dolmuş.',403:'Anahtarın bu repoya yazma izni yok.',404:'Repo bulunamadı veya anahtar bu repoyu kapsamıyor.',409:'Repo o anda değişti, yeniden dene.',422:'Repo o anda değişti, yeniden dene.'}[c.status]||'GitHub hatası: '+c.status);return c.json()};
 const gonder=(y,g)=>ap(y,{method:'POST',body:JSON.stringify(g)}),metin=x=>JSON.stringify(x,null,1);
 bilgi('Repoya bağlanılıyor');const bas=(await ap('git/ref/heads/'+DEPO.dal)).object.sha,agac=(await ap('git/commits/'+bas)).tree.sha,dosya=[];
 const ham=await ap('contents/veri/liste.json?ref='+bas),liste=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(ham.content.replace(/\s/g,'')),c=>c.charCodeAt(0))));
 const is=[...imgler(okul).map(g=>[g,okul.id]),...imgler(v).map(g=>[g,a])];let n=0;for(const[g,k]of is){bilgi(`Görseller yükleniyor: ${++n}/${is.length}`);const id=g.src.slice(4),b=await okuR(id);if(!b)continue;const u=await gonder('git/blobs',{content:(await b64(b)).split(',')[1],encoding:'base64'}),yol=`veri/${k}/${id}.jpg`;dosya.push({path:yol,mode:'100644',type:'blob',sha:u.sha});g.src=yol}
 const z=new Date().toISOString();for(const x of[v,okul]){delete x.degisti;delete x.temel;delete x.yayin;x.zaman=z}
 const oi=liste.okullar.findIndex(x=>x.id===okul.id);oi<0?liste.okullar.push(okul):liste.okullar[oi]=okul;liste.sayilar=liste.sayilar.filter(x=>x.okul+'-'+x.no!==a);liste.sayilar.push({okul:v.okul,no:v.no,tarih:v.tarih,zaman:z});
 dosya.push({path:`veri/${a}.json`,mode:'100644',type:'blob',content:metin(v)},{path:'veri/liste.json',mode:'100644',type:'blob',content:metin(liste)});
 bilgi('Yayınlanıyor');const t=await gonder('git/trees',{base_tree:agac,tree:dosya}),c=await gonder('git/commits',{message:`${okul.kisa}: ${v.no}. sayı yayınlandı`,tree:t.sha,parents:[bas]});await ap('git/refs/heads/'+DEPO.dal,{method:'PATCH',body:JSON.stringify({sha:c.sha})});
 /* taslak, yayındaki sürümle aynı: kayıt kalır ama "değişti" işareti kalkar */
 const yv=SY.get(a).v;yv.temel=yv.zaman=z;delete yv.degisti;await yazK('sayi:'+a,yv);SY.get(a).yayin=z;SY.get(a).eski=false;const yo=OK.get(okul.id);delete yo.degisti;yo.zaman=z;const{yayin,...k}=yo;await yazK('okul:'+okul.id,k);yo.yayin=z};
