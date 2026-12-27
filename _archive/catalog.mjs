import {readFileSync} from 'node:fs';
import {expandedHeldArticles} from './expanded-held-articles.mjs';
import {firstReleaseArticles} from './first-release-articles.mjs';
import {registerFirstReleaseSources} from './first-release-sources.mjs';
import {registerFirstReleaseFamilies} from './first-release-families.mjs';
import {districtArticles,districtPoints} from './second-release-districts.mjs';
import {registerSecondReleaseSources} from './second-release-sources.mjs';
import {secondReleaseHistory} from './second-release-history.mjs';
import {secondReleaseFamilyArticles,registerSecondReleaseFamilies} from './second-release-families.mjs';
import {thirdReleaseOpeningArticles} from './third-release-opening.mjs';
import {registerThirdReleaseSources} from './third-release-sources.mjs';
import {thirdReleaseNeighbourhoods} from './third-release-neighbourhoods.mjs';
import {thirdReleaseArchitecture} from './third-release-architecture.mjs';
import {thirdReleaseFamilyArticles,registerThirdReleaseFamilies} from './third-release-families.mjs';
import {thirdReleasePoints} from './third-release-points.mjs';
import {fourthReleaseOpeningArticles,fourthReleaseOpeningSources} from './fourth-release-opening.mjs';
import {fourthDocumentArticles,fourthDocumentSources,fourthHistorySources,fourthMedievalArticles} from './fourth-release-history.mjs';
import {fourthArchitectureArticles,fourthFamilyArticles,fourthPlacesFamilySources,registerFourthReleaseFamilies} from './fourth-release-places-families.mjs';
import {fifthOpeningArticles,fifthOpeningSources} from './fifth-release-opening.mjs';
import {fifthArchitectureArticles,fifthArchitectureSources} from './fifth-release-architecture.mjs';
import {fifthEconomyArticles,fifthEconomySources} from './fifth-release-economy.mjs';
import {fifthFamilyArticles,fifthFamilySources,registerFifthReleaseFamilies} from './fifth-release-families.mjs';
import {sixthOpeningArticles,sixthOpeningSources} from './sixth-release-opening.mjs';
import {sixthFoodArticles,sixthFoodSources} from './sixth-release-food.mjs';
import {sixthEconomyArticles,sixthEconomySources} from './sixth-release-economy.mjs';
import {sixthSocietyArticles,sixthSocietySources} from './sixth-release-society.mjs';
import {sixthFamilyArticles,sixthFamilySources,registerSixthReleaseFamilies} from './sixth-release-families.mjs';
import {seventhOpeningArticles,seventhOpeningSources} from './seventh-release-opening.mjs';
import {seventhEducationArticles,seventhEducationSources} from './seventh-release-education.mjs';
import {seventhHistoricalArticles,seventhHistoricalSources} from './seventh-release-historical-services.mjs';
import {seventhRecentArticles,seventhRecentSources} from './seventh-release-recent-services.mjs';
import {seventhFamilyArticles,seventhFamilySources,registerSeventhReleaseFamilies} from './seventh-release-families.mjs';
import {eighthOpeningArticles,eighthOpeningSources} from './eighth-release-opening.mjs';
import {eighthArtArticles,eighthArtSources} from './eighth-release-arts.mjs';
import {eighthLetterArticles,eighthLetterSources} from './eighth-release-letters.mjs';
import {eighthFamilyArticles,eighthFamilySources,registerEighthReleaseFamilies} from './eighth-release-family.mjs';
import {ninthOpeningArticles,ninthOpeningSources} from './ninth-release-opening.mjs';
import {ninthCustomArticles,ninthCustomSources} from './ninth-release-customs.mjs';
import {ninthDailyArticles,ninthDailySources} from './ninth-release-daily.mjs';
import {ninthEducationArticles,ninthEducationSources} from './ninth-release-education.mjs';
import {ninthLetterArticles,ninthLetterSources} from './ninth-release-letters.mjs';
import {ninthFamilyArticles,ninthFamilySources,registerNinthReleaseFamilies} from './ninth-release-family.mjs';
import {tenthOpeningArticles,tenthOpeningSources} from './tenth-release-opening.mjs';
import {tenthRecoveryArticles,tenthRecoverySources} from './tenth-release-recovery.mjs';
import {tenthCityArticles,tenthCitySources} from './tenth-release-city.mjs';
import {tenthDocumentArticles,tenthDocumentSources} from './tenth-release-documents.mjs';
import {tenthFamilyArticles,tenthFamilySources,registerTenthReleaseFamilies} from './tenth-release-family.mjs';
import {registerFamilyWaqfRecords,registerFamilyWaqfSources} from './family-waqf-expansion.mjs';
import {registerFamilyProfileRecords,registerFamilyProfileSources} from './family-profile-expansion.mjs';
import {registerWaqfFollowupRecords,registerWaqfFollowupSources} from './family-waqf-followup.mjs';
import {registerFamilyCityRecords,registerFamilyCitySources} from './family-city-profiles.mjs';
import {addDocumentedFamily,reviseFamily} from './family-documentary-review.mjs';
import {addAlbumContextSources,albumCorrections} from './family-album-context.mjs';
import {albumAdditions} from './family-album-additions.mjs';
import {addMerchantSources,merchantAdditions,merchantCorrections} from './family-merchant-context.mjs';
import {addCityDateSources,cityDateAdditions,cityDateCorrections} from './family-city-dates.mjs';
import {addMedicalSources,medicalAdditions,medicalCorrections} from './family-medical-sources.mjs';
import {addTradePostingSources,tradePostingAdditions,tradePostingCorrections} from './family-trade-postings.mjs';
import {addIndustryDateSources,industryDateAdditions,industryDateCorrections} from './family-industry-dates.mjs';
import {addYearbookSources} from './family-yearbook-sources.mjs';
import {yearbookNotableAdditions} from './family-yearbook-notables.mjs';
import {yearbookInstitutionAdditions} from './family-yearbook-institutions.mjs';
import {yearbookCorrections} from './family-yearbook-corrections.mjs';
import {addCommerceSources} from './family-commerce-sources.mjs';
import {commerceAdditions,commerceCorrections} from './family-commerce-review.mjs';
import {addCourtSources,courtRecordAdditions,courtRecordCorrections} from './family-court-review.mjs';
import {urdiAdditions,urdiCorrections,urdiSources} from './family-court-biographies.mjs';
import {addManuscriptSources,manuscriptAdditions,manuscriptCorrections} from './family-court-manuscripts.mjs';
import {addWorkshopAlbumSources,workshopAlbumAdditions,workshopAlbumCorrections} from './family-workshop-albums.mjs';
import {addMusaTradeSources,musaTradeAdditions,musaTradeCorrections} from './family-workshop-musa.mjs';
import {addWorkshopPressSources,workshopPressAdditions} from './family-workshop-press.mjs';
import {addWorkshopSchoolSources,workshopSchoolAdditions,workshopSchoolCorrections} from './family-workshop-school.mjs';
import {addMarriageRegisterSources,marriageRegisterAdditions,marriageRegisterCorrections} from './family-marriage-registers.mjs';
import {addMarriageCourtSources,marriageCourtAdditions,marriageCourtCorrections} from './family-marriage-court-context.mjs';
import {addEarlyGenizaSources,earlyGenizaAdditions,earlyGenizaCorrections} from './family-medieval-geniza.mjs';
import {addEarlyContractSources,earlyContractAdditions,earlyContractCorrections} from './family-early-contracts.mjs';
import {addEarlyHanbaliSources,earlyHanbaliAdditions,earlyHanbaliCorrections} from './family-early-hanbali.mjs';
import {addOttomanBiographySources,ottomanBiographyAdditions,ottomanBiographyCorrections} from './family-ottoman-biographies.mjs';
import {addFirstCourtSources,firstCourtAdditions,firstCourtCorrections} from './family-first-court-register.mjs';
import {addConfraternitySources,confraternityAdditions,confraternityCorrections} from './family-confraternity-registers.mjs';
import {addTaoutelDocumentSources,taoutelDocumentAdditions,taoutelDocumentCorrections} from './family-taoutel-documents.mjs';
import {addInscriptionSources,inscriptionAdditions,inscriptionCorrections} from './family-inscriptions.mjs';
import {addConsularHouseholdSources,consularHouseholdAdditions,consularHouseholdCorrections} from './family-consular-households.mjs';
import {addPressDirectorySources,pressDirectoryAdditions,pressDirectoryCorrections} from './family-press-directory.mjs';
import {addMaqsoudSources,maqsoudAdditions,maqsoudCorrections} from './family-maqsoud.mjs';
import {addMarriageFollowupSources,marriageFollowupAdditions,marriageFollowupCorrections} from './family-marriage-followup.mjs';
import {addDirectory1945Sources,directory1945Additions,directory1945Corrections} from './family-directory-1945.mjs';
import {addHakimMemoirSources,hakimMemoirAdditions,hakimMemoirCorrections} from './family-hakim-memoir.mjs';
import {addLateOttomanSources,applyLateOttomanFamilies} from './family-late-ottoman-registers.mjs';
import {addEarlySalnameSources,applyEarlySalnameFamilies} from './family-early-salname.mjs';
import {addOttomanHouseholdSources,applyOttomanSchoolHouseholds} from './family-ottoman-households.mjs';
import {addOttomanCitySources,applyOttomanCityFamilies} from './family-ottoman-city-files.mjs';
import {addTradeDirectorySources,applyTradeDirectoryFamilies} from './family-trade-directories.mjs';
import {addSalname1324Sources,applySalname1324Families} from './family-salname-1324.mjs';
import {addSchoolExamsSources,applySchoolExamsFamilies} from './family-school-exams-1913.mjs';
import {addCivicIndustrySources,applyCivicIndustryFamilies} from './family-civic-industry.mjs';
import {addEducationElectionSources,applyEducationElectionFamilies} from './family-education-elections.mjs';
import {addNeighborhoodSources,applyNeighborhoodFamilies} from './family-neighborhood-histories.mjs';
import {addNeighborhoodBiographySources,applyNeighborhoodBiographies} from './family-neighborhood-biographies.mjs';
import {addEarlyModernFamilySources,applyEarlyModernFamilies} from './family-early-modern-histories.mjs';
import {addChaplainRegisterSources,applyChaplainRegisterFamilies} from './family-chaplain-register.mjs';
import {addKunuzFamilySources,applyKunuzFamilies} from './family-kunuz-al-dhahab.mjs';
import {addBughyaFamilySources,applyBughyaFamilies} from './family-bughyat-al-talab.mjs';
import {addAdimUrbanSources,applyAdimUrbanFamilies} from './family-adim-urban-histories.mjs';
import {addMunajjidKoussaSources,applyMunajjidKoussaFamilies} from './family-munajjid-koussa.mjs';
import {addMunajjidKoussaFollowupSources,applyMunajjidKoussaFollowupFamilies} from './family-munajjid-koussa-followup.mjs';
import {addSalibaClaimsSources,applySalibaClaimsFamilies} from './family-saliba-claims.mjs';
import {addMunajjidKoussaDossierSources,applyMunajjidKoussaDossierFamilies} from './family-munajjid-koussa-dossiers.mjs';
import {addAvarizHousesSources,applyAvarizHousesFamilies} from './family-avariz-houses.mjs';
import {addMunajjidKoussaResearchSources,applyMunajjidKoussaResearch} from './family-munajjid-koussa-research.mjs';
import {addConsularCivilSources,applyConsularCivilFamilies} from './family-consular-civil.mjs';
import {addConsularKinshipSources,applyConsularKinshipFamilies} from './family-consular-kinship.mjs';
import {addChanceryRegisterSources,applyChanceryRegisterFamilies} from './family-chancery-registers.mjs';
import {addOrientalDirectory1907Sources,applyOrientalDirectory1907Families} from './family-oriental-directory-1907.mjs';
import {addMigrationKinshipSources,applyMigrationKinshipFamilies} from './family-migration-kinship.mjs';
import {addManuscriptOwnershipSources,applyManuscriptOwnershipFamilies} from './family-manuscript-ownership.mjs';
import {addJudicialHouseholdSources,applyJudicialHouseholds} from './family-judicial-households.mjs';
import {addHizamSabbaghSources,applyHizamSabbaghFamilies} from './family-hizam-sabbagh.mjs';
import {addHizamSabbaghArchiveSources,applyHizamSabbaghArchiveFamilies} from './family-hizam-sabbagh-archives.mjs';
import {addAleppoWaqfHouseSources,applyAleppoWaqfHouses} from './family-aleppo-waqf-houses.mjs';
import {addAleppoTelegramSources,applyAleppoTelegramRecords} from './family-aleppo-telegram-records.mjs';
import {addAleppoLibraryWitnessSources,applyAleppoLibraryWitnesses} from './family-aleppo-library-witnesses.mjs';
import {addAleppoHouseholdAlbumSources,applyAleppoHouseholdAlbums} from './family-aleppo-household-albums.mjs';
import {addAleppoMedicalBulletinSources,applyAleppoMedicalBulletins} from './family-aleppo-medical-bulletins.mjs';
import {addAleppoEpitaphSources,applyAleppoEpitaphs} from './family-aleppo-epitaphs.mjs';
import {addHizamSabbaghDeepSources,applyHizamSabbaghDeepFamilies} from './family-hizam-sabbagh-deep.mjs';
import {addAleppoMerchantHouseSources,applyAleppoMerchantHouses} from './family-aleppo-merchant-houses.mjs';
import {addHizamSabbaghWitnessSources,applyHizamSabbaghWitnessFamilies} from './family-hizam-sabbagh-witnesses.mjs';
import {addHizamSabbaghFollowupSources,applyHizamSabbaghFollowupFamilies} from './family-hizam-sabbagh-followup.mjs';
import {addAleppoTahrirDistrictSources,applyAleppoTahrirDistrictFamilies} from './family-aleppo-tahrir-districts.mjs';
import {addHizamSabbaghSourcesReviewSources,applyHizamSabbaghSourcesReviewFamilies} from './family-hizam-sabbagh-sources-review.mjs';
import {addHizamSabbaghComparisonSources,applyHizamSabbaghComparisonFamilies} from './family-hizam-sabbagh-comparison.mjs';
import {addAleppoWaqfRegistersSources,applyAleppoWaqfRegistersFamilies} from './family-aleppo-waqf-registers.mjs';
import {addAleppoAdliyyaShabaniyyaSources,applyAleppoAdliyyaShabaniyyaFamilies} from './family-aleppo-adliyya-shabaniyya.mjs';
import {addHizamSabbaghRecordsSources,applyHizamSabbaghRecordsFamilies} from './family-hizam-sabbagh-records.mjs';
import {addSuwaiqaIdlibWaqfSources,applySuwaiqaIdlibWaqfFamilies} from './family-suwaiqa-idlib-waqfs.mjs';
import {addAleppoCemeteryKinshipSources,applyAleppoCemeteryKinshipFamilies} from './family-aleppo-cemetery-kinship.mjs';
import {addHizamSabbaghAhmadiyyaSources,applyHizamSabbaghAhmadiyyaFamilies} from './family-hizam-sabbagh-ahmadiyya.mjs';
import {addTahazadeCourtSources,applyTahazadeCourtFamilies} from './family-tahazade-court-register.mjs';
import {addHizamSabbaghRegisterReviewSources,applyHizamSabbaghRegisterReviewFamilies} from './family-hizam-sabbagh-register-review.mjs';
import {addHizamSabbaghLineageSources,applyHizamSabbaghLineageFamilies} from './family-hizam-sabbagh-lineages.mjs';
import {addAleppoWesternHoldingSources,applyAleppoWesternHoldingFamilies} from './family-aleppo-western-holdings.mjs';
import {addAleppoQusayrShughurSources,applyAleppoQusayrShughurFamilies} from './family-aleppo-qusayr-shughur.mjs';
import {addAleppoNorthernHouseholdSources,applyAleppoNorthernHouseholdFamilies} from './family-aleppo-northern-households.mjs';
import {addAleppoCourtKinshipSources,applyAleppoCourtKinshipFamilies} from './family-aleppo-court-kinship.mjs';
import {addAleppoAgrarianRollSources,applyAleppoAgrarianRollFamilies} from './family-aleppo-agrarian-roll.mjs';
import {addHizamSabbaghJallumSources,applyHizamSabbaghJallumFamilies} from './family-hizam-sabbagh-jallum.mjs';
import {addAleppoCouncilSources,applyAleppoCouncilFamilies} from './family-aleppo-councils.mjs';
import {addAleppoEducationYearbookSources,applyAleppoEducationYearbookFamilies} from './family-aleppo-education-yearbook.mjs';
import {addHizamSabbaghRecheckSources,applyHizamSabbaghRecheckFamilies} from './family-hizam-sabbagh-recheck.mjs';
import {addAleppoProvincialRosterSources,applyAleppoProvincialRosterFamilies} from './family-aleppo-provincial-rosters.mjs';

import {addAleppoCourtHouseholdSources,applyAleppoCourtHouseholdFamilies} from './family-aleppo-court-households.mjs';
import {addAleppoSultanicOrderSources,applyAleppoSultanicOrderFamilies} from './family-aleppo-sultanic-orders.mjs';
import {addHizamSabbaghFederationSources,applyHizamSabbaghFederationFamilies} from './family-hizam-sabbagh-federation.mjs';
import {addAleppoWaqfAccountSources,applyAleppoWaqfAccountFamilies} from './family-aleppo-waqf-accounts.mjs';
import {addAleppoOrdersFollowupSources,applyAleppoOrdersFollowupFamilies} from './family-aleppo-orders-followup.mjs';
import {addAleppoMamlukArchiveSources,applyAleppoMamlukArchiveFamilies} from './family-aleppo-mamluk-archive.mjs';
import {addAleppoConsularCreditorSources,applyAleppoConsularCreditorFamilies} from './family-aleppo-consular-creditors.mjs';
import {addHizamSabbaghCairoSources,applyHizamSabbaghCairoFamilies} from './family-hizam-sabbagh-cairo.mjs';
import {addAleppoQassamCourtSources,applyAleppoQassamCourtFamilies} from './family-aleppo-qassam-court.mjs';
import {addHizamSabbaghBiographySources,applyHizamSabbaghBiographyFamilies} from './family-hizam-sabbagh-biographies.mjs';
import {addHizamSabbaghHouseholdEvidenceSources,applyHizamSabbaghHouseholdEvidenceFamilies} from './family-hizam-sabbagh-household-evidence.mjs';
import {addHizamSabbaghCourtAndClubSources,applyHizamSabbaghCourtAndClubFamilies} from './family-hizam-sabbagh-court-and-club.mjs';
import {addAleppoUrbanEndowmentSources,applyAleppoUrbanEndowmentFamilies} from './family-aleppo-urban-endowments.mjs';
import {addAleppoAuditedEndowmentSources,applyAleppoAuditedEndowmentFamilies,addAleppoAuditedEndowmentArticleEvidence} from './family-aleppo-audited-endowments.mjs';
import {addAleppoHaikNotebookSources,applyAleppoHaikNotebookFamilies} from './family-aleppo-haik-notebook.mjs';
import {addAleppoTaoutelHouseholdSources,applyAleppoTaoutelHouseholdFamilies} from './family-aleppo-taoutel-households.mjs';
import {addHizamSabbaghCodexSources,applyHizamSabbaghCodexFamilies} from './family-hizam-sabbagh-codex.mjs';
import {addAleppoAgrarianFollowupSources,applyAleppoAgrarianFollowupFamilies} from './family-aleppo-agrarian-followup.mjs';
import {addAleppoChamberDelegateSources,applyAleppoChamberDelegateFamilies} from './family-aleppo-chamber-delegates.mjs';
import {addHouseholdEstatesSources,applyHouseholdEstatesFamilies} from './family-aleppo-household-estates.mjs';
import {addInheritanceRegisterSources,applyInheritanceRegisterFamilies} from './family-aleppo-inheritance-registers.mjs';
import {addAleppoBathDeedSources,applyAleppoBathDeedFamilies,addAleppoBathDeedArticleEvidence} from './family-aleppo-bath-deeds.mjs';
import {addAleppoScribalNetworkSources,applyAleppoScribalNetworkFamilies,addAleppoScribalNetworkArticleEvidence} from './family-aleppo-scribal-networks.mjs';
import {addAleppoCorrespondenceNetworkSources,applyAleppoCorrespondenceNetworkFamilies,addAleppoCorrespondenceNetworkArticleEvidence} from './family-aleppo-correspondence-networks.mjs';
import {addAleppoRescueRegisterSources,applyAleppoRescueRegisterFamilies,addAleppoRescueRegisterArticleEvidence} from './family-aleppo-rescue-registers.mjs';
import {addAleppoReceptionHouseholdSources,applyAleppoReceptionHouseholdFamilies,addAleppoReceptionHouseholdArticleEvidence} from './family-aleppo-reception-households.mjs';
import {addAleppoVenetianRegisterSources,applyAleppoVenetianRegisterFamilies,addAleppoVenetianRegisterArticleEvidence} from './family-aleppo-venetian-registers.mjs';
import {addAleppoAhkamSources,applyAleppoAhkamFamilies} from './family-aleppo-ahkam.mjs';
import {addAleppoTahrir1536Sources,applyAleppoTahrir1536Families} from './family-aleppo-tahrir-1536.mjs';
import {addJerusalemRollSources,applyJerusalemRollFamilies} from './family-jerusalem-rolls.mjs';
import {addDirectoryTopicalSources,applyDirectoryTopicalFamilies} from './family-directory-topical.mjs';
import {addLateBiographySources,applyLateBiographies} from './family-late-biographies.mjs';
import {addMedievalBiographySources,applyMedievalBiographies} from './family-medieval-biographies.mjs';
import {addMamlukFamilySources,applyMamlukFamilies} from './family-mamluk-histories.mjs';
const images=JSON.parse(readFileSync(new URL('images.json',import.meta.url),'utf8'));
export const media={},sources={},articles={},records={},points={},events=[],gaps=[],pairs=[];
function source(id,title,author,url,where,summary,kind='دراسة',facsimile){
  sources[id]={id,title,author,url,where,summary,kind,facsimile};
}
function pic(id,title,date,author,rights,where,summary){
 const [width,height,url]=images[id];
 media[id]={id,title,date,author,rights,width,height,url,summary};
 source(id,title,author,url,where+' • '+date,summary,id.startsWith('map')?'خريطة':id==='engraving'?'رسم':'صورة');
}
const loc='مجموعة غ. إريك وإديث ماتسون، مكتبة الكونغرس',clear='لا قيود نشر معروفة بحسب فهرس المجموعة',pd='ملك عام بحسب بطاقة الملف',cc='ويكيميديا كومنز';
pic('07217','مدخل قلعة حلب','بين ١٨٩٨ و١٩٤٦',loc,clear,'LC-DIG-matpc-07217','تظهر البوابة العليا فوق السفح المكسو بالحجارة، ويصلها الجسر بالبرج السفلي. يبيّن حجم المارّة أسفل الصورة ارتفاع المدخل.');
pic('03556','حلب من فوق الخندق','آب ١٩٣٦',loc,clear,'LC-DIG-matpc-03556','ينظر المصوّر من القلعة نحو المدينة. يمتد مسار الجسر من يمين الإطار إلى الساحة ويتبدّل موقع البرج في المشهد قياسًا بصورة المدخل.');
pic('03558','فناء وسوق للصاغة','آب ١٩٣٦',loc,clear,'LC-DIG-matpc-03558','على لوح تصوير واحد فناء مضاء وعقد مظلم تنفذ منه أشعة الضوء. يربط عنوان الفهرس بين مشهدين ولا يحدّد عنوان الدار.');
pic('map12','مخطط حلب سنة ١٩١٢','١٩١٢','مجموعة خرائط جامعة تكساس في أوستن',pd,'MapAleppo 1912','تتيح الخريطة تعقّب النسيج المبني وشبكة الطرق حول القلعة في أوائل القرن العشرين. أبقينا الحواشي ظاهرة في العرض الكامل.');
pic('map29','حلب في الرفع الطبوغرافي','١٩٢٩','المكتب الطبوغرافي للقوات الفرنسية في المشرق',pd,'Aleppo 1929','خريطة للمدينة في فترة الانتداب. عند مقارنتها بمخطط ١٩١٢ يلزم الانتباه لاختلاف المقياس والغرض من الرسم.');
pic('modern','القلعة من الجهة الأمامية','٢٦ أيار ٢٠١٠','Memorino','CC BY-SA 3.0',cc,'تظهر واجهة القلعة وعلاقة برجي المدخل بالسفح. يمكن مقارنتها بصورة ماتسون بالاستناد إلى خط الجسر.');
pic('entrance','مدخل القلعة في أيار','٢٧ أيار ٢٠٢٣','Sonia-Ibrahim','CC BY-SA 4.0',cc,'مشهد أحدث للمدخل. لا تتيح زاوية التصوير وحدها تقييم سلامة المنشأة من الداخل.');
pic('mosque','صحن الجامع الأموي','٨ نيسان ٢٠٠٩','Dosseman','CC BY-SA 4.0',cc,'صورة لساحة الجامع قبل أضرار العقد التالي. تظهر علاقة الصحن بواجهات الأروقة.');
pic('souk','في أسواق حلب','٨ كانون الثاني ٢٠١١','Preacher lad','CC BY-SA 3.0',cc,'مشهد لحركة السوق من مستوى المارّة. تتجاور واجهات المحال المطلة على الشارع.');
pic('bazaar','داخل السوق المسقوف','٢٠٠٥','Zeledi','CC BY-SA 3.0',cc,'صورة من داخل أسواق حلب. تساعد على قراءة توزيع الإضاءة بين الممرّ والمتاجر.');
pic('soap','صابون حلب','٤ نيسان ٢٠١٠','Bernard Gagnon','CC BY-SA 3.0',cc,'لقطة من حرفة صابون الغار. يُقرأ المشهد مع ملف الحرفة لفهم كيف تتحول الطبقة المفروشة على الأرض إلى قطع مختومة.');
pic('house','بيت غزالة في الجديدة','٢٨ أيلول ٢٠١٠','François Cristofoli','CC BY-SA 4.0',cc,'يوثّق التصوير البيت قبل الحرب. تنتمي الصورة إلى دراسة الدار وتُقارن ببطاقة النوافذ الأقدم.');
pic('window','نوافذ دار غزالة','١٩١٨–١٩٢٢','Gabriel Bretocq',pd,cc,'مسح لبطاقة بريدية لواجهات دار غزالة. يؤرّخ عنوان الملف لسلسلة التصوير وتضع البطاقة تاريخًا في سنة ١٩٢٢.');
pic('qen','باب قنسرين','٢٤ تشرين الأول ٢٠١٠','Nicholas Johnson','CC BY 2.0',cc,'مشهد خارجي للباب في الجهة الجنوبية من المدينة. تكمّله قراءة مخطّط الممرات وراء المدخل.');
pic('firdaws','المدرسة الفردوس','٢٨ أيلول ٢٠١٠','Dosseman','CC BY-SA 4.0',cc,'من صور المجمع الأيوبي في حي المقامات خارج أسوار حلب.');
pic('ant','باب أنطاكية','٣ آذار ٢٠١٠','Stijn Nieuwendijk','CC BY 2.0',cc,'منظر للباب الغربي للمدينة القديمة، عند طرف المحور التجاري المتجه نحو القلعة.');
pic('clock','برج ساعة باب الفرج','٣٠ آذار ٢٠٠٩','Hassan Bushnaq','CC BY-SA 4.0',cc,'صورة للبرج في محيطه العمراني قبل شهادة الساعاتي أحمد أنيس بعشر سنوات.');
pic('wakil','بيت الوكيل','١١ نيسان ٢٠٠٨','Alex Watson','CC BY 2.0',cc,'صورة للدار في حلب. تُستكمل بسجل متحف برلين الذي يوثّق ألواح قاعة الاستقبال المنقولة.');
pic('engraving','حلب في رسم ياكوب بيترس','١٦٩٠','Jacob Peeters',pd,cc,'تمثيل مرسوم لحلب. اختلاف حجم العناصر في الرسم لا يجعله مخططًا صالحًا لقياس المسافة بين المباني.');
pic('river','نهر قويق في حلب','٢٢ نيسان ٢٠١١','Rokos Frangos','CC BY 2.0',cc,'يلتقي مجرى النهر بعمران المدينة. تُظهر الصورة جزءًا من المجرى في يوم محدد.');
pic('post','بناء البريد في حلب','عشرينيات القرن العشرين','Vartan Derunian، أرشيف AGBU',pd,cc,'مشهد من الحياة المدنية في حلب. يفيد اسم الملف بالعقد، لذلك لم نثبّت يومًا أو شهرًا للتصوير.');
pic('pan','المدينة القديمة من أعلى','١٩ تشرين الثاني ٢٠١١','Craig Jenkins','CC BY 2.0',cc,'مشهد عام للأسطح المتقاربة في المدينة القديمة. يظهر فيه توزيع البناء على مساحة تتجاوز واجهة معلم واحد.');
const sha='أرشيف التراث السوري',arch='آركنت، مكتبات معهد ماساتشوستس للتقنية وصندوق الآغا خان للثقافة',un='مركز التراث العالمي، اليونسكو',heritage='https://syrian-heritage.org/';
source('wh','مدينة حلب القديمة',un,'https://whc.unesco.org/en/list/21/','الملف ٢١، القيمة العالمية الاستثنائية والمعياران ٣ و٤','وصف المدينة المسوّرة وضواحيها وتراكم طبقات البناء وأسباب إدراجها في قائمة التراث العالمي.','ملف تراث');
source('minaret','تضرّر الجامع الكبير وسقوط المئذنة',un,'https://whc.unesco.org/en/news/1002','البيان ١٠٠٢، ٢٤ نيسان ٢٠١٣','بيان مؤرّخ عن الدمار الذي أصاب الجامع. يربط الخبر بحريق سابق في تشرين الأول ٢٠١٢.','بيان');
const ar=(id,no,title,where,summary)=>source(id,title,arch,'https://www.archnet.org/sites/'+no,'سجل '+no+'، '+where,summary);
ar('gate',16775,'مدخل قلعة حلب','وصف المدخل ونقش البرج السفلي','قراءة عناصر المدخل المتعاقبة ومراحل العمل بين العصرين الأيوبي والمملوكي.');
ar('citmos',4248,'الجامع الكبير داخل القلعة','الموقع والتأسيس','موقع الجامع على التل وطريق الوصول إليه وتاريخ إنشائه في زمن الظاهر غازي.');
ar('market',17027,'أسواق حلب','مسار الأسواق ووصف ابن جبير سنة ١١٨٤','ينقل وصف ابن جبير سنة ١١٨٤، ويعرض تنظيم السوق بحسب الحرفة وتحوّل سقفه من الخشب إلى الأقبية الحجرية.');
ar('saq',20464,'إعادة تأهيل سوق السقطية','ملخص مشروع برنامج المدن التاريخية','توثيق لحدود القطاع التجريبي وعدد الدكاكين والفترة الزمنية للأعمال.');
ar('custom',2154,'خان الجمرك','تاريخ المنشأة وتوزّع الطوابق','سجل معماري للخان يميّز غرف الإقامة من المتاجر والمصلّى.');
ar('minister',2865,'خان الوزير','التكليف والمخطط والمدخل','قراءة انحراف جدران الخان تبعًا للشوارع المحيطة وتوزّع وظائفه.');
ar('west',2870,'باب أنطاكية','المراحل التاريخية والأبراج','سجل للباب الغربي يميّز إعادة بنائه في العصر الحمداني من أعمال الترميم اللاحقة.');
ar('south',2871,'باب قنسرين','البرجان وحجرات العبور','يتناول تجديد السور وانعطافات الطريق بين المدخل والمدينة.');
ar('school',1803,'مدرسة الفردوس ونقشها','قراءة نص التأسيس','يفرّق السجل بين الأمر بالإنشاء وتاريخ إتمام البناء، ويناقش دور ضيفة خاتون.');
ar('sweet',1805,'المدرسة الحلوية','الكاتدرائية ونقش المدخل','تتبّع الموقع من الكنيسة البيزنطية إلى مسجد السراجين ثم المدرسة.');
source('ghazal','بيت غزالة وحيّ الجديدة','جان كلود دافيد، '+sha,heritage+'the-war-in-aleppo-2012-2016-destruction-of-the-ghazala-house-bayt-ghazala-1-2/','الجزء الأول، الأشكال ٧–٩ والحاشية الأولى','العلاقة بين الوقف والحرف والسكن في الجديدة، ومبادرة العائلة لتوثيق الدار قبل الحرب.');
source('room','ترميم غرفة حلب','متحف الفن الإسلامي، متاحف برلين','https://www.smb.museum/en/museums-institutions/museum-fuer-islamische-kunst/collection-research/research-cooperation/special-restoration-of-the-aleppo-room/','فقرة تأريخ ألواح قاعة الاستقبال','هوية صاحب الطلب والتواريخ المدونة على الألواح الخشبية من بيت الوكيل.','سجل متحفي');
source('mem','ذكريات من حلب',sha,heritage+'memories-from-aleppo/','شهادتا أحمد أنيس ونارين، تشرين الأول ٢٠١٩','تجربتان شخصيتان عن إصلاح ساعة باب الفرج وزيارة القلعة، منشورتان ضمن مشروع توثيق ذاكرة الأماكن.','شهادة');
source('dye','حبر لا يزول، الطباعة على النسيج في سوريا',sha,heritage+'the-ink-that-lasts-forever-textile-printing-in-syria/','الافتتاحية وفقرة الهباري','رواية عن الأقمشة الملونة قرب القلعة مع وصف لحركة المنسوجات بين الأسواق السورية.','شهادة');
source('ghar','حرفة صناعة صابون الغار الحلبي','اليونسكو، التراث الثقافي غير المادي','https://ich.unesco.org/en/RL/craftsmanship-of-aleppo-ghar-soap-02132','ملف الترشيح ٠٢١٣٢، قرار 19.COM 7.b.10','دور الأسر في نقل الحرفة، ومراحل القطع والختم والتجفيف.','ملف تراث');
source('press','تاريخ الصحافة العربية','فيليب دي طرازي، مؤسسة هنداوي','https://downloads.hindawi.org/books/47590408.pdf#page=482','ص ٤٨٢، ترجمة الكواكبي. ويُراجع جدول جرائد حلب ص ٥٩٨','علاقة الكواكبي بجريدة فرات وصدور الشهباء. يعرض الكتاب قائمة إضافية بأسماء الصحف وأصحابها.','كتاب');
source('street','مشهد من شارع القوتلي سنة ١٩٦٣',sha,heritage+'aleppo-view-at-street-life-in-quwwatli-street-in-1963/','بطاقة الصورة، الموضوعات والتاريخ','يصنّف الفهرس مشهد الشارع تحت الحياة الحضرية والتجارة وخطوط الترام. تُراجع الصورة لدى الجهة الحافظة.','سجل مصوّر');
source('map82','وسط حلب وضواحيها التاريخية',sha,heritage+'maps-of-aleppo-city-center-and-historical-suburban-aereas-1982/','بطاقة مخططات ١٩٨٢','مرجع لمقارنة امتداد المركز بالضواحي التاريخية خارج السور. يُفتح المخطط في فهرس الجهة الحافظة.','خريطة');
source('osm','شوارع حلب ومواضعها','مساهمو OpenStreetMap، استخراج Geofabrik','https://www.openstreetmap.org/copyright','بيانات سوريا، كانون الأول ٢٠٢٦، ترخيص ODbL 1.0','رسم مبسّط للشوارع والمجرى المائي. تُستعمل الإحداثيات للدلالة على الموضع ولا تعيد بناء حدود الأحياء تاريخيًا.','بيانات مكانية');
ar('hadad',17289,'معبد إله العاصفة في تل القلعة','أعمال التنقيب والنقوش','ما تكشفه الألواح الحجرية عن مراحل بناء المعبد، وحدود الاستدلال من نصوص إبلا.');
ar('argun',1801,'البيمارستان الأرغوني','تاريخ التأسيس وأجنحة الرعاية','يصف تنظيم المستشفى وتجهيزاته ويفصل بين مواضع الفحص والإقامة والخدمة.');
source('diwan','شرح ديوان المتنبي','إصدار مؤسسة هنداوي','https://downloads.hindawi.org/books/82959503.pdf#page=35','ص ٣٥، سيف الدولة والشعراء','عرض لأسماء الأدباء الذين قصدوا سيف الدولة ورحلة المتنبي عبر حلب.','كتاب');
function pin(id,title,lon,lat,ref,note){points[id]={id,title,lon,lat,ref,note}}
pin('citadel','قلعة حلب',37.162315,36.199399,'w172282698','نقطة عامة للتل والمنشآت القائمة عليه');
pin('great','الجامع الأموي الكبير',37.156804,36.199347,'n10060366607','داخل المدينة المسوّرة');
pin('suq','سوق السقطية',37.156257,36.198594,'n10060389152','موضع ضمن شبكة أسواق المدينة');
pin('west','باب أنطاكية',37.151613,36.198858,'n540424192','الطرف الغربي لمحور السوق');
pin('south','باب قنسرين',37.155899,36.194488,'n540426150','مدخل جنوبي للمدينة المسوّرة');
pin('jdayde','حيّ الجديدة',37.157235,36.206719,'n1839883969','نقطة للحي شمال السور، لا تحدّد منازل بعينها');
pin('clock','باب الفرج',37.152755,36.204059,'n540423744','موضع الساحة والبرج');
pin('school','المدرسة الفردوس',37.155406,36.186469,'w203389513','موضع مجمّع الفردوس في المقامات');
pin('sweet','المدرسة الحلوية',37.155948,36.199444,'n1832051256','غربي الجامع الأموي');
pin('khans','خان الجمرك',37.155995,36.197925,'w173158313','داخل الأسواق');
pin('wazir','خان الوزير',37.158863,36.199941,'n10060318357','نقطة تقريبية عند مكتب بريد الخان');
pin('hospital','البيمارستان الأرغوني',37.156854,36.196697,'n10060369843','في محلة باب قنسرين');
pin('river','نهر قويق',37.147572,36.208399,'w172291973','مقطع من المجرى');
pin('street','شارع القوتلي',37.150053,36.206326,'w359193269','موضع تقريبي للشارع، لا لمكان المصوّر');
const eras=['العصور القديمة','العصور الإسلامية والوسطى','العهد العثماني','القرن العشرون','القرن الحادي والعشرون'];
function essay(id,title,topic,era,place,photos,lead,...paras){
 articles[id]={id,title,topic,era:era.split('').map(i=>eras[i]),place:place?place.split(' '):[],photos:photos.split(' '),lead,paras:paras.map(line=>{const [refs,text]=line.split('|');return {refs:refs.split(' '),text}})}
}
essay('citadel','قلعة حلب','العمارة','014','citadel','07217 03556 modern entrance','من الخندق إلى البوابة العليا، كيف كان الزائر يدخل حصن المدينة؟',
'gate 07217|حين يقترب الزائر من القلعة من الجنوب يرى برجين على ارتفاعين مختلفين. عليه أولًا أن يرقى الدرج ويمر من الباب الحديدي في البرج السفلي. عندئذ فقط يبدأ عبور الجسر الحجري الصاعد فوق الخندق.',
'gate|اكتمل بناء كتلة المدخل في عهد الملك الظاهر غازي. أما من يقف لقراءة الكتابة فوق باب البرج الأسفل فيواجه تاريخًا آخر. يسجّل النقش أمرًا بتجديد البرج في عهد السلطان قانصوه الغوري سنة ٩١٣هـ، الموافقة لسنة ١٥٠٧م.',
'hadad citmos|وعلى التل نفسه تتجاور شواهد أقدم وأحدث. كشفت التنقيبات بقايا معبد لإله العاصفة، بينما يحمل جامع القلعة الكبير تاريخًا أيوبيًا. تاريخ الوصول إلى الحصن عبر الجسر فصل واحد من تاريخ هذا التل.',
'03556 modern|تتيح صورة آب ١٩٣٦ النظر في الاتجاه المعاكس من فوق الخندق نحو المدينة. ابحث عن البرج المنخفض في الصورة الأمامية ثم تتبّع موقعه في اللقطة المأخوذة من الأعلى لتفهم فرق المنسوب.');
essay('markets','أسواق المدينة المسقوفة','الأسواق والحرف','124','suq west great citadel','bazaar souk 03558','بين باب أنطاكية والقلعة تتقاطع ممرّات التجّار وأصحاب الحرف.',
'market|للسوق في حلب أكثر من مسار. فمن باب أنطاكية في الغرب تمتدّ عدة شوارع تجارية متوازية نحو القلعة في الشرق. تقطعها دروب أقصر تصل شمال السوق بجنوبه، ويشتدّ تفرّعها قرب الجامع الكبير.',
'market|في وصف ابن جبير الذي تنقله دراسة آركنت عن زيارته عام ١١٨٤، يستطيع الإنسان الانتقال من أصحاب صنعة إلى أخرى تحت سقوف متصلة. وكانت السقوف التي وصفها من خشب. أما الأقبية الحجرية التي نعرفها من صور السوق فتخص مراحل بناء لاحقة.',
'saq|يُظهر ملف السقطية مقدار العمل في جزء واحد من الشبكة. شمل مشروع التأهيل بين أواخر ٢٠١٨ وعام ٢٠١٩ ممرًا بطول ١٥٠ مترًا يخدم ٥٢ متجرًا. وضمنه أُنجزت ثلاثة متاجر كنماذج للتشطيب، وهو فرق مهم بين عدد المتاجر في المقطع وعدد النماذج المنجزة.');
essay('jdayde','حيّ الجديدة وبيت غزالة','الأحياء والبيوت','234','jdayde','window house wakil','ما الذي يجمع ورش النسيج وبيوت التجار وأوقاف الحي شمال الأسوار؟',
'wh ghazal|تمتدّ الجديدة شمال المدينة المسوّرة. يردّ الباحث جان كلود دافيد جانبًا من نموّها إلى انتقال أعمال صناعية من قلب الأسواق إلى الضواحي. وفي الحي تلاقت بيوت المسيحيين والمسلمين والكنائس والمساجد ومباني الوقف.',
'ghazal|أنشأ بهرام باشا وقفًا سنة ١٥٨٣، ثم جاء وقف إبشير باشا سنة ١٦٥٣ بأسواق وقياسر مخصّصة لعمّال النسيج. كانت القيصرية تجمع غرفًا تُؤجّر لأصحاب الحرف وقد تنتظم حول باحة. واستمرّ بعض سكان الجديدة في إدارة أعمالهم من خانات مركز المدينة.',
'ghazal window house|حملت إحدى دور الحي اسم غزالة عن آخر أسرة ملكتها وفق حاشية الدراسة. وفي ٢٠٠٩ رغب أحفاد الأسرة في التعريف بالبيت، فأثمر العمل كتابًا صدر في ٢٠١٩. تُقرأ صور النوافذ القديمة مع صور ٢٠١٠ كشواهد متباعدة على الدار.');
essay('hadad','تحت أبنية القلعة','الآثار','0','citadel','03556 engraving','من اسم حلب في النصوص القديمة إلى ألواح المعبد المنحوتة.',
'hadad|شرقي مقام إبراهيم في القلعة كشف فريق سوري ألماني معبدًا لإله العاصفة هدد. وتذكر نصوص إبلا موضعًا اسمه قريب من اسم حلب ومعبدًا على تلّ. تمنحنا النصوص قرينة مبكرة، لكنها لا تعيّن تاريخ وضع أول حجر في البناء المكتشف.',
'hadad|اعتمد الباحثون على نقوش الألواح الحجرية وصورها لتأريخ إعادة بناء بعد حريق إلى نحو ١١٠٠ قبل الميلاد. ويشهد تجديد الجدار الشمالي وصف آخر من الألواح المنحوتة على أعمال ترجع إلى نحو ٩٠٠ قبل الميلاد.',
'wh|يمكن قراءة التل من مستويين. تحت المنشآت الدفاعية تجتمع شواهد عصور عديدة، وفي الشوارع المحيطة به بقيت آثار من تخطيط المدينة اليونانية والرومانية. لا يدل عمر طبقة واحدة على عمر حلب كلها.');
essay('mosque','الجامع الأموي وجامع القلعة','العمارة','134','great citadel sweet','mosque pan','لماذا تظهر عبارة «الجامع الكبير» في موضعين مختلفين من حلب؟',
'wh sweet|إلى جوار الأسواق يقع الجامع الكبير الذي يعود تأسيسه إلى العهد الأموي، وشهد إعادة بناء في القرن الثاني عشر. يفصل بينه وبين الحلوية من الغرب ممر ضيق. هذه الجيرة علامة مفيدة عند قراءة وصف قديم لموقع الجامع.',
'citmos|أما أعلى التل، قرب السور الشمالي للقلعة، فيقع جامع آخر يحمل أيضًا اسم الجامع الكبير. بُني في رعاية الظاهر غازي عام ٦١٠هـ، الموافق لعامي ١٢١٣ و١٢١٤م، ويُعرف كذلك بمقام إبراهيم الأعلى.',
'mosque minaret|تسبق صورة الصحن المعروضة هنا حريق تشرين الأول ٢٠١٢. وفي ٢٤ نيسان ٢٠١٣ أصدرت اليونسكو بيانًا بتدمير مئذنة الجامع في المدينة القديمة. تعود الصورة والبيان إلى الجامع القريب من السوق.');
essay('halawiyya','الحلوية غرب الجامع','العمارة','01','sweet great','pan map12','موضع واحد تعاقبت عليه كاتدرائية ومسجد ومدرسة.',
'sweet wh|تشير بقايا معمارية في المدرسة الحلوية إلى كاتدرائية بيزنطية يؤرّخها سجل آركنت بالقرن الخامس الميلادي. ويذكر ملف حلب في اليونسكو احتفاظ مبنى المدرسة بأجزاء من الكاتدرائية.',
'sweet|تنقل الدراسة عن المصادر العربية الوسيطة تحويل الكنيسة إلى مسجد سنة ١١٢٤ عُرف بمسجد السراجين. وفي عهد نور الدين محمود تحوّل الموقع إلى مدرسة. يحمل مدخلها نقشًا يؤرّخه السجل بسنة ١١٤٩.',
'sweet|من الممر غربي الجامع الكبير يُفضي الباب إلى زاوية باحة يتوسطها حوض ماء. وهكذا يعطي النقش موقعًا لنشاط بناء محدّد، في حين تبقى في أجزاء أخرى من المكان شواهد أقدم منه.');
essay('gates','باب أنطاكية وباب قنسرين','العمارة','1','west south','ant qen','طريقان إلى داخل السور، أحدهما يطل على السوق والآخر ينعطف بين برجين.',
'west market|أعاد سيف الدولة الحمداني بناء باب أنطاكية على أساسات سابقة، وتوالت عليه أعمال تجديد منها أعمال في القرن الحادي عشر. بعد عبور هذا الطرف الغربي يبدأ أحد أهم محاور أسواق حلب.',
'south|جنوبًا عند باب قنسرين، يجد الداخل سلسلة حجرات بدل ممر مستقيم. يختلف ارتفاع البرجين، وفي الشرقي منهما المدخل. تنفتح الحركة في الداخل على فناء ضمّ بئرًا وصهاريج ومنشآت للطحن.',
'south|ينسب السجل إلى الناصر يوسف إعادة بناء الباب سنة ١٢٥٦ مع تجديد القسم الجنوبي الغربي من السور حتى باب أنطاكية. لهذا يُفيد تتبّع الخط بين البابين في فهم موقع كل واحد منهما.');
essay('firdaws','المدرسة الفردوس','العمارة','1','school','firdaws map29','كيف نقرأ تاريخًا منقوشًا على مبنى ضيفة خاتون في المقامات؟',
'school|أتاح موضع المدرسة في المقامات خارج الأسوار إقامة بناء مستقل بهيئة مستطيل يحيط بفناء مربّع. ارتبطت رعاية هذا المجمع بضيفة خاتون، زوجة الملك الظاهر غازي، التي أنشأت أوقافًا للإنفاق على مؤسساتها.',
'wh school|يورد وصف اليونسكو سنة ١٢٣٥ عند ذكر المدرسة. ويورد سجل آركنت كتابة مؤرخة بسنة ٦٣٣هـ ويقابلها بسنة ١٢٣٦م. تتعلّق صيغة الكتابة بالأمر بالإنشاء، ما يفتح احتمال أن تكون وثيقة تأسيس.',
'school|لذلك تُسجّل هنا سنة النقش مع وظيفته. أما لحظة فراغ البنّائين من المدرسة فيلزمها شاهد آخر يحدّد اكتمال العمل أو بدء التدريس.');
essay('hospital','البيمارستان الأرغوني','الحياة العامة','1','hospital south','map12 qen','خلف أبواب حي باب قنسرين نشأ مستشفى للمعالجة والإقامة في العصر المملوكي.',
'argun|أنشأ أرغون الكاملي، نائب السلطنة المملوكية في حلب، هذا البيمارستان عام ١٣٥٤. يذكر سجلّه المعماري أن السلطنة تولّت الإنفاق على الأدوية والأدوات، ما يصل تاريخ البناء بطريقة تشغيله.',
'argun|تدخل من جهة الغرب عبر بابين خشبيين مصفّحين بالنحاس إلى ممرّ يفتح على قاعة. ثم تختلف وجهة المراجع للفحص عن مسار مَن يقيم للعلاج، وتوجد للخدمات مواضع مستقلة للمطبخ والمخازن والحمامات.',
'argun south|يحمل الحي اسم باب قنسرين. تميّز الخريطة بين نقطة الحصن في السور ونقطة البيمارستان إلى الشمال منه، وتساعد صورة الباب على التعرف إلى مدخل الحي.');
essay('khans','بين خان الجمرك وخان الوزير','الأسواق والحرف','2','khans wazir suq','map29 bazaar','مبيت فوق الدكاكين وساحتان تكشفان كيف تأقلم البناء مع حركة السوق.',
'custom|كان خان الجمرك جزءًا من مجموعة تجارية شُيّدت سنة ١٥٧٤ وشملت قيصرية وسوقين. وفي وسط الباحة مصلّى مسقوف بقبّة. تطل الدكاكين على الباحة وعلى الشارع شمالًا، وتعلوها وحدات أكبر يقيم فيها التجار المسافرون.',
'minister|بين الجامع الكبير والقلعة أمر والي حلب قره محمد باشا ببناء خان الوزير في الفترة ١٦٧٨–١٦٨٢. من بوابته الغربية ذات الحجارة السوداء والبيضاء يدخل المسافر إلى فناء تميل أضلاعه اتّباعًا لاتجاه الشوارع عند طرفيه الشمالي والشرقي.',
'custom minister|يشترك الخانان في فصل موضع البضاعة عن إقامة المسافر رأسيًا. وعند المقارنة يلفت النظر اختلاف ما يركّز عليه الوصفان، من مصلّى الجمرك إلى انكسار فناء الوزير. يُعرض مخطط عام للمدينة لتحديد السياق المكاني.');
essay('wakil','غرفة حلب وبيت الوكيل','الأحياء والبيوت','2','jdayde','wakil house','على ألواح خشب الأرز بقي تاريخان من قاعة استقبال في الجديدة.',
'room wakil|تعود الألواح المحفوظة في متحف الفن الإسلامي ببرلين إلى قاعة استقبال في بيت الوكيل بحلب. كلّف التاجر عيسى بن بطرس أحد الصناع بتزيينها. وتحدّد الدراسة خشب الأرز مادة لهذه الكسوة الجدارية.',
'room|يُقرأ من الكتابات على الخشب تاريخ ١٦٠٠ أو ١٦٠١، ثم تاريخ ١٦٠٣. تؤرّخ الكتابات للألواح نفسها، ومن هنا ضرورة الفصل بين تاريخ الزخرفة وتاريخ كل جدار في الدار.',
'wakil ghazal|تبيّن صورة الدار في حلب علاقة النوافذ والأبواب بالفناء. ولرؤية مثال آخر على بيوت الحي يمكن مقارنتها بفناء بيت غزالة، مع إبقاء كل صورة مرتبطة بدارها.');
essay('soap','صابون الغار الحلبي','الأسواق والحرف','4','','soap','كيف يصل اسم العائلة إلى كل قطعة صابون؟',
'ghar|يبدأ تقويم الحرفة في الخريف، حين تُجمع ثمار الغار ويُفصل الزيت الطافي بعد غلي الثمار. وفي الشتاء يجتمع زيت الغار مع زيت الزيتون ومادة قلوية في طبخة الصابون، ثم تُفرد الكتلة على أرض المصبنة.',
'ghar soap|بعد أن تبرد الطبقة يقطعها الصنّاع مستعينين بأحذية خشبية توزّع ثقلهم. تُختم القطع يدويًا باسم الأسرة وتُرتّب في أبراج تسمح بمرور الهواء. يذكر ملف الترشيح أن التجفيف يستغرق ستة إلى تسعة أشهر.',
'ghar|في ٢٠٢٤ أُدرجت مهارات صنع الصابون في قائمة اليونسكو التمثيلية للتراث الثقافي غير المادي. تاريخ الإدراج يخص الاعتراف بالحرفة. ولا يثبت الختم على قطعة مفردة سلسلة نسب الأسرة التي أنتجتها.');
essay('textiles','ألوان الهباري عند القلعة','الأسواق والحرف','34','citadel suq','03558 souk','تاجر يتذكّر أقمشة مطبوعة، ونساء يقصدن سوق حلب من ضفّة الفرات.',
'dye|في مطلع مادة أرشيف التراث السوري عن الطباعة اليدوية يستعيد تاجر حلبي مشهد قطع قماش كثيرة الألوان معلّقة قرب أسوار القلعة. تتصل ذاكرته بحركة الصباغين ومشاهدة العمل في المدينة القديمة.',
'dye|تصف المادة رحلة نساء من دير الزور إلى حلب لاقتناء الهباري، وهي أغطية رأس من حرير مطبوع تُلبس في المناسبات. وكان من مراكز إنتاج المنسوجات المطبوعة أيضًا سوق حماة، فيختلف مكان الصنع عن مكان البيع.',
'dye 03558|لا تعطي الذكرى تاريخ يوم بعينه. أما لوحة ماتسون فتؤرّخ لمشهد داخل سوق آخر في ١٩٣٦. نعرضها للمقارنة بين الضوء داخل السوق وخارجه، مع إبقاء مشهد الأقمشة في حدود الرواية المنشورة.');
essay('clock','ساعة باب الفرج','الحياة العامة','34','clock jdayde','clock post','من طريق تلميذ إلى دكّان خاله، إلى صباح عادت فيه عقارب الساعة إلى الحركة.',
'mem|في شهادة نشرها أرشيف التراث السوري في تشرين الأول ٢٠١٩ يروي أحمد أنيس أنه كان يمر بالساعة في طريقه إلى الجديدة بين ١٩٩٣ و١٩٩٤. كان يقصد خاله عدنان فارس الذي يصلح الساعات القديمة.',
'mem|جذبته آلة البرج نفسها. يشرح أن أثقالًا مختلفة تشغّل حركة العقارب ودقّات الجرس وآلية الأجراس المتعددة. ويصف كيف أن تبديل مسنّن مكسور من دون تشخيص سبب الكسر قاد إلى تكرار العطل.',
'mem clock|بحسب روايته عاد إلى العمل في البرج مطلع عام ٢٠١٧ وأكمل الإصلاح فجر عيد الفطر. تتيح صورة عام ٢٠٠٩ تأمّل الواجهة كما كانت قبل هذه المحاولة، فيما تصف الشهادة ما دار داخلها.');
essay('poets','سيف الدولة ومجلس الشعر','الأدب والصحافة','1','','engraving','ما الذي تحفظه مقدمة ديوان المتنبي عن الحياة الأدبية في حلب؟',
'diwan|يَرِد اسم حلب في سيرة أبي الطيب أثناء مروره بها سنة ٣٣٦هـ في طريقه إلى أنطاكية. تشير مقدمة شرح الديوان إلى لقاء علي بن عسكر الذي طلب منه الإقامة، لكن المتنبي واصل رحلته.',
'diwan|في وصف مجلس سيف الدولة تتجاور أسماء أبي فراس والنامي والسري الرفاء مع المتنبي. ويظهر اللغويون أيضًا في خبر اختيار المدائح وتصحيحها، ومنهم ابن خالويه وأبو علي الفارسي. إذن شارك في تداول الشعر من نظمه ومن قرأه ومن راجعه.',
'diwan west|تردّ دراسة باب أنطاكية تجديد الباب الغربي إلى الأمير نفسه. يجمع الأرشيف شاهدي الأدب والعمارة تحت بطاقة سيف الدولة ويترك تحديد موقع مجلسه مفتوحًا.');
essay('press','الكواكبي وصحيفة الشهباء','الأدب والصحافة','2','','post engraving','من تحرير صحيفة الولاية إلى تجربة صحفية حملت لقب المدينة.',
'press|تذكر ترجمة عبد الرحمن الكواكبي في كتاب فيليب دي طرازي عمله في تحرير «فرات»، وهي صحيفة كانت تصدر في حلب باسم الحكومة. وهناك اكتسب خبرة في الصحافة سبقت إصدار «الشهباء».',
'press|يؤرّخ صاحب الكتاب إنشاء «الشهباء» بالعاشر من أيار ١٨٧٧ ويذكر شراكة هاشم عطار في الترجمة. وعند العودة إلى جدول جرائد حلب في الكتاب يظهر كذلك اسم صقّال.',
'press|هذا الفرق الصغير يحدّد ما يلزم البحث عنه. فنسخة من ترويسة العدد الأول أو امتياز الجريدة قد تكشف الصفة التي حملها كل اسم. وإلى أن يتوفر ذلك تبقى إحالتا الترجمة والجدول منفصلتين.');
essay('atlas','حلب بين خريطتين','الخرائط والعمران','3','citadel river clock','map12 map29 river','كيف نقارن خريطة ١٩١٢ برسم المدينة عام ١٩٢٩ من دون أن يضلّلنا اختلاف المقياس؟',
'map12 map29|ابدأ بتعيين شكل تل القلعة في وسط المخططين. ثم تتبّع المجرى المتعرّج لغرب المدينة وابحث عن الطرق التي تقطعه. يتيح تثبيت هاتين العلامتين توجيه النظر قبل محاولة قراءة أسماء الشوارع الصغيرة.',
'map12 map29|يميز مخطط ١٩١٢ خط الطرق من كتل البناء، وفي ورقة ١٩٢٩ تظهر مناطق مبنية بتلوين واضح. اختلاف المساحة الملوّنة بين الورقتين لا يكفي لقياس مقدار نمو المدينة. يلزم توحيد المقياس وقراءة مفتاح كل طبعة.',
'map82 osm|للمتابعة توجد في أرشيف التراث السوري مخططات للمركز وللضواحي التاريخية تعود إلى ١٩٨٢. أما طبقة الشوارع التفاعلية في هذا الموقع فمعاصرة، وتفيد في الوصول إلى الموضع اليوم.');
essay('quwayq','نهر قويق وشوارع المدينة','الخرائط والعمران','34','river street clock','river map29 post','نتتبع المجرى غرب الأسوار ثم نقرأ الشارع الحديث من صورة وفهرس.',
'osm map29|يُرى مجرى قويق غرب كتلة المدينة القديمة في خريطة ١٩٢٩. وعلى الرسم المعاصر تقع نقطة النهر المختارة غربي باب الفرج. وتسمح مقارنة الموضعين بملاحظة المسافة بين طرف العمران القديم والمجرى.',
'street|يحتفظ أرشيف التراث السوري بصورة لشارع القوتلي سنة ١٩٦٣. من مفاتيح فهرستها حركة الناس والتجارة وخطوط الترام. تساعد هذه المفاتيح على البحث عن وسائل النقل في صورة عنوانها يذكر الشارع فقط.',
'river osm|أما صورة عام ٢٠١١ فتلتقط انعكاس الإضاءة على الماء ليلًا. تمثّل نقطة النهر على الخريطة مقطعًا من المجرى، ولا تدّعي تحديد مكان وقوف المصوّر.');
essay('city','حلب القديمة على طرق التجارة','الخرائط والعمران','01234','citadel suq jdayde clock','engraving pan map12','ما الذي ضمّه إدراج حلب القديمة في قائمة التراث العالمي؟',
'wh|منذ الألف الثاني قبل الميلاد كانت منطقة حلب ملتقى طرق تجارية. وتشير قراءة اليونسكو إلى آثار التخطيط اليوناني الروماني في شوارع المدينة المسوّرة، وإلى تتابع عصور تراكمت شواهدها في القلعة وحولها.',
'wh ghazal|لا ينتهي وصف النسيج العمراني عند السور. يضمّ باب الفرج إلى الشمال الغربي والجديدة إلى الشمال، حيث ترك نمو الحرف والتجارة آثاره على شكل البيوت والأوقاف.',
'wh minaret|أُدرجت المدينة القديمة على قائمة التراث العالمي سنة ١٩٨٦. تُفهم قيمة هذا الترابط حين نتتبّع سير إنسان من بيته، عبر خان وممر دكاكين، إلى باحة جامع أو مدرسة. لذلك ترتبط هذه المداخل بخريطة واحدة.');
function person(id,title,desc,refs,related,kind='شخصية'){
 records[id]={id,title,desc,refs:refs.split(' '),related:related.split(' '),kind}
}
person('sayf','سيف الدولة الحمداني','أمير حلب الذي قصد مجلسه الشعراء. وينسب سجلّا باب أنطاكية وباب قنسرين إليه أعمالًا إنشائية في دفاعات المدينة.','diwan west south','poets gates');
person('mutanabbi','أبو الطيب المتنبي','من شعراء سيف الدولة. تسجّل مقدّمة شرح الديوان مروره بحلب عام ٣٣٦هـ في الطريق إلى أنطاكية.','diwan','poets');
person('firas','أبو فراس الحمداني','يرد اسمه في عداد الشعراء الذين قصدوا سيف الدولة في مقدمة شرح ديوان المتنبي.','diwan','poets');
person('nour','نور الدين محمود بن زنكي','ترتبط به أعمال تجديد في السوق والجامع وتحويل مسجد السراجين إلى مدرسة.','sweet market','halawiyya markets');
person('traveller','ابن جبير','رحّالة أندلسي نقلت دراسة الأسواق وصفه لأروقة الحرف في حلب سنة ١١٨٤. الإحالة هنا إلى الدراسة الناقلة.','market','markets');
person('zaher','الملك الظاهر غازي','حاكم أيوبي اكتمل في عهده مدخل القلعة ورعى بناء جامعها الكبير. يذكره سجل مدرسة الفردوس زوجًا لضيفة خاتون.','gate citmos school','citadel mosque firdaws');
person('dayfa','ضيفة خاتون','راعية المدرسة الفردوس ومؤسسات وقفية. يذكرها سجل المدرسة ضمن من تولّوا الحكم بين ١٢٣٦ و١٢٤٢.','school wh','firdaws');
person('yusuf','الناصر يوسف','يرتبط اسمه بتجديد باب قنسرين والقطاع الممتد نحو باب أنطاكية من السور سنة ١٢٥٦.','south','gates');
person('arghun','أرغون الكاملي','نائب السلطنة المملوكية في حلب ومؤسس البيمارستان الذي حمل اسمه سنة ١٣٥٤.','argun','hospital');
person('ghuri','قانصوه الغوري','سلطان مملوكي، يؤرّخ نقش البرج السفلي تجديده في عهده بسنة ٩١٣هـ.','gate','citadel');
person('isa','عيسى بن بطرس','تاجر مسيحي طلب زخرفة الألواح المحفوظة من قاعة استقبال بيت الوكيل وفق متحف برلين.','room','wakil');
person('kawakibi','عبد الرحمن الكواكبي','صحفي وكاتب عمل في جريدة فرات بحلب وشارك في إنشاء الشهباء سنة ١٨٧٧.','press','press');
person('attar','هاشم عطار','شريك الكواكبي في إصدار الشهباء بحسب الترجمة المنشورة في تاريخ الصحافة العربية.','press','press');
person('anis','أحمد أنيس','ساعاتي روى في شهادة منشورة سنة ٢٠١٩ كيف شارك في إصلاح ساعة باب الفرج، وتحدّث عن خاله عدنان فارس.','mem','clock');
person('ghazala','أسرة غزالة','حمل البيت في الجديدة اسم آخر مالكيه وفق دراسة جان كلود دافيد. اهتم أحفاد الأسرة بتوثيقه منذ ٢٠٠٩.','ghazal','jdayde','أسرة');
person('wakil','أسرة الوكيل','ترتبط باسم الدار التي جاءت منها ألواح غرفة حلب في برلين. توثّق البطاقة الصلة بالمكان فقط.','room wakil','wakil','أسرة');
person('hamdan','بنو حمدان','تظهر رعاية سيف الدولة للشعر من جهة وأعماله على بابي المدينة من جهة أخرى في مراجع منفصلة.','west south diwan','poets gates','أسرة');
const ev=(date,title,id,ref,era,place='')=>events.push({date,title,id,ref,era:eras[era],place:place?place.split(' '):articles[id].place});
ev('الألف الثاني ق.م.','حلب على مفترق طرق التجارة','city','wh',0);
ev('نحو ١١٠٠ ق.م.','إعادة بناء معبد هدد بعد حريق','hadad','hadad',0);
ev('نحو ٩٠٠ ق.م.','تجديد الجدار الشمالي للمعبد','hadad','hadad',0);
ev('القرن الخامس م','الكاتدرائية في موضع الحلوية','halawiyya','sweet',0,'sweet');
ev('٣٣٦ هـ','المتنبي يمرّ بحلب في طريقه إلى أنطاكية','poets','diwan',1);
ev('١١٢٤','تحوّل الكاتدرائية إلى مسجد السراجين','halawiyya','sweet',1,'sweet');
ev('١١٤٩','كتابة تأسيسية عند مدخل الحلوية','halawiyya','sweet',1,'sweet');
ev('١١٨٤','ابن جبير يصف ترابط ممرات الأسواق','markets','market',1,'suq great west');
ev('١٢١٣–١٢١٤','بناء جامع القلعة الكبير','mosque','citmos',1,'citadel');
ev('٦٣٣ هـ','نقش الأمر ببناء الفردوس','firdaws','school',1);
ev('١٢٥٦','تجديد باب قنسرين والسور','gates','south',1);
ev('١٣٥٤','بناء البيمارستان الأرغوني','hospital','argun',1);
ev('١٥٠٧','نقش التجديد على برج مدخل القلعة','citadel','gate',1);
ev('١٥٧٤','بناء خان الجمرك','khans','custom',2,'khans');
ev('١٥٨٣','وقف بهرام باشا في الجديدة','jdayde','ghazal',2);
ev('١٦٠٠–١٦٠٣','التواريخ المكتوبة على ألواح غرفة حلب','wakil','room',2);
ev('١٦٥٣','وقف إبشير باشا وقياسر النسيج','jdayde','ghazal',2);
ev('١٦٧٨–١٦٨٢','تكليف ببناء خان الوزير','khans','minister',2,'wazir');
ev('١٦٩٠','رسم لحلب من أعمال ياكوب بيترس','city','engraving',2);
ev('١٨٧٧','صدور صحيفة الشهباء','press','press',2);
ev('١٩١٢','مخطط المدينة في مجموعة جامعة تكساس','atlas','map12',3);
ev('١٩٢٩','الخريطة الطبوغرافية لحلب','atlas','map29',3);
ev('آب ١٩٣٦','صورة للمدينة من فوق خندق القلعة','citadel','03556',3);
ev('١٩٦٣','توثيق حركة المارّة في شارع القوتلي','quwayq','street',3,'street');
ev('١٩٨٦','إدراج حلب القديمة في قائمة التراث العالمي','city','wh',3);
ev('٢٠٠٩','مبادرة لتوثيق بيت غزالة','jdayde','ghazal',4);
ev('٢٤ نيسان ٢٠١٣','اليونسكو تعلن تدمير مئذنة الجامع الأموي','mosque','minaret',4,'great');
ev('٢٠١٧','إصلاح ساعة باب الفرج في شهادة أحمد أنيس','clock','mem',4,'clock');
ev('٢٠١٨–٢٠١٩','تأهيل مقطع من سوق السقطية','markets','saq',4,'suq');
ev('٢٠٢٤','إدراج حرفة صابون الغار في قائمة التراث غير المادي','soap','ghar',4);
gaps.push(['hadad','متى تأسس المعبد الأول على التل؟','تسبق الإشارات النصية بعض الطبقات المؤرخة. نحتاج تقرير تنقيب يربط طور التأسيس بسياق أثري مؤرّخ.'],['firdaws','متى اكتمل بناء الفردوس؟','يجب التمييز بين أمر الإنشاء وافتتاح المدرسة بالرجوع إلى وثيقة وقف أو خبر بدء التدريس.'],['press','ما دور صقّال في الشهباء؟','يلزم فحص ترويسة العدد الأول أو وثيقة الامتياز لمقارنة ما في ترجمة الكواكبي بجدول الصحف.'],['citadel','في أي سنة التُقطت الصورة الأمامية للقلعة؟','يضع الفهرس الصورة 07217 ضمن مدى واسع. يلزم رقم مطابق في دفتر المصوّر لتضييقه.'],['textiles','متى عُلّقت الأقمشة قرب أسوار القلعة؟','تصف الرواية المشهد من الذاكرة. يلزم شاهد بصري مؤرّخ أو سجلّ مستقل قبل تعيين فترة.'],['atlas','كيف تغيّر الحدّ المبني بين ١٩١٢ و١٩٢٩؟','تحتاج الإجابة الكمية إلى ضبط المقياس والاتجاه وتوحيد معنى رموز الكتل المبنية في الورقتين.']);
pairs.push(['القلعة عبر عدستين','07217','modern','تتبّع اتصال الجسر بالبرج العلوي. تختلف الزاويتان ولا يُعرف العام الدقيق للصورة الأولى.'],['واجهة القلعة في ٢٠١٠ و٢٠٢٣','modern','entrance','قارن المدخل والبرج من زاويتين. لا تكفي هاتان اللقطتان للحكم على حالة بقية الأبنية.'],['خرائط حلب','map12','map29','حدّد القلعة أولًا ثم ابحث عن مجرى قويق غربًا. لاحظ اختلاف المفتاح ومقياس الرسم.'],['بيت غزالة','window','house','قارن إيقاع النوافذ في البطاقة القديمة بما يظهر حول الفناء في الصورة الأحدث.'],['نقش المدرسة الفردوس','wh','school','تذكر اليونسكو ١٢٣٥. يقرأ آركنت أمر التأسيس سنة ٦٣٣هـ ويقابله بعام ١٢٣٦. تبقى سنة الانتهاء مفتوحة.'],['خانان في السوق','custom','minister','قارن تنظيم المتاجر والإقامة وموقع المدخل في خان الجمرك وخان الوزير.'],['الساعة والذاكرة','clock','mem','تظهر الصورة هيئة البرج، فيما تصف الشهادة آليته من الداخل.']);
export const testimonies=[
['نارين وزيارات القلعة','تتذكّر نارين صيف الطفولة حين كانت تزور حلب من الجزيرة وتبدأ جولاتها عند القلعة. وبعد انتقال الأسرة إلى المدينة صارت تطلب من أبيها أن يصحبها في جولات مسائية حول التل.','mem','citadel','تشرين الأول ٢٠١٩'],
['أحمد أنيس وعقارب البرج','يروي الساعاتي كيف قادته زيارات دكان خاله إلى التساؤل عن أعطال ساعة باب الفرج، وكيف انتظر في الساحة سماعها بعد إتمام عمله في ٢٠١٧.','mem','clock','تشرين الأول ٢٠١٩'],
['الأقمشة قرب السور','يستعيد تاجر من حلب مشهد أقمشة مطبوعة كثيرة الألوان قرب القلعة. وردت الذاكرة في افتتاحية مادة عن الطباعة اليدوية دون تحديد سنة المشهد.','dye','textiles','مشهد غير مؤرّخ']
];
registerFirstReleaseSources(source);
registerSecondReleaseSources(source);
registerThirdReleaseSources(source);
for(const list of [fourthReleaseOpeningSources,fourthHistorySources,fourthDocumentSources,fourthPlacesFamilySources,
 fifthOpeningSources,fifthArchitectureSources,fifthEconomySources,fifthFamilySources,
 sixthOpeningSources,sixthFoodSources,sixthEconomySources,sixthSocietySources,sixthFamilySources,
 seventhOpeningSources,seventhEducationSources,seventhHistoricalSources,seventhRecentSources,seventhFamilySources,
 eighthOpeningSources,eighthArtSources,eighthLetterSources,eighthFamilySources,
 ninthOpeningSources,ninthCustomSources,ninthDailySources,ninthEducationSources,ninthLetterSources,ninthFamilySources,
 tenthOpeningSources,tenthRecoverySources,tenthCitySources,tenthDocumentSources,tenthFamilySources]){
 for(const row of list)source(...row);
}
registerFamilyWaqfSources(source);
registerFamilyProfileSources(source);
registerWaqfFollowupSources(source,sources);
registerFamilyCitySources(source,sources);
addAlbumContextSources(source);
addMerchantSources(source);
addCityDateSources(source);
addMedicalSources(source);
addTradePostingSources(source);
addIndustryDateSources(source);
addYearbookSources(source);
addCommerceSources(source);
addCourtSources(source,urdiSources);
addManuscriptSources(source);
addWorkshopAlbumSources(source);
addMusaTradeSources(source);
addWorkshopPressSources(source);
addWorkshopSchoolSources(source);
addMarriageRegisterSources(source);
addMarriageCourtSources(source);
addEarlyGenizaSources(source);
addEarlyContractSources(source);
addEarlyHanbaliSources(source);
addOttomanBiographySources(source);
addFirstCourtSources(source);
addConfraternitySources(source);
addTaoutelDocumentSources(source);
addInscriptionSources(source);
addConsularHouseholdSources(source);
addPressDirectorySources(source);
addMaqsoudSources(source);
addMarriageFollowupSources(source);
addDirectory1945Sources(source);
addHakimMemoirSources(source);
addLateOttomanSources(source);
addEarlySalnameSources(source);
addOttomanHouseholdSources(source);
addOttomanCitySources(source);
addTradeDirectorySources(source);
addSalname1324Sources(source);
addSchoolExamsSources(source);
addCivicIndustrySources(source);
addEducationElectionSources(source);
addNeighborhoodSources(source);
addNeighborhoodBiographySources(source);
addEarlyModernFamilySources(source);
addChaplainRegisterSources(source);
addMamlukFamilySources(source);
addMedievalBiographySources(source);
addLateBiographySources(source);
addKunuzFamilySources(source);
addBughyaFamilySources(source);
addAdimUrbanSources(source);
addMunajjidKoussaSources(source);
addMunajjidKoussaFollowupSources(source);
addSalibaClaimsSources(source);
addMunajjidKoussaDossierSources(source);
addAvarizHousesSources(source);
addMunajjidKoussaResearchSources(source);
addConsularCivilSources(source);
addConsularKinshipSources(source);
addChanceryRegisterSources(source);
addOrientalDirectory1907Sources(source);
addMigrationKinshipSources(source);
addManuscriptOwnershipSources(source);
addJudicialHouseholdSources(source);
addHizamSabbaghSources(source);
addHizamSabbaghArchiveSources(source);
addAleppoWaqfHouseSources(source);
addAleppoTelegramSources(source);
addAleppoLibraryWitnessSources(source);
addAleppoHouseholdAlbumSources(source);
addAleppoMedicalBulletinSources(source);
addAleppoEpitaphSources(source);
addHizamSabbaghDeepSources(source);
addAleppoMerchantHouseSources(source);
addHizamSabbaghWitnessSources(source);
addHizamSabbaghFollowupSources(source);
addAleppoTahrirDistrictSources(source);
addHizamSabbaghSourcesReviewSources(source);
addHizamSabbaghComparisonSources(source);
addAleppoWaqfRegistersSources(source);
addAleppoAdliyyaShabaniyyaSources(source);
addHizamSabbaghRecordsSources(source);
addSuwaiqaIdlibWaqfSources(source);
addAleppoCemeteryKinshipSources(source);
addHizamSabbaghAhmadiyyaSources(source);
addTahazadeCourtSources(source);
addHizamSabbaghRegisterReviewSources(source);
addHizamSabbaghLineageSources(source);
addAleppoWesternHoldingSources(source);
addAleppoQusayrShughurSources(source);
addAleppoNorthernHouseholdSources(source);
addAleppoCourtKinshipSources(source);
addAleppoChamberDelegateSources(source);
addAleppoAgrarianRollSources(source);
addAleppoAgrarianFollowupSources(source);
addHizamSabbaghJallumSources(source);
addAleppoCouncilSources(source);
addAleppoEducationYearbookSources(source);
addHizamSabbaghRecheckSources(source);
addAleppoProvincialRosterSources(source);
addHizamSabbaghCodexSources(source);
addAleppoTaoutelHouseholdSources(source);
addAleppoHaikNotebookSources(source);
addAleppoCourtHouseholdSources(source);
addAleppoSultanicOrderSources(source);
addHizamSabbaghFederationSources(source);
addAleppoWaqfAccountSources(source);
addAleppoOrdersFollowupSources(source);
addAleppoMamlukArchiveSources(source);
addAleppoConsularCreditorSources(source);
addHizamSabbaghCairoSources(source);
addAleppoQassamCourtSources(source);
addHizamSabbaghBiographySources(source);
addHizamSabbaghCourtAndClubSources(source);
addHizamSabbaghHouseholdEvidenceSources(source);
addAleppoUrbanEndowmentSources(source);
addAleppoAuditedEndowmentSources(source);
addHouseholdEstatesSources(source);
addInheritanceRegisterSources(source);
addAleppoBathDeedSources(source);
addAleppoScribalNetworkSources(source);
addAleppoCorrespondenceNetworkSources(source);
addAleppoRescueRegisterSources(source);
addAleppoReceptionHouseholdSources(source);
addAleppoVenetianRegisterSources(source);
addAleppoAhkamSources(source);
addAleppoTahrir1536Sources(source);
addJerusalemRollSources(source);
addDirectoryTopicalSources(source);
for(const point of districtPoints)pin(...point);
for(const point of thirdReleasePoints)pin(...point);

const revisedTopics={
 citadel:'المعالم والعمارة الدينية والمدنية',markets:'الاقتصاد والأسواق والصناعات',
 jdayde:'الأحياء والجغرافيا والعمران',hadad:'تاريخ حلب وآثارها',
 mosque:'المعالم والعمارة الدينية والمدنية',halawiyya:'التعليم والمعرفة',
 gates:'المعالم والعمارة الدينية والمدنية',firdaws:'التعليم والمعرفة',
 hospital:'الصحة والخدمات والنقل',khans:'الاقتصاد والأسواق والصناعات',
 wakil:'الموسيقى والفنون والمسرح',soap:'الاقتصاد والأسواق والصناعات',
 textiles:'الاقتصاد والأسواق والصناعات',clock:'الصحة والخدمات والنقل',
 poets:'الأدب والصحافة والنشر',press:'الأدب والصحافة والنشر',
 atlas:'الأحياء والجغرافيا والعمران',quwayq:'الأحياء والجغرافيا والعمران',city:'تاريخ حلب وآثارها'
};

function citedParagraph([heading,ids,text]){
 return {heading,refs:ids.split(' '),text};
}
for(const [id,{summary,additions}] of Object.entries(expandedHeldArticles)){
 const entry=articles[id];
 entry.topic=revisedTopics[id];
 entry.batch='1';
 entry.summary=summary;
 entry.paras.push(...additions.map(citedParagraph));
}
function registerArticles(batch,entries){
 for(const [id,title,topic,period,place,photos,summary,...body] of entries){
  if(articles[id])throw Error('Duplicate article '+id);
  articles[id]={id,title,topic,batch,era:[...period].map(i=>eras[i]),place:place.split(' ').filter(Boolean),
   photos:photos.split(' ').filter(Boolean),lead:summary,summary,paras:body.map(citedParagraph)};
 }
}
registerArticles('1',firstReleaseArticles);
registerArticles('2',[...districtArticles,...secondReleaseHistory,...secondReleaseFamilyArticles]);
registerArticles('3',[...thirdReleaseOpeningArticles,...thirdReleaseNeighbourhoods,...thirdReleaseArchitecture,...thirdReleaseFamilyArticles]);
registerArticles('4',[...fourthReleaseOpeningArticles,...fourthMedievalArticles,...fourthDocumentArticles,...fourthArchitectureArticles,...fourthFamilyArticles]);
registerArticles('5',[...fifthOpeningArticles,...fifthArchitectureArticles,...fifthEconomyArticles,...fifthFamilyArticles]);
registerArticles('6',[...sixthOpeningArticles,...sixthFoodArticles,...sixthEconomyArticles,...sixthSocietyArticles,...sixthFamilyArticles]);
registerArticles('7',[...seventhOpeningArticles,...seventhEducationArticles,...seventhHistoricalArticles,...seventhRecentArticles,...seventhFamilyArticles]);
registerArticles('8',[...eighthOpeningArticles,...eighthArtArticles,...eighthLetterArticles,...eighthFamilyArticles]);
registerArticles('9',[...ninthOpeningArticles,...ninthCustomArticles,...ninthDailyArticles,...ninthEducationArticles,...ninthLetterArticles,...ninthFamilyArticles]);
registerArticles('10',[...tenthOpeningArticles,...tenthRecoveryArticles,...tenthCityArticles,...tenthDocumentArticles,...tenthFamilyArticles]);
const documentedPeoplePeriods={
 sayf:'1',mutanabbi:'1',firas:'1',nour:'1',traveller:'1',zaher:'1',dayfa:'1',
 yusuf:'1',arghun:'1',ghuri:'1',isa:'2',kawakibi:'2',attar:'2',anis:'34'
};
for(const [id,period] of Object.entries(documentedPeoplePeriods)){
 records[id].era=[...period].map(i=>eras[i]);
}
registerFirstReleaseFamilies(records,eras);
records.ghazala.related.push('ghazala-house-family');
records['kawakibi-family'].related.push('kawakibi-family-history');
records.kazandjian.related.push('kazandjian-in-aleppo');
records.topalian.related.push('topalian-journey');
for(const id of ['deyirmendjian','djebedjian'])records[id].related.push('deyirmendjian-djebedjian-photos');
records.matossian.related.push('school-memory-aleppo');
records.jbeili.related.push('soapworkshops');
records.zanabili.related.push('soapworkshops');
registerSecondReleaseFamilies(records,eras);
registerThirdReleaseFamilies(records,eras);
registerFourthReleaseFamilies(records,eras);
registerFifthReleaseFamilies(records,eras);
registerSixthReleaseFamilies(records,eras);
registerSeventhReleaseFamilies(records,eras);
registerEighthReleaseFamilies(records,eras);
registerNinthReleaseFamilies(records,eras);
registerTenthReleaseFamilies(records,eras);
for(const id of ['salahiya','hammami','abaji','abu-dan','fattal','khayyata']) records[id].aliases.push('آل '+records[id].name);
records.abaji.aliases.push('العبجي','أحمد العبجي');
records.abaji.witnesses.unshift({ref:'b10-aqqad-teaching-students',date:'القرن الثالث عشر الهجري، بحسب سياق الترجمة',note:'يذكر الطباخ أحمد العبجي ضمن من تلقوا العلم على مدرّس المدرسة العثمانية بحلب.'});
records.abaji.refs.push('b10-aqqad-teaching-students');
records.abaji.related.push('uthmaniyya-learning-residence');
records.abaji.era.push(eras[2]);
records.abaji.occupation.push('التعليم');
records.abaji.limits='يتعلق الشاهد الأول بأحمد العبجي، وتذكر دراسة الصابون الاسم أيضًا. تظل القرابة بين أصحاب النسبة في الشاهدين غير محققة.';
registerFamilyWaqfRecords(records,eras);
registerFamilyProfileRecords(records,eras);
registerWaqfFollowupRecords(records,eras);
registerFamilyCityRecords(records,eras);
for(const family of [...albumAdditions,...merchantAdditions,...cityDateAdditions])addDocumentedFamily(records,eras,family);
for(const [id,profile] of Object.entries({...albumCorrections,...merchantCorrections,...cityDateCorrections}))reviseFamily(records,id,profile);
for(const family of [...medicalAdditions,...tradePostingAdditions,...industryDateAdditions])addDocumentedFamily(records,eras,family,'familyProfessions');
for(const [id,profile] of Object.entries({...medicalCorrections,...tradePostingCorrections,...industryDateCorrections}))reviseFamily(records,id,profile,'familyProfessions');
for(const family of [...yearbookNotableAdditions,...yearbookInstitutionAdditions])addDocumentedFamily(records,eras,family,'familyYearbook');
for(const [id,profile] of Object.entries(yearbookCorrections))reviseFamily(records,id,profile,'familyYearbook');
for(const family of commerceAdditions)addDocumentedFamily(records,eras,family,'familyCommerce');
for(const [id,profile] of Object.entries(commerceCorrections))reviseFamily(records,id,profile,'familyCommerce');
for(const family of [...courtRecordAdditions,...urdiAdditions,...manuscriptAdditions])addDocumentedFamily(records,eras,family,'familyCourt');
for(const corrections of [courtRecordCorrections,urdiCorrections,manuscriptCorrections])
 for(const [id,profile] of Object.entries(corrections))reviseFamily(records,id,profile,'familyCourt');
for(const family of [...workshopAlbumAdditions,...musaTradeAdditions,...workshopPressAdditions,...workshopSchoolAdditions])
 addDocumentedFamily(records,eras,family,'familyWorkshops');
for(const corrections of [workshopAlbumCorrections,musaTradeCorrections,workshopSchoolCorrections])
 for(const [id,profile] of Object.entries(corrections))reviseFamily(records,id,profile,'familyWorkshops');
for(const family of [...marriageRegisterAdditions,...marriageCourtAdditions])
 addDocumentedFamily(records,eras,family,'familyMarriage');
for(const corrections of [marriageRegisterCorrections,marriageCourtCorrections])
 for(const [id,profile] of Object.entries(corrections))reviseFamily(records,id,profile,'familyMarriage');
for(const family of [...earlyGenizaAdditions,...earlyContractAdditions,...earlyHanbaliAdditions])
 addDocumentedFamily(records,eras,family,'familyEarly');
for(const corrections of [earlyGenizaCorrections,earlyContractCorrections,earlyHanbaliCorrections])
 for(const [id,profile] of Object.entries(corrections))reviseFamily(records,id,profile,'familyEarly');
for(const family of ottomanBiographyAdditions)addDocumentedFamily(records,eras,family,'familyBiographies');
for(const [id,profile] of ottomanBiographyCorrections)reviseFamily(records,id,profile,'familyBiographies');
for(const family of [...firstCourtAdditions,...confraternityAdditions,...taoutelDocumentAdditions])
 addDocumentedFamily(records,eras,family,'familyHouseholds');
for(const [id,profile] of [...firstCourtCorrections,...confraternityCorrections,...taoutelDocumentCorrections])
 reviseFamily(records,id,profile,'familyHouseholds');
for(const family of inscriptionAdditions)addDocumentedFamily(records,eras,family,'familyInscriptions');
for(const [id,profile] of inscriptionCorrections)reviseFamily(records,id,profile,'familyInscriptions');
for(const family of consularHouseholdAdditions)addDocumentedFamily(records,eras,family,'familyConsularHouseholds');
for(const [id,profile] of consularHouseholdCorrections)reviseFamily(records,id,profile,'familyConsularHouseholds');
for(const family of pressDirectoryAdditions)addDocumentedFamily(records,eras,family,'familyPressDirectory');
for(const [id,profile] of Object.entries(pressDirectoryCorrections))reviseFamily(records,id,{...profile,era:[eras[3]]},'familyPressDirectory');
for(const family of maqsoudAdditions)addDocumentedFamily(records,eras,family,'familyMaqsoud');
for(const [id,profile] of maqsoudCorrections)reviseFamily(records,id,{...profile,era:[eras[3]]},'familyMaqsoud');
for(const family of marriageFollowupAdditions)addDocumentedFamily(records,eras,family,'familyMarriageFollowup');
for(const [id,profile] of marriageFollowupCorrections)reviseFamily(records,id,profile,'familyMarriageFollowup');
for(const family of [...directory1945Additions,...hakimMemoirAdditions])addDocumentedFamily(records,eras,family,'familyDirectory1945');
for(const [id,profile] of [...directory1945Corrections,...hakimMemoirCorrections])reviseFamily(records,id,profile,'familyDirectory1945');
applyLateOttomanFamilies(records,eras);
applyEarlySalnameFamilies(records,eras);
applyOttomanSchoolHouseholds(records,eras);
applyOttomanCityFamilies(records,eras);
applyTradeDirectoryFamilies(records,eras);
applySalname1324Families(records,eras);
applySchoolExamsFamilies(records,eras);
applyCivicIndustryFamilies(records,eras);
applyEducationElectionFamilies(records,eras);
applyNeighborhoodFamilies(records,eras);
applyNeighborhoodBiographies(records,eras);
applyEarlyModernFamilies(records,eras);
applyChaplainRegisterFamilies(records,eras);
applyMamlukFamilies(records,eras);
applyMedievalBiographies(records,eras);
applyLateBiographies(records,eras);
applyKunuzFamilies(records,eras);
applyBughyaFamilies(records,eras);
applyAdimUrbanFamilies(records,eras);
applyMunajjidKoussaFamilies(records,eras);
applyJerusalemRollFamilies(records,eras);
applyDirectoryTopicalFamilies(records,eras);
applyMunajjidKoussaFollowupFamilies(records,eras);
applySalibaClaimsFamilies(records,eras);
applyMunajjidKoussaDossierFamilies(records);
applyAvarizHousesFamilies(records,eras);
applyMunajjidKoussaResearch(records,eras);
applyConsularCivilFamilies(records,eras);
applyConsularKinshipFamilies(records,eras);
applyChanceryRegisterFamilies(records,eras);
applyOrientalDirectory1907Families(records,eras);
applyMigrationKinshipFamilies(records,eras);
applyManuscriptOwnershipFamilies(records,eras);
applyJudicialHouseholds(records,eras);
applyHizamSabbaghFamilies(records,eras);
applyHizamSabbaghArchiveFamilies(records,eras);
applyAleppoWaqfHouses(records,eras);
applyAleppoTelegramRecords(records,eras);
applyAleppoLibraryWitnesses(records,eras);
applyAleppoHouseholdAlbums(records,eras);
applyAleppoMedicalBulletins(records,eras);
applyAleppoEpitaphs(records,eras);
applyHizamSabbaghDeepFamilies(records,eras);
applyAleppoMerchantHouses(records,eras);
applyHizamSabbaghWitnessFamilies(records,eras);
applyAleppoAhkamFamilies(records,eras);
applyAleppoTahrir1536Families(records,eras);
applyHizamSabbaghFollowupFamilies(records,eras);
applyAleppoTahrirDistrictFamilies(records,eras);
applyHizamSabbaghSourcesReviewFamilies(records,eras);
applyHizamSabbaghComparisonFamilies(records,eras);
applyAleppoWaqfRegistersFamilies(records,eras);
applyAleppoAdliyyaShabaniyyaFamilies(records,eras);
applyHizamSabbaghRecordsFamilies(records,eras);
applySuwaiqaIdlibWaqfFamilies(records,eras);
applyAleppoCemeteryKinshipFamilies(records,eras);
applyHizamSabbaghAhmadiyyaFamilies(records,eras);
applyTahazadeCourtFamilies(records,eras);
applyHizamSabbaghRegisterReviewFamilies(records,eras);
applyHouseholdEstatesFamilies(records,eras);
applyInheritanceRegisterFamilies(records,eras);
applyHizamSabbaghLineageFamilies(records,eras);
applyAleppoWesternHoldingFamilies(records,eras);
applyAleppoQusayrShughurFamilies(records,eras);
applyAleppoNorthernHouseholdFamilies(records,eras);
applyAleppoCourtKinshipFamilies(records,eras);
applyAleppoChamberDelegateFamilies(records,eras);
applyAleppoAgrarianRollFamilies(records,eras);
applyAleppoAgrarianFollowupFamilies(records,eras);
applyHizamSabbaghJallumFamilies(records,eras);
applyAleppoCouncilFamilies(records,eras);
applyAleppoEducationYearbookFamilies(records,eras);
applyHizamSabbaghRecheckFamilies(records,eras);
applyAleppoProvincialRosterFamilies(records,eras);
applyHizamSabbaghCodexFamilies(records,eras);
applyAleppoTaoutelHouseholdFamilies(records,eras);
applyAleppoHaikNotebookFamilies(records,eras);
applyAleppoCourtHouseholdFamilies(records,eras);
applyAleppoSultanicOrderFamilies(records,eras);
applyHizamSabbaghFederationFamilies(records,eras);
applyAleppoWaqfAccountFamilies(records,eras);
applyAleppoOrdersFollowupFamilies(records,eras);
applyAleppoMamlukArchiveFamilies(records,eras);
applyAleppoConsularCreditorFamilies(records,eras);
applyHizamSabbaghCairoFamilies(records,eras);
applyAleppoQassamCourtFamilies(records,eras);
applyHizamSabbaghBiographyFamilies(records,eras);
applyAleppoUrbanEndowmentFamilies(records,eras);
applyHizamSabbaghCourtAndClubFamilies(records,eras);
applyAleppoAuditedEndowmentFamilies(records,eras);
addAleppoAuditedEndowmentArticleEvidence(articles);
applyAleppoBathDeedFamilies(records,eras);
addAleppoBathDeedArticleEvidence(articles);
applyAleppoScribalNetworkFamilies(records,eras);
addAleppoScribalNetworkArticleEvidence(articles);
applyAleppoCorrespondenceNetworkFamilies(records,eras);
addAleppoCorrespondenceNetworkArticleEvidence(articles);
applyAleppoRescueRegisterFamilies(records,eras);
addAleppoRescueRegisterArticleEvidence(articles);
applyAleppoReceptionHouseholdFamilies(records,eras);
addAleppoReceptionHouseholdArticleEvidence(articles);
applyAleppoVenetianRegisterFamilies(records,eras);
applyHizamSabbaghHouseholdEvidenceFamilies(records,eras);
addAleppoVenetianRegisterArticleEvidence(articles);
records.ghazala.related.push('ghazaleh-memory-visit-aziziyeh');
records.ghazala.related.push('haygazian-school-ghazaleh-1985');
records.ghazala.related.push('bayt-ghazala-2019-orientation-plan');
records.wakil.related.push('wakil-courtyard-life-1976');
records.topdjian.related.push('armenian-catholic-school-telal-teacher');
records.topalian.related.push('kambourian-topalian-objects-aleppo');
for(const id of ['deyirmendjian','djebedjian'])records[id].related.push('grtasirats-school-picnic-1935','sebil-family-outing-1934');
for(const id of ['jbeili','zanabili']) records[id].place=[...new Set([...records[id].place,'bab-nasr'])];

function insertEvent(before,...args){
 const position=events.findIndex(e=>e.date===before);
 if(position<0)throw Error('Unknown timeline marker '+before);
 ev(...args);
 events.splice(position,0,events.pop());
}
insertEvent('٦٣٣ هـ','١٢٢٣','اكتمال بناء المدرسة السلطانية','sultaniyya-school','sultaniyya',1);
insertEvent('٦٣٣ هـ','١٢٣٠','إنشاء باب المقام','bab-al-maqam','bab-maqam',1);
insertEvent('١٢٥٦','١٢٣٧','بناء خانقاه الفرافرة','farafira-khanqah','farafira-khanqah',1);
const tramEvent=events.find(e=>e.date==='١٩٦٣');
tramEvent.id='tram-quwwatli';
insertEvent('٢٠٢٤','٢٠٢١','إدراج القدود الحلبية في القائمة التمثيلية','qudud-halabiya','qudud',4);
insertEvent('٢٠٢٤','٦ شباط ٢٠٢٣','زلزال وأعمال طوارئ لصون المدينة القديمة','earthquake-2023','after-quake',4);
ev('٢ كانون الأول ٢٠٢٥','مؤتمر إحياء المكتبة الوقفية','waqf-library','waqf-library',4);
insertEvent('٣٣٦ هـ','١٤٦ هـ','فلس باسم مدينة حلب في خبر صالح بن علي','abbasid-aleppo','ghazzi-abbasid',1);
insertEvent('١١٨٤','٥٥٢ هـ','زلازل متتابعة في حلب وحماة','earthquakes-552-ah','ghazzi-quake-552',1);
insertEvent('١٢١٣–١٢١٤','١٢١٢','إعادة بناء باب النصر في عهد الظاهر غازي','bab-al-nasr','arch-bab-nasr',1);
insertEvent('١٣٥٤','٦٥٨ هـ','تبدّل الحكم الأيوبي بعد دخول المغول','aleppo-1260','ghazzi-hulagu-after',1);
insertEvent('١٥٧٤','١٥٠٩','تجديد باب الحديد في عهد قانصوه الغوري','bab-al-hadid','arch-bab-hadid',1);
insertEvent('١٨٧٧','١٣ آب ١٨٢٢','الزلزال الكبير في حلب ونواحيها','aleppo-earthquake-1822','aleppo-quake-1822-study',2);
insertEvent('١٨٧٧','١٢٧٥ هـ','تسجيل حجّة ماء قسطل الرمضانية','qastal-ramadaniyya-water-deed','ghazzi-qastal-deed',2);
insertEvent('١٨٧٧','١٢٨٣ هـ','تشكيل مجلس حلب البلدي بحسب الغزي','aleppo-municipal-council','ghazzi-municipal',2);
insertEvent('١٩١٢','١٩٠٤','إزالة باب الفرج وتحول موضعه إلى ساحة','bab-al-faraj-square','arch-bab-faraj',3);
insertEvent('١٩٢٩','١٩١٨','تبدّل الإدارة في حلب بعد الانسحاب العثماني','aleppo-transition-1918','ghazzi-end-ottoman',3);
insertEvent('١٩٢٩','١٩١٩','زيارة لجنة كينغ وكرين لحلب','king-crane-aleppo-1919','ghazzi-commission',3);

insertEvent('١١٨٤','١١٥٠','تأسيس المدرسة الشعيبية في جوار باب أنطاكية','shuaybiyya-madrasa','arch-shuaybiyya',1);
insertEvent('١٥٠٧','١٤٠٨','إتمام عمارة الجامع الأطروش','utrush-mosque','arch-utrush',1);
insertEvent('١٥٠٧','١٤٩١','بناء كنيسة الأربعين شهيدًا في الجديدة','forty-martyrs-cathedral','aleppo-fourty-martyrs',1);

insertEvent('الألف الثاني ق.م.','القرن ٢٤ ق.م.','ذكر حلب ومعبد هَدّا في ألواح إيبلا','ebla-hadda-halab','b4-ebla-hadda',0,'citadel');
insertEvent('نحو ٩٠٠ ق.م.','القرن ١١ ق.م. تقريبًا','نقش إهداء تايتا في معبد حلب','taita-hieroglyphs-aleppo','b4-hawkins',0,'citadel');
insertEvent('٣٣٦ هـ','٢٩٠ هـ','خبر أبي الأغر وأهل حلب عند قدوم القرامطة','aleppo-qarmatian-entry','b4-abhar',1,'citadel');
insertEvent('١١٤٩','٥٢٢ هـ','انتقال حلب وقلعتها إلى عماد الدين زنكي','imad-al-din-zengi-aleppo','b4-zengi-delegation',1,'citadel');
insertEvent('١١٤٩','٥٤١ هـ','تولّي نور الدين محمود حلب','nur-al-din-succeeds-aleppo','b4-nur-inheritance',1,'citadel');
insertEvent('١٤٠٨','٧٨٠ هـ','تاريخ تأسيس جامع البياضة في سجل آركنت','bayyada-sarwi-mosque','b4-bayyada-mosque',1,'bayyada');
insertEvent('١٤٠٨','٨٠٣ هـ','قدوم تيمور إلى حلب','timur-aleppo-803','b4-timur-aleppo',1,'citadel');
insertEvent('١٦٥٣','١٠٤٨ هـ','زيارة السلطان مراد الرابع','murad-iv-aleppo-visit','b4-murad',2,'citadel');
insertEvent('١٢٧٥ هـ','١٧ تموز ١٨٣٢','دخول إبراهيم باشا حلب في رواية الطباخ','ibrahim-pasha-enters-aleppo','b4-ibrahim-enters',2,'citadel');
insertEvent('١٢٧٥ هـ','١٢٥٦ هـ','عودة الإدارة العثمانية إلى حلب','ibrahim-pasha-leaves-aleppo','b4-ibrahim-leaves',2,'citadel');
insertEvent('١٩٢٩','١٩٢٠','إعلان حكومة حلب في عهد الانتداب','aleppo-mandate-state','french-mandate-foundations',3,'citadel');
insertEvent('١٩٢٩','١٩٢٢–١٩٢٥','حلب من الاتحاد السوري إلى دولة سورية','aleppo-federation-damascus','b4-french-cadastre',3,'citadel');
insertEvent('١٩٦٣','١٩٤٦','قيام قنصلية عامة فرنسية في حلب بعد انتهاء المندوبية','aleppo-independence-diplomatic-record','b4-french-civil',3,'citadel');
insertEvent('١٤٦ هـ','٦٩٥ م','سك فلس نحاسي في حلب في عهد عبد الملك','umayyad-aleppo-copper-falus','b5-umayyad-falus',1,'citadel');
insertEvent('١١٤٩','٥٤١ هـ','تأريخ عمارة مسجد ابن الإسكافي في كتابة بابه','iskafi-darb-al-banat','b5-iskafi-mosque',1,'hospital');
insertEvent('١١٨٤','٥٧٤ هـ','وقف خانقاه ست العراق قرب البيمارستان الكاملي','sitt-al-iraq-khanqah','b5-qadi-khan',1,'hospital');
insertEvent('٧٨٠ هـ','٧٤٢ هـ','إنشاء خان الزيت في المصابن بحسب الغزي','zayt-khan-ashraf-kujuk','b5-hajjarin-qastal',1,'jallum');
insertEvent('١٥٠٧','٨٨٥ هـ','عمارة جامع باب الأحمر','bab-ahmar-oghlu-bek-mosque','b5-ahmar-mosque',1,'bab-ahmar');
insertEvent('١٦٠٠–١٦٠٣','١٠٠٣ هـ','تاريخ خان الحبالين في سوق القطن','cotton-market-habbaleen','b5-cotton-market',2,'suq');
insertEvent('١٠٤٨ هـ','١٦١٢','استعادة العمل في جمارك مرفأ الإسكندرونة','iskenderun-port-aleppo','b5-masters-alexandretta',2);
insertEvent('١٣ آب ١٨٢٢','١١٧٦ هـ','تجديد حمام الصالحية في المصابن','salihiyya-new-hammam','b5-hajjarin-qastal',2,'jallum');
insertEvent('١٩٠٤','١٣٢١ هـ','معرض الصناعات في المدرسة الإعدادية بالجميلية','jamiliyya-industry-exhibition','b5-industrial-fair-tabbakh',2,'jamiliyeh');
insertEvent('٢٠٢١','٢٠١٨–٢٠١٩','المشروع التجريبي لإعادة الخدمات في سوق السقطية','saqatiyya-services-retail','b5-saqatiyya-services',4,'suq');
insertEvent('٦ شباط ٢٠٢٣','٢٠٢١–٢٠٢٢','تأهيل سوق الحبال قرب الجامع الكبير','hibal-market-business-return','b5-hibal-rehab',4,'great suq');
insertEvent('١٢٨٣ هـ','١٢٨٠ هـ','تهيئة الميدان الأخضر للتنزّه والموسيقى','green-field-public-leisure','b6-model-dairy',2);
insertEvent('١٣٢١ هـ','نحو ١٣٠٧ هـ','تجربة نموذج الزراعة ثم دار اللبن','model-farm-milk-house-aleppo','b6-model-dairy',2);
insertEvent('١٩١٨','١٣٣١ هـ','إنشاء مخازن جديدة في جادة الصالحية','salihiyya-thirteen-stores','b6-salihiyya-stores',3,'jallum suq');
insertEvent('١٩٨٦','١٩٧٦','توثيق مشهد يومي في فناء بيت وكيل','wakil-courtyard-life-1976','b6-wakil-life-1976',3,'jdayde');
insertEvent('٢٠٢١','٢٦ حزيران ٢٠١٩','إعلان ختام مشروع دعم الورش في أربعة أسواق قديمة','four-old-souks-livelihoods-2019','b6-four-souks',4,'suq jdayde');

insertEvent('١٢٢٣','١٢١٧','تاريخ المدرسة الظاهرية في سجل آركنت','zahiriyya-madrasa-learning-spaces','b7-zahiriyya-learning',1,'school');
insertEvent('١١٧٦ هـ','١١٥١ هـ','تسجيل استحقاقات ماء البساتين في حجة المحكمة','aleppo-gardens-water-rights-1151','b7-gardens-water-rights',2,'river');
insertEvent('١٢٨٠ هـ','نحو ١٢٧٨ هـ','فتح مكتب الرشدية في المدرسة المنصورية','mansuriyya-rushdiyya-aleppo','b7-women-crafts-school',2,'great');
insertEvent('١٣٢١ هـ','١٣٠٠–١٣١٦ هـ','تأسيس الإعدادي الملكي واكتمال عمارته','jamiliyya-royal-preparatory-school','b7-idadai-jamiliyya',2,'jamiliyeh');
insertEvent('٢٠١٧','٢٣ أيلول ٢٠١٦','بيان عن انقطاع المياه في حلب','aleppo-water-network-september-2016','b7-aleppo-water-2016',4,'nayrab');
insertEvent('٢٠٢١–٢٠٢٢','تشرين الثاني ٢٠٢١','تأهيل شبكة الماء الرئيسية في حي الجزماتي','jazmati-main-water-pipes','b7-jazmati-pipes',4);
insertEvent('٦ شباط ٢٠٢٣','٢٠٢٢','استئناف الدراسة في مدرسة عربستان','arabistan-school-reopening-2022','b7-arabistan-school',4);
ev('آذار ٢٠٢٦','تأهيل شبكة الصرف في جبرين','jibreen-sewer-network-2026','b7-jibreen-sewage',4);
insertEvent('١١٢٤','٣٣٧–٣٤٦ هـ','إقامة المتنبي في بلاط سيف الدولة بحلب','mutanabbi-recitation-at-sayf-court','b8-mutannabi-aleppo-court',1,'citadel');
insertEvent('١١٥١ هـ','١٦٩٨','نشر منظر حلب بلوحتين في رحلة كورنيليس دي بروين','aleppo-de-bruyn-panorama-1698','b8-de-bruyn-left',2);
insertEvent('١١٥١ هـ','١٧٠٦','طباعة كتاب الزبور الشريف بالحروف العربية المتحركة في حلب','aleppo-arabic-printing-1706','b8-aleppo-arabic-print-1706',2);
insertEvent('١٢٧٥ هـ','١٨٥٧','تأسيس المطبعة المارونية في حلب','maronite-press-aleppo-1857','b8-tabbakh-aleppo-printing',2,'jdayde');
insertEvent('نحو ١٣٠٧ هـ','٢٥ تموز ١٨٧٩','صدور جريدة الاعتدال','itidal-newspaper-aleppo-1879','b8-itidal-newspaper',2);
insertEvent('١٩١٩','٦ ربيع الأول ١٣٣٧ هـ','صدور أول عدد من جريدة حلب الرسمية العربية','aleppo-official-gazette-arab-period','b8-armenian-stage-early',3);
insertEvent('١٩٢٩','١٣٤١ هـ','تأسيس راغب الطباخ وشركائه المطبعة العلمية','tabbakh-ilmiyya-press','b8-tabbakh-aleppo-printing',3);
insertEvent('٢٠١٧','٢٠١٦','بدء العمل على ملف ترشيح القدود الحلبية','aleppo-qudud-community-dossier','b8-qudud-community-nomination',4);
insertEvent('١٨٥٧','١٧٥٦','نشر وصف ألكسندر راسل لحلب ونواحيها','russell-aleppo-bath-schedules','b9-russell-bathing-hours',2);
insertEvent('١٩١٨','٢١ أيار ١٩٠٩','صدور التقدّم بصيغتها الجديدة في حلب','taqaddum-knayder-newspaper-1909','b9-taraazi-taqaddum',2);
insertEvent('١٩٢٩','حزيران ١٩٢٤','بدء صدور جريدة الكلمة في حلب','al-kalima-periodical-1924-1930','b9-kalima-1930-volume',3);
insertEvent('١٩٢٩','١٩٢٧','بدء صدور مجلة الحديث الحلبية','hadith-aleppo-magazine-1942','b9-hadith-1942-index',3);
insertEvent('١٩٢٩','نيسان ١٩٢٨','صدور الأهالي باسم شاكر نعمت الشعباني','al-ahali-aleppo-press-1928','b9-ahali-1928-volume',3);
insertEvent('١٩٦٣','أيّار ١٩٣٥','رحلة مدرسة غرتاسيرات إلى متنزه دجنكي','grtasirats-school-picnic-1935','b9-jengie-school-picnic',3);
insertEvent('١٩٦٣','١٩٤٧','افتتاح ثانوية كارين يب في الميدان','karen-jeppe-school-shelter-1947','b9-karen-jeppe-site',3,'maydan');
insertEvent('١٩٨٦','١٩٨٥','توثيق مدرسة هايكازيان في دار غزالة','haygazian-school-ghazaleh-1985','b9-haygazian-kunz',3,'jdayde');
ev('٩ حزيران ٢٠٢٦','زيارة مجمع الكفاح المدرسي خلال أعمال تأهيله','al-kifah-school-rehabilitation-2026','b9-kifah-rehabilitation',4);
insertEvent('١٩٢٧','١٦ أيلول ١٩٢٥','إذن زواج آرتين كتابجيان وبياتريس ماتوسيان في حلب','kitabjian-aleppo-marriage-and-work','b10-kitabjian-marriage-license',3);
insertEvent('٢٠٢١','٢٠١٧–٢٠٢٠','أعمال توثيق المباني والأضرار في مشروع أرشيف التراث السوري','aleppo-heritage-damage-documentation-2017-2020','b10-archive-damage-recording',4);
insertEvent('٢٠٢١–٢٠٢٢','آب ٢٠٢١','نشر خبر عودة الإنتاج إلى مخبز الصاخور','sakhour-bakery-reopening-2021','b10-sakhour-bakery-2021',4);
insertEvent('آذار ٢٠٢٦','٢٠٢٤','تأهيل سوق المحمص قرب الجامع الكبير','al-mahmas-market-rehabilitation-2024','b10-mahmas-market-2024',4,'great suq');
insertEvent('آذار ٢٠٢٦','تشرين الأول ٢٠٢٥','بعثة متابعة التراث العالمي إلى حلب القديمة','aleppo-world-heritage-monitoring-2025-2026','b10-wh-48com-aleppo',4,'citadel suq');
insertEvent('آذار ٢٠٢٦','١٨ تشرين الثاني ٢٠٢٥','بداية مشروع يضم إعادة تأهيل متحف حلب الوطني','aleppo-national-museum-workplan-2025-2027','b10-national-museum-project',4);
insertEvent('آذار ٢٠٢٦','١٢ كانون الثاني ٢٠٢٦','موجز احتياجات الخدمات في الشيخ مقصود والأشرفية','sheikh-maqsoud-ashrafiyeh-basic-services-january-2026','b10-sheikh-ashrafiyeh-recovery-needs',4,'sheikh-maqsoud ashrafiyeh');
ev('١٥ حزيران ٢٠٢٦','إعلان ختام المرحلة الأولى من مبادرة التعافي في حلب','aleppo-revive-phase-one-june-2026','b10-revive-june-2026',4);
ev('٢٥ آب ٢٠٢٦','إعلان المرحلة الثانية من مبادرة التعافي التي تشمل حلب','aleppo-revive-second-phase-2026','b10-revive-phase-two',4);
ev('١٧ كانون الأول ٢٠٢٦','افتتاح مخبزي قاضي عسكر والأتارب بعد تأهيلهما','qadi-askar-and-atareb-bakeries-2026','b10-qadi-askar-bakery',4,'qadi-askar');

export {eras};

