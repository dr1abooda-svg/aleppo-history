import {section,witness} from './family-documentary-review.mjs';
import {churchInscriptions} from './family-inscription-churches.mjs';
import {churchyardInscriptions,inscriptionRevisions} from './family-inscription-churchyard.mjs';
import {cemeteryInscriptions} from './family-inscription-cemetery.mjs';

const author='رافي كورتوشيان، نقوش حلب، مؤسسة أبحاث العمارة الأرمنية، يريفان، ٢٠١٣م';
const publication='https://raa-am.org/en/the-inscriptions-of-aleppo/';
const pdf='https://raa-am.org/wp-content/uploads/2022/10/'+encodeURIComponent('ՀԱԼԵՊԻ-ԱՐՁԱՆԱԳՐՈՒԹՅՈՒՆՆԵՐԸ.pdf');
const ar=value=>String(value).replace(/\d/g,n=>'٠١٢٣٤٥٦٧٨٩'[n]);
const ref=id=>'family-inscriptions-'+id;
const archivePlace=page=>{
 if(page>=182)return 'مقبرة العزيزية';
 if(page>=154)return 'رحبة كنيستي السيدة والأربعين شهيدًا';
 if(page>=99)return 'كنيسة الأربعين شهيدًا';
 return 'كنيسة السيدة في الصليبة';
};

const extraPageDescriptions={
 100:'تعقيب كورتوشيان على اختلاف قراءة لوحة الرئيس عيسى وتاريخها، مع خبر إضافي من تقييد سنة ١٥٠٠م.',
 138:'نقش كيفورك دير كيفوركيان وتعليق على نسبه وأعماله في رحبة الكنائس.',
 146:'نقش كأس فارده خانجيان لأخويها والقراءات المختلفة لهذه الكتابة.',
 157:'لوحات مقر الأبرشية وذكر كيفورك حفيد مارغار.',
 161:'شاهد نيشان ساغاتليان وتعليق يذكر أفراد الأسرة وصلاتها.',
 163:'شواهد الرحبة ونقول عن نشاط تجارها وكهنتها وصلاتهم بالأسر.',
 165:'شواهد الرحبة وفيها خاتون وزوجها الصائغ وساهاك شاهفكيليان.',
 166:'تراجم كارابيت كيشكيكيان وصوفيا شاهفكيليان وإسكندر كاراجيان.',
 167:'لوحات الرحبة وتراجم إسكندر كاراجيان وهوفانيس طوبجيان وأفيديس دبّاغ ورزق الله خانجيان.',
 168:'شواهد إضافية على رزق الله خانجيان وفاهان توماسيان وهاروتيون يسايان.',
 202:'شواهد العزيزية المتأخرة، ومنها قيد بوغوس بن أراكل بورستانكاتس.',
 203:'شواهد العزيزية المتأخرة، ومنها قيد مكرتيش بن ميناس بورستانكاتس.',
};
const additions=[...churchInscriptions,...churchyardInscriptions,...cemeteryInscriptions];
const locationOf=page=>page>=182?[]:[page>=99&&page<154?'forty-martyrs':'jdayde'];

export function addInscriptionSources(source){
 source(ref('guide'),'نقوش حلب لرافي كورتوشيان',author,publication,
  'فهرس الناشر للجزء السادس عشر، وفهرس الأعلام في ص ٥٩٥–٦٤٠ من الكتاب',
  'جمع الفهرس أكثر من ٢٥٠٠ نقش من مباني حلب ومقابرها وأدواتها الكنسية. تنقل البطاقات من قراءة النقش ومن التعليق الذي يحدد موضعه ويذكر القراءات السابقة عند اختلافها.','فهرس نقوش');
 for(const [page,number,id,, , ,title,note] of [...additions,...inscriptionRevisions]){
  source(ref(id),title,author,pdf+'#page='+page,
   `${archivePlace(page)}، ص ${ar(page-1)} المطبوعة، النقش ${number}، صفحة الملف ${ar(page)}`,
   note,'نقش منشور');
 }
 for(const [page,description] of Object.entries(extraPageDescriptions)){
  source(ref('page-'+page),'نقوش وتعليقات في ص '+ar(Number(page)-1),author,pdf+'#page='+page,
   `${archivePlace(Number(page))}، ص ${ar(Number(page)-1)} المطبوعة، صفحة الملف ${ar(page)}`,
   description,'نقش منشور');
 }
}

function profileOf(row){
 const [page,,id,,aliases,date,title,note,history,options={}]=row;
 const primary=ref(id);
 return {
  aliases,
  witnesses:[witness(primary,date,note)],
  history:[section(title,history,primary,...(options.extra||[]).map(page=>ref('page-'+page)))],
  relatedFamilies:options.related,
  occupation:options.occupation,
  place:locationOf(page),
 };
}

export const inscriptionAdditions=additions.map(row=>{
 const [page,,id,name,,,,desc,,options={}]=row;
 const era=options.era??(page===99?1:2);
 const related=options.articles||(page>=182?[]:[page>=99?'forty-martyrs-cathedral':'armenian-virgin-jdayde']);
 const limits=page>=182
  ?'يثبت الشاهد تاريخ الوفاة أو ورود الاسم في مقبرة العزيزية. وتُذكر صلة القرابة أو البلدة كما وردت في النقش وقراءته المنشورة.'
  :'يخص أقدم شاهد هنا الأشخاص المسمّين. والتاريخ للنقش أو الواقعة التي يعيّنها المصدر، وتُذكر القراءة المختلفة حين ينقلها الفهرس.';
 return {...profileOf(row),id:id+'-inscriptions-family',name,era,desc,limits,related};
});

export const inscriptionCorrections=inscriptionRevisions.map(row=>{
 const [, ,id,,,,,,,options={}]=row;
 const profile=profileOf(row);
 return [id,{...profile,...(options.earlier?{earliest:profile.witnesses[0]}:{})}];
});
