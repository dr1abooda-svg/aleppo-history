export const unique=values=>[...new Set(values)];
export const witness=(ref,date,note)=>({ref,date,note});
export const section=(heading,text,...refs)=>({heading,text,refs:unique(refs)});
const editionLabels={familyConsularCivil:'consular-civil',familyMunajjidKoussaResearch:'munajjid-koussa-research',familyAvarizHouses:'avariz-houses',familyMunajjidKoussaDossiers:'munajjid-koussa-dossiers',familySalibaClaims:'saliba-claims',familyMunajjidKoussaFollowup:'munajjid-koussa-followup',familyDirectoryTopics:'directory-topics',familyJerusalemRolls:'jerusalem-rolls',familyMunajjidKoussa:'munajjid-koussa',familyAdimUrbanHistories:'adim-urban-histories',familyBughyatAlTalab:'bughyat-al-talab',familyKunuzAlDhahab:'kunuz-al-dhahab',familyLateBiographies:'late-biographies',familyMedievalBiographies:'medieval-biographies',familyRegistersFollowup:'registers-followup',familyEarlyModernHistories:'early-modern-histories',familyNeighborhoodHistories:'neighborhood-histories',familyEducationElections:'education-elections',familySchoolCivic:'school-civic',familyTradeDirectories:'trade-directories',familyOttomanHouseholds:'ottoman-households',familyEarlySalname:'early-salname',familyLateOttoman:'late-ottoman',familyDirectory1945:'directory-1945',familyMarriageFollowup:'marriage-followup',familyMaqsoud:'maqsoud',familyPressDirectory:'press-directory',familyConsularHouseholds:'consular-households',familyInscriptions:'inscriptions',familyHouseholds:'households',familyBiographies:'biographies',familyEarly:'early',familyMarriage:'marriage',familyWorkshops:'workshops',familyCourt:'court',familyCommerce:'commerce',familyYearbook:'yearbook',familyProfessions:'professions',familyDocumentary:'documentary'};
editionLabels.familyConsularKinship='consular-kinship';
editionLabels.familyDossierComparisons='dossier-comparisons';
editionLabels.familyChanceryRegisters='chancery-registers';
editionLabels.familyOrientalDirectory1907='oriental-directory-1907';
editionLabels.familyMigrationKinship='migration-kinship';
editionLabels.familyManuscriptOwnership='manuscript-ownership';
editionLabels.familyJudicialHouseholds='judicial-households';
editionLabels.familyHizamSabbagh='hizam-sabbagh';
editionLabels.familyHizamSabbaghArchives='hizam-sabbagh-archives';
editionLabels.familyAleppoWaqfHouses='aleppo-waqf-houses';
editionLabels.familyAleppoTelegramRecords='aleppo-telegram-records';
editionLabels.familyAleppoLibraryWitnesses='aleppo-library-witnesses';
editionLabels.familyAleppoHouseholdAlbums='aleppo-household-albums';
editionLabels.familyAleppoMedicalBulletins='aleppo-medical-bulletins';
editionLabels.familyAleppoEpitaphs='aleppo-epitaphs';
editionLabels.familyHizamSabbaghDeep='hizam-sabbagh-deep';
editionLabels.familyAleppoMerchantHouses='aleppo-merchant-houses';
editionLabels.familyHizamSabbaghWitnesses='hizam-sabbagh-witnesses';
editionLabels.familyAleppoAhkam='aleppo-ahkam';
editionLabels.familyAleppoTahrir1536='aleppo-tahrir-1536';
editionLabels.familyHizamSabbaghFollowup='hizam-sabbagh-followup';
editionLabels.familyAleppoTahrirDistricts='aleppo-tahrir-districts';
editionLabels.familyHizamSabbaghSourcesReview='hizam-sabbagh-sources-review';
editionLabels.familyAleppoWaqfRegisters='aleppo-waqf-registers';
editionLabels.familyHizamSabbaghComparison='hizam-sabbagh-comparison';
editionLabels.familyAleppoAdliyyaShabaniyya='aleppo-adliyya-shabaniyya';
editionLabels.familyHizamSabbaghRecords='hizam-sabbagh-records';
editionLabels.familySuwaiqaIdlibWaqfs='suwaiqa-idlib-waqfs';
editionLabels.familyAleppoCemeteryKinship='aleppo-cemetery-kinship';
editionLabels.familyHizamSabbaghAhmadiyya='hizam-sabbagh-ahmadiyya';
editionLabels.familyTahazadeCourtRegister='tahazade-court-register';
editionLabels.familyHizamSabbaghRegisterReview='hizam-sabbagh-register-review';
editionLabels.familyHizamSabbaghLineages='hizam-sabbagh-lineages';
editionLabels.familyAleppoWesternHoldings='aleppo-western-holdings';
editionLabels.familyAleppoQusayrShughur='aleppo-qusayr-shughur';
editionLabels.familyAleppoNorthernHouseholds='aleppo-northern-households';
editionLabels.familyAleppoCourtKinship='aleppo-court-kinship';
editionLabels.familyAleppoChamberDelegates='aleppo-chamber-delegates';
editionLabels.familyAleppoAgrarianRoll='aleppo-agrarian-roll';
editionLabels.familyAleppoAgrarianFollowup='aleppo-agrarian-followup';
editionLabels.familyAleppoCouncils='aleppo-councils';
editionLabels.familyAleppoEducationYearbook='aleppo-education-yearbook';
editionLabels.familyHizamSabbaghRecheck='hizam-sabbagh-recheck';
editionLabels.familyAleppoProvincialRosters='aleppo-provincial-rosters';
editionLabels.familyHizamSabbaghCodex='hizam-sabbagh-codex';
editionLabels.familyAleppoCourtHouseholds='aleppo-court-households';
editionLabels.familyAleppoSultanicOrders='aleppo-sultanic-orders';
editionLabels.familyHizamSabbaghFederation='hizam-sabbagh-federation';
editionLabels.familyAleppoWaqfAccounts='aleppo-waqf-accounts';
editionLabels.familyAleppoOrdersFollowup='aleppo-orders-followup';
editionLabels.familyAleppoMamlukArchive='aleppo-mamluk-archive';
editionLabels.familyAleppoConsularCreditors='aleppo-consular-creditors';
editionLabels.familyHizamSabbaghCairo='hizam-sabbagh-cairo';
editionLabels.familyAleppoQassamCourt='aleppo-qassam-court';
editionLabels.familyHizamSabbaghBiographies='hizam-sabbagh-biographies';
editionLabels.familyAleppoUrbanEndowments='aleppo-urban-endowments';
editionLabels.familyAleppoAuditedEndowments='aleppo-audited-endowments';
editionLabels.familyHizamSabbaghCourtAndClub='hizam-sabbagh-court-and-club';
editionLabels.familyAleppoHaikNotebook='aleppo-haik-notebook';
editionLabels.familyAleppoTaoutelHouseholds='aleppo-taoutel-households';
editionLabels.familyAleppoHouseholdEstates='aleppo-household-estates';
editionLabels.familyAleppoInheritanceRegisters='aleppo-inheritance-registers';
editionLabels.familyAleppoBathDeeds='aleppo-bath-deeds';
editionLabels.familyAleppoScribalNetworks='aleppo-scribal-networks';
editionLabels.familyAleppoCorrespondenceNetworks='aleppo-correspondence-networks';
editionLabels.familyAleppoRescueRegisters='aleppo-rescue-registers';
editionLabels.familyAleppoReceptionHouseholds='aleppo-reception-households';
editionLabels.familyAleppoVenetianRegisters='aleppo-venetian-registers';
editionLabels.familyHizamSabbaghHouseholdEvidence='hizam-sabbagh-household-evidence';
export const familyEditions=record=>[...Object.keys(editionLabels).map(edition=>record[edition]),record.familyReview,record.familyUpdate].filter(Boolean);

export function reviseFamily(records,id,profile,edition='familyDocumentary'){
 const record=records[id];
 if(record?.kind!=='أسرة')throw Error('Unknown family '+id);
 const earliest=profile.earliest==='first'?record.witnesses[0]:profile.earliest||record.earliest;
 const combined=[...(earliest?[earliest]:[]),...(profile.witnesses||[]),...record.witnesses];
 const history=[...profile.history,...(record.history||[])];
 record.witnesses=[...new Map(combined.map(w=>[`${w.ref}|${w.date}|${w.note}`,w])).values()];
 record.earliest=earliest;
 record.history=history;
 record.refs=unique([...record.refs,...record.witnesses.map(w=>w.ref),...history.flatMap(s=>s.refs)]);
 record.aliases=unique([...record.aliases,...(profile.aliases||[])]);
 record.era=unique([...record.era,...(profile.era||[])]);
 record.place=unique([...record.place,...(profile.place||[])]);
 if(profile.related)record.related=unique([...record.related,...profile.related]);
 record.relatedFamilies=unique([...(record.relatedFamilies||[]),...(profile.relatedFamilies||[])]);
 record.occupation=unique([...(record.occupation||[]),...(profile.occupation||[])]);
 if(profile.limits)record.limits=profile.limits;
 record[edition]=editionLabels[edition]+'-updated';
}

export function addDocumentedFamily(records,eras,profile,edition='familyDocumentary'){
 const {id,name,witnesses,history}=profile;
 if(records[id])throw Error('Duplicate family '+id);
 const refs=unique([...witnesses.map(w=>w.ref),...history.flatMap(s=>s.refs)]);
 records[id]={id,name,title:'أسرة '+name,kind:'أسرة',era:[eras[profile.era]],place:profile.place||[],
  aliases:unique(['آل '+name,...profile.aliases]),desc:profile.desc,witnesses,
  earliest:witnesses[0],history,limits:profile.limits,occupation:profile.occupation||[],
  refs,related:profile.related||[],relatedFamilies:profile.relatedFamilies||[],
  [edition]:editionLabels[edition]+'-new'};
}
