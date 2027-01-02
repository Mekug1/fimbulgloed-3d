/* The shell around the game on its own web address (GitHub Pages): progress can be moved in and out as a code, the game works without a network, and iOS is asked to keep its storage.
   Home Screen apps on iPhone have a storage of their own, apart from Safari. Without a manifest the icon opens the exact address it was made from, so a link ending in #f=CODE brings the progress along. */
(()=>{const KEY='fimbulglod-kopi',BEST=KEY+'_bedst',OLD=KEY+'_gammel',SET=KEY+'_kode',ls=localStorage;
const read=k=>{try{const o=JSON.parse(ls.getItem(k));return o&&o.lvl?o:null}catch(e){return null}};
const ahead=(a,b)=>{for(const k of['lvl','xp','wins','runs','ts'])if((a[k]||0)!==(b[k]||0))return(a[k]||0)>(b[k]||0);return false};
const pipe=async(d,t)=>new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(t)).arrayBuffer());
const pak=async s=>{let b='';for(const c of await pipe(new TextEncoder().encode(s),new CompressionStream('deflate-raw')))b+=String.fromCharCode(c);return'FG1'+btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const ud=async t=>{const m=/FG1([\w-]+)/.exec(String(t).replace(/\s+/g,''));if(!m)throw 0;
 const o=JSON.parse(new TextDecoder().decode(await pipe(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),new DecompressionStream('deflate-raw'))));
 if(!(o.lvl>=1&&Array.isArray(o.bag)&&Array.isArray(o.eq)&&Array.isArray(o.attr)))throw 0;return o};
const best=()=>{const a=read(KEY),b=read(BEST);return a&&b?(ahead(b,a)?b:a):a||b};
function ind(o){const n=best();if(n&&n.runs)ls.setItem(OLD,JSON.stringify(n));const s=JSON.stringify(o);ls.setItem(KEY,s);ls.setItem(BEST,s);location.reload()}
/* a link's code counts once, and never over progress that is further on */
(async()=>{const h=/[#&]f=(FG1[\w-]+)/.exec(location.hash);if(!h||ls.getItem(SET)===h[1].slice(-40))return;try{const o=await ud(h[1]),n=best();ls.setItem(SET,h[1].slice(-40));if(!n||ahead(o,n))ind(o)}catch(e){}})();
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
addEventListener('DOMContentLoaded',()=>{const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
 const aab=mk('button','',(EN?"Move progress":'Flyt fremskridt'));aab.id='flyt';document.querySelector('#title .stk').append(aab);
 const v=mk('div');v.id='flytv';v.hidden=true;v.setAttribute('role','dialog');v.setAttribute('aria-label',(EN?"Move progress":'Flyt fremskridt'));
 const txt=mk('textarea');txt.placeholder=(EN?"Paste your code here":'Indsæt din kode her');txt.setAttribute('aria-label',(EN?"Code":'Kode'));txt.autocapitalize='off';txt.spellcheck=false;txt.autocomplete='off';
 const sv=mk('p');sv.setAttribute('role','status');const hent=mk('button','btn',(EN?"Load progress":'Hent fremskridt')),kop=mk('button','btn alt',(EN?"Copy my code":'Kopiér min kode')),luk=mk('button','btn alt',(EN?"Close":'Luk'));
 v.append(mk('b','',(EN?"Move progress":'Flyt fremskridt')),mk('p','',(EN?"A code holds your whole game: level, gear and silver.":'En kode rummer hele dit spil: niveau, udstyr og sølv.')),txt,hent,kop,sv,luk);document.body.append(v);
 for(const e of['touchstart','touchmove','pointerdown','keydown','keyup'])v.addEventListener(e,x=>x.stopPropagation());
 let sikker=null;aab.onclick=()=>{v.hidden=false;sv.textContent='';txt.value='';sikker=null;hent.textContent=(EN?"Load progress":'Hent fremskridt')};luk.onclick=()=>{v.hidden=true};txt.oninput=()=>{sikker=null;hent.textContent=(EN?"Load progress":'Hent fremskridt')};
 hent.onclick=async()=>{let o;try{o=await ud(txt.value)}catch(e){sv.textContent=(EN?"The code cannot be read. Copy the whole code and try again.":'Koden kan ikke læses. Kopiér hele koden, og prøv igen.');return}
  const n=best();if(n&&n.runs&&!ahead(o,n)&&sikker!==txt.value){sikker=txt.value;sv.textContent=(EN?"The code is level ":'Koden er niveau ')+o.lvl+(EN?", but you are already level ":', men du er allerede niveau ')+n.lvl+(EN?" here.":' her.');hent.textContent=(EN?"Replace anyway":'Erstat alligevel');return}ind(o)};
 kop.onclick=async()=>{const n=best();if(!n){sv.textContent=(EN?"There is no progress here yet.":'Der er ingen fremskridt her endnu.');return}const k=await pak(JSON.stringify(n));try{await navigator.clipboard.writeText(k);sv.textContent=(EN?"Code copied (level ":'Koden er kopieret (niveau ')+n.lvl+').'}catch(e){txt.value=k;txt.select();sv.textContent=(EN?"Copy the code in the box.":'Kopiér koden i feltet.')}}});
self.FG_FLYT={pak,ud}})();
