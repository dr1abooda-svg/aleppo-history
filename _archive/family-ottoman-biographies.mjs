import {section,witness} from './family-documentary-review.mjs';
import {muradiAdditions,muradiCorrections} from './family-ottoman-muradi.mjs';
import {muhibbiAdditions,muhibbiCorrections} from './family-ottoman-muhibbi.mjs';

const books={
 muradi:{
  author:'محمد خليل المرادي',title:'سلك الدرر في أعيان القرن الثاني عشر',
  edition:'دار البشائر الإسلامية ودار ابن حزم، الطبعة الثالثة، ١٤٠٨هـ',
  number:9607,offsets:[0,278,609,898],pageIndexes:{'3:262':869},
  summary:'جمع المرادي تراجم متعددة البلدان. توثّق الشواهد المختارة أعمال أصحابها في حلب أو موالدهم فيها أو صلتهم بأسر المدينة.',
 },
 muhibbi:{
  author:'محمد أمين المحبي',title:'خلاصة الأثر في أعيان القرن الحادي عشر',
  edition:'دار صادر، بيروت',
  number:6678,offsets:[0,497,972,1466],pageIndexes:{'1:317':315,'1:342':340,'1:364':362,'1:433':430,'2:434':932},
  summary:'جمع المحبي تراجم أعيان القرن الحادي عشر الهجري، ونقل أخبارًا عن مصادر حلبية ومعاصرين وسمّى أقارب المترجَمين في مواضع متعددة.',
 },
};
const rows={muradi:[muradiAdditions,muradiCorrections],muhibbi:[muhibbiAdditions,muhibbiCorrections]};
const citations=new Map();
const arabic=number=>String(number).replace(/\d/g,digit=>'٠١٢٣٤٥٦٧٨٩'[Number(digit)]);
const ref=(book,volume,page,end)=>'family-biography-'+book+'-'+volume+'-'+page+(end===page?'':'-'+end);
const addCitation=([book,volume,page,end,name])=>{
 const id=ref(book,volume,page,end);
 if(!citations.has(id))citations.set(id,{book,volume,page,end,names:new Set()});
 citations.get(id).names.add(name);
 return id;
};
const readLinks=(main,extra)=>[main,...(extra||[]).map(addCitation)];
const limit='يخص التاريخ الاسم والواقعة المحددة في الشاهد. وتُذكر صلات القرابة التي يعيّنها النص، وتُقرأ بقية الأسماء في سياق بلدها وحرفتها وتاريخها.';

export const ottomanBiographyAdditions=Object.entries(rows).flatMap(([book,[additions]])=>
 additions.map(([volume,page,end,id,name,aliases,occupation,date,note,heading,body,extra,witnessPage])=>{
  const main=addCitation([book,volume,page,end,name]);
  return {
   id:id+'-biography-aleppo-family',name,aliases,era:2,occupation,desc:note,
   witnesses:[witness(witnessPage?ref(...witnessPage):main,date,note)],
   history:[section(heading,body,...readLinks(main,extra))],limits:limit,
  };
 })
);
export const ottomanBiographyCorrections=Object.entries(rows).flatMap(([book,[,corrections]])=>
 corrections.map(([id,volume,page,end,name,date,note,heading,body,earlier,aliases,extra])=>{
  const main=addCitation([book,volume,page,end,name]);
  const newWitness=witness(main,date,note);
  return [id,{
   ...(earlier?{earliest:newWitness}:{witnesses:[newWitness]}),aliases,
   history:[section(heading,body,...readLinks(main,extra))],
  }];
 })
);

export function addOttomanBiographySources(source){
 for(const [id,book] of Object.entries(books)){
  source('family-biography-'+id+'-index',book.title,book.author+'، '+book.edition,
   'https://shamela.ws/book/'+book.number,'فهرس الأجزاء والتراجم',book.summary,'فهرس كتاب تراجم');
 }
 for(const [id,{book:key,volume,page,end,names}] of citations){
  const book=books[key];
  const index=book.pageIndexes[volume+':'+page]??book.offsets[volume-1]+page;
  const locator='ج '+arabic(volume)+'، ص '+arabic(page)+(end===page?'':'–'+arabic(end));
  source(id,[...names].join('، '),book.author+'، '+book.title+'، '+book.edition,
   'https://shamela.ws/book/'+book.number+'/'+index,locator,
   'تشير الإحالة إلى بداية الموضع في النص المفهرس. تُقرأ بقية الصفحات من خلال تنقّل الكتاب.','كتاب تراجم');
 }
}
