import {articles as A, points as P, media as M, sources as S, records as R, events, gaps, eras, pairs, testimonies} from './catalog.mjs';
import {familyEditions} from './family-documentary-review.mjs';
import {familyDossiers} from './family-munajjid-koussa-dossiers.mjs';
import {familyResearch} from './family-munajjid-koussa-research.mjs';
import {hizamSabbaghDossiers} from './family-hizam-sabbagh.mjs';
import {readFileSync} from 'node:fs';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const base='https://dr1abooda-svg.github.io/aleppo-history/', V=Object.values,K=Object.keys,all=new Set(),idx=[];
const num=v=>String(v).replace(/[0-9]/g,x=>'٠١٢٣٤٥٦٧٨٩'[Number(x)]);
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const check=process.argv.includes('--check');
function write(file,value){
 if(fs.existsSync(file)&&readFileSync(file,'utf8')===value)return;
 if(check)throw Error(file+' differs');
 fs.writeFileSync(file,value);
}
const icons={
 search:'M20.8 21l-5.5-5.5 M17.3 10a7.3 7.3 0 1 1-14.6 0 7.3 7.3 0 1 1 14.6 0Z',
 left:'M20 12H4m7 7-7-7 7-7',right:'M4 12h16m-7-7 7 7-7 7', down:'m6 9 6 6 6-6',menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M5 19 19 5',
 mark:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3Zm7-3v17m6-14v17',
 history:'M3 5v5h5 M3 10a9 9 0 1 1 2 8 M12 7v5l4 3',
 pin:'M12 22s8-8.4 8-13a8 8 0 1 0-16 0c0 4.6 8 13 8 13Zm3-13a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 book:'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5Q17 2 12 6v14',
 people:'M15 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM3 21v-2a7 5 0 0 1 14 0v2M18 4q6 4 0 7m1 4q3 1 3 6',
 photo:'M3 4h18v16H3ZM3 17l5-6 4 5 4-4 5 5M16 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z',
 copy:'M9 8h11v13H9z M15 4V2H4v13h2',expand:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
 ext:'M14 4h6v6m0-6L10 14M10 5H4v15h15v-6',compare:'M2 5h8v14H2zM14 5h8v14h-8z',doc:'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h5',
};
const icon=i=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[i]}"/></svg>`;
const logo=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74 54" fill="none" stroke="#164941" stroke-width="2.3" stroke-linejoin="round"><path d="M2 48h70M6 44h62M8 41l5-7h20l5-4h18l7 11M13 34V14h4v3h5v-3h4v3h6v-3h5v3h5v-3h4v16M16 20h27M19 34V24h12v10m-9 0v-5q3-5 6 0v5m7-4v-6m5 5v-5M53 30V18h3v3h5v-3h4v22m-8-15v3M46 23l7 3M33 33l18 8m-15-6v6m6-3v3" /><path stroke="#ad7936" d="M29 11V2q5 4 12 1v5q-7 3-12-1"/></svg>`;
write('assets/mark.svg',logo);
const brand=`<a href="index.html" class="brand"><img width="69" height="50" src="assets/mark.svg" alt=""><span>أرشيف حلب</span></a>`;
const routes={index:'الرئيسية',archive:'الموسوعة',map:'الخريطة',timeline:'الخط الزمني',records:'الأعلام والأسر',families:'دليل العائلات',memory:'ذاكرة حلب',documents:'الوثائق والمصادر',compare:'المقارنات',research:'قيد التحقيق',about:'عن الأرشيف',search:'البحث المتقدم',saved:'محفوظاتي'};
const link=(id,label,cls='')=>`<a class="${cls}" href="${id}.html">${label||routes[id]}</a>`;
const sourceLink=id=>link('source-'+id,S[id].title,'tag');
const art=id=>link('article-'+id,A[id].title,'tag');
const slug=(id,prefix)=>prefix+'-'+id;
const pg=(file,title,content,section=file,desc='',photo='07217')=>{
 const full=title?title+' | أرشيف مدينة حلب':'أرشيف مدينة حلب';
 const nav=(id)=>`<a href="${id}.html" ${section===id?'aria-current="page"':''}>${routes[id]}</a>`;
 const path=file==='index'?'':file+'.html';
 const info=desc||'موسوعة عربية موثّقة عن تاريخ حلب وأحيائها وأسواقها وأعلامها، بالصور والخرائط والوثائق.';
 const html=`<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(full)}</title>
<meta name="description" content="${esc(info)}"><meta name="theme-color" content="#123b38">
<link rel="canonical" href="${base+path}"><link rel="icon" href="assets/mark.svg">
<meta property="og:locale" content="ar_SY"><meta property="og:type" content="${file.startsWith('article-')?'article':'website'}"><meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(info)}"><meta property="og:image" content="${base}assets/${photo}.webp"><meta property="og:url" content="${base+path}">
<link rel="preload" href="assets/amiri.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="assets/site.css"><script defer src="assets/index.js"></script><script defer src="assets/site.js"></script></head>
<body data-page="${file}"><a class="skip" href="#content">انتقل إلى المحتوى</a>
<header><div class="wrap head">${brand}<nav aria-label="الأقسام الرئيسية" id="nav">${['index','archive','map','timeline','families','documents'].map(nav).join('')}<details><summary>المزيد ${icon('down')}</summary><div>${['records','memory','compare','research','about','search'].map(nav).join('')}</div></details></nav>
<div class="tools"><a href="search.html" aria-label="البحث المتقدم">${icon('search')}</a><a class="saved" href="saved.html" aria-label="محفوظاتي">${icon('mark')}<span>محفوظاتي</span></a><button class="hamb" aria-label="القائمة" aria-controls="nav" aria-expanded="false">${icon('menu')}</button></div></div></header>
<main id="content">${file==='index'?content:`<div class="wrap interior"><div class="crumb">${link('index')}<span> / </span>${section!==file?link(section):routes[section]}${section!==file?' <span>/</span> '+title:''}</div>${content}</div>`}</main>
<footer><div class="wrap"><div>${brand}<p>موسوعة مفتوحة للقراءة في تاريخ مدينة حلب السورية.</p></div><div>${['archive','map','timeline','families','memory','records','documents','compare','research','about','search','saved'].map(id=>link(id)).join('')}</div></div>
<div class="wrap colophon"><span>أرشيف مدينة حلب</span><a href="about.html#versions">سجلّ الإصدارات</a><a href="about.html#rights">المنهج وحقوق المواد</a><a href="#content">العودة إلى الأعلى ↑</a></div></footer>
<dialog id="viewer" aria-label="معاينة الصورة"><div class="bar"><button id="shut" aria-label="إغلاق">${icon('close')}</button><a id="credit" href="memory.html"></a><button id="enlarge">تكبير</button></div><div class="screen"></div></dialog>
<div id="notice" role="status"></div></body></html>`.replace(/[ \t]+$/gm,'');
 if(all.has(file))throw Error('duplicate '+file);
 all.add(file);write(file+'.html',html)
}
const photo=(id,small=false,lazy=true)=>`<img src="assets/${id}${small?'-sm':''}.webp" alt="${esc(M[id].title)}" width="${M[id].width}" height="${M[id].height}" ${lazy?'loading="lazy"':'fetchpriority="high"'}>`;
const fig=(id,small=false)=>`<figure><button class="open" data-view="${id}" aria-label="تكبير صورة ${M[id].title}">${photo(id,small)}${icon('expand')}</button><figcaption>${link('source-'+id,M[id].title)}<span>${M[id].date}</span></figcaption></figure>`;
const marks=file=>`<button data-save="${file}" aria-pressed="false">${icon('mark')}<span>حفظ</span></button><button data-share>${icon('copy')}نسخ الرابط</button>`;
const heading=(h,p='')=>`<div class="title"><h1>${h}</h1>${p?'<p>'+p+'</p>':''}</div>`;
const section=(h,more='',text='')=>`<div class="section"><h2>${h}</h2>${more?link(more,(text||routes[more])+icon('left'),'more'):''}</div>`;
const chips=arr=>`<div class="tags">${arr.join('')}</div>`;
const card=a=>`<a class="card" href="article-${a.id}.html">${a.photos.length?`<div>${photo(a.photos[0],true)}</div>`:''}<small>${esc(a.topic)}</small><h3>${esc(a.title)}</h3><p>${esc(a.lead)}</p></a>`;
const collection=list=>`<div class="grid">${list.map(id=>card(A[id])).join('')}</div>`;
const ids=(id)=>K(A).filter(key=>A[key].paras.some(p=>p.refs.includes(id))||A[key].photos.includes(id));
const spot=p=>`<a class="tag" href="map.html?place=${p}">${icon('pin')}${P[p].title}</a>`;
const field=(id,name,items)=>`<label>${name}<select name="${id}"><option value="">الكل</option>${Object.entries(items).map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label>`;
const options=items=>Object.fromEntries([...new Set(items)].map(t=>[t,t]));
const placeField=field('place','المكان',Object.fromEntries(V(P).map(p=>[p.id,p.title])));
const periodField=field('era','الفترة',options(eras)),topicField=field('topic','الموضوع',options(V(A).map(a=>a.topic)));
const batches=[...new Set(V(A).map(a=>a.batch))];
const latestBatch=batches.at(-1);
const batchField=field('batch','دفعة النشر',Object.fromEntries(batches.map(batch=>[batch,'الدفعة '+num(batch)])));
const form=`<form class="query" action="search.html" role="search"><label for="q" class="sr">كلمات البحث</label>${icon('search')}<input type="search" name="q" id="q" placeholder="ابحث عن حيّ، معلم، شخصية أو وثيقة…" maxlength="180"><button>بحث</button></form>`;
const slides=['07217','03556','engraving','window','map29'];
pg('index','',`<section class="hero">
<div class="slide" id="plate">${photo(slides[0],false,false)}</div>
<div class="wrap hero-body"><div class="intro">
<div class="ornament" aria-hidden="true"><b>✧</b></div>
<h1>أرشيف مدينة حلب</h1>
<p>تاريخ المدينة في صورها ووثائقها وحكايات أهلها،<br>من أسوار القلعة إلى أزقّة الأحياء.</p>
${form}
<div class="quick"><span>جرّب البحث عن</span>${['قلعة حلب','الجديدة','الكواكبي'].map(x=>`<a href="search.html?q=${encodeURIComponent(x)}">${x}</a>`).join('')}</div></div>
<div class="slide-nav"><div><button aria-label="الصورة السابقة" data-turn="-1">${icon('right')}</button><span dir="ltr" id="counter">١ / ٥</span><button aria-label="الصورة التالية" data-turn="1">${icon('left')}</button></div><a id="caption" aria-live="polite" href="source-07217.html">${M['07217'].title}، ${M['07217'].date}</a></div></div></section>
<div class="wrap home">
${section('مختارات من الموسوعة','archive','تصفّح الموسوعة')}
${collection(['markets','jdayde','mosque'])}
<div class="buttons"><a class="more" href="archive.html?batch=${latestBatch}">تصفّح مقالات الدفعة الأحدث ${icon('left')}</a></div>
<div class="panel family-feature"><h2><a href="families.html">دليل العائلات الحلبية</a></h2><p>ابحث عن اسم عائلة، وتتبّع أقدم ذكر لها في مصادر الدليل وصلاتها بأحياء حلب ومهنها.</p>${link('families','تصفّح الأسماء وأسانيدها '+icon('left'),'more')}</div>
<div class="mapstrip"><div><h2>حلب على الخريطة</h2><p>من باب أنطاكية إلى القلعة، اختر موضعًا واقرأ ما جرى فيه.</p>${link('map','استكشف الخريطة '+icon('left'),'btn')}</div><a href="map.html">${photo('map29',true)}</a></div>
${section('من ذاكرة المدينة','memory','شاهد المجموعة')}
<div class="grid">${['clock','03556','engraving'].map(id=>fig(id,true)).join('')}</div>
${section('مسارات أخرى')}<div class="paths">${[['timeline','history'],['records','people'],['documents','doc'],['compare','compare']].map(([id,i])=>link(id,icon(i)+routes[id]+icon('left'))).join('')}</div></div>`);
function catalog(title,content,extra=''){return heading(title,content)+extra}
const filter=(inputs)=>`<form class="filter">${inputs}<button type="reset">مسح المرشحات</button></form><p id="total" role="status"></p><div id="empty" hidden><h2>لم نعثر على نتائج</h2><p>جرّب كلمة أقصر أو أزل أحد المرشّحات.</p><button type="button" class="btn" data-clear>عرض الكل</button></div>`;
const refRow=s=>`<a class="row" href="source-${s.id}.html">${M[s.id]?photo(s.id,true):icon('doc')}<div><small>${s.kind}</small><h3>${s.title}</h3><p>${s.author} · ${s.where}</p></div>${icon('left')}</a>`;
const wrapItems=(items,key,fn)=>items.map(it=>`<div data-item="${key+it.id}">${fn(it)}</div>`).join('');
const paragraph=(p,refs,i)=>`<p id="p${i+1}">${esc(p.text)} <sup>${p.refs.map(s=>link('source-'+s,'['+num(refs.indexOf(s)+1)+']')).join(' ')}</sup></p>`;
const articleJump=(target,label)=>`<a class="tag" href="article-${target.id}.html#${label===1?'reading':'study'}">${label===1?'خلاصة للقارئ':'دراسة للباحث'}</a>`;
const witnessLinks=(refs,pic)=>{const pair=[...new Set([pic,...refs].filter(Boolean))].slice(0,2);return pair.length===2?`<a class="more" href="compare.html?a=${pair[0]}&amp;b=${pair[1]}">${icon('compare')} قارن شاهدين</a>`:''};
for(const a of V(A)){
 const key='article-'+a.id, refs=[...new Set(a.paras.flatMap(p=>p.refs))], rec=V(R).filter(r=>r.related.includes(a.id)),related=gaps.filter(g=>g[0]===a.id);
 const rest=V(A).filter(b=>a.id!==b.id).sort((b,c)=>weight(c)-weight(b)).slice(0,3);
 function weight(b){return 3*Number(b.topic===a.topic)+b.place.filter(p=>a.place.includes(p)).length+Number(b.paras.some(p=>p.refs.some(v=>refs.includes(v))))}
 idx.push({key,title:a.title,type:'مقالة',batch:a.batch,topic:[a.topic],era:a.era,place:a.place,pic:a.photos[0],desc:a.lead,terms:[...a.paras.map(p=>p.text),...rec.map(r=>r.title)].join(' ')});
 pg(key,a.title,`<div class="columns"><article><small>${esc(a.topic)}</small>${heading(a.title,a.lead===a.summary?'':esc(a.lead))}<div class="buttons">${marks(key)}</div>
 ${a.summary?chips([articleJump(a,1),articleJump(a,2)]):''}
 ${a.photos.length?fig(a.photos[0]):''}
 ${a.summary?`<section class="reading-summary" aria-labelledby="reading"><h2 id="reading">خلاصة للقارئ</h2><p>${esc(a.summary)}</p></section>`:''}
 <section class="prose" aria-labelledby="study"><h2 id="study">${a.summary?'دراسة للباحث':'متن المقالة'}</h2>${a.paras.map((p,i)=>`${p.heading?`<h3>${esc(p.heading)}</h3>`:''}${paragraph(p,refs,i)}`).join('')}</section>
 ${related.length?`<aside class="note"><h3>قيد التحقيق</h3>${related.map(g=>`<p><b>${g[1]}</b> ${g[2]}</p>`).join('')}</aside>`:''}
 <h2>شواهد المقالة</h2><ol class="cites">${refs.map(s=>`<li>${link('source-'+s,S[s].title)} <span>· ${S[s].where}</span></li>`).join('')}</ol></article>
 <aside class="side">${a.place.length?'<h2>على الخريطة</h2>'+chips(a.place.map(spot)):''}
 ${rec.length?'<h2>أعلام وأسر</h2>'+chips(rec.map(r=>link('record-'+r.id,r.title,'tag'))):''}
 ${events.some(e=>e.id===a.id)?`<h2>محطات زمنية</h2>${events.filter(e=>e.id===a.id).map(e=>`<p><b>${e.date}</b><br>${link('source-'+e.ref,e.title)}</p>`).join('')}`:''}
 <h2>مواد مرتبطة</h2>${a.photos.length>1?a.photos.slice(1).map(id=>fig(id,true)).join(''):chips(refs.map(sourceLink))}
 ${witnessLinks([...a.photos.slice(1),...refs],a.photos[0])}</aside></div>
 ${section('اقرأ أيضًا','archive')}${collection(rest.map(b=>b.id))}`,'archive',a.lead,a.photos[0])
}
pg('archive',routes.archive,catalog('موسوعة حلب','اقرأ في تاريخ الأحياء والعمارة والحرف والحياة العامة، وتتبّع مصادر كل مقالة.')+filter(topicField+periodField+placeField+batchField)+`<div class="grid">${wrapItems(V(A),'article-',card)}</div>`);
const unique=arr=>[...new Set(arr)];
function connects(list){return {topic:unique(list.map(k=>A[k].topic)),era:unique(list.flatMap(k=>A[k].era)),place:unique(list.flatMap(k=>A[k].place))}}
const familyLetter=r=>(r.name||r.title).replace(/^ال/,'').replace(/^[أإآ]/,'ا').charAt(0);
const familyRecords=V(R).filter(r=>r.kind==='أسرة').sort((a,b)=>familyLetter(a).localeCompare(familyLetter(b),'ar')||(a.name||a.title).localeCompare(b.name||b.title,'ar'));
const familyLetters=unique(familyRecords.map(familyLetter));
const familyUpdates={
 'avariz-houses-new':'بيوت جديدة من العوارض وسجلات محكمة حلب',
 'avariz-houses-updated':'شواهد العوارض والمحكمة في بطاقات قائمة',
 'munajjid-koussa-dossiers-updated':'ملفّا المنجّد وكوسا والأسر المتصلة',
 'munajjid-koussa-research-new':'بطاقات جديدة في مصاهرات كوسا',
 'munajjid-koussa-research-updated':'بحوث موسّعة عن المنجّد وكوسا والأسر المتصلة',
 'chancery-registers-new':'أسر جديدة من فهارس القنصليات وقيودها',
 'chancery-registers-updated':'شواهد جديدة من الفهارس ودفاتر الحالة المدنية والمحكمة',
 'oriental-directory-1907-new':'أسماء وبيوت جديدة من دليل ١٩٠٧م',
 'oriental-directory-1907-updated':'بطاقات وُسّعت بشواهد دليل ١٩٠٧م',
 'migration-kinship-new':'بيوت في فهارس الإقامة وقيود القرابة',
 'migration-kinship-updated':'بطاقات وُسّعت بملفات الإقامة والقرابة',
 'manuscript-ownership-new':'بيوت موثقة في تقييدات المخطوطات وحجج المحاكم',
 'manuscript-ownership-updated':'بطاقات وُسّعت بقيود النسخ والوقف والتملّك',
 'judicial-households-new':'بيوت موثقة في حجج الزواج والإرث والوكالة',
 'judicial-households-updated':'بطاقات وُسّعت بشواهد القرابة والمصاهرة',
 'hizam-sabbagh-new':'بيوت وأسماء جديدة في بحث حزام والصبّاغ',
 'hizam-sabbagh-updated':'بطاقات وُسّعت في بحث حزام والصبّاغ',
 'hizam-sabbagh-archives-new':'بطاقات جديدة من وثائق الصبّاغ وآل خزام',
 'hizam-sabbagh-archives-updated':'بطاقات وُسّعت بوثائق الصبّاغ وآل خزام',
 'aleppo-waqf-houses-new':'بطاقات جديدة من أوقاف حلب وسجلاتها',
 'aleppo-waqf-houses-updated':'بطاقات وُسّعت بأوقاف حلب وسجلاتها',
 'dossier-comparisons-new':'بطاقة جديدة من فهرس الفرنسيسكان',
 'dossier-comparisons-updated':'شواهد إضافية عن المنجّد وكوسا',
 'consular-kinship-new':'أسر جديدة من عقود حلب وقيودها القنصلية',
 'consular-kinship-updated':'مصاهرات وشواهد أقدم في بطاقات قائمة',
 'consular-civil-new':'أسر جديدة من سجل حلب القنصلي المصوّر',
 'consular-civil-updated':'شواهد قنصلية أقدم في بطاقات قائمة',
 'saliba-claims-new':'بيوت جديدة من كشوف الصليبة وأخوية القربان',
 'saliba-claims-updated':'شواهد الصليبة والأخوية والتجارة في بطاقات قائمة',
 'munajjid-koussa-followup-new':'بطاقات جديدة في تاريخ المنجّد وكوسا والأسر المتصلة',
 'munajjid-koussa-followup-updated':'حجج ومصاهرات ومهن المنجّد وكوسا والأسر المتصلة',
 'directory-topics-new':'أسماء جديدة من أبواب المهن في الدليل العربي',
 'directory-topics-updated':'المهن والعناوين في بطاقات قائمة',
 'jerusalem-rolls-new':'بيوت جديدة من حجج محكمة القدس',
 'jerusalem-rolls-updated':'شواهد أقدم من حجج القدس وأوقاف حلب',
 'munajjid-koussa-new':'بيوت أُضيفت مع توسعة المنجّد وكوسا',
 'munajjid-koussa-updated':'المنجّد وكوسا وعطشان والمشهدي',
 'adim-urban-histories-new':'بيوت جديدة من زبدة الحلب وبغية الطلب',
 'adim-urban-histories-updated':'بطاقات وُسّعت بأخبار الدور والقضاء والمصاهرة',
 'bughyat-al-talab-new':'بيوت جديدة من بغية الطلب',
 'bughyat-al-talab-updated':'بطاقات وُسّعت ببغية الطلب',
 'kunuz-al-dhahab-new':'بيوت جديدة من كنوز الذهب',
 'kunuz-al-dhahab-updated':'بطاقات وُسّعت بكنوز الذهب',
 'late-biographies-new':'بيوت جديدة من تراجم أواخر العهد العثماني',
 'late-biographies-updated':'بطاقات وُسّعت بتراجم أواخر العهد العثماني',
 'medieval-biographies-new':'بيوت جديدة من تراجم حلب المبكرة',
 'medieval-biographies-updated':'بطاقات وُسّعت بتراجم حلب المبكرة',
 'registers-followup-new':'بيوت جديدة من سجل حلب والتراجم المملوكية',
 'registers-followup-updated':'بطاقات وُسّعت بسجل حلب والتراجم المملوكية',
 'early-modern-histories-new':'بيوت جديدة من تراجم القرون العاشر إلى الثاني عشر الهجري',
 'early-modern-histories-updated':'بطاقات وُسّعت بتراجم القرون العاشر إلى الثاني عشر الهجري',
 'neighborhood-histories-new':'أسماء وبيوت جديدة من المحلات والتراجم',
 'neighborhood-histories-updated':'بطاقات وُسّعت بشواهد المحلات والتراجم',
 'education-elections-new':'أسماء وبيوت جديدة من التعليم وكشوف الانتخابات',
 'education-elections-updated':'بطاقات وُسّعت بأخبار التعليم والنيابة',
 'school-civic-new':'أسماء وبيوت جديدة من كشوف المدارس ووثائق المدينة',
 'school-civic-updated':'بطاقات وُسّعت بشواهد التعليم والبلدية والصناعة',
 'trade-directories-new':'أسماء جديدة من أدلة التجارة والسالنامة',
 'trade-directories-updated':'تواريخ وشواهد من أدلة التجارة وسالنامة ١٣٢٤هـ',
 'ottoman-households-new':'أسماء وبيوت أُضيفت من وثائق المدارس والسالنامة',
 'ottoman-households-updated':'بطاقات وُسّعت من الوثائق والسالنامة ١٣٢٠هـ',
 'early-salname-new':'أسماء أُضيفت من سجل قضاة حلب والسالنامات',
 'early-salname-updated':'بطاقات وُسّعت من سجل قضاة حلب والسالنامات',
 'late-ottoman-new':'أسماء أُضيفت من دليل التجارة ١٨٩١م وسالنامة ١٣١٥هـ',
 'late-ottoman-updated':'بطاقات وُسّعت من دليل التجارة ١٨٩١م وسالنامة ١٣١٥هـ',
 'directory-1945-new':'أسماء أُضيفت من دليل ١٩٤٥م ومذكرات لويس حكيم',
 'directory-1945-updated':'بطاقات وُسّعت من دليل ١٩٤٥م ومذكرات لويس حكيم',
 'marriage-followup-new':'أسماء أُضيفت في المراجعة الثانية لقيود المصاهرة',
 'marriage-followup-updated':'بطاقات وُسّعت في المراجعة الثانية لقيود المصاهرة',
 'maqsoud-new':'أسماء أُضيفت من نقوش الشيخ مقصود',
 'maqsoud-updated':'بطاقات وُسّعت من نقوش الشيخ مقصود',
 'press-directory-new':'أسماء أُضيفت من الصحف وأدلة المهن',
 'press-directory-updated':'بطاقات وُسّعت بشواهد الصحف وأدلة المهن',
 'consular-households-new':'أسماء أُضيفت من السجلات القنصلية ودفتر دار التجارة',
 'consular-households-updated':'بطاقات وُسّعت من السجلات القنصلية ودفتر دار التجارة',
 'inscriptions-new':'أسماء أُضيفت من نقوش حلب وشواهد القبور',
 'inscriptions-updated':'بطاقات وُسّعت من نقوش حلب وشواهد القبور',
 'households-new':'أسماء أُضيفت من سجلات المحكمة والعضوية والأوقاف','households-updated':'بطاقات وُسّعت بشواهد المحكمة والعضوية والأوقاف','biographies-new':'أسماء أُضيفت من تراجم المحبي والمرادي','biographies-updated':'بطاقات وُسّعت من تراجم المحبي والمرادي','early-new':'أسماء أُضيفت من الجنيزة والتراجم وعقود الزواج','early-updated':'بطاقات وُسّعت بشواهد الجنيزة والتراجم وعقود الزواج','marriage-new':'أسماء أُضيفت من سجلات الزيجات والملكية','marriage-updated':'بطاقات وُسّعت من سجلات الزيجات والملكية','workshops-new':'أسماء أُضيفت من سجلات المهن والمدارس والصحف','workshops-updated':'بطاقات وُسّعت من سجلات المهن والمدارس والصحف','court-new':'أسماء أُضيفت من سجلات المحكمة والتراجم والمخطوطات','court-updated':'بطاقات وُسّعت من سجلات المحكمة والتراجم والمخطوطات','commerce-new':'أسماء أُضيفت من سجلات التجارة والقنصليات','commerce-updated':'بطاقات وُسّعت من سجلات التجارة والقنصليات','yearbook-new':'أسر أُضيفت من سالنامات حلب','yearbook-updated':'بطاقات وُسّعت من سالنامات حلب','professions-new':'أسر أُضيفت من سجلات الطب والتجارة','professions-updated':'بطاقات وُسّعت من سجلات الطب والتجارة','documentary-new':'أسر أُضيفت من الألبومات والمراسلات','documentary-updated':'بطاقات وُسّعت من الألبومات والمراسلات','city-new':'أسر أُضيفت في مراجعة التراجم والأحياء','city-updated':'بطاقات وُسّعت في مراجعة التراجم والأحياء','waqf-new':'أسر أُضيفت في توسعة الوقفيات','waqf-updated':'أسر وُسّعت شواهدها في توسعة الوقفيات'};
const familyUpdateCount=id=>familyRecords.filter(r=>familyEditions(r).includes(id)).length;
const letterAnchor=l=>'family-'+l.codePointAt(0).toString(16);
const familySearch=`<form class="query" action="families.html" role="search"><label for="q" class="sr">اسم العائلة أو اللقب</label>${icon('search')}<input type="search" name="q" id="q" placeholder="اسم العائلة أو اللقب" maxlength="180"><button>بحث</button></form>`;
const dossierPath='family-dossiers-munajjid-koussa';
const dossierTitle='المنجّد وكوسا والأسر المتصلة';
const dossierLink=id=>`<a class="more" href="${dossierPath}.html#${id}">اقرأ الملف العائلي ${icon('left')}</a>`;
const dossierRows=rows=>`<ol class="family-witnesses">${rows.map(([label,detail,...refs])=>
 `<li><b>${esc(label)}</b><p>${esc(detail)}</p>${chips(refs.map(sourceLink))}</li>`).join('')}</ol>`;
const dossierSections=dossier=>[
 `<h3 id="${dossier.id}-relations">الأسماء والقرابات في الوثائق</h3>${dossierRows(dossier.relations)}`,
 `<h3 id="${dossier.id}-timeline">الخط الزمني</h3>${dossierRows(dossier.timeline)}`,
 `<h3 id="${dossier.id}-connections">الأسر المتصلة وأوجه الصلة</h3>${dossierRows(familyResearch[dossier.id].connections)}`,
 `<h3 id="${dossier.id}-research">تفاصيل للباحث</h3>${[...familyResearch[dossier.id].evidence,...dossier.evidence].map(evidence=>
  `<h4>${esc(evidence.heading)}</h4><p>${esc(evidence.text)}</p>${chips(evidence.refs.map(sourceLink))}`).join('')}`,
 `<h3>بطاقات العائلات المتصلة</h3>${chips([...dossier.families,...familyResearch[dossier.id].families].map(id=>link('record-'+id,R[id].title,'tag')))}`,
].join('');
pg(dossierPath,dossierTitle,`<div class="reading wide">${heading(dossierTitle,'أقدم الشواهد الحلبية وتاريخ الأجيال والمصاهرات والوكالات، مع إحالة لكل صلة إلى موضعها في المصدر.')}
 <div class="buttons">${marks(dossierPath)}</div>
 <div class="tags" role="navigation" aria-label="الانتقال إلى ملف الأسرة">${familyDossiers.map(dossier=>`<a class="tag" href="#${dossier.id}">${esc(dossier.title)}</a>`).join('')}</div>
 ${familyDossiers.map(dossier=>`<section aria-labelledby="${dossier.id}">
 <h2 id="${dossier.id}">${esc(dossier.title)}</h2>
 <section class="reading-summary"><h3>خلاصة للقارئ</h3><p>${esc(dossier.summary)}</p>
 ${link('record-'+dossier.record,'افتح بطاقة الأسرة وشواهدها','more')}</section>
 <div class="tags" role="navigation" aria-label="أقسام ${esc(dossier.title)}">
 ${[['relations','الأسماء والقرابات'],['timeline','الخط الزمني'],['connections','الأسر المتصلة'],['research','تفاصيل للباحث']].map(([id,label])=>
  `<a class="tag" href="#${dossier.id}-${id}">${label}</a>`).join('')}</div>
 ${dossierSections(dossier)}
 </section>`).join('')}</div>`,'families');
idx.push({key:dossierPath,title:dossierTitle,type:'ملف عائلي',topic:[],era:[],place:[],
 desc:'أسماء المنجّد وكوسا في الوقف والمحكمة والتجارة، وخطّا زمن وقرابة مع مصادرهما.',
 terms:familyDossiers.map(dossier=>[dossier.summary,
  ...[...dossier.relations,...familyResearch[dossier.id].connections].map(row=>row.slice(0,2).join(' ')),
  ...familyResearch[dossier.id].evidence.map(item=>item.heading)].join(' ')).join(' ')});
const hizamSabbaghPath='family-dossiers-hizam-sabbagh';
const hizamSabbaghTitle='ملفّا حزام والصبّاغ';
const hizamSabbaghDescription='شواهد حزام وآل خزام الصيّادي وبيوت الصبّاغ في حلب، مع تواريخها ومواضعها في السجلات والكتب.';
pg(hizamSabbaghPath,hizamSabbaghTitle,`<div class="reading wide">${heading(hizamSabbaghTitle,hizamSabbaghDescription)}
 <div class="buttons">${marks(hizamSabbaghPath)}</div>
 <div class="tags" role="navigation" aria-label="الانتقال إلى ملف الأسرة">${hizamSabbaghDossiers.map(d=>`<a class="tag" href="#${d.id}">${esc(d.title)}</a>`).join('')}</div>
 ${hizamSabbaghDossiers.map(d=>`<section aria-labelledby="${d.id}">
 <h2 id="${d.id}">${esc(d.title)}</h2>
 <section class="reading-summary"><h3>خلاصة للقارئ</h3><p>${esc(d.summary)}</p>
 ${link('record-'+d.record,'افتح بطاقة الأسرة وشواهدها','more')}</section>
 <div class="tags" role="navigation" aria-label="أقسام ${esc(d.title)}"><a class="tag" href="#${d.id}-relations">الأسماء والقرابات</a><a class="tag" href="#${d.id}-timeline">الخط الزمني</a>
 <a class="tag" href="#${d.id}-research">تفاصيل للباحث</a><a class="tag" href="#${d.id}-families">بطاقات البيوت والأسماء</a></div>
 <h3 id="${d.id}-relations">الأسماء والقرابات في المصادر</h3>${dossierRows(d.relations)}
 <h3 id="${d.id}-timeline">الخط الزمني</h3>${dossierRows(d.timeline)}
 <h3 id="${d.id}-research">تفاصيل للباحث</h3>
 ${d.evidence.map(item=>`<h4>${esc(item.heading)}</h4><p>${esc(item.text)}</p>${chips(item.refs.map(sourceLink))}`).join('')}
 <h3 id="${d.id}-families">بطاقات البيوت والأسماء</h3>
 ${chips(d.families.map(id=>link('record-'+id,R[id].title,'tag')))}</section>`).join('')}</div>`,'families');
idx.push({key:hizamSabbaghPath,title:hizamSabbaghTitle,type:'ملف عائلي',topic:[],era:[],place:[],
 desc:hizamSabbaghDescription,terms:hizamSabbaghDossiers.map(d=>[d.title,d.summary,...d.evidence.map(item=>item.heading)].join(' ')).join(' ')});
const familyCard=r=>{
 const witness=r.earliest||r.witnesses?.[0];
 const label=r.earliest?'أقدم ذكر في الدليل':'تاريخ الشاهد الأول';
 return link('record-'+r.id,`<h3>${esc(r.name||r.title)}</h3><p>${esc(r.desc)}</p>${witness?`<small>${label} · ${esc(witness.date)}</small>`:''}`,'panel');
};
for(const r of V(R)){
 const key='record-'+r.id;
 const context=connects(r.related);
 const witnessed=r.witnesses||[];
 const history=r.history||[];
 const dossier=familyDossiers.find(item=>item.record===r.id);
 const focusedDossier=hizamSabbaghDossiers.find(item=>item.families.includes(r.id));
 const focusedLink=focusedDossier?`<a class="more" href="${hizamSabbaghPath}.html#${focusedDossier.id}">اقرأ الدراسة العائلية ${icon('left')}</a>`:'';
 idx.push({key,title:r.title,type:r.kind,...context,era:r.era||[],place:r.place||context.place,occupation:r.occupation||[],edition:familyEditions(r),desc:r.desc,terms:[...(r.aliases||[]),...(r.occupation||[]),...witnessed.map(w=>w.date+' '+w.note),...history.map(h=>h.heading+' '+h.text)].join(' ')});
 const others=V(R).filter(o=>o!==r&&o.related.some(i=>r.related.includes(i)));
 pg(key,r.title,`<div class="reading"><small>${r.kind}</small>${heading(r.title)}<div class="buttons">${marks(key)}${dossier?dossierLink(dossier.id):''}${focusedLink}</div><p class="prose">${esc(r.desc)}</p>
 ${r.earliest?`<section class="reading-summary" id="earliest-witness"><h2>أقدم ذكر موثّق في الدليل</h2><p><strong>${esc(r.earliest.date)}</strong></p><p>${esc(r.earliest.note)}</p>${chips([sourceLink(r.earliest.ref)])}</section>`:''}
 ${r.aliases?.length?`<h2>صيغ الاسم في المراجع</h2><p>${r.aliases.map(esc).join('، ')}</p>`:''}
 ${r.place?.length?`<h2>الأماكن المرتبطة</h2>${chips(r.place.map(spot))}`:''}
 ${history.length?`<section id="family-history"><h2>تاريخ العائلة في حلب</h2>${history.map(h=>`<h3>${esc(h.heading)}</h3><p>${esc(h.text)}</p>${chips(h.refs.map(sourceLink))}`).join('')}</section>`:''}
 ${witnessed.length?`<h2>الشواهد</h2><ol class="family-witnesses">${witnessed.map(w=>`<li><b>${esc(w.date)}</b><p>${esc(w.note)}</p>${sourceLink(w.ref)}</li>`).join('')}</ol>`:''}
 ${r.limits?`<aside class="note"><h2>حدود التوثيق</h2><p>${esc(r.limits)}</p></aside>`:''}
 ${r.relatedFamilies?.length?'<h2>بطاقات عائلية مرتبطة</h2>'+chips(r.relatedFamilies.map(id=>link('record-'+id,R[id].title,'tag'))):''}
 <h2>مصادر البطاقة</h2>${chips(r.refs.map(sourceLink))}${others.length?'<h2>أسماء ترد في المواد نفسها</h2>'+chips(others.map(o=>link('record-'+o.id,o.title,'tag'))):''}</div>
 ${r.related.length?section('في الموسوعة','archive')+collection(r.related):''}`,r.kind==='أسرة'?'families':'records',r.desc,A[r.related[0]]?.photos[0])
}
pg('records',routes.records,heading(routes.records,'تدل كل بطاقة على صلة موثّقة بحدث أو نص أو مكان. اجتماع اسمين في مادة واحدة لا يثبت قرابة.')+link('families','افتح دليل العائلات الحلبية','more')+filter(field('type','نوع البطاقة',options(['شخصية','أسرة','شاهد عائلي']))+topicField)+`<div class="grid">${wrapItems(V(R),'record-',r=>link('record-'+r.id,`<small>${r.kind}</small><h3>${r.title}</h3><p>${r.desc}</p>`,'panel'))}</div>`);
pg('families',routes.families,heading('دليل العائلات الحلبية',`${num(familyRecords.length)} بطاقة عائلية. تعرض البطاقات الموسّعة أقدم ذكر موثّق في مواد الدليل، وتربطه بمصدره.`)+familySearch+
 `<div class="buttons">${link(dossierPath,'ملفّا المنجّد وكوسا '+icon('left'),'more')}${link(hizamSabbaghPath,'ملفّا حزام والصبّاغ '+icon('left'),'more')}</div>`+
 filter(periodField+placeField+field('occupation','المهنة أو الصلة',options(familyRecords.flatMap(r=>r.occupation||[])))+field('edition','تحديث الدليل',familyUpdates))+
 `<nav class="tags family-letters" aria-label="الفهرس الهجائي">${familyLetters.map(l=>`<a class="tag" href="#${letterAnchor(l)}">${esc(l)}</a>`).join('')}</nav>
 ${familyLetters.map(l=>`<section data-family-group><h2 id="${letterAnchor(l)}">${esc(l)}</h2><div class="family-list">${wrapItems(familyRecords.filter(r=>familyLetter(r)===l),'record-',familyCard)}</div></section>`).join('')}`);
function license(m){
 const url={'CC BY-SA 3.0':'by-sa/3.0/','CC BY-SA 4.0':'by-sa/4.0/','CC BY 2.0':'by/2.0/'}[m.rights];
 return url?`<a href="https://creativecommons.org/licenses/${url}">${m.rights}</a>`:m.rights
}
const shortRef=s=>[s.author,'«'+s.title+'»',s.where,s.url].join('، ');
for(const s of V(S)){
 const key='source-'+s.id,m=M[s.id],list=ids(s.id),relations=V(R).filter(r=>r.refs.includes(s.id));
 const archnet=s.url.includes('archnet.org'),loc=s.url.includes('loc.gov');
 const also=K(S).find(x=>x!==s.id&&S[x].kind===s.kind)||(m?'07217':'wh');
 const context=connects(list);
 if(m){const [from,to]=m.date.match(/[٠-٩]{4}/g)?.map(t=>Number(t.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))))||[];
 if(from)context.era=unique([from,to].filter(Boolean).map(y=>eras[y>=2001?4:y>1900?3:2]))}
 idx.push({key,title:s.title,type:s.kind,...context,pic:m?.id,desc:s.author+' · '+s.where,terms:s.summary+' '+s.url+' '+(m?.rights||'')});
 pg(key,s.title,`<div class="reading wide"><small>${s.kind}</small>${heading(s.title)}<div class="buttons">${marks(key)}</div>
 ${m?fig(s.id):''}<p class="prose">${s.summary}</p><dl><dt>الجهة أو المؤلف</dt><dd>${s.author}</dd><dt>موضع الشاهد</dt><dd>${s.where}</dd>${m?`<dt>حقوق الاستخدام</dt><dd>${license(m)} · نسخة ويب مضغوطة، وقد يظهر جزء من الإطار في المعاينة.</dd>`:''}</dl>
 <div class="buttons"><a class="btn" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">فتح المصدر ${icon('ext')}</a>${s.facsimile?` <a href="assets/${esc(s.facsimile.file)}">فتح صورة الصفحة المحفوظة</a>`:''}
 ${loc?`<a href="https://tile.loc.gov/storage-services/service/pnp/matpc/${s.id.slice(0,3)}00/${s.id}v.jpg">الملف الأصلي ${icon('ext')}</a>`:''}
 <a href="compare.html?a=${s.id}&amp;b=${also}">${icon('compare')} قارن مع مادة أخرى</a></div>${s.facsimile?`<p class="muted"><bdi>${esc(s.facsimile.credit)}</bdi> · <a href="${esc(s.facsimile.terms)}">شروط إعادة استخدام الصورة</a></p>`:''}
 ${archnet||loc?'<p class="muted">قد يطلب موقع الفهرس التحقّق من المتصفّح. يمكنك استخدام معرّف الشاهد أعلاه للبحث في فهرسه.</p>':''}
 <h2>الإحالة العلمية</h2><p class="reference" id="citation">${esc(shortRef(s))}</p><button data-cite>${icon('copy')} نسخ الإحالة</button>
 ${list.length?'<h2>في الموسوعة</h2>'+chips(list.map(art)):''}
 ${relations.length?'<h2>في الأعلام والأسر</h2>'+chips(relations.map(r=>link('record-'+r.id,r.title,'tag'))):''}
 ${s.id==='osm'?link('map','افتح الخريطة','more'):''}</div>`,'documents',s.summary,m?.id||'map12')
}
pg('documents',routes.documents,heading('مكتبة الوثائق والمصادر','تضمّ المكتبة صورًا وخرائط وكتبًا وشهادات وسجلّات معمارية. افتح البطاقة لمعرفة موضع الشاهد ونسخ إحالته.')+link('compare',icon('compare')+' مقارنة شاهدين','more')+filter(field('type','نوع المادة',options(V(S).map(s=>s.kind)))+topicField+placeField)+`<div class="rows">${wrapItems(V(S).reverse(),'source-',refRow)}</div>`);
pg('timeline',routes.timeline,heading(routes.timeline,'من شواهد التل القديمة إلى ذاكرة المدينة الحديثة. تفتح كل محطة مقالتها والمرجع الذي استندت إليه.')+filter(periodField+placeField+topicField)+`<div class="line">${events.map((e,i)=>`<article data-item="event-${i}"><time>${e.date}</time><div><h3>${link('article-'+e.id,e.title)}</h3><p>${link('source-'+e.ref,'الشاهد · '+S[e.ref].title)}</p></div></article>`).join('')}</div>`);
const mapBounds=JSON.parse(readFileSync(new URL('map-bounds.json',import.meta.url),'utf8'));
const {west,east,south,north}=mapBounds;
pg('map',routes.map,heading('خريطة حلب','اختر موضعًا من الرسم أو من قائمة الأماكن لتصل إلى المقالات والأحداث المرتبطة به.')+`<div class="map-layout"><div><div class="atlas" role="region" aria-label="خريطة شوارع حلب">
<div id="canvas"><img alt="رسم لشوارع حلب ومجرى نهر قويق" src="assets/streets.svg" draggable="false">
${V(P).map((p,i)=>`<button class="pin" aria-label="${p.title}" title="${p.title}" data-pin="${p.id}" style="left:${(p.lon-west)*100/(east-west)}%;top:${(north-p.lat)*100/(north-south)}%">${num(i+1)}</button>`).join('')}</div>
<div class="zoom"><button data-zoom="1" aria-label="تكبير">+</button><button data-zoom="-1" aria-label="تصغير">−</button><button data-zoom="0" aria-label="إظهار الكل">${icon('expand')}</button></div>
<div class="north">↑ ش</div><span class="osm">© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a></span></div>
<p class="muted">اسحب الخريطة للتحريك. تمثّل النقاط مواضع تقريبية على شبكة شوارع معاصرة. ${sourceLink('osm')}</p></div>
<div id="location" aria-live="polite"></div></div>
${section('دليل الأماكن','timeline')}<div class="places">${V(P).map((p,i)=>`<a href="map.html?place=${p.id}" data-loc="${p.id}"><b>${num(i+1)}</b>${p.title}</a>`).join('')}</div>
${section('خرائط تاريخية','compare','قارن بين خريطتين')}<div class="duo">${fig('map12',true)}${fig('map29',true)}</div>`.replace('compare.html','compare.html?a=map12&amp;b=map29'));
pg('memory',routes.memory,heading('ذاكرة حلب','صور وخرائط ورسوم محفوظة مع مصادرها، ومختارات من شهادات سبق نشرها.')+`<div class="buttons"><a href="#stories">شهادات منشورة</a>${link('compare','مقارنة الصور '+icon('compare'))}</div>`+filter(field('type','نوع المادة',options(['صورة','رسم','خريطة']))+periodField+placeField)+`<div class="grid gallery">${wrapItems(V(M),'source-',m=>fig(m.id,true))}</div><div id="stories">${section('شهادات منشورة')}<p>ملخّصات تحريرية لتجارب شخصية. تحافظ الإحالات على سياق الرواية لدى ناشرها.</p><div class="grid">${testimonies.map(([h,t,s,a,d])=>`<article class="panel"><small>${d}</small><h3>${h}</h3><p>${t}</p>${chips([art(a),sourceLink(s),spot(A[a].place[0])])}</article>`).join('')}</div></div>`);
pg('compare',routes.compare,heading('مقارنة شاهدين','اختر مثالًا جاهزًا أو اجمع مادتين من المكتبة. يمكنك تكبير الصور ونسخ رابط المقارنة.')+`<div class="tags presets">${pairs.map(([label,a,b])=>`<a class="tag" href="compare.html?a=${a}&amp;b=${b}">${label}</a>`).join('')}</div><p id="reading" role="status"></p>
<div class="duo comparison">${['a','b'].map((name,i)=>`<div><label>الشاهد ${i?'الثاني':'الأول'}<select name="${name}">${V(S).map(s=>`<option value="${s.id}">${s.title}</option>`).join('')}</select></label><div id="${name}"></div></div>`).join('')}</div>
<div class="buttons"><button data-share>${icon('copy')}نسخ رابط المقارنة</button></div>`);
pg('research',routes.research,heading('قيد التحقيق','أسئلة مفتوحة توضّح ما نعرفه وما نحتاج إلى مراجعته قبل تثبيت تاريخ أو نسبة.')+`<div class="grid">${gaps.map(([id,h,p])=>`<article class="panel"><h3>${h}</h3><p>${p}</p>${chips([art(id)])}</article>`).join('')}</div>`);
pg('search',routes.search,heading('البحث في أرشيف حلب')+form+filter(field('type','نوع المادة',options(idx.map(x=>x.type)))+placeField+periodField+topicField)+'<div id="results" class="rows"></div>');
pg('saved',routes.saved,heading('محفوظاتي','تُحفظ هذه القائمة في متصفّحك على هذا الجهاز. يمكنك حذف أي مادة من بطاقتها.')+'<div id="results" class="rows"></div>');
pg('about',routes.about,heading('عن أرشيف مدينة حلب')+`<div class="reading"><p class="prose">موسوعة عربية مستقلة تجمع شواهد من تاريخ مدينة حلب السورية. تضمّ هذه النسخة ${num(K(A).length)} مقالة و${num(K(S).length)} بطاقة مصدر و${num(K(R).length)} بطاقة للأعلام والأسر. وهي مجموعة منتقاة قابلة للتوسّع.</p>
<h2>كيف تقرأ المقالات؟</h2><p>تبدأ المقالات الموسّعة بخلاصة للقارئ تليها دراسة للباحث. أُعدّت المواد بمساعدة الذكاء الاصطناعي اعتمادًا على المراجع المبيّنة. يفتح الرقم بعد الفقرة بطاقة الشاهد لتستطيع مراجعة الأصل. تُنسب الرواية الشخصية إلى صاحبها، وتُعرض الاختلافات في ${link('research')}.</p>
<h2>كيف تُوثّق العائلات؟</h2><p>يُدرج ${link('families')} كل اسم ثبتت صلته بحلب في شاهد يصرّح به. التاريخ المعروض أقدم ما عُثر عليه في المراجع المبيّنة في البطاقة. يُسجّل النسب أو اتصال الفروع عند وجود شاهد صريح على تلك الصلة. يُرتّب الفهرس هجائيًا ويعامل «الـ» في بداية الاسم بوصفها أداة تعريف لأغراض الفهرسة.</p>
<p>قد تتناول المقالة مكانًا آخر في سياق المقارنة. ترتبط المرشّحات بموضوع المقالة ومواضعها، ويشير تاريخ المادة البصرية إلى ما ورد بفهرسها. تُعرض النقاط على خريطة معاصرة تقريبية. تختلف زاوية الصور وأزمنتها، وبعض صور المقالات تمثّل سياق المدينة، ويظهر وصف الصورة تحتها.</p>
<h2 id="rights">حقوق المواد</h2><p>لكل صورة بطاقة تذكر صانعها ومصدرها وشروط استخدامها. تحتفظ المواد بتراخيصها الأصلية. استُخدمت نسخ ويب مصغّرة أو مضغوطة، ويُقتطع إطار المعاينة بصريًا ليلائم الشاشة. يمكن فتح النسخة الكاملة من البطاقة. مواد ماتسون مدرجة وفق بيان مكتبة الكونغرس عن القيود المعروفة. تحقّق من بطاقة المصدر قبل إعادة الاستخدام.</p>
<p>الشوارع © <a href="https://www.openstreetmap.org/copyright">مساهمو OpenStreetMap</a> بترخيص <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL</a> من <a href="https://download.geofabrik.de/asia/syria.html">Geofabrik</a>. الخطوط محلية بترخيص SIL OFL لكلّ من <a href="assets/Amiri-OFL.txt">Amiri</a> و<a href="assets/Noto-OFL.txt">Noto Sans Arabic</a>.</p>
<h2>الخصوصية والتشغيل</h2><p>البحث والخرائط يعملان في المتصفّح. لا يجمع الأرشيف طلبات أو مساهمات، ولا يضيف أدوات تتبّع. تنطبق <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">سياسة خصوصية GitHub</a> على الاستضافة. تخضع الروابط الخارجية لسياسة كلّ موقع.</p>
<h2 id="closing">حصيلة التوسعة الموسوعية</h2>
<p>اكتملت الدفعات العشر، وتضمّ ${link('archive')} ${num(K(A).length)} مقالة بمستويين للقراءة والبحث. يقود ${link('families')} إلى ${num(familyRecords.length)} بطاقة عائلية مرتبطة بشواهدها، وتشمل الموسوعة ${num(V(A).filter(a=>a.topic==='الأعلام والأسر').length)} دراسة عن الأعلام والأسر. وتربط ${link('map')} ${num(K(P).length)} موضعًا بالمقالات، ويضم ${link('timeline')} ${num(events.length)} محطة.</p>
<h3>المراجع التي غطّتها التوسعة</h3>
<p>تضم ${link('documents')} ${num(K(S).length)} بطاقة مصدر. شمل البحث كتب تاريخ حلب وتراجمها، ونقول الوقفيات وسجلات المحاكم، وفهارس الدوريات والمخطوطات، والخرائط والصور العائلية المنشورة، وتقارير الخدمات وصون التراث. يغطي دليل العائلات الصلات التي ثبتت بحلب في هذه الشواهد، من أسماء وردت في قيود الوقف إلى أسر حفظت ألبوماتها تاريخ الدراسة والعمل والهجرة.</p>
<h3>حدود التغطية</h3>
<p>تختلف كثافة الشواهد بحسب الحي والفترة ونوع السجل. تتيح المراجع المنشورة تفاصيل أوفر لبعض معالم المدينة القديمة والحقب العثمانية والحديثة، فيما تظل قيود كثير من الأسر والأحياء قليلة أو محدودة الإتاحة. ينقل الدليل درجة التحقق من كل صلة، ويعرض قسم ${link('research')} مسائل مفتوحة، منها نسب منشآت وتواريخها وحدود بعض المقارنات. وتستند الإضافات اللاحقة إلى وثائق تسمّي الأشخاص والأمكنة والصلات صراحة.</p>
<h2 id="versions">سجلّ الإصدارات</h2>
<h3 id="family-chancery-registers-review">عائلات حلب في فهارس التركات وقيود الزواج والولادة</h3><p>أضيفت <a href="families.html?edition=chancery-registers-new">${num(familyUpdateCount('chancery-registers-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=chancery-registers-updated">${num(familyUpdateCount('chancery-registers-updated'))} بطاقة</a>. تعيّن <a href="source-family-chancery-registers-guide.html">فهارس القنصليات</a> ملفات تركة وأحوال مدنية ومطالبات مالية، منها ملف <a href="record-homsy-brothers-chancery-registers-family.html">نعّوم وشكر الله الحمصي</a> بحلب. ويثبت <a href="record-garcin-chancery-registers-family.html">عقد ديستريه وغارسان</a> صلات الأسرة بين حلب وبغداد. وأضيفت أسماء محمد وألفة من أولاد إسحاق إلى <a href="family-dossiers-munajjid-koussa.html#munajjid-research">ملف المنجّد</a>، وشاهد تجاري لاسم كبّه إلى <a href="family-dossiers-munajjid-koussa.html#koussa-research">ملف كوسا</a>. بلغ الدليل ٣٢٧٢ بطاقة.</p>
<h3 id="family-oriental-directory-1907-review">القنصليات والمهن والبيوت التجارية في دليل ١٩٠٧م</h3><p>أضيفت <a href="families.html?edition=oriental-directory-1907-new">${num(familyUpdateCount('oriental-directory-1907-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=oriental-directory-1907-updated">${num(familyUpdateCount('oriental-directory-1907-updated'))} بطاقة</a> بشواهد من <a href="source-family-oriental-directory-1907-guide.html">الدليل الشرقي المصوّر</a>. وتربط الإحالات بالصفحة المطبوعة وبابها في صورة المصدر. توسّع <a href="family-dossiers-munajjid-koussa.html#koussa-research">ملف كوسا</a> ببطاقات أرمان وأدولف ويوسف، وامتدت المقابلة إلى بيوت الحمصي ونوني وسولا وبوش وإلى التجار في أبواب الدليل. بلغ الدليل ٣٣٢٦ بطاقة.</p>
<h3 id="family-migration-kinship-review">ملفات الإقامة في فرنسا وبيوت المنجّد في حجج القدس</h3><p>أضيفت <a href="families.html?edition=migration-kinship-new">${num(familyUpdateCount('migration-kinship-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=migration-kinship-updated">${num(familyUpdateCount('migration-kinship-updated'))} بطاقة</a>. يعيّن <a href="source-family-munajjid-koussa-dossiers-coussa-paris.html">الفهرس الفرنسي الرسمي</a> مولد إيلي وفيليب كوسا بحلب ويعطي رقم ملفهما المشترك للإقامة. وتوثّق الفهارس أسماءً من آل ألطراس وماريني والحمصي وبيتشوتو وكازانجيان. وتضيف <a href="family-dossiers-munajjid-koussa.html#munajjid-research">دراسة المنجّد</a> بطاقات لبيت إسحاق وأولاده، ولورثة خليل بن إبراهيم، ولمصاهرة القطيط في القدس. بلغ الدليل ٣٣٤٤ بطاقة.</p>
<h3 id="family-manuscript-ownership-review">تقييدات المخطوطات وأسماء البيوت والأجداد</h3><p>أضيفت <a href="families.html?edition=manuscript-ownership-new">${num(familyUpdateCount('manuscript-ownership-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=manuscript-ownership-updated">${num(familyUpdateCount('manuscript-ownership-updated'))} بطاقة</a> بالرجوع إلى <a href="source-family-manuscript-ownership-guide.html">بيانات فهرس مكتبة هيل</a> وحجج محكمة القدس. تحمل البطاقات تواريخ القيود ومواضعها في الأوراق، ومنها <a href="record-ibrahim-shah-manuscript-ownership-family.html">نسخة كتبها إسحاق بن إبراهيم شاه في حلب سنة ١٥٥٢م</a>، وتملّك الخوري حنا سطنبولية سنة ١٧٧٥م، وتملّك لويز بن فتح الله هندية سنة ١٨٦٩م. وتفصّل <a href="family-dossiers-munajjid-koussa.html#munajjid-research">دراسة المنجّد</a> حجة صفية الهندي وابنتها فاطمة، وتجمع <a href="family-dossiers-munajjid-koussa.html#koussa-research">دراسة كوسا</a> الشواهد الجديدة للتوتنجي والحمصي وأسود. بلغ الدليل ٣٣٧٦ بطاقة.</p>
<h3 id="family-judicial-households-review">الزواج وحصر الإرث والوكالة في حجج العائلات</h3><p>أضيفت <a href="families.html?edition=judicial-households-new">${num(familyUpdateCount('judicial-households-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=judicial-households-updated">${num(familyUpdateCount('judicial-households-updated'))} بطاقة</a>. تضم التوسعة <a href="source-family-judicial-households-ahmad-safiya.html">عقد زواج أحمد المنجّد وصفية الهندي سنة ١٦١٨م</a>، وحجتَي زينب الحلبية ومحمد الهندي سنة ١٥٤٤م، وقيود مصاهرة قنبور وزريق وبيوت أخرى. ويفصّل <a href="family-dossiers-munajjid-koussa.html#koussa-research">ملف كوسا</a> الإحالة إلى فتح الله أسود ومريم الحمصي، ويقارن شواهد كوسا الحلبيين ببيت زوميرو في عكا ولافور. بلغ الدليل ٣٤١٠ بطاقات.</p>
<h3 id="family-aleppo-waqf-houses-review">عوائل حلب في أوقاف القسطل والعثمانية والدليل التجاري</h3><p>يسمّي <a href="source-family-aleppo-waqf-houses-cistern.html">شاهد قسطل بني ربيعة</a> إسماعيل بن صالح الصبّاغ، وتعيّن <a href="source-family-aleppo-waqf-houses-radwiyya-offices.html">ترجمة مؤسس العثمانية</a> أوائل العاملين في الجامع. يضيف البحث أوقاف نساء من بيوت الصبّاغ، ويوضح ترتيب التولية في <a href="source-family-aleppo-waqf-houses-yakan-first-waqf.html">وثيقة آل اليكن</a>، ويعرض <a href="source-family-aleppo-waqf-houses-qambar-jundi.html">خبر مصاهرة حليمة قنبر وأبي الهدى</a>. أضيفت <a href="families.html?edition=aleppo-waqf-houses-new">${num(familyUpdateCount('aleppo-waqf-houses-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=aleppo-waqf-houses-updated">${num(familyUpdateCount('aleppo-waqf-houses-updated'))} بطاقة</a>. بلغ الدليل ${num(familyRecords.length)} بطاقة.</p>
<h3 id="family-hizam-sabbagh-archives-review">وثائق آل خزام والصبّاغ في المكتبات والسجلات</h3><p>تضيف التوسعة <a href="source-family-hizam-sabbagh-archives-zakhira-fatima.html">أسماء فاطمة العابدية وسودا وخلف</a> من طبعة ذخيرة المعاد، وتتابع حسن خالد وتاج الدين في السالنامة والسجلات الحكومية. وتشرح <a href="source-family-hizam-sabbagh-archives-orsi-1790.html">تواريخ ترجمة أنطون الصبّاغ</a> في حلب، وتعرض <a href="source-family-hizam-sabbagh-archives-menbij-petition.html">عريضة فريدة خانم صبّاغ زاده</a> مع نجيب الجزّار وأسعد ناجي. أضيفت <a href="families.html?edition=hizam-sabbagh-archives-new">${num(familyUpdateCount('hizam-sabbagh-archives-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=hizam-sabbagh-archives-updated">${num(familyUpdateCount('hizam-sabbagh-archives-updated'))} بطاقة</a>. بلغ الدليل عند نشر هذه الدفعة ٣٬٤٤٣ بطاقة.</p>
<h3 id="family-hizam-sabbagh-review">حزام وآل خزام الصيّادي وبيوت الصبّاغ</h3><p>يضمّ <a href="family-dossiers-hizam-sabbagh.html">ملفّا حزام والصبّاغ</a> شواهد من الجنيزة والمحاكم والمخطوطات المطبوعة والمفهرسة. يعرض البحث خبر مرور حسين برهان الدين آل خزام بحلب في ١١١٤هـ وشواهد كتابة حزام بالحاء في القرن الحادي والعشرين. ويتتبع مواضع الصبّاغ من حسن البرداري سنة ١١٩١م إلى المصاهرات والمخطوطات وبيت فتح الله وتوفيق الصبّاغ. أضيفت <a href="families.html?edition=hizam-sabbagh-new">${num(familyUpdateCount('hizam-sabbagh-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=hizam-sabbagh-updated">${num(familyUpdateCount('hizam-sabbagh-updated'))} بطاقات</a>. بلغ الدليل عند نشر هذه الدفعة ٣٬٤٢٦ بطاقة.</p>
<h3 id="family-dossier-comparisons">شواهد إضافية لملفَي المنجّد وكوسا</h3><p>في <a href="family-dossiers-munajjid-koussa.html#munajjid-research">ملف المنجّد</a> توثق ثلاث حجج من القدس مصاهرة حسين المنجّد وصفية القطيط سنة ١٥٨٠م وما تلاها من شواهد لبيت القطيط. تبقى صلة هذا البيت بوقف المنجّد في حلب قيد البحث. وفي <a href="family-dossiers-munajjid-koussa.html#koussa-research">ملف كوسا</a> أُضيفت <a href="record-coussa-cyrille-franciscan-family.html">بطاقة الأب سيريل كوسا</a> من فهرس الفرنسيسكان، وفُصّلت أسماء فرع فيليب وسوزان أسود بوصفها إحالات من شجرة منشورة تنتظر مقابلة القيود.</p>
<h3 id="family-consular-kinship-review">مصاهرات وعقود تجارية في سجل قنصلية حلب</h3><p>أُضيفت <a href="families.html?edition=consular-kinship-new">${num(familyUpdateCount('consular-kinship-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=consular-kinship-updated">${num(familyUpdateCount('consular-kinship-updated'))} بطاقة</a>. توثق قيود المواليد والزواج بيت <a href="record-germain-consular-family.html">جيرمان ودياب</a> ومصاهرتَي بوبولاني وسيميان، وتذكر <a href="record-catafago-consular-kinship-family.html">ماري كاتافاغو</a> أمّ مارغريت. ويثبت عقد ١٨٦٣م مساهمة <a href="record-picciotto-aleppo-merchant-family.html">إستر بيتشوتو</a> في رأس مال شركة بحلب. يعيّن <a href="source-family-consular-kinship-roll-title.html">غلاف الميكروفيلم</a> وفهرس الأرشيف سجل حلب 172QO/3. بلغ الدليل ٣٢٢٨ بطاقة.</p>
<h3 id="family-consular-civil-review">أسر في سجل حلب القنصلي المصوّر</h3><p>أُضيفت <a href="families.html?edition=consular-civil-new">${num(familyUpdateCount('consular-civil-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=consular-civil-updated">${num(familyUpdateCount('consular-civil-updated'))} بطاقة</a> بصور الولادات والزيجات والوفيات من <a href="source-family-consular-civil-guide.html">سجل 172QO/2</a>. تذكر الوثائق بيوت <a href="record-sillavoine-consular-civil-family.html">سيلفوان وفان ماسيك</a> و<a href="record-senez-consular-civil-family.html">سينيه في خان العلابية</a> و<a href="record-conti-consular-civil-family.html">كونتي في جب أسد الله</a>. كما تحفظ تاريخ مولد <a href="record-sciabatini-consular-civil-family.html">مارغريت شاباتيني</a> في حلب سنة ١٧٦٨م. وتشرح <a href="article-aleppo-consular-civil-registry.html#study">المقالة</a> سبب تأخر إثبات بعض الوقائع. بلغ الدليل ٣٢١٠ بطاقة.</p>
<h3 id="family-munajjid-koussa-research">المنجّد وكوسا في حجج القرابة والمصاهرة والمعاملات</h3><p>أُضيفت <a href="record-caporal-franko-marriage-family.html">بطاقة كابورال</a> ووُسّعت <a href="families.html?edition=munajjid-koussa-research-updated">${num(familyUpdateCount('munajjid-koussa-research-updated'))} بطاقات</a>. تضم <a href="family-dossiers-munajjid-koussa.html#munajjid-research">دراسة المنجّد</a> حجج وصاية ودين ومصاهرات مقارنة، وتوضح <a href="family-dossiers-munajjid-koussa.html#koussa-research">دراسة كوسا</a> أجيال فرنكو ومصاهرة كابورال وصلات التوتنجي ببيرا. ويبيّن كل قيد مبلغه من الإثبات. بلغ الدليل في تلك الدفعة ٣١٨٤ بطاقة.</p>
<h3 id="family-avariz-houses-review">بيوت حلب في دفتر العوارض وسجلات المحكمة</h3><p>أُضيفت <a href="families.html?edition=avariz-houses-new">${num(familyUpdateCount('avariz-houses-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=avariz-houses-updated">${num(familyUpdateCount('avariz-houses-updated'))} بطاقات</a>. يحفظ <a href="source-family-avariz-houses-guide.html">تحرير ١٦١٦م</a> أسماءً من الجلّوم والبياضة والدباغة العتيقة وسويقة علي، ومن بينها <a href="record-atrash-avariz-1616-family.html">أولاد الأطرش</a> و<a href="record-shahriban-avariz-1616-family.html">شهربان خاتون</a>. وتسمّي حجج الملك والوكالة الأسر والقرابات، ومنها <a href="record-poghos-murad-avariz-court-family.html">بوغوس ولد مراد وأخوه وانس وبيتهما قرب باب النصر</a>. يرافق كل قيد رقم الصحيفة أو الحجة في المصدر. بلغ الدليل في تلك الدفعة ٣١٨٣ بطاقة.</p>
<h3 id="family-munajjid-koussa-dossiers">ملفّا المنجّد وكوسا</h3><p>تجمع <a href="family-dossiers-munajjid-koussa.html">صفحة الملفّين</a> أقدم شواهد الصلة بحلب والقرابات والمصاهرات وعلاقات العمل في خطّين زمنيين. ووُسّعت <a href="families.html?edition=munajjid-koussa-dossiers-updated">${num(familyUpdateCount('munajjid-koussa-dossiers-updated'))} بطاقات</a> بقيود من القدس ومصادر عن أكاكيوس كوسا والعمل الثقافي والحرفي في حلب. تُعرض الإحالات غير المقابلة وأسماء حاملي اللقب في مصادر مغايرة في مواضعها.</p>
<h3 id="family-saliba-claims-review">بيوت الصليبة في كشوف ١٨٥٠م وأوراق التجارة</h3><p>أضيفت <a href="families.html?edition=saliba-claims-new">${num(familyUpdateCount('saliba-claims-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=saliba-claims-updated">${num(familyUpdateCount('saliba-claims-updated'))} بطاقة</a>. تعيّن <a href="source-family-saliba-claims-guide.html">كشوف الخسائر</a> البيوت التي قدّمت مطالبات بعد حوادث ١٨٥٠م، من <a href="record-abdannur-saliba-claims-family.html">عبد النور</a> و<a href="record-qassis-saliba-claims-family.html">قسّيس</a> إلى الصائغ والدلّال وعبجي. وتضيف أوراق التجارة شواهد <a href="record-coussa-consular-yearbook-aleppo-family.html">كوسا</a> من أواخر القرن الثامن عشر و<a href="record-franko-coussa-ottoman-family.html">مصاهرة بيت فرنكو بالتوتنجي</a>. بلغ الدليل ٣٬١٣٩ بطاقة.</p>
<h3 id="family-munajjid-koussa-followup-review">تاريخ المنجّد وكوسا والأسر المتصلة بهما</h3><p>أضيفت <a href="families.html?edition=munajjid-koussa-followup-new">${num(familyUpdateCount('munajjid-koussa-followup-new'))} بطاقات</a> ووُسّعت <a href="families.html?edition=munajjid-koussa-followup-updated">${num(familyUpdateCount('munajjid-koussa-followup-updated'))} بطاقات</a>. وثّقت حجج القدس <a href="record-marqi-munajjid-marriage-family.html">مصاهرة المرقي</a> ووصاية خليل المنجّد وعمله في المعصرانية. وأضيف قيد <a href="source-family-munajjid-koussa-followup-auguste.html">أوغست كوسا في جوائز ١٨٦٢م</a>، وتاريخ <a href="record-coussa-rizcallah-acacius-aleppo-family.html">بيت رزق الله وسوزان</a>، وشواهد <a href="record-coussa-armenian-clergy-aleppo-family.html">السجل الأرمني الكاثوليكي</a>، و<a href="record-kouseh-turkman-bareh-tradition-family.html">رواية تركمان بارح</a>. بلغ الدليل ٣٬١١٠ بطاقات.</p>
<h3 id="family-directory-topical-review">أسماء المهن والحرف في الدليل العربي</h3><p>أُضيفت <a href="families.html?edition=directory-topics-new">${num(familyUpdateCount('directory-topics-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=directory-topics-updated">${num(familyUpdateCount('directory-topics-updated'))} بطاقة</a> بمقابلة نسختي الجامعة الأميركية في بيروت وبرينستون من <a href="source-family-directory-topical-guide.html">الدليل العربي</a>. تتصل القراءة بأطباء حلب ومحاميها وصيادلتها وأصحاب معاملها، وتثبت عناوين قيد التجّار وأسماء الشركاء حين يردون صراحة. وتضيف شواهد مستقلة عن <a href="record-ajjan-al-hadid-directory-1945-family.html">فهرس مكتبة عجان الحديد</a> و<a href="record-ayla-directory-1945-family.html">مستوصف مار آسيا</a>. بلغ الدليل ٣٬١٠٦ بطاقات.</p>
<h3 id="family-jerusalem-rolls-review">بيوت حلب في حجج محكمة القدس</h3><p>أُضيفت <a href="families.html?edition=jerusalem-rolls-new">${num(familyUpdateCount('jerusalem-rolls-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=jerusalem-rolls-updated">${num(familyUpdateCount('jerusalem-rolls-updated'))} بطاقات</a> من حجج الزواج والملك والوكالة وحسابات الأوقاف. من أقدم الشواهد <a href="record-ibn-ahmad-bayazid-jerusalem-family.html">عقد زواج بايزيد الحلبي سنة ١٥٤٤م</a> و<a href="record-naqqash-umar-bahsita-1553-family.html">الرهن وأهل بحسيتا سنة ١٥٥٣م</a>. وتُظهر سجلات <a href="record-qabaqibi-aleppo-waqf-jerusalem-family.html">القباقبي</a> و<a href="record-darghadir-khatun-aleppo-waqf-family.html">الغادرية</a> انتقال إيرادات حلب وريفها إلى مؤسسات القدس والخليل. راجع <a href="source-family-jerusalem-rolls-guide.html">دليل الحجج</a> لأرقام السجلات وصفحاتها. بلغ الدليل ٣٬٠٦٣ بطاقة.</p>
<h3 id="family-munajjid-koussa-review">المنجّد وكوسا وعطشان</h3><p>توسّعت <a href="families.html?edition=munajjid-koussa-updated">${num(familyUpdateCount('munajjid-koussa-updated'))} بطاقات</a> وأُضيفت <a href="families.html?edition=munajjid-koussa-new">${num(familyUpdateCount('munajjid-koussa-new'))} بطاقات</a>. تتبع <a href="record-munajjid-waqf-followup-family.html">بطاقة المنجّد</a> أسماء الإخوة وذريتهم في القدس وصلتهم بوقف أبي بلاط الأشرفي بحلب وريفها سنة ١٦٥٤م. وتعرض <a href="record-coussa-consular-yearbook-aleppo-family.html">بطاقة كوسا</a> المهن من دليل ١٨٨٧م إلى الموبيليا والتنجيد في جادة الخندق مع <a href="record-atshan-directory-1945-family.html">عطشان</a> في دليل ١٩٤٥م. بلغ الدليل ٣٬٠٣٠ بطاقة.</p>
<h3 id="family-adim-urban-histories-review">الدور والقضاء والمصاهرة في كتابَي ابن العديم</h3><p>تضم المراجعة <a href="families.html?edition=adim-urban-histories-new">${num(familyUpdateCount('adim-urban-histories-new'))} بطاقة جديدة</a> و<a href="families.html?edition=adim-urban-histories-updated">${num(familyUpdateCount('adim-urban-histories-updated'))} بطاقة موسّعة</a> من مقابلة <a href="source-family-adim-urban-guide-z1.html">زبدة الحلب</a> و<a href="source-family-bughya-index-tribes.html">بغية الطلب</a>. تتبع الأخبار <a href="record-musawir-rumi-zajjajin-house-family.html">دار مساور الرومي في الزجّاجين</a> وتسميتها اللاحقة بدار ابن مستفاد، وتوثق <a href="record-ibn-shuqara-tayyara-maternal-family.html">بيت ابن شقارة في التيّارة</a> و<a href="record-ibn-abi-usama-khatibs-aleppo-family.html">قضاء بني أبي أسامة</a>. بلغ الدليل ٣٬٠٢٧ بطاقة.</p>
<h3 id="family-bughyat-al-talab-review">بيوت حلب في تراجم ابن العديم ووثائقه</h3><p>أُضيفت <a href="families.html?edition=bughyat-al-talab-new">${num(familyUpdateCount('bughyat-al-talab-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=bughyat-al-talab-updated">${num(familyUpdateCount('bughyat-al-talab-updated'))} بطاقة قائمة</a> من «بغية الطلب في تاريخ حلب»، تحقيق سهيل زكار. تقابل البطاقات الأسماء الواردة في <a href="source-family-bughya-index-tribes.html">فهرس الجماعات والبيوت</a> أو في التراجم بمتن الخبر. وتربط صك <a href="record-abi-jarada.html">وقف زهير ابن أبي جرادة</a> في أورم الكبرى بأقدم ذكر مؤرّخ في بطاقته، وتعرض محضر أملاك <a href="record-ibn-jali-waqf-three-generations-family.html">بني الجلّي</a> ووقفهم، وتثبت <a href="record-ibn-luaiba-banqousa-saddler-family.html">صناعة السروج</a> في بيت ابن اللعيبة في بانقوسا.</p>
<h3 id="family-kunuz-al-dhahab-review">بيوت حلب في الدور والأوقاف وتراجم المماليك</h3><p>أُضيفت <a href="families.html?edition=kunuz-al-dhahab-new">${num(familyUpdateCount('kunuz-al-dhahab-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=kunuz-al-dhahab-updated">${num(familyUpdateCount('kunuz-al-dhahab-updated'))} بطاقة قائمة</a> بالرجوع إلى <a href="source-family-kunuz-guide-v1.html">خطط حلب</a> و<a href="source-family-kunuz-guide-v2.html">الحوادث المؤرخة</a> في «كنوز الذهب» لسبط ابن العجمي، وإلى مصادر قيام الإمارات. تشمل الشواهد <a href="record-ibn-tayyar-rahawi-orphans-aleppo-family.html">وقف الأخوين ابن الطيّار</a>، و<a href="record-ishaqi-nuqaba-mamluk-aleppo-family.html">المحدّثة حليمة الإسحاقي</a>، و<a href="record-banu-mirdas-kilabi-aleppo-family.html">بني مرداس الكلابيين</a>.</p>
<h3 id="family-late-biographies-review">بيوت حلب في تراجم أواخر العهد العثماني</h3><p>أُضيفت <a href="families.html?edition=late-biographies-new">${num(familyUpdateCount('late-biographies-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=late-biographies-updated">${num(familyUpdateCount('late-biographies-updated'))} بطاقة قائمة</a> بالرجوع إلى <a href="source-family-late-biographies-guide.html">الجزء السابع من «إعلام النبلاء»</a> للطبّاخ. تبيّن البطاقات صلات <a href="record-aqqad-aleppo-family.html">مريم بنت محمد العقّاد</a> في القراءات، و<a href="record-jallabi.html">أحمد الجلبي</a> في وقف مكتبة الأحمدية، و<a href="record-sabuni-huraytan-dar-aleppo-family.html">أحمد الصابوني</a> في صناعة الصابون وعمران باب قنسرين. جُمعت شواهد فنصة والنهالي في بطاقتي الأسرتين، وتظل صفحتا الشاهدين متاحتين للرجوع إليهما. بلغ الدليل عند نشر هذه الدفعة ٢٬٨٤٩ بطاقة.</p>
<h3 id="family-medieval-biographies-review">بيوت حلب في التراجم الإسلامية والأيوبية المبكرة</h3><p>أُضيفت <a href="families.html?edition=medieval-biographies-new">${num(familyUpdateCount('medieval-biographies-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=medieval-biographies-updated">${num(familyUpdateCount('medieval-biographies-updated'))} بطاقة قائمة</a> من الجزء الرابع من «إعلام النبلاء» للطبّاخ. وتتيح <a href="source-family-medieval-biographies-guide.html">صورة الطبعة الأولى</a> مقابلة التراجم. تشمل الدفعة <a href="record-ibn-ghalbun-quran-aleppo-family.html">ابن غلبون</a> في القراءات، و<a href="record-ibn-sharara-kharaj-aleppo-family.html">ابن شرارة</a> في كتابة سجلات الخراج، و<a href="record-yaruq-arslan-aleppo-family.html">بيت ياروق</a> في عمران حيّ على قويق. وتُظهر <a href="record-ajami-family.html">بطاقة العجمي</a> أقدم شاهد مؤرخ على البيت في الدليل. بلغ الدليل عند نشر هذه الدفعة ٢٬٨١٠ بطاقات.</p>
<h3 id="family-registers-followup-review">بيوت حلب في سجل دار التجارة والتراجم المملوكية</h3><p>أُضيفت <a href="families.html?edition=registers-followup-new">${num(familyUpdateCount('registers-followup-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=registers-followup-updated">${num(familyUpdateCount('registers-followup-updated'))} بطاقة قائمة</a>. تربط المراجعة <a href="source-family-chaplain-register-guide.html">سجل حلب ١٧٥٦–١٨٠٠م</a> بصور صفحات تفريغه، ومن بينها <a href="source-family-chaplain-register-225.html">زواج مريم بنت يوسف مردين وشروط روكسان فيرنون</a>. ويضيف الجزء الخامس من «إعلام النبلاء» أخبار <a href="record-ibn-habib-mamluk-aleppo-family.html">فاطمة بنت عمر بن حبيب</a> و<a href="record-sahlul-jinan-mamluk-family.html">أجيال ابن سحلول</a> و<a href="record-ajami-family.html">عمارة عبد المجيد بن الحسن العجمي</a>. جُمعت أيضًا شواهد بيتَي ابن حمّودة وابن قولاقسز مع بقاء صفحتيهما السابقتين متاحتين. بلغ الدليل عند نشر هذه الدفعة ٢٬٧٤١ بطاقة.</p>
<h3 id="family-early-modern-histories-review">بيوت حلب في تراجم القرون العاشر إلى الثاني عشر الهجري</h3><p>أُضيفت <a href="families.html?edition=early-modern-histories-new">${num(familyUpdateCount('early-modern-histories-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=early-modern-histories-updated">${num(familyUpdateCount('early-modern-histories-updated'))} بطاقة قائمة</a>. تتبعت المراجعة تراجم الجزء السادس من «إعلام النبلاء» للطبّاخ، ومنها <a href="source-family-early-modern-haraki-nayrab-early-modern-family.html">قدوم الحراكي إلى باب النيرب</a> و<a href="source-family-early-modern-ibn-zayn-masabini-aleppo-family.html">توارث العمل في المصابن</a> و<a href="source-family-early-modern-ibn-quraymzan-durr-aleppo-family.html">مولد فاطمة بنت قريمزان والمشيخة والنسخ</a>. وجُمعت شواهد القرماني والمكانسي في بطاقتي الأسرتين، مع بقاء صفحتي الشاهدين في الأرشيف. بلغ الدليل عند نشر هذه الدفعة ٢٬٦٦٦ بطاقة.</p>
<h3 id="family-consular-households-review">توسعة سجلات القنصليات ودار التجارة</h3><p>أُضيفت <a href="families.html?edition=consular-households-new">${num(familyUpdateCount('consular-households-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=consular-households-updated">${num(familyUpdateCount('consular-households-updated'))} بطاقة قائمة</a> من <a href="source-family-consular-italian-guide.html">الفهرس القنصلي الإيطالي</a> و<a href="source-family-consular-british-guide.html">سجل دار التجارة البريطانية في حلب</a> كما يرد في قراءات السجل والمراسلات. تحدد البطاقات الأسر التي تسميها القيود وتفرق بين محل الميلاد والإقامة وتاريخ الزواج والعمل. بلغ الدليل بعد هذه الدفعة ١٬٣٧٩ بطاقة.</p>
<h3 id="family-press-directory-review">توسعة الصحف وأدلة المهن</h3><p>أُضيفت <a href="families.html?edition=press-directory-new">${num(familyUpdateCount('press-directory-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=press-directory-updated">${num(familyUpdateCount('press-directory-updated'))} بطاقة قائمة</a> من <a href="source-family-press-tarazi-opening.html">فهرس دي طرازي للصحف</a> و<a href="source-family-press-directory-279.html">دليل الشرق الأوسط لسنة ١٩٤٨م</a> وصور أعداد الصحف وتراجم أصحابها. تشمل الشواهد الصحافة العربية والأرمنية والتركية، وجمعية الكلمة، والمصارف والتأمين. وتسجل تاريخ أول شاهد ودور الشخص فيه، وتبيّن مواضع اختلاف التاريخ أو رسم الاسم بين المصادر. بلغ الدليل بعد هذه الدفعة ١٬٤١٤ بطاقة.</p>
<h3 id="family-maqsoud-review">توسعة نقوش مقبرة الشيخ مقصود</h3><p>أُضيفت <a href="families.html?edition=maqsoud-new">${num(familyUpdateCount('maqsoud-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=maqsoud-updated">${num(familyUpdateCount('maqsoud-updated'))} بطاقة قائمة</a> من <a href="source-family-maqsoud-inscription-0.html">فهرس المقبرة الأرمنية في الشيخ مقصود</a>، بما فيها شواهد نُقلت من العزيزية وألواح إهداء البوابات. تقود كل إحالة إلى رقم النقش وصفحته وتبيّن ما يثبته من حضور أو تاريخ وفاة أو قرابة. بلغ الدليل بعد هذه الدفعة ١٬٥٠٠ بطاقة.</p>
<h3 id="family-marriage-followup">المراجعة الثانية لقيود المصاهرة الحلبية</h3><p>أُضيفت <a href="families.html?edition=marriage-followup-new">${num(familyUpdateCount('marriage-followup-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=marriage-followup-updated">${num(familyUpdateCount('marriage-followup-updated'))} بطاقة قائمة</a> من <a href="source-family-marriage-registers-guide.html">فهرس الزيجات</a> وأوصاف مخطوطات مؤرخة، بينها <a href="source-family-marriage-followup-ktiv-1814.html">عقد حلب سنة ١٨١٤م</a>. تعرض البطاقات الاسم في طرف القيد الذي ورد فيه، مع اسم الوالد وصيغ اللقب وتاريخَي القيد العبري والميلادي. بلغ الدليل بعد هذه الدفعة ١٬٧١٣ بطاقة.</p>
<h3 id="family-directory-1945-review">توسعة دليل ١٩٤٥م ومذكرات لويس حكيم</h3><p>أُضيفت <a href="families.html?edition=directory-1945-new">${num(familyUpdateCount('directory-1945-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=directory-1945-updated">${num(familyUpdateCount('directory-1945-updated'))} بطاقة قائمة</a>. ربطت التوسعة أسماء الأفراد والبيوت التجارية بصفحات <a href="source-family-directory-1945-guide.html">الدليل العربي</a>، وأضافت شواهد من <a href="source-family-hakim-memoir-38-39.html">مخطوطة لويس حكيم</a> وتراجم الموارنة ووثائقهم. تُنسب تواريخ الأخبار الاستعادية إلى المصادر التي توردها، وتُذكر صلات القرابة عند التصريح بها. بلغ الدليل بعد هذه الدفعة ٢٬٠١٦ بطاقة.</p>
<h3 id="family-late-ottoman-review">أسماء حلب في أواخر العهد العثماني</h3><p>أُضيفت <a href="families.html?edition=late-ottoman-new">${num(familyUpdateCount('late-ottoman-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=late-ottoman-updated">${num(familyUpdateCount('late-ottoman-updated'))} بطاقة قائمة</a> من <a href="source-family-annuaire-1891-guide.html">دليل التجارة العثماني لسنة ١٨٩١م</a> و<a href="source-family-salname-1315-guide.html">سالنامة ولاية حلب لسنة ١٣١٥هـ</a>. تقود البطاقات إلى صفحات الأسماء في قنصليات المدينة ومصارفها ومؤسساتها وأسواقها، وتذكر رسم الاسم عند اختلافه بين الوثائق. يحدد كل شاهد نوع تاريخه، وتظهر صلات القرابة التي تصرّح بها وثائق مثل <a href="source-family-late-ottoman-1888-contract.html">عقد فرع بلفانتي وكاتوني في حلب</a> وما يحيط به من سجلات. بلغ الدليل بعد هذه الدفعة ٢٬١٠٢ بطاقة.</p>
<h3 id="family-early-salname-review">قضاة حلب وأسماء الأسر في السالنامات</h3><p>أُضيفت <a href="families.html?edition=early-salname-new">${num(familyUpdateCount('early-salname-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=early-salname-updated">${num(familyUpdateCount('early-salname-updated'))} بطاقة قائمة</a>. تتبعت المراجعة أسماء القضاة منذ العقد الثالث من القرن العاشر الهجري في <a href="source-family-salname-1302-p83.html">السجل الذي نشرته سالنامة ١٣٠٢هـ</a> وقابلت قيودًا بـ<a href="source-family-salname-judges-ulema-102.html">مخطوط سلسلة العلماء</a>. كما تتبعت وظائف العاملين في مجلس البلدية والمحاكم والقنصليات في <a href="source-family-salname-early-guide.html">سالنامتَي ١٣٠٢هـ و١٣٠٨هـ</a>. تعرض البطاقات اختلاف تاريخ القيد عند وروده في مصدرين، وتوضح صلات النسب أو المصاهرة التي يصرّح بها النص. بلغ الدليل بعد هذه الدفعة ٢٬٢٤٨ بطاقة.</p>
<h3 id="family-ottoman-households-review">بيوت حلب في وثائق المدارس والمراسلات والسالنامة</h3><p>أُضيفت <a href="families.html?edition=ottoman-households-new">${num(familyUpdateCount('ottoman-households-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=ottoman-households-updated">${num(familyUpdateCount('ottoman-households-updated'))} بطاقة قائمة</a>. تتيح <a href="source-family-bread-safahiya-original.html">صورة كشف السفّاحية</a> و<a href="source-family-bread-normal-original.html">صورة كشف دار المعلّمات</a> مراجعة أسماء العاملات وأفراد بيوتهن ومحلات بعضهن سنة ١٩١٧م. فُهرست البيوت باسم من فُتح القيد باسمه حين خلا المصدر من لقب عائلي. وتضيف <a href="source-family-household-salname-1320-p186.html">سالنامة ١٣٢٠هـ</a> شواهد من القنصليات والمصرف وغرفة التجارة، وتربط وثائق الأوقاف والمراسلات أسماء الأفراد بمواضع عملهم وصلات القرابة التي تصرّح بها الوثيقة. بلغ الدليل بعد هذه الدفعة ٢٬٣٠٤ بطاقة.</p>
<h3 id="family-trade-directories-review">أسماء حلب في أدلة التجارة وسالنامة ١٣٢٤هـ</h3><p>أُضيفت <a href="families.html?edition=trade-directories-new">${num(familyUpdateCount('trade-directories-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=trade-directories-updated">${num(familyUpdateCount('trade-directories-updated'))} بطاقة قائمة</a>. توثّق الدفعة أسماء التجّار والحرفيين وأصحاب المهن في <a href="source-family-early-directory-p652.html">دليل ١٨٨٧م</a> و<a href="source-family-early-directory-p751.html">دليل ١٨٨٩–١٨٩٠م</a>، وتقارن قوائم المصرف والريجي والقنصليات والأعيان في <a href="source-family-trade-salname-1324-p191.html">سالنامة حلب ١٣٢٤هـ</a> بشواهد الأعداد السابقة. وتجمع بطاقة <a href="record-zeki-bey-1907-letter-ottoman-cityfile-family.html">بيت زكي المدرّس</a> بين الترجمة العائلية والسجل الرسمي ووثيقة سنة ١٩٠٧م. بلغ الدليل بعد هذه الدفعة ٢٬٣٤٥ بطاقة.</p>
<h3 id="family-neighborhood-histories-review">بيوت حلب في وصف المحلات والتراجم</h3><p>أُضيفت <a href="families.html?edition=neighborhood-histories-new">${num(familyUpdateCount('neighborhood-histories-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=neighborhood-histories-updated">${num(familyUpdateCount('neighborhood-histories-updated'))} بطاقة قائمة</a>. تربط التوسعة بين <a href="source-family-neighborhood-ghazzi-68.html">جرد الجلّوم</a> و<a href="source-family-neighborhood-ghazzi-304.html">أسر البيّاضة</a> و<a href="source-family-neighborhood-ghazzi-400.html">دور العزيزية</a> وتراجم أفراد الأسر وأخبار الوقف والتعليم والقضاء. وتقدم <a href="source-family-neighborhood-ghazzi-163.html">كتابة القرموطية</a> و<a href="source-family-neighborhood-ghazzi-350.html">نقش سبيل المقري</a> شواهد مؤرخة، بينما تتيح <a href="source-family-neighborhood-tabbakh-572.html">ترجمة كامل الموقّت</a> تتبع انتقال عمل التوقيت بين الأجيال. بلغ الدليل عند نشر هذه الدفعة ٢٬٦١٢ بطاقة.</p>
<h3 id="family-education-elections-review">بيوت حلب في المدارس والانتخابات</h3><p>أُضيفت <a href="families.html?edition=education-elections-new">${num(familyUpdateCount('education-elections-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=education-elections-updated">${num(familyUpdateCount('education-elections-updated'))} بطاقة قائمة</a>. تجمع الدفعة <a href="source-family-education-elections-normal-1917.html">كشف دار المعلّمات</a> مع <a href="source-family-education-elections-khusrawiyya-cohorts.html">دفعات الخسروية</a> و<a href="source-family-education-elections-mamun-memoir.html">ذكريات تجهيز حلب</a>. وتتبع حضور عدد من الأسر في <a href="source-family-education-elections-poll-1909.html">اقتراع الولاية سنة ١٩٠٩م</a> و<a href="source-family-education-elections-poll-1910.html">اقتراع ١٩١٠م</a> ثم <a href="source-family-education-elections-assembly-1928.html">الجمعية التأسيسية</a> و<a href="source-family-education-elections-deputies-1932.html">مجلس النواب</a>. توضّح كل بطاقة ما يدل عليه شاهدها، وتورد الأب أو المصاهرة حين يصرح بها المصدر. بلغ الدليل بعد هذه الدفعة ٢٬٥٤٦ بطاقة.</p>
<h3 id="family-school-civic-review">أسماء وبيوت في كشوف المدارس ووثائق حلب المدنية</h3><p>أُضيفت <a href="families.html?edition=school-civic-new">${num(familyUpdateCount('school-civic-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=school-civic-updated">${num(familyUpdateCount('school-civic-updated'))} بطاقة قائمة</a>. توثّق ترجمتا <a href="source-family-school-exams-girls-1913.html">كشف إعدادية الإناث</a> و<a href="source-family-school-exams-union-1913.html">كشف ابتدائية الاتحاد والترقي</a> أسماء الطالبات والتلاميذ في العام الدراسي ١٩١٢–١٩١٣م. ويبيّن <a href="source-family-school-exams-girls-1908.html">تقرير ١٩٠٨م</a> تنظيم تعليم البنات في القسمين الإعدادي والابتدائي. وتوثق <a href="source-family-civic-industry-1935.html">قائمة غرفة الصناعة</a> و<a href="source-family-civic-mayor-1938.html">مرسوم لجنة البلدية</a> أدوار أصحاب الأسماء في الصناعة والخدمات. تسجّل بطاقات الطالبات اسم الأب ومكان الولادة كما جاءا في الكشف. بلغ الدليل بعد هذه الدفعة ٢٬٤٦٥ بطاقة.</p>
<h3 id="family-inscriptions-review">توسعة نقوش حلب وشواهد القبور</h3><p>أُضيفت <a href="families.html?edition=inscriptions-new">${num(familyUpdateCount('inscriptions-new'))} بطاقة</a> ووُسّعت <a href="families.html?edition=inscriptions-updated">${num(familyUpdateCount('inscriptions-updated'))} بطاقات قائمة</a> بالرجوع إلى <a href="source-family-inscriptions-guide.html">نقوش حلب لرافي كورتوشيان</a>. توثّق الدفعة أسماءً وصلات قرابة من كتابات كنيستي السيدة والأربعين شهيدًا، ورحبة الكنائس، ومقبرة العزيزية. تحيل البطاقات إلى الصفحة ورقم النقش وتورد اختلاف القراءة المؤثر في الاسم أو التاريخ. بلغ الدليل بعد هذه الدفعة ١٬٣٤٩ بطاقة.</p>
<h3 id="family-court-households-review">توسعة سجل المحكمة والدفاتر الأهلية</h3><p>أُضيفت <a href="families.html?edition=households-new">${num(familyUpdateCount('households-new'))} بطاقة لأسماء موثقة</a> ووُسّعت <a href="families.html?edition=households-updated">${num(familyUpdateCount('households-updated'))} بطاقة قائمة</a>. تضيف الدفعة قيودًا من <a href="source-family-households-tekin-guide.html">سجل محكمة حلب الأول</a>، وأسماء من <a href="source-family-households-confraternity-register.html">دفتر أخوية القربان</a> وسجلات الوقف والتجارة والتعليم التي نشرها فردينان توتل. توثّق القيود أسرًا عُرفت بأسماء أفرادها وصلاتهم، وتحدد موضع كل شاهد وصفة الشخص فيه. بلغ الدليل بعد هذه الدفعة ١٬٢٦٤ بطاقة.</p>
<h3 id="family-ottoman-biographies">توسعة تراجم المحبي والمرادي</h3><p>أُضيفت <a href="families.html?edition=biographies-new">${num(familyUpdateCount('biographies-new'))} بطاقة لأسماء موثقة</a> ووُسّعت <a href="families.html?edition=biographies-updated">${num(familyUpdateCount('biographies-updated'))} بطاقة قائمة</a> من <a href="source-family-biography-muhibbi-index.html">خلاصة الأثر للمحبي</a> و<a href="source-family-biography-muradi-index.html">سلك الدرر للمرادي</a>. توثّق التراجم مولد أفراد وإقامتهم وأعمالهم، وتسمي في بعض المواضع أزواجهم وآباءهم وأبناءهم. تعرض البطاقات أقدم شاهد في المراجع المستعملة وتحدد الجزء والصفحة، وتبين متى يكون الاسم لقبًا مهنيًا أو نسبة إلى بلد. بلغ الدليل بعد هذه الدفعة ١٬١٧٦ بطاقة.</p>
<h3 id="family-early-review">توسعة شواهد الجنيزة والتراجم وعقود الزواج</h3><p>أُضيفت <a href="families.html?edition=early-new">${num(familyUpdateCount('early-new'))} بطاقة لأسماء موثقة</a> ووُسّعت <a href="families.html?edition=early-updated">${num(familyUpdateCount('early-updated'))} بطاقة قائمة</a>. تضم التوسعة شواهد القرنين العاشر والحادي عشر الميلاديين من وثائق <a href="source-family-early-geniza-dataset.html">الجنيزة</a>، وتراجم من <a href="source-family-early-hanbali-edition.html">درّ الحبب في تاريخ أعيان حلب</a>، وعقود زواج محفوظة في مكتبات عامة وجامعية. يحدد كل شاهد صلة الاسم بحلب، ومنها الأصل أو الإقامة أو العمل أو زيارة المدينة، ويسجل درجة اليقين عند اختلاف تاريخ الوثيقة أو قراءة الاسم. بلغ الدليل بعد هذه الدفعة ١٬١١٩ بطاقة.</p>
<h3 id="family-marriage-review">توسعة سجلات الزيجات والملكية</h3><p>أُضيفت <a href="families.html?edition=marriage-new">${num(familyUpdateCount('marriage-new'))} بطاقة لأسماء موثقة</a> ووُسّعت <a href="families.html?edition=marriage-updated">${num(familyUpdateCount('marriage-updated'))} بطاقة قائمة</a>. تتناول التوسعة الأسماء والمصاهرات في سجلات زيجات حلب، وقيود القنصلية البريطانية، وأسماء مجاوري الوقف في صك محكمة حلب. تشير بطاقات الزيجات إلى رقم السجل وموضع القيد في الفهرس، وتربط بين البطاقات حين يظهر الاسمان في وثيقة واحدة. بلغ الدليل بعد هذه الدفعة ١٬٠٤٣ بطاقة.</p>
<h3 id="family-workshops-review">توسعة سجلات المهن والمدارس والصحف</h3><p>أُضيفت <a href="families.html?edition=workshops-new">${num(familyUpdateCount('workshops-new'))} بطاقة لأسماء موثقة</a> ووُسّعت <a href="families.html?edition=workshops-updated">${num(familyUpdateCount('workshops-updated'))} بطاقة قائمة</a>. تضيف الدفعة أسماء من مدرسة نرسيسيان، وصحف حلب المبكرة، ومعامل الميدان، ومراسلات الإغاثة والألبومات العائلية. توضح كل بطاقة ما يدل عليه أقدم شاهد فيها، من تعيين معلّم أو تسجيل شراكة إلى إعلان حفل أو نشر مقال، وتحيل إلى موضعه في المصدر. بلغ الدليل بعد هذه الدفعة ٩٤٠ بطاقة.</p>
<h3 id="family-yearbook-review">توسعة سالنامات حلب وسجلات البلدية</h3><p>أُضيفت <a href="families.html?edition=yearbook-new">${num(familyUpdateCount('yearbook-new'))} بطاقة عائلية</a>، ووُسّعت <a href="families.html?edition=yearbook-updated">${num(familyUpdateCount('yearbook-updated'))} بطاقة قائمة</a>. تعود الشواهد إلى سالنامة ولاية حلب لسنة ١٣٢٦هـ، وإلى جداول البلدية التي حفظتها أعداد أقدم. تربط البطاقات الأسماء بأعمالها في التعليم والقنصليات والأوقاف والتجارة ومؤسسات المدينة. وتوضح تواريخ الرتب والأوسمة والوظائف مع صفحات السجلات. بلغ الدليل بعد هذه الدفعة ٧٢٢ بطاقة.</p>
<h3 id="family-commerce-review">توسعة أدلة التجارة والمراسلات القنصلية</h3><p>أُضيفت <a href="families.html?edition=commerce-new">${num(familyUpdateCount('commerce-new'))} بطاقة لأسماء موثقة</a> ووُسّعت <a href="families.html?edition=commerce-updated">${num(familyUpdateCount('commerce-updated'))} بطاقة قائمة</a>. تشمل الشواهد بيوت الترجمة والتجارة الحلبية، ووكالات الحرير والقماش، وأسماءً وردت في رخص التجارة ومراسلات القنصلية الفرنسية في نانت. تبيّن كل بطاقة نوع الصلة التي يثبتها تاريخها، سواء كانت إقامة أو ترخيصًا أو نشاطًا تجاريًا أو تعيينًا، وتحدّد موضع الشاهد. بلغ الدليل بعد هذه الدفعة ٨٢٤ بطاقة.</p>
<h3 id="family-court-review">توسعة سجلات المحكمة والتراجم والمخطوطات</h3><p>أُضيفت <a href="families.html?edition=court-new">${num(familyUpdateCount('court-new'))} بطاقة لأسماء موثقة</a> ووُسّعت <a href="families.html?edition=court-updated">${num(familyUpdateCount('court-updated'))} بطاقة قائمة</a>. تعود الشواهد إلى سجلات محكمة حلب، وتراجم أبي الوفاء العرضي، وفهرس مخطوطات مكتبة الموارنة بحلب. توثّق البطاقات أسماء في التجارة والحرف والتعليم والنسخ، وتبيّن موضع الشاهد ورقم الوثيقة أو المخطوط حين يورده المصدر. بلغ الدليل بعد هذه الدفعة ٨٧٩ بطاقة.</p>
<h3 id="family-professions-review">توسعة سجلات الطب والتجارة</h3><p>أُضيفت <a href="families.html?edition=professions-new">${num(familyUpdateCount('professions-new'))} بطاقة عائلية</a>، ووُسّعت <a href="families.html?edition=professions-updated">${num(familyUpdateCount('professions-updated'))} بطاقة قائمة</a>. تقابل الدفعة بين أدلة خريجي الطب والتمريض والصيدلة، ووثائق البيوت التجارية، وفهارس المراسلات القنصلية. توضّح كل بطاقة ما يؤرخه الشاهد من ميلاد أو إقامة أو عمل أو مصاهرة. بلغ الدليل بعد هذه الدفعة ٦٦٧ بطاقة.</p>
<h3 id="family-documentary-review">توسعة الألبومات والمراسلات</h3><p>أُضيفت <a href="families.html?edition=documentary-new">${num(familyUpdateCount('documentary-new'))} بطاقة عائلية</a>، ووُسّعت <a href="families.html?edition=documentary-updated">${num(familyUpdateCount('documentary-updated'))} بطاقة قائمة</a>. تقابل الدفعة بين الألبومات والسجلات المدرسية والمراسلات القنصلية والتراجم، وتبيّن إن كان الشاهد يؤرّخ الإقامة أو المرور أو التسمية في صورة أو وثيقة. بلغ الدليل في هذه الدفعة ٥٩٠ بطاقة.</p>
<h3 id="family-city-review">توسعة التراجم والأحياء والأسر</h3><p>أُضيفت <a href="families.html?edition=city-new">${num(familyUpdateCount('city-new'))} بطاقة عائلية</a>، ووُسّعت <a href="families.html?edition=city-updated">${num(familyUpdateCount('city-updated'))} بطاقة قائمة</a>. رفعت الدفعة الدليل إلى ٥٢٣ بطاقة، وربطت بقية جدول الوقفيات بتراجم الطبّاخ وفهارس العمارة ووثائق الأسرة.</p>
<h3 id="family-waqf-followup">توسعة الوقفيات وتاريخ العائلات</h3><p>أُضيفت <a href="families.html?edition=waqf-new">${num(familyUpdateCount('waqf-new'))} بطاقة عائلية</a>، وتوسّعت شواهد <a href="families.html?edition=waqf-updated">${num(familyUpdateCount('waqf-updated'))} بطاقة قائمة</a>. استندت الدفعة التي رفعت الدليل إلى ٤٠٨ بطاقات إلى أواخر جدول سجلات المحكمة وما نقله الغزي من <a href="source-family-waqf-index-486.html">سجلات إدارة الأوقاف</a>، وقابلتها مع التراجم وأوصاف المنشآت حيث توافرت.</p>
<h3 id="family-edition">توسعة دليل العائلات</h3><p>أُضيفت ١٦٩ بطاقة عائلية ووُسّعت ٤٣ بطاقة سابقة، فبلغ <a href="families.html">دليل العائلات</a> ٣١٦ بطاقة. تربط البطاقات الموسّعة أقدم شواهدها بصفحات المراجع، وتشرح صلة الاسم بحلب من خلال تاريخ الوقف أو التعليم أو التجارة أو الملكية أو الإقامة. تستند التوسعة إلى <a href="source-family-waqf-index-key.html">جدول الغزي لوقفيات حلب</a>، وإلى تراجم راغب الطبّاخ، وفهارس العمارة، والمجموعات العائلية المنشورة.</p>
<h3>الدفعة العاشرة من التوسعة</h3><p>أُضيفت <a href="archive.html?batch=10">٥٠ مقالة</a>، منها ٢٨ عن حلب المعاصرة، و١٨ عن الذاكرة والوثائق، و٤ دراسات عائلية. أُضيفت ٣٥ بطاقة إلى <a href="families.html">دليل العائلات</a> عن أوقاف وأسر ومهن وتعليم وهجرة موثّقة. وتتناول الدفعة سجلات حلب وخرائطها وصورها التاريخية، وتقارير إعادة تأهيل منشآتها وخدماتها.</p>
<h3>الدفعة التاسعة من التوسعة</h3><p>أُضيفت <a href="archive.html?batch=9">٥٠ مقالة</a>، منها ٢٩ عن المجتمع والحياة اليومية، و٩ عن التعليم والمعرفة، و٨ عن الأدب والصحافة والنشر، و٤ دراسات عائلية. بلغت الموسوعة ٤٥٠ مقالة، وأضيفت ٢٠ بطاقة موثّقة إلى <a href="families.html">دليل العائلات</a> ليضمّ ١١٢ بطاقة. وتربط الدفعة أوصاف العادات وصور المدارس والأسر بفَهارس الصحف والمطبوعات.</p>
<h3>الدفعة الثامنة من التوسعة</h3><p>أُضيفت <a href="archive.html?batch=8">٥٠ مقالة</a>، منها ٢٧ عن الموسيقى والفنون والمسرح، و١٩ عن الأدب والصحافة والنشر، و٤ دراسات عائلية. بلغت الموسوعة ٤٠٠ مقالة، وأضيفت ١٢ بطاقة إلى <a href="families.html">دليل العائلات</a> ليضمّ ٩٢ بطاقة. وتوسّع التوثيق في الكتب المطبوعة والمخطوطات ومجموعات التصوير والفنون الزخرفية وتاريخ الأداء في حلب.</p>
<h3>الدفعة السابعة من التوسعة</h3><p>أُضيفت <a href="archive.html?batch=7">٥٠ مقالة</a>، منها ٣٢ عن الصحة والخدمات والنقل، و١٤ عن التعليم والمعرفة، و٤ دراسات عائلية. بلغت الموسوعة ٣٥٠ مقالة، وأضيفت ١٢ بطاقة إلى <a href="families.html">دليل العائلات</a> ليضمّ ٨٠ بطاقة. تربط المقالات سجلات المدارس والمستشفيات والسكك والمياه بتقارير تأهيل مؤرخة.</p>
<h3>الدفعة السادسة من التوسعة</h3><p>أُضيفت <a href="archive.html?batch=6">٥٠ مقالة</a>، منها ٢١ عن الاقتصاد والأسواق والحرف، و١٨ عن المطبخ الحلبي، و٧ عن المجتمع والحياة اليومية، و٤ دراسات عائلية. بلغت الموسوعة ٣٠٠ مقالة. أضيفت ١٢ بطاقة إلى <a href="families.html">دليل العائلات</a> ليضم ٦٨ بطاقة تستند إلى المصادر المبيّنة في كل مدخل.</p>
<h3>الدفعة الخامسة من التوسعة</h3><p>أُضيفت <a href="archive.html?batch=5">٥٠ مقالة</a>، منها ٢٦ عن المعالم والعمارة، و١٩ عن الاقتصاد والأسواق والصناعات، و٥ دراسات عن أسر حلبية. بلغت الموسوعة ٢٥٠ مقالة، وأضيفت ١٠ بطاقات إلى <a href="families.html">دليل العائلات</a> ليضمّ ٥٦ بطاقة. تربط المقالات بين الخانات والأسواق والمرافق وموارد الأوقاف، وتضيف محطات إلى <a href="timeline.html">الخط الزمني</a>.</p>
<h3>الدفعة الرابعة من التوسعة</h3><p>أُضيفت <a href="archive.html?batch=4">٥٠ مقالة</a>، منها ٤٠ عن التاريخ والآثار، و٥ عن العمارة، و٥ دراسات عن أسر حلبية. بلغت الموسوعة ٢٠٠ مقالة، وأضيفت ١٠ بطاقات إلى <a href="families.html">دليل العائلات</a> ليضمّ ٤٦ بطاقة. يضم <a href="timeline.html">الخط الزمني</a> محطات جديدة تبدأ من ألواح إيبلا وتمتد إلى ما بعد الانتداب.</p>
<h3>الدفعة الثالثة من التوسعة</h3><p>أُضيفت <a href="archive.html?batch=3">٥٠ مقالة</a>، منها ٢٨ عن الأحياء والعمران، و١٧ عن المعالم، و٥ عن العائلات. بلغت الموسوعة ١٥٠ مقالة، وأصبح دليل العائلات يضمّ ٣٦ بطاقة. توسّع رسم الشوارع إلى الأحياء الطرفية وتضمّ الخريطة ٤٦ موضعًا مرتبطًا بالمقالات.</p>
<h3>الدفعة الثانية من التوسعة</h3><p>أُضيفت <a href="archive.html?batch=2">٥٠ مقالة جديدة</a> عن أحياء حلب وتاريخها وأسرها، فبلغ مجموع الموسوعة ١٠٠ مقالة. أضيفت ٨ بطاقات إلى دليل العائلات ليضم ٢٧ بطاقة، وظهرت ١٦ نقطة إضافية في خريطة المواضع، مع محطات تاريخية جديدة.</p>
<h3>الدفعة الأولى من التوسعة</h3><p>بلغت الموسوعة ٥٠ مقالة بمستويين للقراءة، منها ١٩ مقالة مطوّرة و٣١ جديدة. يضم <a href="families.html">دليل العائلات الحلبية</a> ١٩ بطاقة، منها ١٦ بطاقة أُضيفت في هذه الدفعة. وفُصلت الفترات التي تخص الأعلام عن الفترات التي تتناولها المقالات المحيطة بهم.</p>
<p>شملت شواهد العائلات سجلات دور الجديدة، ومصابن في باب النصر وباب قنسرين، ومواد صحفية وتراجم، ومجموعات عائلية تصوّر الحياة الحلبية من أواخر العهد العثماني إلى القرن العشرين. تتواصل مراجعة الأحياء الأقل تمثيلًا وأسماء الأسر في وثائق الوقف والتجارة والتعليم.</p>
<h3>الإصدار التأسيسي ٥٫٠</h3><p>جُمعت مراحله الخمس في نشر واحد.</p>
<ol><li>الموسوعة وبطاقات المصادر وأسئلة التحقيق.</li><li>الخريطة والخط الزمني.</li><li>البحث العربي والأعلام والأسر.</li><li>مكتبة الوثائق والمقارنات والإحالات.</li><li>الصور والخرائط التاريخية والشهادات المنشورة.</li></ol>
<p>${link('documents','راجع فهرس المصادر','more')}</p></div>`);
const searchKeys=idx.map(({terms,...entry})=>entry);
const searchTexts=Object.fromEntries(idx.filter(entry=>entry.terms).map(entry=>[entry.key,entry.terms]));
write('assets/index.js','window.HALAB='+JSON.stringify({idx:searchKeys,points:P,mapBounds,sources:S,events:events.map((e,i)=>({...e,key:'event-'+i,topic:[A[e.id].topic],era:[e.era]})),pairs,slides})+';');
write('assets/search-text.json',JSON.stringify(searchTexts));
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n');
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...all].filter(x=>!['saved','search'].includes(x)).map(x=>'<url><loc>'+base+(x==='index'?'':x+'.html')+'</loc></url>').join('\n')+'\n</urlset>');
write('.nojekyll','');
console.log(all.size,'pages,',idx.length,'indexed records');
