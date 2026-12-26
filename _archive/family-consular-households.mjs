import {section,witness} from './family-documentary-review.mjs';
import {italianFamilies,italianRevisions} from './family-consular-italian.mjs';
import {britishFamilies,britishRevisions} from './family-consular-british.mjs';

const italianArchive='https://www.archiviconsolari.it/';
const italianAuthor='الأرشيف القنصلي الإيطالي، فهرس شبكة القنصليات التاريخية';
const laidlaw='https://era.ed.ac.uk/server/api/core/bitstreams/f4cb3853-33a8-4a5d-80cf-487d05f5723b/content';
const laidlawAuthor='كريستين م. ليدلو، أطروحة مجتمعات شركة المشرق، جامعة إدنبرة، ٢٠٠٥م';
const itRef=slug=>'family-consular-italian-'+slug;
const ukRef=page=>'family-consular-british-'+page;
const ar=value=>String(value).replace(/\d/g,n=>'٠١٢٣٤٥٦٧٨٩'[n]);
const supplementaryItalian={
 'zalum-paolo':'بولس زلّوم، إقامته في حلب وزواجه من كليمنتينا جيرمان',
 'giorgio-zahur-sagiati':'جورج بن زهور سجّاتي في حلب',
 'molinari-luigi':'لويجي موليناري وإليزابيتا دوريغيلّو',
 'molinari-antonio-di-aleppo':'أنطونيو موليناري وأخوه لويجي',
 'molinari-tommaso':'توماسو موليناري وأبواه',
 'durighello-adelaide-in-ceccardi':'أديلايده دوريغيلّو وزوجها فرانشيسكو تشيكاردي',
 'shukr-allah-di-rizq-allah-huri':'شكر الله بن رزق الله حوري',
 'girardi-alfredo':'ألفريدو جيراردي، مولود في حلب',
 'gerardi-giulio':'جوليو جيراردي، سجل الجواز ١٣٥ لسنة ١٨٦٢م',
 'naum-assuad-di-fathalla':'نعوم أسود بن فتح الله، مولود في حلب',
 'marcopoli-vincenzo-e-c':'دار تجارة فينتشنزو ماركوبولي في حلب',
 'sola-michele':'ميكيلي بن غابرييلي سولا',
 'sola-deodato':'ديدواتو بن جوزيبي سولا',
 'sola-elia':'إيليا بن ميكيلي سولا، مقيم بحلب',
 'sola-giovanni':'جوفاني بن ميكيلي سولا، مقيم بحلب',
 'altaras-salomon-di-ezra-vita':'سليمان ألطراس، سجل الجواز ١٤٣ لسنة ١٨٤١م',
};
const britishPages={
 131:'عماد توماس فان ماسيغ وبداية سجل دار التجارة في حلب',
 231:'رسالة جاسبر شو عن وصول الأختين إلى حلب',
 232:'إليزابيث وثيوفيلا أوسغيت في رسالة من دار التجارة',
 233:'إقامة الأختين أوسغيت في حلب',
 234:'قدوم نيكولاس فان ماسيغ وأسرته إلى حلب',
 235:'شواهد وفيات أسر دار التجارة وتعاقب القنصلية الهولندية',
 236:'كولفيل بريدجر ومراسلات أهله من حلب',
 237:'صوفيا ماريا غوفيرتس وأبناء نيكولاس فان ماسيغ',
 238:'رسالة جون فان ماسيغ ومراسلات عن أسرة إدواردز',
 239:'مراسلات قدوم أسرة إدواردز وذكر إستر رولز',
 240:'إقامة هايز وفيرنون وبوث في دار التجارة',
 241:'توماس بوث ورحلته من حلب بعد الأزمة التجارية',
 242:'عائلة فان ماسيغ في سجل دار التجارة',
 243:'أسرة فان ماسيغ وزواج باركر وهايز وقدوم ناثانيال هارلي',
 244:'ناثانيال هارلي وتوماس فيرنون في حلب',
 245:'جرد روكسان فيرنون وشاهد حضور عبد الله زيادة',
 246:'بنات روكسان فيرنون وترتيبات العقد وشهادة عبد الله زيادة',
 247:'داود هايز ولويزا فيرنون وابنتاهما',
 248:'لويزا هايز وأبوت وزواج ماريان من جون باركر',
 250:'أسرة باركر وتوقيع يوسف أنطون أورطين على العقد',
 251:'إقامة أسرة باركر بين حلب وإنجلترا',
 252:'إدواردز وأختا باركر وزواج روبرت فوستر',
 253:'قيد زواج فوستر وقيد عماد موسى فيتا إفلاح',
 254:'أسرتا جون وروبرت أبوت في دفتر دار التجارة',
};

function italianEvidence(row){
 const [,,date,slug,where,note,heading,history,options={}]=row;
 const primary=itRef(slug);
 return {where,note,heading,primary,history,date,options,extra:(options.extra||[]).map(itRef)};
}

function britishEvidence(row){
 const [,,date,page,where,note,heading,history,options={}]=row;
 const primary=options.trade?'family-consular-trade-'+page:ukRef(page);
 return {where,note,heading,primary,history,date,options,extra:(options.extra||[]).map(ukRef)};
}

export function addConsularHouseholdSources(source){
 source('family-consular-italian-guide','أعلام حلب في فهرس القنصليات الإيطالية',italianAuthor,
  italianArchive+'aleppo/term/relatedAuthorities','فهرس الأعلام المرتبطين بمدينة حلب ضمن شبكة القنصليات التاريخية',
  'تحيل البطاقات إلى أسماء التجار والأسر والمقيمين وتذكر الحماية وتواريخ القيد والمولد والإقامة عند توفرها.','فهرس قنصلي');
 source('family-consular-british-guide','سجل حلب في دليل الأرشيف الوطني البريطاني','الأرشيف الوطني البريطاني',
  'https://www.nationalarchives.gov.uk/help-with-your-research/research-guides/birth-marriage-death-sea-or-abroad/',
  'سورية، حلب، سجل العماد والدفن، ١٧٥٦–١٨٠٠م، SP 110/70',
  'يعين الدليل رقم حفظ سجل حلب البريطاني. وتحيل بطاقات الأسر إلى مواضع نقله وقراءته في أطروحة ليدلو وإلى المراسلات التي توضح الوقائع.','دليل أرشيفي');
 const seen=new Set();
 for(const row of [...italianFamilies.map(([id,,...values])=>[id,...values]),...italianRevisions]){
  const {primary,where,note,heading}=italianEvidence(row);
  if(seen.has(primary))continue;
  seen.add(primary);
  source(primary,heading,italianAuthor,italianArchive+row[3],where,note,'قيد قنصلي مفهرس');
 }
 for(const [slug,title] of Object.entries(supplementaryItalian))
  source(itRef(slug),title,italianAuthor,italianArchive+slug,'بطاقة الشخص أو دار التجارة، قسم الوصف التاريخي',title,'قيد قنصلي مفهرس');
 for(const [page,title] of Object.entries(britishPages))
  source(ukRef(page),title,laidlawAuthor,laidlaw+'#page='+page,
   `ص ${ar(Number(page)-10)} المطبوعة، صفحة الملف ${ar(page)}`,title,'دراسة تنقل سجلات أرشيفية');
 source('family-consular-trade-315','إذن جون ميتفورد في جدول تجار المشرق',
  'د. سردار أوغلو، أطروحة تطور شبكات التجارة، جامعة برمنغهام، ٢٠١٩م',
  'https://etheses.bham.ac.uk/id/eprint/9262/1/Serdaroglu2019PhD.pdf#page=315',
  'ص ٢٩٤ المطبوعة، صفحة الملف ٣١٥، جدول ٣٨','يسمي الجدول جون ميتفورد في قيد ١٧١٠م ويذكر حلب وإزمير ضمن نطاق تجارته.','جدول أرشيفي منشور');
}

function asProfile(row,evidence){
 const {date,note,primary,heading,history,extra,options}=evidence(row);
 return {aliases:row[1],witnesses:[witness(primary,date,note)],history:[section(heading,history,primary,...extra)],
  occupation:options.occupation,relatedFamilies:options.related};
}

export const consularHouseholdAdditions=[[italianFamilies,italianEvidence],[britishFamilies,britishEvidence]].flatMap(([rows,evidence])=>
 rows.map(([id,name,...values])=>{
  const row=[id,...values];
  const {note}=evidence(row);
  return {...asProfile(row,evidence),id:id+'-consular-family',name,era:2,desc:note,
   limits:'يقتصر إثبات الصلة بحلب على ما يُذكر في القيد من إقامة أو مولد أو عمل أو مصاهرة. يُنسب التاريخ إلى الواقعة أو الوثيقة التي يحددها المصدر.'};
 }));

export const consularHouseholdCorrections=[[italianRevisions,italianEvidence],[britishRevisions,britishEvidence]].flatMap(([rows,evidence])=>
 rows.map(row=>{
  const profile=asProfile(row,evidence);
  return [row[0],{...profile,...(evidence(row).options.earlier?{earliest:profile.witnesses[0]}:{})}];
 }));
