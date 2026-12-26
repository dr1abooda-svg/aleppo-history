import {readFileSync} from 'node:fs';
import {section as h,witness as w} from './family-documentary-review.mjs';

const {sources,entries}=JSON.parse(readFileSync(new URL('family-marriage-evidence.json',import.meta.url),'utf8'));
const digits=value=>String(value).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const ref=key=>'family-marriage-register-'+key;
const registerGuide='family-marriage-registers-guide';
const gubbay='family-marriage-gubbay-archives';
const consulate='family-marriage-consular-ledger-1910';
const surnameLabels=new Map();
for(const entry of entries){
 const label=entry.name.replace(' في سجلات الزيجات','');
 for(const alias of entry.aliases)surnameLabels.set(alias,label);
}
const limits='تؤرخ البطاقة ظهور الاسم في قيد من مجموعة زيجات حلب. تدل الأسماء على الصلة التي تعيّنها الوثيقة، وتحتاج صلة قرابة بين أصحاب الاسم في قيود مختلفة إلى شاهد مستقل. الرسم العربي مضبوط للبحث إلى جانب الصيغ المفهرسة بالحروف اللاتينية.';

export function addMarriageRegisterSources(source){
 source(registerGuide,'سجلات زيجات حلب ومرجع المخطوطات','سارينا روفيه، مشروع التراث السفاردي، JewishGen',
  'https://jewishgen.org/databases/Syria/AleppoMarriages.html',
  'التعريف بالمجموعة، بيان النسخ والترجمة، وقائمة المخطوطات والسجلات',
  'يصف الفهرس مجموعة قيود تاريخية متفرّقة، ويبين أن بعضَها نقل أكثر من مرة بين العربية اليهودية والعبرية والإنكليزية. تفهرس البطاقات المنتقاة هنا الشواهد مقترنة برقم السجل وتاريخ القيد.','دليل مجموعة وثائق');
 addIndexPages(source,sources);
 source(gubbay,'روبن غبّاي ووثائق التجارة والترجمة بحلب','لوسيان غبّاي، دراسة وثائق أسرته في حلب وبغداد وكلكتا',
  'https://avotaynuonline.com/2009/04/successful-quest-for-ancestors-in-aleppo-and-baghdad-and-for-kinsmen-in-calcutta-by-lucien-gubbay/',
  'قسما بدايات البحث وأصول الأسرة، والحاشية ٣ عن تسوية التركة التجارية',
  'يقابل المؤلف وثائق القنصلية مع قيد تسوية أعمال روبن التجارية وأخبار الأسرة. ويعين أقدم شخص وقف عليه من حَمَلة الاسم في حلب.','دراسة وثائق أسرية');
 source(consulate,'ست عائلات في تعداد القنصلية البريطانية بحلب','القنصلية البريطانية في حلب، رسالة إلى السفير جيرارد لوثر، ١٢ شباط ١٩١٠م',
  'https://aleppojews.co.il/wp-content/uploads/2024/11/Scan_Pic0017-1.pdf#page=1',
  'ص ١ من الصورة المنشورة، جدول أفراد الأسر المسجلين سنة ١٩٠٨م وفق تقرير القنصلية',
  'تذكر الرسالة ألقاب ست مجموعات في القيد القنصلي، وتفصل خبر المسجّلين باسم دويك وشهادات قيدهم في سنوات متفرّقة.','وثيقة قنصلية منشورة');
}

function addIndexPages(source,pages){
 for(const [key,url] of Object.entries(pages)){
  const [initial,offset]=key.split('-');
  const locator='اسم والد العريس يبدأ بحرف '+initial.toUpperCase()+' في الفهرس اللاتيني، النتائج بدءًا من '+digits(offset)+'. تذكر بطاقة العائلة رقم نتيجة العرض ورقم السجل وتاريخ القيد.';
  source(ref(key),'قيود زيجات حلب، الحرف '+initial.toUpperCase()+'، بدءًا من القيد المفهرس '+digits(offset),
   'مشروع التراث السفاردي، العرض البحثي في SephardicGen',url,locator,
   'يعرض هذا البحث أسماء من سجلات زيجات حلب. روجعت في البطاقات المختارة مقابلة التاريخين العبري والميلادي وموضع القيد في مجموعة بنيَاهو.','فهرس قيود زواج تاريخية');
 }
}

export function addMarriageIndexSupplement(source,pages){
 addIndexPages(source,Object.fromEntries(Object.entries(pages).filter(([key])=>!(key in sources))));
}

function person(given,father,surname,role,labels){
 const family=labels.get(surname)||surnameLabels.get(surname)||surname;
 const position=role==='groom'?'ابن':'ابنة';
 if(!given)return father?'اسم والد '+(role==='groom'?'العريس':'العروس')+' '+[father,family].filter(Boolean).join(' '):'';
 return [given,father?position+' '+father:'',family].filter(Boolean).join(' ');
}
function describe(row,labels=surnameLabels){
 const groom=person(row.groom,row.groomFather,row.groomSurname,'groom',labels);
 const bride=person(row.bride,row.brideFather,row.brideSurname,'bride',labels);
 const names=groom&&bride?'يضم القيد اسمَي '+groom+' و'+bride+'.':'يحفظ القيد '+(groom||bride)+'.';
 const label=row.side==='groom'?row.groomSurname:row.brideSurname;
 const reading=row.reading?' يسجل الفهرس احتمالًا في قراءة '+row.reading+'.':'';
 return names+' ويَرِد اللقب في الفهرس بصيغة '+label+'.'+reading;
}
const witnessRow=(row,labels=surnameLabels)=>w(ref(row.source),row.date,
 'سجل '+digits(row.register)+'، نتيجة البحث '+digits(row.row)+'، التاريخ العبري المفهرس '+digits(row.hebrewDate)+'. '+describe(row,labels));
export {registerGuide as marriageRegisterGuide,ref as marriageIndexRef,describe as describeMarriageRow,witnessRow as marriageRowWitness};
const together=(a,b)=>a.groomSurname===b.groomSurname&&a.groomFather&&a.groomFather===b.groomFather||
 a.brideSurname===b.brideSurname&&a.brideFather&&a.brideFather===b.brideFather;
function marriageProfile(entry){
 const [first,...later]=entry.rows;
 const firstWitness=witnessRow(first);
 const citations=entry.rows.map(row=>ref(row.source));
 const history=[h('أقدم قيد متاح في هذه المراجعة',
  'يؤرخ القيد في '+first.date+'. '+describe(first)+' يثبت المصدر التسمية في سياق المصاهرة، ويعين موقع الاسم في جانب '+(first.side==='groom'?'أهل العريس':'أهل العروس')+'.',
  citations[0],registerGuide)];
 if(later.length){
  let details=later.map(row=>'في '+row.date+'، '+describe(row)).join(' ');
  if(later.some(row=>together(first,row)))details+=' يتكرر اسم أحد الوالدين في أكثر من قيد، ويُقرأ هذا التكرار في ضوء تسمية كل زوجين على حدة.';
  history.push(h('قيود أخرى للمصاهرة',details,...citations.slice(1)));
 }
 const witnesses=[firstWitness,...later.map(row=>witnessRow(row))];
 const aliases=[...entry.aliases];
 const relatedFamilies=[...entry.links];
 let earliest=entry.earlier?firstWitness:undefined;

 if(entry.id==='gabbay-aleppo-merchant-family'){
  aliases.push('روبن غبّاي','Reuben Gubbay');
  witnesses.unshift(w(gubbay,'النصف الثاني من القرن الثامن عشر الميلادي','تضع الدراسة روبن غبّاي في حلب مترجمًا تجاريًا لشركة المشرق البريطانية، قبل نشاطه في التجارة لحسابه.'));
  earliest=witnesses[0];
  history.unshift(h('روبن غبّاي والعمل التجاري في حلب','يتتبّع لوسيان غبّاي أعمال روبن في الترجمة والتجارة من المراسلات القنصلية. ويذكر وثيقة تسوية حساب مع شريك حلبي بعد نحو ثلاث سنوات من وفاة روبن سنة ١٧٩٩م في القسطنطينية. وتسمّي شهادة القبر والده صلاح وتشير إلى منشئه البغدادي. وتضيف سجلات الزيجات أسماء أخرى حملت اللقب في القرن اللاحق.',gubbay));
 }
 if(entry.id==='dueck-aleppo-merchant-family'){
  aliases.push('Douek','دويك هكوهين');
  witnesses.push(w(consulate,'١٨٦١–١٩٠٥م، مجال القيود المذكور في الرسالة','يذكر تقرير ١٩١٠م صدور شهادات قيد لحاملي اسم Douek في هذه المدة، ووجود ١٩ منهم في قيد ١٩٠٨م.'));
  history.push(h('من سجل الزيجات إلى القيد القنصلي','يحفظ سجل الزيجات صيغة دويك المقرونة بهكوهين قبل تعداد القنصلية البريطانية. ويسمي التقرير حاملي الاسم في جدول ١٩٠٨م، ويذكر سجلات أقدم بين ١٨٦١ و١٩٠٥م. وتخص رواية الأصل الواردة فيه الفروع التي درسها القنصل للتحقق من سبب حمايتها.',consulate));
 }
 if(entry.id==='sassoon-aleppo-merchant-family'||entry.id==='lehi-marriage-aleppo-family'){
  const count=entry.id==='lehi-marriage-aleppo-family'?'شخصين':'أربعة أشخاص';
  const indexed=entry.id==='lehi-marriage-aleppo-family'?'Levy':'Sassoun';
  witnesses.push(w(consulate,'١٩٠٨م','يذكر جدول القنصلية البريطانية '+count+' تحت صيغة '+indexed+'.'));
  history.push(h('شاهد مستقل من تعداد القنصلية','تثبت رسالة القنصل البريطاني الصادرة سنة ١٩١٠م ظهور اسم '+indexed+' في قيد سنة ١٩٠٨م. ويساعد الرسم اللاتيني على مقابلة الاسم مع قيد الزيجات، فيما تظل هوية المسجّلين وصلتهم بحاملي الاسم في القيود الأخرى بحاجة إلى وثائق مسمّاة.',consulate));
 }
 if(entry.id==='batis-aleppo-merchant-family'){
  witnesses.push(w(consulate,'١٩٠٨م','يذكر جدول القنصلية البريطانية شخصًا واحدًا تحت صيغة Ptesh القريبة من Betesh في فهرس الزيجات.'));
  history.push(h('صيغ الاسم في الزيجات والقنصلية','يعرض فهرس الزيجات رسم Betesh، ويذكر جدول القنصلية في ١٩٠٨م شخصًا باسم Ptesh دون ذكر اسمه الأول في المقتطف المنشور. تساعد المقابلة على تعقب صيغ اللقب المتقاربة، وتبقى مطابقة الشخص المعني بالقيد القنصلي مع أصحاب القيود الأخرى مفتوحة.',consulate));
 }

 const label=entry.name.replace(' في سجلات الزيجات','');
 return {id:entry.id,name:entry.name,aliases,era:entry.new?2:['العهد العثماني'],occupation:[],
  desc:'يظهر اسم '+label+' في قيود مؤرخة من مجموعة زيجات حلب، مع ذكر الأسماء الشخصية وصلات المصاهرة التي يثبتها القيد.',
  witnesses,history,relatedFamilies,earliest,limits:entry.new?limits:undefined};
}

const prepared=entries.map(entry=>({isNew:entry.new,profile:marriageProfile(entry)}));
const consularProfiles=[
 ['shalan-consular','شعلان في سجل القنصلية',['Shalan','Shalam','شعلان'],'خمسة أشخاص','تورد النسخة المنشورة Shalan، وتظهر صيغة Shalam في نقل لاحق. وحُفظت صيغة الرسالة أساسًا للبحث.'],
 ['guebal-consular','غيبال في سجل القنصلية',['Guebal','غيبال','غِبال'],'أربعة عشر شخصًا','ورد اللقب بحروف لاتينية في الجدول. صيغة «غيبال» تقريب لصوته في الفهرس إلى أن يقابل بوثيقة تسمّيه بالعربية.'],
].map(([id,name,aliases,count,context])=>{
 const note='يذكر تعداد القنصلية البريطانية بحلب '+count+' ضمن هذا الاسم في قيد سنة ١٩٠٨م.';
 return {id:id+'-aleppo-family',name,aliases,era:3,occupation:[],desc:note,
  witnesses:[w(consulate,'١٩٠٨م',note)],
  history:[h('الاسم في قيد الرعايا بالقنصلية البريطانية','صدر التقرير في ١٢ شباط ١٩١٠م وأحال إلى من قُيدوا في ١٩٠٨م. '+context,consulate)],
  limits:'يتعلق العدد بمن شملهم القيد القنصلي. ويؤرخ التقرير هذه الصلة بالقنصلية الحلبية دون تفصيل تاريخ الإقامة أو تسمية الآباء والأبناء.'};
});

export const marriageRegisterAdditions=[...prepared.filter(e=>e.isNew).map(e=>e.profile),...consularProfiles];
export const marriageRegisterCorrections=Object.fromEntries(prepared.filter(e=>!e.isNew).map(e=>[e.profile.id,e.profile]));
