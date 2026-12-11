/* Ortak araçlar. I: ekrandaki sayı (o alanı okul bilgisi), duzen: düzenleme açık mı */
const ADRES='https://karadenizmehmet-debug.github.io/okul-dergisi/';
let I=null,duzen=false;const RES=new Map;
const kac=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const al=(p,n=I)=>p.split('.').reduce((a,k)=>a?.[k],n);
const UN='aeıioöuüâîûAEIİOÖUÜÂÎÛ';
/* Türkçe heceleme: dar sütunlarda düzgün satır sonu */
const hece=s=>kac(s).replace(/&\w+;|[\p{L}]{6,}/gu,w=>{if(w[0]==='&')return w;let o='';for(let i=0;i<w.length;i++){if(i>1&&i<w.length-1&&!UN.includes(w[i])&&UN.includes(w[i+1])&&[...w.slice(0,i)].some(h=>UN.includes(h)))o+='­';o+=w[i]}return o});
const dolu=v=>Array.isArray(v)?v.some(x=>Array.isArray(x)?x.some(y=>String(y||'').trim()):String(x||'').trim()):!!String(v??'').trim();
/* düzenlenebilir alan: p yol, t tür, e etiket */
const iz=(p,t,e,ic,tag='span',c='')=>{const b=!dolu(al(p));return`<${tag} class="y ${c}${b?' bos':''}" data-y="${p}" data-t="${t}" data-e="${kac(e)}"${duzen?' tabindex="0" role="button"':''}>${b?(duzen?kac(e):''):ic()}</${tag}>`};
const T=(p,e,tag)=>iz(p,'k',e,()=>kac(al(p)),tag);
const M=(p,e,c='',son=1)=>iz(p,'p',e,()=>{const a=al(p).filter(x=>x.trim());return a.map((x,i)=>`<p>${hece(x)}${son&&i===a.length-1?'<i class="son"></i>':''}</p>`).join('')},'div','metin '+c);
const L=(p,e,f,c='',t='2')=>iz(p,t,e,()=>al(p).map(f).join(''),'div',c);
const ikili=(p,e,c='')=>L(p,e,([a,b])=>`<p><b>${kac(a)}</b>${kac(b)}</p>`,c);
const D=(p,e)=>iz(p,'d',e,()=>al(p).map(d=>`<div>${kac(d)||'&nbsp;'}</div>`).join(''),'div');
/* görsel çerçevesi: 'o:ad' okula, 'ad' sayıya ait */
const gor=s=>s.startsWith('o:')?I.o.g?.[s.slice(2)]:I.g?.[s];
const kaynak=s=>RES.has(s)?RES.get(s):s?.startsWith('img:')?'':/^(gorsel|veri)\/[\w./-]+$/.test(s||'')?s:'';
const G=(s,e,alt='')=>{const v=gor(s),u=kaynak(v?.src),z=v?.src==='cizim:egri';return`<div class="cer${u||z?'':' bos'}" data-g="${s}" data-e="${kac(e)}"${duzen?` tabindex="0" role="button" aria-label="${kac(e)}"`:''}>${z?egri():u?`<img src="${u}" alt="${kac(alt||e)}" style="object-position:${+v.x||(v.x===0?0:50)}% ${+v.y||(v.y===0?0:50)}%">`:duzen?`<span><b>+</b>${kac(e)}</span>`:''}</div>`};
const varG=s=>duzen||!!gor(s)?.src,varY=p=>duzen||dolu(al(p));
const bayrak=()=>{let d='';for(let i=0;i<10;i++){const a=Math.PI+i*Math.PI/5,r=i%2?12.5*.382:12.5;d+=(i?'L':'M')+(72.083+r*Math.cos(a)).toFixed(2)+' '+(50+r*Math.sin(a)).toFixed(2)}return`<svg viewBox="0 0 150 100" role="img" aria-label="Türk bayrağı"><rect width="150" height="100" fill="#E30A17"/><circle cx="50" cy="50" r="25" fill="#fff"/><circle cx="56.25" cy="50" r="20" fill="#E30A17"/><path d="${d}Z" fill="#fff"/></svg>`};
const MARS=['Korkma, sönmez bu şafaklarda yüzen al sancak;','Sönmeden yurdumun üstünde tüten en son ocak.','O benim milletimin yıldızıdır, parlayacak;','O benimdir, o benim milletimindir ancak.','','Çatma, kurban olayım, çehreni ey nazlı hilâl!','Kahraman ırkıma bir gül! Ne bu şiddet, bu celâl?','Sana olmaz dökülen kanlarımız sonra helâl;','Hakkıdır, Hakk’a tapan, milletimin istiklâl.'];
let kn=0;const kilim=()=>{const k='k'+(++kn),z='#F7F5EF';return`<svg class="kilim" aria-hidden="true"><defs><pattern id="${k}" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="${z}"/><path d="M30 6h6v6h6v6h6v6h6v12h-6v6h-6v6h-6v6h-12v-6h-6v-6h-6v-6h-6V24h6v-6h6v-6h6V6z" style="fill:var(--pe)"/><path d="M24 18h12v6h6v12h-6v6H24v-6h-6V24h6z" fill="${z}"/><path d="M27 27h6v6h-6z" style="fill:var(--ha)"/><path d="M0 0h6v6H0zM54 0h6v6h-6zM0 54h6v6H0zM54 54h6v6h-6zM0 27h3v6H0zM57 27h3v6h-3z" style="fill:var(--ha)"/></pattern></defs><rect width="100%" height="100%" fill="url(#${k})"/></svg>`};
const rast=t=>{let s=(t*7919+7)%2147483647;return n=>{s=(s*16807)%2147483647;return s%n}};
/* kelime avı: kelimeler sayıdan gelir, sığmayan kelime atlanır */
let avB={};const AV=()=>{const N=12,W=[...new Set((I.kelimeler||[]).map(w=>w.toLocaleUpperCase('tr').replace(/[^A-ZÇĞİÖŞÜ]/g,'')))].filter(w=>w.length>1&&w.length<=N).slice(0,16).sort((a,b)=>b.length-a.length),an=W.join()+I.no;if(avB.an===an)return avB;
 const A='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ',r=rast(I.no||1);let iyi=null;
 for(let d=0;d<60;d++){const t=Array.from({length:N},()=>Array(N).fill('')),c=new Set;let n=0;for(const w of W)for(let k=0;k<300;k++){const[dx,dy]=[[1,0],[0,1],[1,1]][r(3)],x=r(N),y=r(N),e=w.length-1;if(x+dx*e>=N||y+dy*e>=N)continue;if([...w].every((h,i)=>!t[y+dy*i][x+dx*i]||t[y+dy*i][x+dx*i]===h)){[...w].forEach((h,i)=>{t[y+dy*i][x+dx*i]=h;c.add((y+dy*i)*N+x+dx*i)});n++;break}}
  if(!iyi||n>iyi.n)iyi={n,c,t};if(n===W.length)break}
 return avB={an,c:iyi.c,h:iyi.t.flat().map(h=>h||A[r(A.length)])}};
const avIzgara=()=>{const a=AV();return`<div class="izgara">${a.h.map((h,i)=>`<i${a.c.has(i)?' class="v"':''}>${h}</i>`).join('')}</div>`};
/* 6x6 sudoku: her sayıda farklı, tek çözümlü */
let suB={};const SU=()=>{if(suB.no===I.no)return suB;const r=rast(40+(I.no||1)),kar=a=>{for(let i=a.length-1;i>0;i--){const j=r(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},pr=kar([1,2,3,4,5,6]),C=Array.from({length:36},(_,i)=>{const y=i/6|0,x=i%6;return pr[((y%2)*3+(y/2|0)+x)%6]}),q=[...C];
 const say=t=>{const i=t.indexOf(0);if(i<0)return 1;const y=i/6|0,x=i%6;let s=0;for(let v=1;v<7&&s<2;v++){let u=1;for(let k=0;k<6;k++)if(t[y*6+k]===v||t[k*6+x]===v||t[(y-y%2+(k/3|0))*6+x-x%3+k%3]===v){u=0;break}if(u){t[i]=v;s+=say(t);t[i]=0}}return s};
 let b=0;for(const i of kar([...Array(36).keys()])){if(b>21)break;const v=q[i];q[i]=0;if(say([...q])!==1)q[i]=v;else b++}return suB={no:I.no,q,C}};
const suIzgara=()=>{const s=SU();return`<div class="sudoku">${s.q.map((v,i)=>`<i class="${i%6===2?'sg2':''} ${(i/6|0)%2===1&&i<30?'al':''}">${v||`<s>${s.C[i]}</s>`}</i>`).join('')}</div>`};
const QR=()=>{const q=qrcode(0,'M');q.addData(ADRES+'#'+I.okul+'-'+I.no);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;return`<svg class="qr" viewBox="-3 -3 ${n+6} ${n+6}" role="img" aria-label="Derginin internet sürümü için QR kod"><rect x="-3" y="-3" width="${n+6}" height="${n+6}" fill="#fff"/><path d="${d}" fill="#1B1F22"/></svg>`};
/* birinci sayının sıcaklık eğrisi */
const egri=(W=180,H=112,fs=5)=>{const L=fs*3.4,B=H-fs*2,U=fs*2.4,x=h=>L+(W-L-fs)*h/10,y=s=>B-(B-U)*s/100,n=v=>v.toFixed(1),Q=[[0,10],[.9,90],[1.5,90],[2.7,44],[7.6,43],[9,6],[10,4]],t=(a,b,s,k='',an='middle')=>`<text x="${n(a)}" y="${n(b)}" text-anchor="${an}" font-size="${fs}" ${k}>${s}</text>`;
 return`<svg class="cizim" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sütün sıcaklığı: 90 dereceye ısıtılır, 43-45 derecede 4-6 saat bekler, sonra soğutulur"><rect x="${n(x(2.7))}" y="${n(U)}" width="${n(x(7.6)-x(2.7))}" height="${n(B-U)}" style="fill:var(--ac)"/>`+[0,45,90].map(s=>`<path d="M${n(L)} ${n(y(s))}H${W}" stroke="#1B1F22" stroke-width="${fs*.045}"/>`+t(L-fs*.4,y(s)+fs*.35,s+' °C','','end')).join('')+`<path d="${Q.map((p,i)=>{if(!i)return`M${n(x(p[0]))} ${n(y(p[1]))}`;const q=Q[i-1],m=(x(q[0])+x(p[0]))/2;return`C${n(m)} ${n(y(q[1]))} ${n(m)} ${n(y(p[1]))} ${n(x(p[0]))} ${n(y(p[1]))}`}).join('')}" fill="none" style="stroke:var(--ki)" stroke-width="${fs*.34}"/>`+t(x(1.2),y(90)-fs*.8,'Isıt','font-weight="700"')+t(x(5.15),y(44)-fs*2,'Maya çalışıyor','font-weight="700"')+t(x(5.15),y(44)-fs*.8,'4-6 saat')+t(x(9.35),y(4)-fs*2.3,'Soğut','font-weight="700"')+t(W/2,H-fs*.3,'Zaman')+'</svg>'};
const icindekiler=()=>[[4,'Editörden','editorBaslik'],[5,'Müdürümüzden','mudurBaslik'],[6,I.o.adBolum,'o.adBaslik'],[8,'Okuldan haberler','haberBaslik'],[10,'Foto haber','fotoBaslik'],[12,'Röportaj','ropKisi'],[14,'Kapak konusu','konuBaslik'],[16,'Öykü','oykuBaslik'],[18,'Bilim','bilimBaslik'],[20,'Şiir'],[21,'Resim','resimBaslik'],[22,'Kitaplık','kitapBaslik'],[23,'Bulmaca','bulmacaBaslik']].map(([n,a,p])=>[n,a,p?al(p)||'':[I.siir0?.ad,I.siir1?.ad].filter(Boolean).join(', ')]);
/* metin çerçeveye sığana kadar küçülür; sığmazsa işaretlenir */
const sigdir=kok=>{kok.querySelectorAll('.sg').forEach(e=>{const z=e.firstElementChild;if(!z)return;let o=1;z.style.zoom='';const h=()=>z.getBoundingClientRect().height,H=e.getBoundingClientRect().height,en=z.scrollWidth>z.clientWidth+2;if(!H)return;
  const tas=()=>h()>H*1.012||z.scrollWidth>z.clientWidth+2,az=e.matches('.b1')?.4:.66;while(tas()&&o>az){o-=.03;z.style.zoom=o}
  /* kısa metin sayfada kaybolmasın: okuma metnini biraz büyüt */
  const by=e.matches('.buyut');if(o===1&&!en&&(by||z.querySelector('.metin:is(.buyuk,.iri,.rop):not(.bos)')))while(h()<H*(by?.95:.86)&&o<(by?1.25:1.2)){o+=.03;z.style.zoom=o;if(tas()){o-=.03;z.style.zoom=o;break}}
  e.classList.toggle('tasti',h()>H*1.012)});
 kok.querySelectorAll('[data-en]').forEach(e=>{const z=e.firstElementChild;z.style.fontSize='';const c=getComputedStyle(e),w=z.getBoundingClientRect().width,W=e.getBoundingClientRect().width*(1-(parseFloat(c.paddingLeft)+parseFloat(c.paddingRight))/(e.offsetWidth||1));if(w>W)z.style.fontSize=Math.floor(W/w*96)+'%'})};
