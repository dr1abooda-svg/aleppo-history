import {readFileSync} from 'node:fs';
import {section,witness} from './family-documentary-review.mjs';
import {
 addMarriageIndexSupplement,marriageIndexRef,marriageRegisterGuide,describeMarriageRow,marriageRowWitness,
} from './family-marriage-registers.mjs';

const {sources,entries}=JSON.parse(readFileSync(new URL('family-marriage-followup-evidence.json',import.meta.url),'utf8'));
const labels=new Map(entries.flatMap(entry=>entry.aliases.map(alias=>[alias,entry.label])));
const ktiv1814='family-marriage-followup-ktiv-1814';
const einhorn1849='family-marriage-followup-einhorn-1849';
const benZvi1868='family-marriage-followup-benzvi-1868';
const date1814='٥ أيلول ١٨١٤م، الموافق ٢٠ إيلول ٥٥٧٤';
const date1849='٢ كانون الأول ١٨٤٩م، الموافق ١٧ كسليف ٥٦١٠';
const date1860='١٤ أيلول ١٨٦٠م، الموافق ٢٧ إيلول ٥٦٢٠';

export function addMarriageFollowupSources(source){
 addMarriageIndexSupplement(source,sources);
 source(ktiv1814,'عقد يسرائيل كياريا وسلطون حموي المؤرخ في حلب سنة ١٨١٤م',
  'المكتبة الوطنية الإسرائيلية، فهرس مشروع كتيف، مجموعة المخطوطات العبرية',
  'https://www.nli.org.il/he/discover/manuscripts/hebrew-manuscripts/itempage?docId=PNX_MANUSCRIPTS990003008670205171&scope=KTIV&vid=KTIV',
  'Ms. Heb. 8°901.1080، ورقة واحدة، ٢٠ إيلول ٥٥٧٤، حقول مكان الكتابة والأشخاص',
  'يحدد الفهرس حلب مكان تحرير العقد ويسمي يسرائيل بن يعقوب كياريا وسلطون بنت يوسف حموي والشاهدين أبراهام بينتو وحاييم أبراهام أشكنازي.',
  'عقد زواج تاريخي وفهرسته');
 source(einhorn1849,'عقد يهودا حدّاد وسنبل عينتابي المحرر في حلب سنة ١٨٤٩م',
  'مجموعة إسحاق أينهورن، وصف فهرس كتيف كما تنقله منصة زخُور',
  'https://zakhor.ai/es/pieces-archives/ktiv-990003032760205171',
  'Einhorn Ms. 123، المعرّف 990003032760205171، ١٧ كسليف ٥٦١٠، أسماء طرفي العقد والشهود',
  'يذكر وصف القطعة عقد يهودا بن مناحيم حدّاد وسنبل بنت أبراهام عينتابي، ويسمي أبراهام ديّان وشالوم بن إسحاق مزراحي شاهدين. تتوافق الأسماء والتاريخ مع نتيجة ١٢ في صفحة الحرف H من سجل ٤٣٧٣٩.',
  'عقد زواج تاريخي وفهرسته');
 source(benZvi1868,'إثبات عقد إلياهو حموي ونِراز سوير بعد فقدان الأصل',
  'معهد بن تسفي، عبر فهرس مشروع كتيف',
  'https://www.nli.org.il/he/discover/manuscripts/hebrew-manuscripts/itempage?docId=PNX_MANUSCRIPTS990003020560205171&scope=KTIV&vid=KTIV',
  'KET 677، وصف الورقة المؤرخة سنة ٥٦٢٨ وبيان تاريخ أصلها، ٢٧ إيلول ٥٦٢٠',
  'يعرّف الفهرس الوثيقة المحفوظة بأنها إثبات لعقد سابق بعد فقده. وتذكر البطاقة اسمَي إلياهو بن عزرا حموي ونِراز بنت إسحاق يوسف سوير.',
  'عقد زواج تاريخي وفهرسته');
}

const limits='تؤرخ الشواهد ورود الاسم في سجل المصاهرة. تحتفظ البطاقة بصيغ الألقاب المركبة كما وردت، وتستعمل الأسماء العربية للبحث إلى جانب الرسم اللاتيني المفهرس. وتثبت درجة القرابة عندما يصرح بها القيد.';
const ownSurname=row=>row.side==='groom'?row.groomSurname:row.brideSurname;
const parentName=row=>row.side==='groom'?row.groomFather:row.brideFather;
const describe=row=>describeMarriageRow(row,labels);
const rowWitness=row=>marriageRowWitness(row,labels);
const eraFor=entries=>entries.some(row=>row.iso<'1900')?2:3;
const editorial={
 'abadi-barmuk-marriage-followup-family':['اسم حبيب في قيدين',
  'يظهر حبيب والدًا لصالحة باسم عبّادي برموك سنة ١٨٥٦م، كما يظهر اسم حبيب والدًا لإسحاق باسم عبّادي برموك في القيد اللاحق سنة ١٨٦٤م، برسم Bermok. ويمكن مقابلة القيدين لتتبّع الاسم الأبوي وصيغ اللقب.',['m-1','a-101']],
 'haluf-hacohen-marriage-followup-family':['أبراهام ووالده في تعليق السجل',
  'يضيف تعليق قيد رِنّا سنة ١٨٤٩م اسم جدها من جهة أبيها، الحاخام خلّوف هكوهين من أنطاكية. ويذكر السجل أبراهام والدًا لها. ويرد اسم أبراهام أيضًا والدًا لسارة في عقد سنة ١٨٥٨م تحت الرسم نفسه.',['n-1','s-51']],
 'hamui-nakash-marriage-followup-family':['ثلاث زيجات يُذكر فيها اسم شلومو',
  'يظهر اسم شلومو والدًا لدينا في قيد ١٨٦٠م، ووالدًا لإسحاق معتوق في قيد ١٨٦٢م، ووالدًا لدينا في قيد آخر من ١٨٦٦م. والعقد الرابع يذكر الأب بنيامين في جانب صالحة، برسم حموي نقّاش بدل نقّاش حموي.',['h-151','n-1','a-151','h-51']],
 'korda-marriage-followup-family':['نسبة إلى كلس في تعليق القيد',
  'يربط التعليق القيد بكلس، ويذكر أن صيغة Kreidi قد تخص العائلة نفسها. يظهر الاسم الأساسي في هذا العقد برسم Korda، وتظل قراءة الرسم الآخر مرجّحة بحسب المعلّق.',['k-1']],
 'masri-hemsani-marriage-followup-family':['مصاهرة طرفين يحملان اللقب المركّب',
  'يظهر مردخاي ابن إسحاق وليئا ابنة شاؤول كلاهما برسم مصري حمصاني في قيد ٥ كانون الثاني ١٨٥٨م. ويذكر السجل أيضًا يوسف وإسحاق باسم رجل والد لهما هو هارون، في قيدَي ١٨٥٥ و١٨٦١م.',['m-1','m-101']],
 'sutton-rabia-marriage-followup-family':['بئيري في وصف والد العروس',
  'يضيف تعليق القيد أن يوسف والد بسمة كان يعرف أيضًا باسم بئيري. وتثبت خانة العروس صيغة أشكنازي، بينما تحمل جهة العريس صيغة ستّون رابيا.',['s-1']],
};

function profile(entry){
 const [first,...later]=entry.rows;
 const firstWitness=rowWitness(first);
 const names=entry.rows.map(ownSurname);
 const otherForms=names.filter((name,index)=>name!==names[0]&&names.indexOf(name)===index);
 const side=entry.aliases.includes(first.groomSurname)&&entry.aliases.includes(first.brideSurname)
  ?'جهتي العروس والعريس':first.side==='groom'?'جهة العريس':'جهة العروس';
 const history=[section('الاسم في قيد المصاهرة',
  `في ${first.date}، ${describe(first)} يرد الاسم في ${side} من القيد.`,
  marriageIndexRef(first.source),marriageRegisterGuide)];
 if(later.length){
  history.push(section('قيود أخرى للمصاهرة',
   later.map(row=>`في ${row.date}، ${describe(row)}`).join(' '),
   ...later.map(row=>marriageIndexRef(row.source))));
 }
 const repeatedParent=later.find(row=>ownSurname(row)===ownSurname(first)&&parentName(row)===parentName(first));
 if(repeatedParent){
  history.push(section('تكرار اسم أحد الوالدين',
   `تظهر صيغة ${ownSurname(first)} واسم ${parentName(first)} في جانب أحد الزوجين في قيد ${first.date} وقيد ${repeatedParent.date}. يتيح الاسمان مقابلة القيدين وقراءة الأسماء الشخصية لكل طرف منهما.`,
   marriageIndexRef(first.source),marriageIndexRef(repeatedParent.source)));
 }
 if(otherForms.length){
  history.push(section('صيغ الاسم في الفهرس',
   `تقابل الصيغة ${names[0]} صيغًا أخرى في القيود المختارة هي ${otherForms.join('، ')}. يعرض الدليل كل صيغة مع القيد الذي وردت فيه.`,
   ...entry.rows.map(row=>marriageIndexRef(row.source))));
 }
 if(entry.id==='lehi-marriage-aleppo-family'||entry.id==='cohen-aleppo-merchant-family'||entry.id==='halevi-marriage-followup-family'){
  history.push(section('معنى الصيغة في القيد',
   'قد يرد وصف هاليفي أو هكوهين جزءًا من اسم مقيّد أو دلالةً على صفة دينية موروثة. تُقرأ الصيغة مع الاسم الكامل واسم الوالد في كل قيد، وتظل صلة البيوت الواردة بهذه الصفة بحاجة إلى شاهد يثبتها.',
   marriageRegisterGuide,marriageIndexRef(first.source)));
 }
 if(editorial[entry.id]){
  const [heading,note,refs]=editorial[entry.id];
  history.push(section(heading,note,...refs.map(marriageIndexRef)));
 }
 const era=eraFor(entry.rows);
 return {
  id:entry.id,name:entry.name,aliases:entry.aliases,era:entry.new?era:[era===2?'العهد العثماني':'القرن العشرون'],
  desc:describe(first),witnesses:entry.rows.map(rowWitness),history,relatedFamilies:entry.links,
  earliest:entry.earlier?firstWitness:undefined,limits:entry.new?limits:undefined,
 };
}

function manuscript(id,source,date,heading,note,text,aliases,relatedFamilies=[],earlier=false){
 const item=witness(source,date,note);
 return [id,{witnesses:[item],earliest:earlier?item:undefined,aliases,relatedFamilies,
  history:[section(heading,text,source)],era:['العهد العثماني']}];
}

export const marriageFollowupAdditions=entries.filter(entry=>entry.new).map(profile);
export const marriageFollowupCorrections=[
 ...entries.filter(entry=>!entry.new).map(entry=>[entry.id,profile(entry)]),
 manuscript('ashkenazi-marriage-aleppo-family',ktiv1814,date1814,'حاييم أبراهام أشكنازي شاهدًا في ١٨١٤م',
  'يسمي فهرس عقد كياريا وحموي حاييم أبراهام أشكنازي شاهدًا في عقد حُرّر بحلب في ٢٠ إيلول ٥٥٧٤.',
  'توثق بطاقة الحفظ اسم الشاهد ورقم المخطوط ومكان الكتابة. ويظهر أشكنازي في موضع آخر من سجل المصاهرة في ١٨٤٩م، بعد الشاهد المؤرّخ في أيلول ١٨١٤م.',
  ['حاييم أبراهام أشكنازي','Haim Abraham Ashkenazi','חיים אברהם אשכנזי'],['kayaria-contract-aleppo-family','hamui-marriage-aleppo-family'],true),
 manuscript('kayaria-contract-aleppo-family',ktiv1814,date1814,'تحديد يوم عقد يسرائيل كياريا',
  'تصف بطاقة المخطوط يسرائيل بن يعقوب من بيت كياريا عريسًا في عقد حرر في حلب.',
  'تعين بطاقة الحفظ تاريخ الوثيقة في ٢٠ إيلول ٥٥٧٤، الموافق ٥ أيلول ١٨١٤م. وتسمي سلطون بنت يوسف حموي عروسًا وأبراهام بينتو وحاييم أبراهام أشكنازي شاهدين.',
  ['يسرائيل بن يعقوب دِبِن كياريا','ישראל בן יעקב דבן קאייריה','Kayaria'],['hamui-marriage-aleppo-family'],true),
 manuscript('hamui-marriage-aleppo-family',ktiv1814,date1814,'اسم سلطون حموي وتاريخ عقدها',
  'تورد بطاقة الحفظ سلطون بنت يوسف حموي عروسًا ليِسرائيل بن يعقوب كياريا في حلب، وتحدد يوم العقد في أيلول ١٨١٤م.',
  'يتيح رقم المخطوط مقارنة ذكر سلطون في الفهرس المصور مع أسماء حموي في سجلات المعاملات اللاحقة. ويعود تاريخ ٥ أيلول إلى تحويل ٢٠ إيلول ٥٥٧٤ الوارد في وصف المخطوط.',
  ['سَلطون بنت يوسف حموي','סלטון בת יוסף חמווי'],['kayaria-contract-aleppo-family'],true),
 manuscript('pinto-aleppo-merchant-family',ktiv1814,date1814,'أبراهام بينتو في عقد كياريا وحموي',
  'تسمي الفهرسة أبراهام بينتو شاهدًا في عقد زواج يسرائيل كياريا وسلطون حموي في حلب.',
  'يضيف العقد شاهدًا مؤرخًا من ١٨١٤م إلى التراجم التجارية لبيت بينتو والحضور الأسبق للاسم، ويذكر إلى جانبه الشاهد حاييم أبراهام أشكنازي.',
  ['أبراهام بينتو','Abraham Pinto','אברהם פינטו'],['ashkenazi-marriage-aleppo-family','kayaria-contract-aleppo-family']),
 manuscript('dayan-aleppo-family',einhorn1849,date1849,'أبراهام ديّان في شهادة عقد سنة ١٨٤٩م',
  'يذكر وصف عقد محفوظ في مجموعة أينهورن أبراهام ديّان شاهدًا على زواج يهودا بن مناحيم حدّاد من سنبل بنت أبراهام عينتابي.',
  'تتفق فهرسة طرفي العقد وتاريخه مع نتيجة البحث رقم ١٢ في صفحة الحرف H من سجل ٤٣٧٣٩. ويذكر وصف المخطوط اسمَي أبراهام ديّان وشالوم بن إسحاق مزراحي في خانة الشهود.',
  ['أبراهام ديّان','Abraham Dayan','אברהם דיין'],['haddad-marriage-aleppo-family','ayntabi-aleppo-family-index'],true),
 manuscript('haddad-marriage-aleppo-family',einhorn1849,date1849,'أسماء الشهود في وصف مخطوط أينهورن',
  'يسمي وصف المخطوط يهودا بن مناحيم حدّاد وسنبل بنت أبراهام عينتابي، في عقد حلب المؤرّخ في ١٧ كسليف ٥٦١٠.',
  'يعرف الوصف بأبراهام ديّان وشالوم بن إسحاق مزراحي شاهدين. وتطابق فهرسة العقد المؤرخة اسمَي طرفيه الواردين في سجل ٤٣٧٣٩.',
  ['يهودا بن مناحيم حدّاد','יהודה בן מנחם חדד'],['ayntabi-aleppo-family-index','dayan-aleppo-family']),
 manuscript('ayntabi-aleppo-family-index',einhorn1849,date1849,'سنبل بنت أبراهام عينتابي في محفوظات أينهورن',
  'ترد سنبل بنت أبراهام عينتابي عروسًا ليهودا بن مناحيم حدّاد في عقد حلبي مؤرخ في ٢ كانون الأول ١٨٤٩م.',
  'يفصّل وصف العقد اسمَي الشاهدين أبراهام ديّان وشالوم بن إسحاق مزراحي. ويتيح رقم الحفظ مقابلة المخطوط بقيد السجل المفهرس للعروسين.',
  ['سنبل بنت أبراهام عينتابي','סנבול בת אברהם ענתבי'],['haddad-marriage-aleppo-family','dayan-aleppo-family']),
 manuscript('mizrahi-marriage-aleppo-family',einhorn1849,date1849,'شالوم مزراحي شاهدًا في عقد حدّاد وعينتابي',
  'يسمي وصف المخطوط شالوم بن إسحاق مزراحي شاهدًا على عقد يهودا حدّاد وسنبل عينتابي في حلب سنة ١٨٤٩م.',
  'يعيّن الوصف دور شالوم في العقد واسم والده ومكان الكتابة. وبهذا يمكن مقابلة الشاهد مع الأسماء الأخرى الواردة بصيغة مزراحي في سجلات المصاهرة.',
  ['شالوم بن إسحاق مزراحي','שלום בן יצחק מזרחי'],['haddad-marriage-aleppo-family','ayntabi-aleppo-family-index']),
 manuscript('hamui-marriage-aleppo-family',benZvi1868,date1860,
  'عقد إلياهو حموي ونِراز سوير وإثباته من جديد',
  'تسمي بطاقة النَّسخة المُثبتة لاحقًا إلياهو بن عزرا حموي ونِراز بنت إسحاق يوسف سوير، وتؤرخ أصل العقد في ٢٧ إيلول ٥٦٢٠ بالتقويم العبري.',
  'يرد في الفهرس تاريخان لعقد واحد. يتعلق ٢٧ إيلول ٥٦٢٠ بالأصل المفقود، وتشير سنة ٥٦٢٨ إلى الوثيقة البديلة المحفوظة في معهد بن تسفي. وتثبت البطاقة صلة إلياهو بوالده عزرا واسم والد نِراز.',
  ['إلياهو بن عزرا حموي','אליאו בן עזרא חמווי'],['swed-marriage-aleppo-family']),
 manuscript('swed-marriage-aleppo-family',benZvi1868,date1860,
  'نِراز سوير في الوثيقة التي حلّت محل العقد المفقود',
  'يورد الفهرس العروس نِراز بنت إسحاق يوسف باسم سوير مع إلياهو بن عزرا حموي.',
  'تحفظ النسخة البديلة ذكر العقد الأول وتاريخه، وترد صيغة اللقب סוויר في وصفها. وهو رسم ينبغي تتبعه إلى جانب سويد، فيما يبقى ضبط صلته بسائر الفروع رهنًا بقرائن أخرى.',
  ['نِراز بنت إسحاق يوسف سوير','סוויר'],['hamui-marriage-aleppo-family']),
];
