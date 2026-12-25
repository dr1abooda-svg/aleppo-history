import {earlierFamilyEvidence,waqfEvidence} from './family-waqf-evidence.mjs';

const author='كامل الغزي، نهر الذهب في تاريخ حلب';
const notation='family-waqf-index-key';
const pageId=page=>'family-waqf-index-'+page;
const pageURL=page=>`https://lib.rafed.net/view.php?b_id=3013&page=${page}&type=c_fbook#pg${page}`;
const eastern=number=>String(number).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[Number(d)]);
const propertyLabels={ع:'مسقّفات',ر:'أراضٍ',عر:'مسقّفات وأراضٍ'};

export function registerFamilyWaqfSources(addSource){
 addSource(notation,'مفتاح رموز جدول الوقفيات الحلبية',author,pageURL(428),
  'الجزء الثاني، ص ٤٢٨، مقدمة الجدول والرموز قبل قيد سنة ٩٩٠هـ',
  'يشرح الغزي دلالة رموز العقار والذرية والخيرات ويذكر أن الجدول مأخوذ من سجلات محكمة حلب الشرعية. تواريخ القيود هجرية.','جدول وقفيات');
 const pages=[...new Set([...waqfEvidence,...earlierFamilyEvidence].flatMap(entry=>entry.rows.map(row=>row.page)))].sort((a,b)=>a-b);
 for(const page of pages){
  addSource(pageId(page),`جدول الوقفيات الحلبية، ص ${eastern(page)}`,author,pageURL(page),
   `الجزء الثاني، ص ${eastern(page)}، الجدول المستخرج من سجلات المحكمة الشرعية`,
   'تنقل الصفحة قيودًا مختصرة بأسماء من وردوا في أوقاف السجلات الحلبية وتواريخها وأنواع الأعيان أو الجهات المذكورة.','جدول وقفيات');
 }
}

function detailsOf(row){
 const beneficiaries=[];
 if(row.relatives)beneficiaries.push(row.charity?'يذكر القيد الذرية والخيرات ضمن جهات الوقف.':'يذكر القيد الذرية ضمن جهات الوقف.');
 else if(row.charity)beneficiaries.push('يذكر القيد الخيرات ضمن جهات الوقف.');
 if(row.localities.length){
  const names=[...new Set(row.localities.map(([name])=>name))];
  beneficiaries.push('ترد في بيان الوقف الإشارة إلى '+names.map(name=>'«'+name+'»').join(' و')+'.');
 }
 return beneficiaries.join(' ');
}

function witnessOf(row){
 const property=propertyLabels[row.property];
 const details=detailsOf(row);
 return {ref:pageId(row.page),date:eastern(row.date)+'هـ',note:`يورد الغزي اسم ${row.name} في قيد وقفي موضوعه ${property}.${details?' '+details:''}`};
}

export function registerFamilyWaqfRecords(records,eras){
 for(const entry of waqfEvidence){
  const {id,name,variants,rows}=entry;
  if(records[id])throw Error('Duplicate family '+id);
  const first=rows[0];
  const witnesses=rows.map(witnessOf);
  const earliest=witnesses[0];
  const place=[...new Set(rows.flatMap(row=>row.localities.map(([,point])=>point).filter(Boolean)))];
  const history=[{heading:'الاسم في سجل أوقاف حلب',text:`يظهر ${first.name} في جدول كامل الغزي لسجلات المحكمة الشرعية، في قيد مؤرّخ بسنة ${earliest.date}. ${detailsOf(first)||'يحفظ القيد صلة الاسم بسجلات الأوقاف المدوّنة في حلب ويعين نوع العقار المذكور فيه.'}`,refs:[earliest.ref,notation]}];
  if(rows.length>1){
   const last=rows.at(-1);
   const named=[...new Set(rows.map(row=>row.name))];
   const summary=named.length===1?`تتكرر صيغة ${first.name} في ${eastern(rows.length)} مواضع مفهرسة.`:
    `ترد صيغ الاسم في ${eastern(rows.length)} قيود مدرجة، منها قيد ${last.name} سنة ${eastern(last.date)}هـ.`;
   history.push({heading:'الشواهد الأخرى في جدول الوقفيات',text:summary+' تبيّن الشواهد أدناه تاريخ كل قيد وصفحته ونوع العقار الذي يذكره الجدول.',refs:[...new Set(witnesses.map(w=>w.ref))]});
  }
  records[id]={id,title:'أسرة '+name,name,kind:'أسرة',familyExpansion:'waqf-index',era:[eras[2]],place,occupation:['الوقف'],
   desc:`يرد اسم ${name} في وقفيات حلب باسم ${first.name}.`,
   aliases:[...new Set(['آل '+name,...variants,...rows.map(row=>row.name)])],witnesses,earliest,history,
   limits:'التاريخ يعود إلى القيد الوقفي في الجدول الذي نقله الغزي. ويُسند كل شخص إلى قيده، وتُراجع صلات الفروع في وثائق تسمّيها صراحة.',
   refs:[...new Set([...witnesses.map(w=>w.ref),notation])],related:[]};
 }
 for(const {id,earliest:edition,rows} of earlierFamilyEvidence){
  const record=records[id];
  if(record?.kind!=='أسرة')throw Error('Unknown family '+id);
  const witnesses=rows.map(witnessOf);
  const [first,...remaining]=record.witnesses;
  record.earliest=edition==='existing'?first:witnesses[0];
  record.witnesses=edition==='existing'?[first,...witnesses,...remaining]:[...witnesses,...record.witnesses];
  record.refs=[...new Set([...record.refs,...witnesses.map(w=>w.ref),notation])];
  record.aliases=[...new Set([...record.aliases,...rows.map(row=>row.name)])];
  record.era=[...new Set([...record.era,eras[2]])];
  record.place=[...new Set([...record.place,...rows.flatMap(row=>row.localities.map(([,point])=>point).filter(Boolean))])];
  record.occupation=[...new Set([...record.occupation,'الوقف'])];
  const oldest=rows[0];
  const later=rows.at(-1);
  const range=rows.length>1?`ويورد الجدول أيضًا ${later.name} في قيد سنة ${eastern(later.date)}هـ. `:'';
  record.history=[...(record.history||[]),{heading:'الاسم في جدول الوقفيات',
   text:`يورد جدول كامل الغزي ${oldest.name} في قيد سنة ${eastern(oldest.date)}هـ عن ${propertyLabels[oldest.property]}. ${range}${detailsOf(oldest)||'يتصل تاريخ كل قيد بصاحب الاسم الذي أورده الجدول في ذلك الموضع.'}`,
   refs:[...new Set([...witnesses.map(w=>w.ref),notation])]}];
 }
}
