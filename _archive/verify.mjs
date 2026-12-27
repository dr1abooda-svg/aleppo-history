import {articles as A, points as P, media as M, sources as S, records as R, events, gaps, pairs, testimonies} from './catalog.mjs';
import {familyEditions} from './family-documentary-review.mjs';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const pages=fs.readdirSync('.').filter(f=>f.endsWith('.html'));
const htmlByPage=new Map(pages.map(page=>[page,fs.readFileSync(page,'utf8')]));
const localFiles=new Set([...fs.readdirSync('.'),...fs.readdirSync('assets').map(name=>'assets/'+name)]);
const text=f=>htmlByPage.get(f)??fs.readFileSync(f,'utf8');
const seen=new Set(['index.html']), map=text('sitemap.xml');
const base='https://dr1abooda-svg.github.io/aleppo-history/';
let total=0;
const related=new Set();
const batches=new Map();
for(const a of Object.values(A)){
 assert(a.summary&&a.batch&&a.paras.length>=3&&a.paras[0].refs.length>0,a.id);
 batches.set(a.batch,(batches.get(a.batch)||0)+1);
 const html=text('article-'+a.id+'.html');
 if(a.summary)assert(html.includes('id="study"')&&html.includes('id="reading"'),a.id);
 const comparison=html.match(/compare\.html\?a=([\w-]+)&amp;b=([\w-]+)/);
 if(comparison)assert(S[comparison[1]]&&S[comparison[2]]&&comparison[1]!==comparison[2],a.id);
 for(const p of a.paras){assert(p.refs.length&&p.text);for(const ref of p.refs){assert(S[ref],ref);related.add(ref)}}
 for(const id of a.photos){assert(M[id]);related.add(id)}
 for(const id of a.place)assert(P[id]);
}
assert.deepEqual([...batches.keys()],Array.from({length:batches.size},(_,i)=>String(i+1)));
assert([...batches.values()].every(count=>count===50),'Every published batch must have 50 complete articles');
assert.equal(new Set(Object.values(A).map(a=>a.title)).size,Object.keys(A).length,'Duplicate title');
const {west,east,south,north}=JSON.parse(text('_archive/map-bounds.json'));
for(const [id,p] of Object.entries(P)){
 assert(Object.values(A).some(a=>a.place.includes(id)),id);
 assert(p.lon>west&&p.lon<east&&p.lat>south&&p.lat<north,'Map point outside coverage: '+id);
}
const familyNames=new Set();
const hijriYear=date=>Number(date.match(/^([٠-٩]{3,4})هـ/u)?.[1].replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
for(const r of Object.values(R)){
 assert(r.refs.length&&r.refs.every(x=>S[x])&&r.related.every(x=>A[x]),r.id);
 for(const x of r.place||[])assert(P[x],r.id);
 for(const w of r.witnesses||[])assert(w.date&&w.note&&r.refs.includes(w.ref),r.id);
 if(r.earliest){
  assert(r.witnesses?.some(w=>w.date===r.earliest.date&&w.ref===r.earliest.ref),r.id);
  const year=hijriYear(r.earliest.date);
  if(Number.isFinite(year))assert(!r.witnesses.some(w=>hijriYear(w.date)<year),'Earlier Hijri witness: '+r.id);
 }
 for(const section of r.history||[])assert(section.heading&&section.text&&section.refs.length&&section.refs.every(ref=>r.refs.includes(ref)),r.id);
 for(const id of r.relatedFamilies||[])assert(id!==r.id&&R[id]?.kind==='أسرة',r.id+' -> '+id);
 if(r.kind==='شاهد عائلي')assert(r.relatedFamilies?.length===1&&r.refs.every(ref=>R[r.relatedFamilies[0]].refs.includes(ref)),r.id);
 if(r.kind==='أسرة'){
  assert(r.history?.length,'Missing family history: '+r.id);
  const name=r.name.normalize('NFKC').replace(/[\u0640\u064b-\u065f\u0670]/g,'')
   .replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').trim().replace(/^ال/,'');
  assert(name&&!familyNames.has(name),'Duplicate family name: '+r.name);
  familyNames.add(name);
  if(r.familyUpdate)assert(['waqf-new','waqf-updated'].includes(r.familyUpdate)&&r.earliest&&r.history?.length,r.id);
  if(r.familyReview)assert(['city-new','city-updated'].includes(r.familyReview)&&r.witnesses?.length&&r.history?.length,r.id);
  if(r.familyDocumentary)assert(['documentary-new','documentary-updated'].includes(r.familyDocumentary)&&r.earliest&&r.history?.length,r.id);
  if(r.familyProfessions)assert(['professions-new','professions-updated'].includes(r.familyProfessions)&&r.earliest&&r.history?.length,r.id);
  if(r.familyYearbook)assert(['yearbook-new','yearbook-updated'].includes(r.familyYearbook)&&r.earliest&&r.history?.length,r.id);
  if(r.familyCommerce)assert(['commerce-new','commerce-updated'].includes(r.familyCommerce)&&r.earliest&&r.history?.length,r.id);
  if(r.familyCourt)assert(['court-new','court-updated'].includes(r.familyCourt)&&r.earliest&&r.history?.length,r.id);
  if(r.familyWorkshops)assert(['workshops-new','workshops-updated'].includes(r.familyWorkshops)&&r.earliest&&r.history?.length,r.id);
  if(r.familyMarriage)assert(['marriage-new','marriage-updated'].includes(r.familyMarriage)&&r.earliest&&r.history?.length,r.id);
  if(r.familyEarly)assert(['early-new','early-updated'].includes(r.familyEarly)&&r.earliest&&r.history?.length,r.id);
  if(r.familyBiographies)assert(['biographies-new','biographies-updated'].includes(r.familyBiographies)&&r.earliest&&r.history?.length,r.id);
  if(r.familyHouseholds)assert(['households-new','households-updated'].includes(r.familyHouseholds)&&r.earliest&&r.history?.length,r.id);
  if(r.familyInscriptions)assert(['inscriptions-new','inscriptions-updated'].includes(r.familyInscriptions)&&r.earliest&&r.history?.length,r.id);
  if(r.familyConsularHouseholds)assert(['consular-households-new','consular-households-updated'].includes(r.familyConsularHouseholds)&&r.earliest&&r.history?.length,r.id);
  if(r.familyPressDirectory)assert(['press-directory-new','press-directory-updated'].includes(r.familyPressDirectory)&&r.earliest&&r.history?.length,r.id);
  if(r.familyMaqsoud)assert(['maqsoud-new','maqsoud-updated'].includes(r.familyMaqsoud)&&r.earliest&&r.history?.length,r.id);
  if(r.familyMarriageFollowup)assert(['marriage-followup-new','marriage-followup-updated'].includes(r.familyMarriageFollowup)&&r.earliest&&r.history?.length,r.id);
  if(r.familyDirectory1945)assert(['directory-1945-new','directory-1945-updated'].includes(r.familyDirectory1945)&&r.earliest&&r.history?.length,r.id);
  if(r.familyLateOttoman)assert(['late-ottoman-new','late-ottoman-updated'].includes(r.familyLateOttoman)&&r.earliest&&r.history.length,r.id);
  if(r.familyEarlySalname)assert(['early-salname-new','early-salname-updated'].includes(r.familyEarlySalname)&&r.earliest&&r.history.length,r.id);
  if(r.familyOttomanHouseholds)assert(['ottoman-households-new','ottoman-households-updated'].includes(r.familyOttomanHouseholds)&&r.earliest&&r.history.length,r.id);
  if(r.familyTradeDirectories)assert(['trade-directories-new','trade-directories-updated'].includes(r.familyTradeDirectories)&&r.earliest&&r.history.length,r.id);
  if(r.familySchoolCivic)assert(['school-civic-new','school-civic-updated'].includes(r.familySchoolCivic)&&r.earliest&&r.history.length,r.id);
  if(r.familyEducationElections)assert(['education-elections-new','education-elections-updated'].includes(r.familyEducationElections)&&r.earliest&&r.history.length,r.id);
  if(r.familyNeighborhoodHistories)assert(['neighborhood-histories-new','neighborhood-histories-updated'].includes(r.familyNeighborhoodHistories)&&r.earliest&&r.history.length,r.id);
  if(r.familyEarlyModernHistories)assert(['early-modern-histories-new','early-modern-histories-updated'].includes(r.familyEarlyModernHistories)&&r.earliest&&r.history.length,r.id);
  if(r.familyKunuzAlDhahab)assert(['kunuz-al-dhahab-new','kunuz-al-dhahab-updated'].includes(r.familyKunuzAlDhahab)&&r.earliest&&r.history.length,r.id);
  if(r.familyBughyatAlTalab)assert(['bughyat-al-talab-new','bughyat-al-talab-updated'].includes(r.familyBughyatAlTalab)&&r.earliest&&r.history.length,r.id);
  if(r.familyAdimUrbanHistories)assert(['adim-urban-histories-new','adim-urban-histories-updated'].includes(r.familyAdimUrbanHistories)&&r.earliest&&r.history.length,r.id);
  if(r.familyMunajjidKoussa)assert(['munajjid-koussa-new','munajjid-koussa-updated'].includes(r.familyMunajjidKoussa)&&r.earliest&&r.history.length,r.id);
  if(r.familyMunajjidKoussaFollowup)assert(['munajjid-koussa-followup-new','munajjid-koussa-followup-updated'].includes(r.familyMunajjidKoussaFollowup)&&r.earliest&&r.history.length,r.id);
  if(r.familySalibaClaims)assert(['saliba-claims-new','saliba-claims-updated'].includes(r.familySalibaClaims)&&r.earliest&&r.history.length,r.id);
  if(r.familyMunajjidKoussaDossiers)assert(r.familyMunajjidKoussaDossiers==='munajjid-koussa-dossiers-updated'&&r.earliest&&r.history.length,r.id);
  if(r.familyMunajjidKoussaResearch)assert(['munajjid-koussa-research-new','munajjid-koussa-research-updated'].includes(r.familyMunajjidKoussaResearch)&&r.earliest&&r.history.length,r.id);
  if(r.familyAvarizHouses)assert(['avariz-houses-new','avariz-houses-updated'].includes(r.familyAvarizHouses)&&r.earliest&&r.history.length,r.id);
  if(r.familyConsularCivil)assert(['consular-civil-new','consular-civil-updated'].includes(r.familyConsularCivil)&&r.earliest&&r.history.length,r.id);
  if(r.familyConsularKinship)assert(['consular-kinship-new','consular-kinship-updated'].includes(r.familyConsularKinship)&&r.earliest&&r.history.length,r.id);
  if(r.familyChanceryRegisters)assert(['chancery-registers-new','chancery-registers-updated'].includes(r.familyChanceryRegisters)&&r.earliest&&r.history.length,r.id);
  if(r.familyOrientalDirectory1907)assert(['oriental-directory-1907-new','oriental-directory-1907-updated'].includes(r.familyOrientalDirectory1907)&&r.earliest&&r.history.length,r.id);
  if(r.familyMigrationKinship)assert(['migration-kinship-new','migration-kinship-updated'].includes(r.familyMigrationKinship)&&r.earliest&&r.history.length,r.id);
  if(r.familyManuscriptOwnership)assert(['manuscript-ownership-new','manuscript-ownership-updated'].includes(r.familyManuscriptOwnership)&&r.earliest&&r.history.length,r.id);
  if(r.familyJudicialHouseholds)assert(['judicial-households-new','judicial-households-updated'].includes(r.familyJudicialHouseholds)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbagh)assert(['hizam-sabbagh-new','hizam-sabbagh-updated'].includes(r.familyHizamSabbagh)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghArchives)assert(['hizam-sabbagh-archives-new','hizam-sabbagh-archives-updated'].includes(r.familyHizamSabbaghArchives)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoWaqfHouses)assert(['aleppo-waqf-houses-new','aleppo-waqf-houses-updated'].includes(r.familyAleppoWaqfHouses)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoTelegramRecords)assert(['aleppo-telegram-records-new','aleppo-telegram-records-updated'].includes(r.familyAleppoTelegramRecords)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoLibraryWitnesses)assert(['aleppo-library-witnesses-new','aleppo-library-witnesses-updated'].includes(r.familyAleppoLibraryWitnesses)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoHouseholdAlbums)assert(['aleppo-household-albums-new','aleppo-household-albums-updated'].includes(r.familyAleppoHouseholdAlbums)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoEpitaphs)assert(['aleppo-epitaphs-new','aleppo-epitaphs-updated'].includes(r.familyAleppoEpitaphs)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghDeep)assert(['hizam-sabbagh-deep-new','hizam-sabbagh-deep-updated'].includes(r.familyHizamSabbaghDeep)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghWitnesses)assert(['hizam-sabbagh-witnesses-new','hizam-sabbagh-witnesses-updated'].includes(r.familyHizamSabbaghWitnesses)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoAhkam)assert(['aleppo-ahkam-new','aleppo-ahkam-updated'].includes(r.familyAleppoAhkam)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoTahrir1536)assert(['aleppo-tahrir-1536-new','aleppo-tahrir-1536-updated'].includes(r.familyAleppoTahrir1536)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghFollowup)assert(['hizam-sabbagh-followup-new','hizam-sabbagh-followup-updated'].includes(r.familyHizamSabbaghFollowup)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoTahrirDistricts)assert(['aleppo-tahrir-districts-new','aleppo-tahrir-districts-updated'].includes(r.familyAleppoTahrirDistricts)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghSourcesReview)assert(['hizam-sabbagh-sources-review-new','hizam-sabbagh-sources-review-updated'].includes(r.familyHizamSabbaghSourcesReview)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoWaqfRegisters)assert(['aleppo-waqf-registers-new','aleppo-waqf-registers-updated'].includes(r.familyAleppoWaqfRegisters)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghComparison)assert(['hizam-sabbagh-comparison-new','hizam-sabbagh-comparison-updated'].includes(r.familyHizamSabbaghComparison)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoAdliyyaShabaniyya)assert(['aleppo-adliyya-shabaniyya-new','aleppo-adliyya-shabaniyya-updated'].includes(r.familyAleppoAdliyyaShabaniyya)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghRecords)assert(['hizam-sabbagh-records-new','hizam-sabbagh-records-updated'].includes(r.familyHizamSabbaghRecords)&&r.earliest&&r.history.length,r.id);
  if(r.familySuwaiqaIdlibWaqfs)assert(['suwaiqa-idlib-waqfs-new','suwaiqa-idlib-waqfs-updated'].includes(r.familySuwaiqaIdlibWaqfs)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoCemeteryKinship)assert(['aleppo-cemetery-kinship-new','aleppo-cemetery-kinship-updated'].includes(r.familyAleppoCemeteryKinship)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghAhmadiyya)assert(['hizam-sabbagh-ahmadiyya-new','hizam-sabbagh-ahmadiyya-updated'].includes(r.familyHizamSabbaghAhmadiyya)&&r.earliest&&r.history.length,r.id);
  if(r.familyTahazadeCourtRegister)assert(['tahazade-court-register-new','tahazade-court-register-updated'].includes(r.familyTahazadeCourtRegister)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghRegisterReview)assert(['hizam-sabbagh-register-review-new','hizam-sabbagh-register-review-updated'].includes(r.familyHizamSabbaghRegisterReview)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghLineages)assert(['hizam-sabbagh-lineages-new','hizam-sabbagh-lineages-updated'].includes(r.familyHizamSabbaghLineages)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoWesternHoldings)assert(['aleppo-western-holdings-new','aleppo-western-holdings-updated'].includes(r.familyAleppoWesternHoldings)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoQusayrShughur)assert(['aleppo-qusayr-shughur-new','aleppo-qusayr-shughur-updated'].includes(r.familyAleppoQusayrShughur)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoNorthernHouseholds)assert(['aleppo-northern-households-new','aleppo-northern-households-updated'].includes(r.familyAleppoNorthernHouseholds)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoCourtKinship)assert(['aleppo-court-kinship-new','aleppo-court-kinship-updated'].includes(r.familyAleppoCourtKinship)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoCouncils)assert(['aleppo-councils-new','aleppo-councils-updated'].includes(r.familyAleppoCouncils)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoEducationYearbook)assert(['aleppo-education-yearbook-new','aleppo-education-yearbook-updated'].includes(r.familyAleppoEducationYearbook)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoCourtHouseholds)assert(['aleppo-court-households-new','aleppo-court-households-updated'].includes(r.familyAleppoCourtHouseholds)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoSultanicOrders)assert(['aleppo-sultanic-orders-new','aleppo-sultanic-orders-updated'].includes(r.familyAleppoSultanicOrders)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghFederation)assert(['hizam-sabbagh-federation-new','hizam-sabbagh-federation-updated'].includes(r.familyHizamSabbaghFederation)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoWaqfAccounts)assert(['aleppo-waqf-accounts-new','aleppo-waqf-accounts-updated'].includes(r.familyAleppoWaqfAccounts)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoOrdersFollowup)assert(['aleppo-orders-followup-new','aleppo-orders-followup-updated'].includes(r.familyAleppoOrdersFollowup)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoMamlukArchive)assert(['aleppo-mamluk-archive-new','aleppo-mamluk-archive-updated'].includes(r.familyAleppoMamlukArchive)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoConsularCreditors)assert(['aleppo-consular-creditors-new','aleppo-consular-creditors-updated'].includes(r.familyAleppoConsularCreditors)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghCairo)assert(['hizam-sabbagh-cairo-new','hizam-sabbagh-cairo-updated'].includes(r.familyHizamSabbaghCairo)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoQassamCourt)assert(['aleppo-qassam-court-new','aleppo-qassam-court-updated'].includes(r.familyAleppoQassamCourt)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghBiographies)assert(['hizam-sabbagh-biographies-new','hizam-sabbagh-biographies-updated'].includes(r.familyHizamSabbaghBiographies)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghCourtAndClub)assert(['hizam-sabbagh-court-and-club-new','hizam-sabbagh-court-and-club-updated'].includes(r.familyHizamSabbaghCourtAndClub)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoUrbanEndowments)assert(['aleppo-urban-endowments-new','aleppo-urban-endowments-updated'].includes(r.familyAleppoUrbanEndowments)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoAuditedEndowments)assert(['aleppo-audited-endowments-new','aleppo-audited-endowments-updated'].includes(r.familyAleppoAuditedEndowments)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoHaikNotebook)assert(['aleppo-haik-notebook-new','aleppo-haik-notebook-updated'].includes(r.familyAleppoHaikNotebook)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoTaoutelHouseholds)assert(['aleppo-taoutel-households-new','aleppo-taoutel-households-updated'].includes(r.familyAleppoTaoutelHouseholds)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghCodex)assert(['hizam-sabbagh-codex-new','hizam-sabbagh-codex-updated'].includes(r.familyHizamSabbaghCodex)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghRecheck)assert(['hizam-sabbagh-recheck-new','hizam-sabbagh-recheck-updated'].includes(r.familyHizamSabbaghRecheck)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoProvincialRosters)assert(['aleppo-provincial-rosters-new','aleppo-provincial-rosters-updated'].includes(r.familyAleppoProvincialRosters)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoAgrarianFollowup)assert(['aleppo-agrarian-followup-new','aleppo-agrarian-followup-updated'].includes(r.familyAleppoAgrarianFollowup)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoAgrarianRoll)assert(['aleppo-agrarian-roll-new','aleppo-agrarian-roll-updated'].includes(r.familyAleppoAgrarianRoll)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoChamberDelegates)assert(['aleppo-chamber-delegates-new','aleppo-chamber-delegates-updated'].includes(r.familyAleppoChamberDelegates)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoHouseholdEstates)assert(['aleppo-household-estates-new','aleppo-household-estates-updated'].includes(r.familyAleppoHouseholdEstates)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoInheritanceRegisters)assert(['aleppo-inheritance-registers-new','aleppo-inheritance-registers-updated'].includes(r.familyAleppoInheritanceRegisters)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoBathDeeds)assert(['aleppo-bath-deeds-new','aleppo-bath-deeds-updated'].includes(r.familyAleppoBathDeeds)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoScribalNetworks)assert(['aleppo-scribal-networks-new','aleppo-scribal-networks-updated'].includes(r.familyAleppoScribalNetworks)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoCorrespondenceNetworks)assert(['aleppo-correspondence-networks-new','aleppo-correspondence-networks-updated'].includes(r.familyAleppoCorrespondenceNetworks)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoRescueRegisters)assert(['aleppo-rescue-registers-new','aleppo-rescue-registers-updated'].includes(r.familyAleppoRescueRegisters)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoReceptionHouseholds)assert(['aleppo-reception-households-new','aleppo-reception-households-updated'].includes(r.familyAleppoReceptionHouseholds)&&r.earliest&&r.history.length,r.id);
  if(r.familyHizamSabbaghHouseholdEvidence)assert(['hizam-sabbagh-household-evidence-new','hizam-sabbagh-household-evidence-updated'].includes(r.familyHizamSabbaghHouseholdEvidence)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoVenetianRegisters)assert(['aleppo-venetian-registers-new','aleppo-venetian-registers-updated'].includes(r.familyAleppoVenetianRegisters)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoMerchantHouses)assert(['aleppo-merchant-houses-new','aleppo-merchant-houses-updated'].includes(r.familyAleppoMerchantHouses)&&r.earliest&&r.history.length,r.id);
  if(r.familyAleppoMedicalBulletins)assert(['aleppo-medical-bulletins-new','aleppo-medical-bulletins-updated'].includes(r.familyAleppoMedicalBulletins)&&r.earliest&&r.history.length,r.id);
  if(r.familyDossierComparisons)assert(['dossier-comparisons-new','dossier-comparisons-updated'].includes(r.familyDossierComparisons)&&r.earliest&&r.history.length,r.id);
  if(r.familyJerusalemRolls)assert(['jerusalem-rolls-new','jerusalem-rolls-updated'].includes(r.familyJerusalemRolls)&&r.earliest&&r.history.length,r.id);
  if(r.familyDirectoryTopics)assert(['directory-topics-new','directory-topics-updated'].includes(r.familyDirectoryTopics)&&r.history.length,r.id);
 if(r.familyLateBiographies)assert(['late-biographies-new','late-biographies-updated'].includes(r.familyLateBiographies)&&r.earliest&&r.history.length,r.id);
 if(r.familyMedievalBiographies)assert(['medieval-biographies-new','medieval-biographies-updated'].includes(r.familyMedievalBiographies)&&r.earliest&&r.history.length,r.id);
 if(r.familyRegistersFollowup)assert(['registers-followup-new','registers-followup-updated'].includes(r.familyRegistersFollowup)&&r.earliest&&r.history.length,r.id);
 }
}
for(const e of events)assert(A[e.id]&&S[e.ref]&&e.place.every(p=>P[p]));
for(const [x,a,b] of pairs)assert(S[a]&&S[b]&&a!==b,x);
for(const [id] of gaps)assert(A[id]);
for(const [,,s,a] of testimonies)assert(S[s]&&A[a]);
for(const [id,m] of Object.entries(M)){
 assert(m.author&&m.date&&m.rights&&m.width>0&&related.has(id));
 for(const size of ['','-sm']){const buf=fs.readFileSync('assets/'+id+size+'.webp');assert.equal(buf.toString('ascii',8,12),'WEBP')}
}
for(const s of Object.values(S))assert(s.url.startsWith('https://')&&s.where&&s.summary);
const graph={};
for(const page of pages){
 const html=text(page);graph[page]=[];const url=base+(page==='index.html'?'':page);
 assert(html.includes('lang="ar" dir="rtl"')&&html.includes('rel="canonical" href="'+url+'"'),page);
 if(!['search.html','saved.html'].includes(page))assert(map.includes('<loc>'+url+'</loc>'),page);
 assert(!/analytics|cloudflareinsights|googletagmanager|douma-history|al-tal-minin-history|ariha-history|undefined|@\{/.test(html),page);
 const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,page);
 for(const [,tag,attr,raw] of html.matchAll(/<(\w+)\s[^<>]*?\b(href|src|action)="([^"]+)"/g)){
 const link=raw.replaceAll('&amp;','&');
 if(/^https:\/\//.test(link)){assert(attr==='href'&&['a','link'].includes(tag),link);continue}
 const dest=new URL(link,base+page);assert(dest.href.startsWith(base),link);
 const file=decodeURIComponent(dest.pathname.slice(new URL(base).pathname.length));
 assert(localFiles.has(file),page+' -> '+link);total++;
 if(file.endsWith('.html'))graph[page].push(file);
 if(dest.hash)assert(text(file).includes('id="'+dest.hash.slice(1)+'"'),link);
 if(dest.searchParams.has('place'))assert(P[dest.searchParams.get('place')]);
 if(dest.searchParams.has('edition'))assert(file==='families.html'&&Object.values(R).some(r=>familyEditions(r).includes(dest.searchParams.get('edition'))),link);
 for(const key of ['a','b'])if(dest.searchParams.has(key))assert(S[dest.searchParams.get(key)]);
 }
}
for(const page of seen)for(const p of graph[page])seen.add(p);
assert.deepEqual(pages.filter(p=>!seen.has(p)),[]);
for(const [,local] of text('assets/site.css').matchAll(/url\(([^)]+)\)/g))assert(fs.existsSync('assets/'+local));
console.log(JSON.stringify({pages:seen.size,links:total,articles:Object.keys(A).length,batches:Object.fromEntries(batches),sources:Object.keys(S).length,records:Object.keys(R).length,families:Object.values(R).filter(r=>r.kind==='أسرة').length,events:events.length,locations:Object.keys(P).length,media:Object.keys(M).length,pairs:pairs.length,investigations:gaps.length,stories:testimonies.length}));
