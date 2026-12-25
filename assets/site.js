(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const {idx,points,sources,events,slides,pairs}=window.HALAB;
const params=new URLSearchParams(location.search), page=document.body.dataset.page;
const ar=n=>String(n).replace(/\d/g,x=>'٠١٢٣٤٥٦٧٨٩'[+x]);
const enc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const normalize=s=>String(s??'').toLowerCase().normalize('NFKD').replace(/[\u0610-\u061a\u0640\u064b-\u065f\u0670\u06d6-\u06ed]/g,'').replace(/[إآأٱ]/g,'ا').replace(/[يى]/g,'ي').replace(/ة/g,'ه').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\p{L}\d]+/gu,' ').trim();
const put=(k,v)=>{if(v)params.set(k,v);else params.delete(k)};
const sync=()=>history.replaceState(null,'',location.pathname+(params.size?'?'+params:'')+location.hash);
let timer;
function tell(msg){const n=$('#notice');n.textContent=msg;n.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>n.classList.remove('show'),2400)}
async function copy(s){
 try{await navigator.clipboard.writeText(s);tell('تم النسخ')}
 catch{const el=document.createElement('textarea');el.value=s;document.body.appendChild(el);el.select();let ok=false;try{ok=document.execCommand('copy')}catch{}el.remove();if(ok)tell('تم النسخ');else window.prompt('انسخ النص',s)}
}
const savedKey='aleppo.saved.v1';
function readSaved(){try{const data=JSON.parse(localStorage.getItem(savedKey));return Array.isArray(data)?data.filter(k=>idx.some(x=>x.key===k)):[]}catch{return []}}
let saved=readSaved();
function mark(){
 const bt=$('[data-save]');
 if(bt){const on=saved.includes(bt.dataset.save);bt.setAttribute('aria-pressed',on);bt.querySelector('span').textContent=on?'إزالة من المحفوظات':'حفظ'}
 $('.saved').classList.toggle('filled',saved.length>0);
 if(page==='saved')$('#results').innerHTML=saved.length?saved.map(k=>row(idx.find(i=>i.key===k))).join(''):'<p class="note">لا توجد مواد محفوظة بعد. افتح <a href="archive.html">الموسوعة</a> واضغط «حفظ» داخل أي مقالة لإضافتها هنا.</p>';
}
function row(x){
 return `<a class="row" href="${x.key}.html">${x.pic?'<img alt="" loading="lazy" src="assets/'+x.pic+'-sm.webp">':''}<div><small>${enc(x.type)}</small><h3>${enc(x.title)}</h3><p>${enc(x.desc)}</p></div><span aria-hidden="true">←</span></a>`
}
mark();
addEventListener('pageshow',()=>{saved=readSaved();mark()});
addEventListener('storage',()=>{saved=readSaved();mark()});
const nav=$('#nav'),menu=$('.hamb');
function toggle(on){nav.classList.toggle('opened',on);menu.setAttribute('aria-expanded',on);$('nav details').open=on}
menu.addEventListener('click',()=>toggle(!nav.classList.contains('opened')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(nav.classList.contains('opened'))menu.focus();toggle(false)}});
const viewer=$('#viewer');
const zoomImg=()=>{$('.screen').classList.toggle('zoomed');$('#enlarge').textContent=$('.screen').classList.contains('zoomed')?'تصغير':'تكبير'};
$('#enlarge').onclick=zoomImg;$('.screen').onclick=zoomImg;$('#shut').onclick=()=>viewer.close();
viewer.onclose=()=>document.body.classList.remove('locked');
function view(id){
 const s=sources[id];$('#credit').textContent=s.title+' · '+s.author;$('#credit').href='source-'+id+'.html';
 $('.screen').innerHTML=`<img src="assets/${id}.webp" alt="${enc(s.title)}">`;
 $('.screen').classList.remove('zoomed');$('#enlarge').textContent='تكبير';viewer.showModal();document.body.classList.add('locked')
}
document.addEventListener('click',e=>{
 if(!e.target.closest('header'))toggle(false);
 if(!e.target.closest('details')&&!nav.classList.contains('opened'))$('nav details').open=false;
 const b=e.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('data-view'))view(b.dataset.view);
 if(b.hasAttribute('data-share'))copy(location.href);
 if(b.hasAttribute('data-cite'))copy($('#citation').textContent);
 if(b.dataset.save){
 const next=saved.includes(b.dataset.save)?saved.filter(k=>k!==b.dataset.save):[b.dataset.save,...saved];
 try{localStorage.setItem(savedKey,JSON.stringify(next));saved=next;mark();tell(saved.includes(b.dataset.save)?'أضيفت إلى محفوظاتك':'أزيلت من محفوظاتك')}catch{tell('التخزين المحلي غير متاح في هذا المتصفّح')}
 }
});
if(page==='index'){
 let pos=0;
 $$('[data-turn]').forEach(b=>b.onclick=()=>{
 pos=(pos+Number(b.dataset.turn)+slides.length)%slides.length;const id=slides[pos],s=sources[id];
 $('#plate img').src='assets/'+id+'.webp';$('#plate img').alt=s.title;
 $('#caption').href='source-'+id+'.html';$('#caption').textContent=s.title+'، '+s.where.split(' • ').at(-1);$('#counter').textContent=ar(pos+1)+' / '+ar(slides.length);
 })
}
if($('.filter')){
 const controls=$$('.filter select'),q=['search','families'].includes(page)?$('#q'):null;
 const items=new Map([...idx,...events].map(x=>[x.key,x]));
 const titles=new Map(idx.map(x=>[x.key,normalize([x.title,x.desc,...x.topic,...x.era,...x.place.map(i=>points[i].title)].join(' '))]));
 let fullText=new Map(), request;
 const accepted=x=>controls.every(c=>!c.value||[x[c.name]].flat().includes(c.value));
 const matches=(x,tokens)=>{
  const body=[titles.get(x.key),fullText.get(x.key)].join(' ');
  return tokens.every(t=>body.includes(t));
 };
 const boxes=$$('[data-item]');
 function apply(){
 const term=normalize(q?.value),tokens=term.split(' ').filter(Boolean);
 if(tokens.length&&!request){
  request=fetch('assets/search-text.json').then(response=>{
   if(!response.ok)throw Error('search index '+response.status);
   return response.json();
  }).then(entries=>{
   fullText=new Map(Object.entries(entries).map(([key,body])=>[key,normalize(body)]));
   apply();
  }).catch(()=>{
   const help=document.createElement('p');
   help.className='muted';
   help.textContent='تعذّر تحميل فهرس النصوص. البحث في العناوين والملخّصات متاح.';
   $('#total').after(help);
  });
 }
 let count=0;
 if(page==='search'){
 const rank=x=>{const t=normalize(x.title);return (t===term?100:t.startsWith(term)?40:t.includes(term)?20:0)+tokens.filter(z=>t.includes(z)).length*4+(x.type==='مقالة'?1:0)};
 const out=idx.filter(x=>accepted(x)&&matches(x,tokens)).sort((a,b)=>rank(b)-rank(a));
 $('#results').innerHTML=out.map(row).join('');count=out.length;
 }else for(const el of boxes){const x=items.get(el.dataset.item),ok=accepted(x)&&matches(x,tokens);el.hidden=!ok;if(ok)count++}
 for(const group of $$('[data-family-group]')){
  group.hidden=!group.querySelector('[data-item]:not([hidden])');
  const anchor=$(`a[href="#${group.querySelector('h2').id}"]`);
  anchor.hidden=group.hidden;
 }
 $('#total').textContent='عدد النتائج '+ar(count);$('#empty').hidden=count>0;
 }
 function update(){if(q)put('q',q.value.trim());for(const c of controls)put(c.name,c.value);sync();apply()}
 for(const c of controls){c.value=params.get(c.name)||'';if(c.selectedIndex===-1)c.selectedIndex=0;c.onchange=update}
 if(q){q.value=params.get('q')||'';q.oninput=update;q.form.onsubmit=e=>{e.preventDefault();update()}}
 const clear=()=>{if(q)q.value='';controls.forEach(c=>c.value='');update()};
 $('.filter').onreset=e=>{e.preventDefault();clear()};$('[data-clear]').onclick=clear;apply();
}
if(page==='compare'){
 const selects=$$('.comparison select');
 function compare(){
 const [a,b]=selects.map(s=>s.value);
 const pair=pairs.find(p=>p[1]===a&&p[2]===b||p[1]===b&&p[2]===a);
 $('#reading').textContent=a===b?'اختر مادة أخرى في إحدى القائمتين لمقارنة شاهدين مختلفين.':pair?.[3]||'قارن نوع الشاهد وتاريخه وما يمكن استنتاجه من كل مادة.';
 selects.forEach(el=>{const s=sources[el.value],img=idx.find(x=>x.key==='source-'+s.id)?.pic;
 $('#'+el.name).innerHTML=(img?`<button class="open" data-view="${img}" aria-label="تكبير ${enc(s.title)}"><img src="assets/${img}.webp" alt="${enc(s.title)}"><span>تكبير</span></button>`:'')+`<h2>${enc(s.title)}</h2><small>${enc(s.where)}</small><p>${enc(s.summary)}</p><p>${enc(s.author)}</p><a class="more" href="source-${s.id}.html">بطاقة المصدر والإحالة ←</a>`;
 });
 }
 selects.forEach((el,i)=>{el.value=Object.hasOwn(sources,params.get(el.name))?params.get(el.name):pairs[0][i+1];el.onchange=()=>{for(const s of selects)put(s.name,s.value);sync();compare()}});
 compare()
}
if(page==='map'){
 const box=$('.atlas'),canvas=$('#canvas'),keys=Object.keys(points);
 let id=Object.hasOwn(points,params.get('place'))?params.get('place'):'citadel';
 let scale=1,cx=.5,cy=.5,drag=null,moved=false;
 const {west,east,south,north}=window.HALAB.mapBounds;
 const px=p=>(p.lon-west)/(east-west),py=p=>(north-p.lat)/(north-south);
 const pins=$$('.pin'),leaders=document.createElementNS('http://www.w3.org/2000/svg','svg');
 leaders.classList.add('leaders');leaders.setAttribute('aria-hidden','true');canvas.insertBefore(leaders,pins[0]);
 let prevSize=0;
 function spread(sz){
 const size=pins[0].offsetWidth, margin=size+5;
 const list=pins.map(el=>{const p=points[el.dataset.pin],x=px(p)*sz,y=py(p)*sz;return {x,y,ox:x,oy:y,el}});
 for(let k=0;k<45;k++)for(const [i,a] of list.entries())for(const b of list.slice(i+1)){
 const vx=b.x-a.x||0.01,vy=b.y-a.y,d=Math.hypot(vx,vy);
 if(d<margin){const w=(margin-d)/d*.51;a.x-=vx*w;a.y-=vy*w;b.x+=vx*w;b.y+=vy*w}
 }
 leaders.innerHTML=list.map(({el,x,y,ox,oy})=>{
 el.style.left=x+'px';el.style.top=y+'px';
 return Math.hypot(x-ox,y-oy)>size/2?'<path stroke="#704514" stroke-width="1.6" d="M'+ox+' '+oy+'L'+x+' '+y+'"/><circle fill="#704514" cx="'+ox+'" cy="'+oy+'" r="2.4"/>':''
 }).join('');
 }
 function draw(){
 const sz=box.clientWidth*scale,lim=(v,range)=>Math.max(range/2,Math.min(1-range/2,v));
 cx=lim(cx,box.clientWidth/sz);cy=lim(cy,box.clientHeight/sz);
 canvas.style.width=sz+'px';canvas.style.height=sz+'px';if(prevSize!==sz){spread(sz);prevSize=sz}
 canvas.style.left=box.clientWidth/2-cx*sz+'px';canvas.style.top=box.clientHeight/2-cy*sz+'px';
 }
 function select(p,center=true){
 id=p;const loc=points[p],matched=idx.filter(x=>x.type==='مقالة'&&x.place.includes(p));
 if(center){scale=Math.max(scale,box.clientWidth>530?3.5:6);cx=px(loc);cy=py(loc)}
 $$('.pin,[data-loc]').forEach(el=>el.setAttribute('aria-pressed',(el.dataset.pin||el.dataset.loc)===id));
 const ref='https://www.openstreetmap.org/'+(loc.ref[0]==='n'?'node/':'way/')+loc.ref.slice(1);
 const d=events.filter(e=>e.place.includes(p));
 $('#location').innerHTML=`<small>الموضع ${ar(keys.indexOf(p)+1)} من ${ar(keys.length)}</small><h2>${loc.title}</h2><p>${loc.note}</p><a href="${ref}" class="coords" dir="ltr" target="_blank" rel="noopener">${loc.lat}° N, ${loc.lon}° E ↗</a><h3>مقالات مرتبطة</h3><div class="tags">${matched.map(m=>'<a class="tag" href="'+m.key+'.html">'+m.title+'</a>').join('')}</div>${d.length?'<a class="more" href="timeline.html?place='+p+'">الخط الزمني ('+ar(d.length)+') ←</a>':''}<div class="buttons"><button data-share>نسخ رابط الموضع</button></div>`;
 draw()
 }
 function navigate(p){select(p);put('place',p);sync()}
 $$('.pin').forEach(el=>{
 el.onclick=()=>{if(!moved)navigate(el.dataset.pin);moved=false};
 el.onfocus=()=>{if(el.matches(':focus-visible')){const p=points[el.dataset.pin];cx=px(p);cy=py(p);draw()}}
 });
 $$('[data-loc]').forEach(el=>el.onclick=e=>{e.preventDefault();navigate(el.dataset.loc);$('.map-layout').scrollIntoView({block:'start'})});
 $$('[data-zoom]').forEach(el=>el.onclick=()=>{const step=+el.dataset.zoom;
 if(!step){scale=1;cx=cy=.5}else scale=Math.max(1,Math.min(8,scale*(step>0?1.48:1/1.48)));draw()});
 box.onpointerdown=e=>{moved=false;if(e.target.closest('button,a')||!e.isPrimary)return;drag=[e.clientX,e.clientY,cx,cy];box.setPointerCapture(e.pointerId)};
 box.onpointermove=e=>{if(!drag||!e.isPrimary)return;const dx=drag[0]-e.clientX,dy=drag[1]-e.clientY;moved=Math.hypot(dx,dy)>4;cx=drag[2]+dx/(scale*box.clientWidth);cy=drag[3]+dy/(scale*box.clientWidth);draw()};
 box.onpointercancel=box.onpointerup=()=>{drag=null;moved=false};
 window.addEventListener('resize',draw);select(id,params.has('place'));
}
})();
