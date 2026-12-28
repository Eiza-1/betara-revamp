export type Language = "en" | "ha" | "bura";
export type Translations = Record<string, { en: string; ha: string; bura: string }>;
export const translations: Translations = {
  // Grassroots Section (App.tsx)
  grassrootsTitle: {
    en: 'Empowering Every Community in Southern Borno',
    ha: "Bunkasa Dukkanin Al'ummomin Kudancin Borno",
    bura: 'Dlar Mji Shan akwa Borno ar Anum',
  },
  grassrootsDesc: {
    en: 'Uniting Biu, Bayo, Kwaya Kusar, and Shani through high-impact federal infrastructure, model tertiary institutions, modern healthcare hubs, and mass youth empowerment.',
    ha: 'Hada kan Biu, Bayo, Kwaya Kusar, da Shani ta hanyar manyan ayyukan tarayya, makarantun gaba da sakandare, asibitoci, da karfafa matasa.',
    bura: 'Tsapta Biu, Bayo, Kwaya Kusar ka Shani akwa kǝthlǝr ar Tarayya: laku ka duna, mbwa hyippa ka bilin, mbwakuzuku, ka dlar maɗankyeri.',
  },

  // Timeline Eras (CinematicTimeline.tsx)
  era1Tagline: {
    en: '6TH ASSEMBLY // FOUNDATIONAL MANDATE',
    ha: 'MAJALISA TA 6 // TUSHEN WAKILCI',
    bura: 'MAJALISA AR NKWA // WAKILCI AR TUSHE',
  },
  era1Title: {
    en: 'Grassroots Foundation & Democratic Mandate',
    ha: "Tushen Cigaban Karkara da Zaben Al'umma",
    bura: 'Namta tushe ar mji ka karkara ka wakilci ar dimokuradiyya',
  },
  era1Desc: {
    en: 'Elected to represent the Biu, Bayo, Kwaya Kusar, and Shani Federal Constituency. Pioneering foundational investments in rural healthcare networks, civic infrastructure, and educational subsidies.',
    ha: 'Zabensa a matsayin wakilin mazabar Biu, Bayo, Kwaya Kusar, da Shani. Fara manyan ayyukan asibitocin karkara, hanyoyi, da tallafin karatu.',
    bura: 'Da chara ni ar wakilcin Biu, Bayo, Kwaya Kusar ka Shani ar Tarayya. Tsa namta mbwakuzuku akwa karkara, laku ar mji, ka dlar maɗankyeri ka hyippa.',
  },
  era1Quote: {
    en: 'Laying the civic bedrock from the ground up.',
    ha: "Kafa tushen gina al'umma tun daga tushe.",
    bura: 'Namta tushe ar kǝthlǝrayeri kazha di.',
  },
  era1Impact: {
    en: 'Drilled deep rural boreholes, built primary healthcare clinics, and established youth bursaries across all 4 LGAs.',
    ha: 'Hako rijiyoyin burtsatse, gina asibitocin karkara, da bayar da tallafin karatu ga matasa a kananan hukumomi 4.',
    bura: 'Namta jǝba ar yimi ka zumzum akwa karkara, namta mbwakuzuku, ka dlar maɗankyeri ka hyippa akwa LGA nfwar.',
  },

  era2Tagline: {
    en: '7TH ASSEMBLY // INFRASTRUCTURE EXPANSION',
    ha: 'MAJALISA TA 7 // FADAÐA AYYUKAN GINE-GINE',
    bura: 'MAJALISA AR MURFA // FAƊAƊA KƎTHLƎRAYERI',
  },
  era2Title: {
    en: 'Legislative Stewardship & Rural Infrastructure',
    ha: 'Jagorancin Majalisa da Gine-ginen Karkara',
    bura: 'Duna ar Majalisa ka Kǝthlǝrayeri akwa Karkara',
  },
  era2Desc: {
    en: 'Championing pivotal reforms in parliamentary committee business. Modernizing township arterial roads, deploying deep aquifer borehole networks, and building modern secondary educational campuses.',
    ha: "Jagorantar sauye-sauye masu ma'ana a kwamitocin majalisa. Shimfida titunan kwalta, hako rijiyoyin burtsatse, da gina manyan makarantun sakandare.",
    bura: 'Namta su ka bilin ar Majalisa. Namta laku ka di ka bilin, namta jǝba ar yimi ka injin ka zumzum, ka namta mbwa hyippa ka bilin.',
  },
  era2Quote: {
    en: 'Connecting communities through asphalt and clean water.',
    ha: "Hada kan al'ummomi ta hanyar kwalta da ruwan sha.",
    bura: 'Tsapta mji ta laku ka yimi ɓɗaku.',
  },
  era2Impact: {
    en: 'Constructed 45+ township roads, drilled 120+ deep motorized water schemes, and expanded secondary school campuses.',
    ha: 'Gina titunan kwalta 45+, hako rijiyoyin ruwan sha 120+, da fadada manyan makarantu.',
    bura: 'Namta laku ka di 45+, namta jǝba ar yimi ka injin 120+, ka faɗaɗa mbwa hyippa.',
  },

  era3Tagline: {
    en: '8TH ASSEMBLY // SECURITY & HUMAN CAPITAL',
    ha: "MAJALISA TA 8 // TSARO DA RAYUWAR AL'UMMA",
    bura: 'MAJALISA AR NCHISU // TSARO KA DUNA AR MJI',
  },
  era3Title: {
    en: 'Defense Oversight & Human Capital Revitalization',
    ha: "Kula da Tsaron Kasa da Tallafin Al'umma",
    bura: 'Kula ka Tsaro ka Mbanta Duna ar Mji',
  },
  era3Desc: {
    en: 'Steering critical defense oversight during national security challenges in the North East. Spearheading vocational skills academies, micro-enterprise seed grants, and resilient cottage hospitals.',
    ha: "Jagorantar tsaron kasa a lokacin kalubalen tsaro a Arewa maso Gabas. Bunkasa makarantun sana'o'i, jarin kasuwanci, da asibitocin karkara.",
    bura: "Dlar ka tsaro lokacin boni akwa Arewa-Gabas. Namta mbwa hyippa ar sana'a, dlar kwaba ar sana'a rakka, ka namta mbwakuzuku akwa karkara.",
  },
  era3Quote: {
    en: 'Security resilience & human dignity for every family.',
    ha: 'Tabbatar da tsaro da mutuncin kowane iyali.',
    bura: 'Tsaro ka duna ar mji ar ki shan.',
  },
  era3Impact: {
    en: 'Steered defense oversight during regional security trials, founded cottage hospitals, and seeded vocational academies.',
    ha: "Jagorantar tsaron kasa a lokacin kalubale, kafa asibitocin karkara, da bude makarantun sana'a.",
    bura: 'Dlar ka tsaro lokacin boni akwa lardi, namta mbwakuzuku, ka namta mbwa ar sana\'a.',
  },

  era4Tagline: {
    en: '9TH ASSEMBLY // APPROPRIATIONS LEADERSHIP',
    ha: 'MAJALISA TA 9 // JAGORANCIN KASAFIN KUDI',
    bura: 'MAJALISA AR ƎMDLA // KUHYI AR SHIRI KA KWABA',
  },
  era4Title: {
    en: 'Mastery of the Budget & Landmark Transformations',
    ha: 'Gwanintar Kasafin Kudi da Sauye-sauye Masu Dumbin Yawa',
    bura: 'Duna ar Shiri ka Kwaba ka Kǝthlǝrayeri Manya',
  },
  era4Desc: {
    en: 'Presiding as Chairman of the House Committee on Appropriations. Restoring the national budget to a predictable January–December fiscal cycle while funneling historic public works directly to Southern Borno.',
    ha: 'Shugabancin kwamitin kasafin kudi na majalisar wakilai. Mayar da kasafin kudin kasa zuwa tsarin Janairu zuwa Disamba tare da kawo manyan ayyukan raya kasa zuwa Kudancin Borno.',
    bura: 'Kuhyi ar Kwamiti ka Majalisa ka Shiri ka Kwaba. Mayar da shiri ka kwaba ka kasa zuwa saka ka Janairu–Disamba, ka sǝnta kǝthlǝrayeri ka duna kai tsaye ar Borno ar anum.',
  },
  era4Quote: {
    en: 'National budget leadership driving landmark public works.',
    ha: 'Jagorancin kasafin kudi na kasa mai kawo manyan ayyukan ci gaba.',
    bura: 'Kuhyi ar shiri ka kwaba ka kasa, namta kǝthlǝrayeri manya ar mji.',
  },
  era4Impact: {
    en: 'Restored timely federal budget cycles, securing landmark funds for the mega tertiary medical center and technical colleges.',
    ha: 'Mayar da kasafin kudi kan kari, tare da samar da kudaden gina babban asibitin tarayya da kwalejin fasaha.',
    bura: 'Mayar da shiri ka kwaba ka Tarayya akwa saka, ka wuta kwaba ka namta babban mbwakuzuku ka mbwa hyippa ar fasaha.',
  },

  era5Tagline: {
    en: '10TH ASSEMBLY // THE ENDURING HORIZON',
    ha: 'MAJALISA TA 10 // HASKEN GOBE',
    bura: 'MAJALISA AR KUMA // HASKEN GOBE KA DOREWA',
  },
  era5Title: {
    en: 'Sovereign Prosperity & Modern Industrial Vision',
    ha: "Wadatar Kasa da Hangen Masana'antu na Zamani",
    bura: 'Wadata ka Kasa ka Nufi ar Masana\'antu ka Bilin',
  },
  era5Desc: {
    en: 'A five-term statesman of national stature. Pioneering industrial agricultural corridors, solar mini-grids, rural agro-processing hubs, and digital innovation centers for tomorrow’s generation.',
    ha: "Gogaggen dan majalisa mai zango biyar. Kafa cibiyoyin masana'antun noma, hasken solar, sarrafa amfanin gona, da cibiyoyin fasahar zamani don matasa.",
    bura: 'Mda ar Majalisa ka zango ntǝfu. Namta laku ar faku ka su ka namta, wutar sola, mbwa ka sarrafa amfanin faku akwa karkara, ka mbwa hyippa ar fasaha ar maɗankyeri.',
  },
  era5Quote: {
    en: 'Sovereign prosperity & modern industrial horizons.',
    ha: "Wadatar kasa da kyakkyawar makoma a masana'antu.",
    bura: 'Wadata ka kasa ka nufi ar kǝthlǝrayeri ka bilin.',
  },
  era5Impact: {
    en: 'Unlocking industrial agro-processing corridors, solar mini-grids, and digital innovation centers for future generations.',
    ha: "Bude hanyoyin masana'antun noma, hasken solar, da cibiyoyin fasahar zamani don makomar matasan mu.",
    bura: 'Buɗe laku ar faku ka masana\'antu, wutar sola, ka mbwa hyippa ar fasaha ar zuriya ti akwa si.',
  },

  // Map & LGA Explorer
  mapTitle: {
    en: 'Biu, Bayo, Kwaya Kusar & Shani',
    ha: 'Biu, Bayo, Kwaya Kusar da Shani',
    bura: 'Biu, Bayo, Kwaya Kusar ka Shani',
  },
  mapInstruction: {
    en: 'Select a Local Government Area to explore key constituency interventions.',
    ha: 'Zabi Karamar Hukuma don ganin muhimman ayyukan raya yanki.',
    bura: 'Kanta Karamar Hukuma don wuta kǝthlǝrayeri ar ci gaba.',
  },

  // LGA Modal UI labels
  statusCompleted: { en: 'Completed', ha: 'Kammalalle', bura: 'Kǝ kuri' },
  statusCommissioned: { en: 'Commissioned', ha: 'Kaddamarwa', bura: 'Kǝ baɗita' },
  statusOngoing: { en: 'Ongoing', ha: 'Akan Yi', bura: 'Akwa hara' },
  projectsCountLabel: { en: 'Projects', ha: 'Ayyuka', bura: 'Kǝthlǝrayeri' },

  // Field Evidence Archive & Documentary Showcase
  workFilterInfra: { en: 'Infrastructure & Power', ha: 'Tituna & Wuta', bura: 'Laku ka Wuta' },
  workFilterAgric: { en: 'Agriculture & Relief', ha: 'Noma & Abinci', bura: 'Faku ka Abinci' },
  workFilterEnterprise: { en: 'Women & Youth Enterprise', ha: 'Tallafin Sana’o’i', bura: 'Sana’a ar Mwanki ka Maɗankyeri' },
  workFilterLegislation: { en: 'Legislation & Honors', ha: 'Majalisa & Lambar Yabo', bura: 'Majalisa ka Girma' },
  workFilterGrassroots: { en: 'Grassroots Solidarity', ha: 'Hadin Kan Al’umma', bura: 'Tsapta Mji' },
  workShowAll: { en: 'View All', ha: 'Duba Duka', bura: 'Wuta Shan' },

  // Footer
  footerStatement: {
    en: 'Empowering Southern Borno through purposeful legislative excellence.',
    ha: "Karfafa Kudancin Borno ta hanyar kyakkyawan wakilci da gina al'umma.",
    bura: 'Dlar mji shan akwa Borno ar anum ta duna ar majalisa.',
  },
};
