export type Language = "en" | "ha" | "bura";
export type Translations = Record<string, { en: string; ha: string; bura: string }>;
export const translations: Translations = {
  // Navigation & Global
  navHome: {
    en: 'Home',
    ha: 'Gida',
    bura: 'Ki',
  },
  navDossier: {
    en: 'Legislative Record',
    ha: 'Kundin Ayyukan Majalisa',
    bura: 'Kakaɗur Majalisa',
  },
  navMap: {
    en: 'Constituency Map',
    ha: 'Taswirar Yanki',
    bura: 'Fwatar Lardi ar Mazaba',
  },
  navVision: {
    en: 'Federal Vision',
    ha: 'Kudirin Tarayya',
    bura: 'Nufi ar Tarayya',
  },

  // Hero Section
  heroTitlePrefix: {
    en: 'Federal Republic of Nigeria',
    ha: 'Jamhuriyar Tarayyar Najeriya',
    bura: 'Jamhuriya ka Tarayya ka Nijeriya',
  },
  heroTitleRegion: {
    en: 'Biu / Bayo / Kwaya Kusar / Shani',
    ha: 'Biu / Bayo / Kwaya Kusar / Shani',
    bura: 'Biu / Bayo / Kwaya Kusar / Shani',
  },
  heroTagline: {
    en: 'Officer of the Order of the Niger (OON) | Federal House of Representatives',
    ha: 'Dan Majalisar Tarayya (OON) | Majalisar Wakilai ta Kasa',
    bura: 'Mda ar Oda ka Niger (OON) | Majalisar Wakilai ar Tarayya',
  },
  heroTitleMain: {
    en: 'Rt. Hon. Muktar Betara Aliyu, OON',
    ha: 'Rt. Hon. Muktar Betara Aliyu, OON',
    bura: 'Rt. Hon. Muktar Betara Aliyu, OON',
  },
  heroTitleSub: {
    en: 'Head of the Green Chamber: Biu, Bayo, Kwaya Kusar & Shani Federal Constituency',
    ha: 'Jagoran Majalisar Wakilai: Yankin Biu, Bayo, Kwaya Kusar da Shani',
    bura: 'Kuhyi ar Majalisa: Mjir Biu, Bayo, Kwaya Kusar, ka Shani ar Tarayya',
  },
  heroSubtitle: {
    en: 'Rt. Hon. Muktar Betara Aliyu, OON: Legislative Mastery, Unrivalled Constituency Infrastructure, and Grassroots Devotion.',
    ha: "Rt. Hon. Muktar Betara Aliyu, OON: Bajintar Majalisa, Ayyukan Raya Karkara Masu Dumbin Yawa, da Kishin Al'umma.",
    bura: 'Rt. Hon. Muktar Betara Aliyu, OON: Duna ar Majalisa, kǝthlǝr ar lardi, ka hira mji akwa karkara.',
  },
  heroCTA: {
    en: 'Explore Stewardship',
    ha: 'Duba Ayyukan Wakilci',
    bura: 'Wul Kǝthlǝrayeri',
  },
  heroMandatesBadge: {
    en: '5 CONSECUTIVE MANDATES',
    ha: 'ZANGO BIYAR A JERE',
    bura: 'ZANGO NTƎFU AKWA JERE',
  },
  heroAppropriationsBadge: {
    en: 'APPROPRIATIONS LEADERSHIP',
    ha: 'JAGORAN KASAFIN KUDI',
    bura: 'Kuhyi ar Shiri ka Kwaba',
  },
  heroConstituencyBadge: {
    en: 'BIU / BAYO / KWAYA / SHANI',
    ha: 'BIU / BAYO / KWAYA / SHANI',
    bura: 'BIU / BAYO / KWAYA / SHANI',
  },
  heroScrollExplore: {
    en: 'Scroll to Explore',
    ha: 'Gungura don Dubawa',
    bura: 'Mwa don wuta',
  },

  // Grassroots Section (App.tsx)
  grassrootsBadge: {
    en: '// Federal Constituency Mobilization',
    ha: '// Bunkasa Yankin Majalisa',
    bura: '// Tsapta Mji ar Mazabar Tarayya',
  },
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
  era1Kicker: {
    en: "PEOPLE'S IMPACT // 2007 – 2011",
    ha: "AMFANIN AL'UMMA // 2007 – 2011",
    bura: 'RIƁA AR MJI // 2007 – 2011',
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
  era2Kicker: {
    en: "PEOPLE'S IMPACT // 2011 – 2015",
    ha: "AMFANIN AL'UMMA // 2011 – 2015",
    bura: 'RIƁA AR MJI // 2011 – 2015',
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
  era3Kicker: {
    en: "PEOPLE'S IMPACT // 2015 – 2019",
    ha: "AMFANIN AL'UMMA // 2015 – 2019",
    bura: 'RIƁA AR MJI // 2015 – 2019',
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
  era4Kicker: {
    en: "PEOPLE'S IMPACT // 2019 – 2023",
    ha: "AMFANIN AL'UMMA // 2019 – 2023",
    bura: 'RIƁA AR MJI // 2019 – 2023',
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
  era5Kicker: {
    en: "PEOPLE'S IMPACT // 2023 & BEYOND",
    ha: "AMFANIN AL'UMMA // 2023 DA GABA",
    bura: 'RIƁA AR MJI // 2023 KA SI',
  },

  // Statesman Dossier
  dossierHeader: {
    en: 'Statesman Legislative Dossier',
    ha: 'Kundin Ayyukan Majalisa',
    bura: 'Kakaɗur Majalisa',
  },
  /**
   * @deprecated LEGACY / RETIRED: 'Federal Legislative Stewardship' was never requested and is retired.
   */
  legacyFederalLegislativeStewardship: {
    en: 'Federal Legislative Stewardship [RETIRED]',
    ha: 'Nasarorin Majalisar Tarayya [RETIRED]',
    bura: 'Kakaɗur Majalisa [RETIRED]',
  },
  dossierSubtitle: {
    en: 'A proven track record of transformative constituency projects and parliamentary leadership.',
    ha: "Tabbataccen tarihin manyan ayyukan raya kasa da jagorancin majalisa mai ma'ana.",
    bura: 'Tabbataccen kǝthlǝrayeri ar ci gaba ka kuhyikur mai duna.',
  },
  dossierBadge: {
    en: 'Parliamentary Dossier',
    ha: 'Kundin Ayyukan Majalisa',
    bura: 'Kakaɗur Majalisa',
  },
  dossierHeading: {
    en: 'Leadership Rooted in Legislative Mastery & Action',
    ha: 'Jagoranci Mai Tushe A Cikin Kwarewar Dokoki da Aiki Tukuru',
    bura: 'Duna ar Majalisa, kǝthlǝr ar lardi, ka hira mji akwa karkara.',
  },
  dossierOverview: {
    en: 'Legislative Overview',
    ha: 'Takaitaccen Kundin Ayyuka',
    bura: 'Takaitaccen Kakaɗur Kǝthlǝr',
  },
  statKebbiCentral: {
    en: 'FEDERAL CONSTITUENCY',
    ha: 'YANKIN MAJALISAR TARAYYA',
    bura: 'MJIR WAKILCI AR TARAYYA',
  },
  statKebbiRole: {
    en: 'Biu / Bayo / Kwaya / Shani',
    ha: 'Biu / Bayo / Kwaya / Shani',
    bura: 'Biu / Bayo / Kwaya / Shani',
  },
  statAgric: {
    en: 'NATIONAL BUDGET & APPROPRIATIONS',
    ha: 'KASAFIN KUDIN KASA',
    bura: 'KUHYI AR SHIRI KA KWABA',
  },
  statAgricRole: {
    en: 'Legislative Vanguard',
    ha: 'Gishirin Tafiyar da Majalisa',
    bura: 'Duna ar Majalisa',
  },
  statRelief: {
    en: 'HUMAN CAPITAL RELIEF',
    ha: "TAIMAKON RAYUWAR AL'UMMA",
    bura: 'DLAR MJI AKWA KARKARA',
  },
  statReliefRole: {
    en: 'Over 150,000 Beneficiaries',
    ha: 'Masu Cin Gariya Fiye da 150,000',
    bura: 'Mji da su ci moriya sama ka 150,000',
  },

  // Dossier Tabs
  tabProfile: {
    en: 'Profile & National Honor',
    ha: 'Tarihi da Lambar Yabo ta Kasa',
    bura: 'Tarihi ka Seɗa ar Girma',
  },
  tabProfileTitle: {
    en: 'Distinguished Parliamentary Leadership & Public Service',
    ha: 'Kwarewar Jagorancin Majalisa da Hidimar Kasa',
    bura: 'Kuhyikur a Majalisa ka Hidimar Kasa',
  },
  tabProfileSubtitle: {
    en: 'Officer of the Order of the Niger (OON) — Champion of the Green Chamber.',
    ha: 'Wanda ya karbi Lambar Yabo ta OON — Jarumin Majalisar Wakilai ta Kasa.',
    bura: 'Mda ar Oda ka Niger (OON) — Kuhyi ar Majalisa.',
  },
  tabProfileContent1Head: {
    en: 'A Storied National Record',
    ha: 'Gwarzon Aiki Na Kasa',
    bura: 'Kǝthlǝrayeri ar Kasa',
  },
  tabProfileContent1Text: {
    en: 'Rt. Hon. Muktar Betara Aliyu, OON, has continuously served as one of the most prolific, accomplished, and unifying figures in the Federal House of Representatives. Renowned for stewardship across key committees—notably Appropriations and Army—his influence has redefined capital budget execution and grassroots delivery across Nigeria.',
    ha: "Rt. Hon. Muktar Betara Aliyu, OON, yana daya daga cikin fitattun 'yan majalisar tarayya da suka fi kowa kawo ci gaba da hadin kai a Majalisar Wakilai ta Kasa. Ya jagoranci kwamitoci masu matukar muhimmanci kamar Kasafin Kudi da Sojoji.",
    bura: "Rt. Hon. Muktar Betara Aliyu, OON, mda mai duna a Majalisa ka Tarayya wanda ya jagoranci kwamitoci masu kima da sǝnta kǝthlǝrayeri manya ga al'ummarsa.",
  },
  tabProfileContent2Head: {
    en: 'Devotion to Constituency Sovereignty',
    ha: 'Kishin Yankin Kananan Hukumomi',
    bura: 'Hira Mji akwa Karkara',
  },
  tabProfileContent2Text: {
    en: 'Championing an unshakeable open-door policy, Betara has brought transformative federal projects directly to Biu, Bayo, Kwaya Kusar, and Shani, transforming rural communities into thriving economic hubs.',
    ha: 'Cikin manufa ta bude kofa ga kowa, Betara ya kawo manyan ayyukan gwamnatin tarayya kai tsaye zuwa Biu, Bayo, Kwaya Kusar, da Shani, yana mai mayar da kauyuka cibiyoyin ci gaba.',
    bura: 'Betara ya sǝnta kǝthlǝrayerir tarayya kai tsaye zuwa Biu, Bayo, Kwaya Kusar, ka Shani domin inganta rayuwar mji.',
  },
  tagCorporateGov: { en: 'Appropriations Stewardship', ha: 'Kwarewar Kasafin Kudi', bura: 'Kuhyi ar Shiri ka Kwaba' },
  tagFiscalAccountability: { en: 'National Defense Support', ha: 'Tallafin Tsaron Kasa', bura: 'Dlar Tsaro ar Kasa' },
  tagConstituencyInclusivity: { en: 'Direct Constituency Impact', ha: "Ayyukan Karkara Kai Tsaye", bura: 'Kǝthlǝr ar Mji Kai Tsaye' },

  tabJourney: {
    en: 'Legislative Journey',
    ha: 'Tafiyar Majalisa',
    bura: 'Lungwa ar Majalisa',
  },
  tabJourneyTitle: {
    en: 'The Unbroken Mandate of Southern Borno',
    ha: 'Amintaccen Wakilin Kudancin Borno',
    bura: 'Amintaccen Wakili ar Borno ar Anum',
  },
  tabJourneySubtitle: {
    en: 'Re-elected consecutively through popular acclaim and verifiable performance.',
    ha: 'Wanda ake zabensa a kai a kai saboda soyayyar mutane da ayyukan gani da ido.',
    bura: 'Wanda mji ana chara saboda kǝthlǝr ɓɗaku ka jiri.',
  },
  tabJourneyContent1Head: {
    en: 'Mandate of the People',
    ha: "Zabin Al'umma",
    bura: 'Zabin Mji',
  },
  tabJourneyContent1Text: {
    en: 'First elected to the House of Representatives in 2007, Rt. Hon. Muktar Betara Aliyu has earned landslide re-elections across five successive terms, a historic testament to his constituents’ profound trust and devotion.',
    ha: "Tun bayan zabensa a 2007 a Majalisar Wakilai, Rt. Hon. Muktar Betara Aliyu ya sami nasara a zabuka biyar a jere saboda tsananin amana da soyayyar da al'ummarsa ke yi masa.",
    bura: "Tun zaben 2007, Rt. Hon. Muktar Betara Aliyu ana chara ni akwa jere saboda amana ka hira ar mji.",
  },
  tabJourneyContent2Head: {
    en: 'Bipartisan Bridge-Builder',
    ha: 'Mai Hada Kan Kasa',
    bura: 'Mda Mai Tsapta Kasa',
  },
  tabJourneyContent2Text: {
    en: 'Widely respected across party lines, his bridge-building consensus style united northern and southern legislators, fostering parliamentary harmony and budget stability.',
    ha: "Yana da kyakkyawar alaka a dukkan jam'iyyu, yana hada kan 'yan majalisar arewa da kudu don dorewar zaman lafiya da ciyar da kasa gaba.",
    bura: "Mda mai na-uwalkur akwa jam'iyyu shan, tsa akwa tsapta mjir majalisa ar yela ka anum don lapiya ka ci gaba.",
  },
  tagPDPUnity: { en: 'House Consensus', ha: 'Hadin Kan Majalisa', bura: 'Hadin Kai ar Majalisa' },
  tagGrassrootsMob: { en: 'Five-Term Mandate', ha: 'Zango Biyar a Jere', bura: 'Zango Ntǝfu akwa Jere' },
  tagDemocraticResilience: { en: 'Institutional Anchor', ha: 'Tushen Dimokuradiyya', bura: 'Tushe ar Dimokuradiyya' },

  tabRelief: {
    en: 'Constituency Interventions',
    ha: 'Ayyukan Tallafin Yanki',
    bura: 'Dlar Mji akwa Karkara',
  },
  tabReliefTitle: {
    en: 'Humanitarian & Infrastructural Interventions',
    ha: 'Ayyukan Taimako da Gine-ginen Zamani',
    bura: 'Dlar Mji ka Kǝthlǝrayeri ar Karkara',
  },
  tabReliefSubtitle: {
    en: 'Direct grassroots interventions touching healthcare, water, lighting, and livelihoods.',
    ha: "Ayyukan taimako kai tsaye a fannin lafiya, ruwan sha, wutar lantarki, da sana'o'i.",
    bura: 'Dlar mji kai tsaye a lapiyakur, yimi, wuta, ka kasuwanci.',
  },
  tabReliefContent1Head: {
    en: 'Electrification & Clean Water',
    ha: 'Hasken Lantarki da Ruwan Sha',
    bura: 'Wutar Sola ka Yimi Ɓɗaku',
  },
  tabReliefContent1Text: {
    en: 'Equipping rural communities with over 500 solar-powered high-capacity boreholes and continuous solar streetlighting grids across Biu, Bayo, Kwaya Kusar, and Shani, banishing darkness and water scarcity.',
    ha: 'Samar da rijiyoyin burtsatse masu amfani da hasken rana sama da 500 da fitilun kan titi masu hasken rana a dukkan kauyuka da garuruwan Biu, Bayo, Kwaya Kusar, da Shani.',
    bura: 'Jǝba ar yimi sama da 500 ka wutar sola akwa Biu, Bayo, Kwaya Kusar ka Shani.',
  },
  tabReliefContent2Head: {
    en: 'Youth and Women Micro-Grants',
    ha: 'Tallafin Matasa da Mata',
    bura: 'Dlar Maɗankyeri ka Mwanki',
  },
  tabReliefContent2Text: {
    en: 'Empowering over 30,000 households with direct enterprise seed funding, agricultural inputs, tricycles, and vocational machinery to foster financial independence.',
    ha: "Tallafa wa iyalai sama da 30,000 da jarin kasuwanci, kayan aikin gona, babura masu kafa uku, da kayan sana'a don cin gashin kai.",
    bura: 'Dlar iyalai sama da 30,000 da kwaba ar baɗita, kayan faku, ka kayan sana\'a.',
  },
  tagEmergencyAid: { en: 'Rural Boreholes', ha: 'Rijiyoyin Karkara', bura: 'Jǝba ar Yimi akwa Karkara' },
  tagMicroGrants: { en: 'Enterprise Capital', ha: 'Jarin Kasuwanci', bura: 'Kwaba ar Baɗita' },
  tagBursaries: { en: 'Education Support', ha: 'Tallafin Ilimi', bura: 'Dlar Hyippa' },

  tabAgenda: {
    en: 'The 6 Federal Pillars',
    ha: 'Tushen Aiki 6 na Tarayya',
    bura: 'Tushe Nkwa ar Kǝthlǝr',
  },
  tabAgendaTitle: {
    en: 'Blueprint for Sustainable Constituency Sovereignty',
    ha: 'Tsarin Aiki Domin Dorewar Ci Gaban Yanki',
    bura: 'Tsari ar Ci Gaba ka Dorewa',
  },
  tabAgendaSubtitle: {
    en: 'Transforming Southern Borno through legislative excellence and direct investments.',
    ha: 'Sauya fasalin Kudancin Borno ta hanyar kyakkyawan wakilci da manyan ayyuka.',
    bura: 'Dlar Borno ar anum ta duna ar majalisa ka kǝthlǝrayeri.',
  },

  // 6 Agenda Pillars (Carousel & Tabs)
  pillar1Title: { en: 'Solar Electrification', ha: 'Hasken Wutar Sola', bura: 'Wutar Sola ka Karkara' },
  pillar1Desc: {
    en: 'Deploying standalone solar grids and electrification across rural Biu, Bayo, Kwaya Kusar, and Shani.',
    ha: 'Shigar da hasken wutar sola da wutar lantarki a dukkan yankunan karkara na Biu, Bayo, Kwaya Kusar, da Shani.',
    bura: 'Namta wutar sola ka lantarki akwa karkara ar Biu, Bayo, Kwaya Kusar ka Shani.',
  },
  pillar2Title: { en: 'Agricultural Modernization', ha: 'Zamanantar da Noma', bura: 'Zamanantar da Faku' },
  pillar2Desc: {
    en: 'Delivering mechanized farming inputs, fertilizer, and irrigation systems to empower agrarian families.',
    ha: 'Samar da ingantattun kayan aikin gona na zamani, takin zamani da ban ruwa domin wadata manoman mu.',
    bura: 'Sǝnta kayan faku ar injin, taki, ka yimir faku ar dlar iyalan manoma.',
  },
  pillar3Title: { en: 'Educational Excellence', ha: 'Bunkasa Ilimi', bura: 'Bunkasa Hyippa' },
  pillar3Desc: {
    en: 'Establishing state-of-the-art mega model schools and tertiary academic infrastructure for our children.',
    ha: 'Gina makarantun zamani na mega model da cibiyoyin ilimin gaba da sakandare domin makomar yaran mu.',
    bura: 'Namta mbwa hyippa ka bilin ka duna ar maɗankyeri.',
  },
  pillar4Title: { en: 'Healthcare Expansion', ha: 'Fadaɗa Asibitoci', bura: 'Faɗaɗa Mbwakuzuku' },
  pillar4Desc: {
    en: 'Expanding primary healthcare centers with modern diagnostic tools, maternity wings, and ambulance networks.',
    ha: 'Faɗaɗa asibitocin karkara da kayan aiki na zamani, sashin kula da mata da motocin ɗaukar marasa lafiya.',
    bura: 'Namta mbwakuzuku ka kayan gwaji ka bilin, mbwa ka ya bzir, ka motocin mji ka ciwo.',
  },
  pillar5Title: { en: 'Women Empowerment', ha: 'Karfafa Mata', bura: 'Dlar Mwanki' },
  pillar5Desc: {
    en: 'Catalyzing women-led small enterprises through zero-interest seed capital and cooperative grants.',
    ha: 'Tallafa wa matan mu da jari mara ruwa da tallafin ƙungiyoyi domin dogaro da kai.',
    bura: 'Dlar mwanki ar sana\'a ta kwaba ka baɗita kula riɓa, ka kwaba ar paktǝkǝr.',
  },
  pillar6Title: { en: 'Youth & Digital Skills', ha: 'Fasahar Matasa', bura: 'Dlar Maɗankyeri ka Fasaha' },
  pillar6Desc: {
    en: 'Equipping our youth with digital technology mastery, artisanal vocations, and high-impact skills.',
    ha: "Ƙarfafa matasa da dabarun fasahar zamani, sana'o'in hannu da ilimin dogaro da kai.",
    bura: 'Dlar maɗankyeri ka fasahar zamani, kǝthlǝr ar tsi, ka duna ar kǝrɗa.',
  },

  // Carousel
  carouselBadge: {
    en: '// Legislative Voice & Philosophy',
    ha: '// Muryar Majalisa da Falsafar Aiki',
    bura: '// Mnyar Majalisa ka Nufir Kǝthlǝr',
  },
  carouselTitle: {
    en: 'Words of Legislative Stewardship',
    ha: 'Kalaman Jagorancin Majalisa',
    bura: 'Garir Kuhyikur ar Majalisa',
  },
  carouselDesc: {
    en: 'Explore the vision, parliamentary milestones, and constituency pledges driving Rt. Hon. Muktar Betara Aliyu, OON.',
    ha: 'Binciki manufofi, nasarorin majalisa, da alkawurran da ke tura aikin Rt. Hon. Muktar Betara Aliyu, OON.',
    bura: 'Wula nufi, kǝthlǝrayeri ar majalisa, ka alkawal na akwa ndǝkǝra kǝthlǝr ka Rt. Hon. Muktar Betara Aliyu, OON.',
  },
  carouselAutoPlay: {
    en: 'Auto',
    ha: 'Aiki',
    bura: 'Kǝthlǝr',
  },
  carouselAutoPause: {
    en: 'Paused',
    ha: 'Dakata',
    bura: 'Dakata',
  },

  // Map & LGA Explorer
  mapBadge: {
    en: 'Federal Constituency',
    ha: 'Yankin Majalisar Tarayya',
    bura: 'Mazabar Tarayya',
  },
  mapTitle: {
    en: 'Biu, Bayo, Kwaya Kusar & Shani',
    ha: 'Biu, Bayo, Kwaya Kusar da Shani',
    bura: 'Biu, Bayo, Kwaya Kusar ka Shani',
  },
  mapDesc: {
    en: 'Explore our strategic interventions and completed federal projects tailored for each Local Government Area. Click or hover to view constituency infrastructure.',
    ha: 'Binciki manyan ayyukan raya kasa na tarayya da aka gudanar a kowace Karamar Hukuma. Danna ko kai sigina don duba ayyuka.',
    bura: 'Wul kǝthlǝrayeri ar tarayya akwa kowane LGA. Kanta don wuta.',
  },
  mapInstruction: {
    en: 'Select a Local Government Area to explore key constituency interventions.',
    ha: 'Zabi Karamar Hukuma don ganin muhimman ayyukan raya yanki.',
    bura: 'Kanta Karamar Hukuma don wuta kǝthlǝrayeri ar ci gaba.',
  },
  mapPrompt: {
    en: 'Click any subtle pointer on the map to explore verified projects across the constituency.',
    ha: 'Danna kowace karamar hukuma a taswira don duba ayyukan ci gaba.',
    bura: 'Kanta kowane lga a taswira don wuta kǝthlǝrayeri ar mazaba.',
  },
  regionalPriorities: {
    en: 'Constituency Priorities',
    ha: 'Muhimman Ayyukan Yanki',
    bura: 'Muhimman Kǝthlǝrayerir Mazaba',
  },

  // LGA Modal UI labels
  allFilter: { en: 'All', ha: 'Duka', bura: 'Shan' },
  searchPlaceholder: {
    en: 'Search projects by keyword, location, ward...',
    ha: 'Binciki ayyuka ta suna, gari, gunduma...',
    bura: 'Paka kǝthlǝrayeri ta thlǝm, kumba, vi...',
  },
  noProjectsFound: {
    en: 'No verified projects match your search criteria.',
    ha: 'Ba a sami ayyukan da suka dace da bincikenka ba.',
    bura: 'Aɗi wuta kǝthlǝr ti ga akwa paka wa.',
  },
  statusCompleted: { en: 'Completed', ha: 'Kammalalle', bura: 'Kǝ kuri' },
  statusCommissioned: { en: 'Commissioned', ha: 'Kaddamarwa', bura: 'Kǝ baɗita' },
  statusOngoing: { en: 'Ongoing', ha: 'Akan Yi', bura: 'Akwa hara' },
  projectsCountLabel: { en: 'Projects', ha: 'Ayyuka', bura: 'Kǝthlǝrayeri' },
  closeModal: { en: 'Close', ha: 'Rufe', bura: 'Harta' },

  // Field Evidence Archive & Documentary Showcase
  workArchiveOverline: {
    en: 'Verified Field Archive · 2022–2026',
    ha: 'Kundin Hotunan Ayyuka · 2022–2026',
    bura: 'Kakaɗur Hotunan Kǝthlǝr · 2022–2026',
  },
  workArchiveTitle: {
    en: 'Stewardship in Action Across Southern Borno & Abuja',
    ha: 'Ayyukan Wakilci da Raya Kasa a Idon Duniya',
    bura: 'Kǝthlǝrayeri ar Wakilci akwa Borno ar Anum ka Abuja',
  },
  workArchiveDesc: {
    en: 'High-resolution documentary photography capturing paved township corridors, 500KVA transformer installations, mechanized agricultural convoys, enterprise grants, and grassroots solidarity.',
    ha: 'Hotunan gaskiya masu inganci na titunan kwalta, tasfomomin 500KVA, kayan aikin noma, tallafin sana’o’i, da hadin kan al’umma a kananan hukumomi hudu.',
    bura: 'Hotunan jiri ka duna na laku ka kwalta, tasfoma 500KVA, kayan faku, tallafin sana’a, ka tsapta mji akwa mazabar tarayya.',
  },
  workFilterAll: { en: 'Featured', ha: 'Zababbu', bura: 'Zababbu' },
  workFilterInfra: { en: 'Infrastructure & Power', ha: 'Tituna & Wuta', bura: 'Laku ka Wuta' },
  workFilterAgric: { en: 'Agriculture & Relief', ha: 'Noma & Abinci', bura: 'Faku ka Abinci' },
  workFilterEnterprise: { en: 'Women & Youth Enterprise', ha: 'Tallafin Sana’o’i', bura: 'Sana’a ar Mwanki ka Maɗankyeri' },
  workFilterLegislation: { en: 'Legislation & Honors', ha: 'Majalisa & Lambar Yabo', bura: 'Majalisa ka Girma' },
  workFilterGrassroots: { en: 'Grassroots Solidarity', ha: 'Hadin Kan Al’umma', bura: 'Tsapta Mji' },
  workShowAll: { en: 'View All', ha: 'Duba Duka', bura: 'Wuta Shan' },
  workShowFeatured: { en: 'Show Highlights Only', ha: 'Takaita zuwa Zababbu', bura: 'Ncha Zababbu Kawai' },
  workInspectPhoto: { en: 'Inspect', ha: 'Duba', bura: 'Wuta' },
  workPrevPhoto: { en: 'Previous', ha: 'Na Baya', bura: 'Na Baya' },
  workNextPhoto: { en: 'Next', ha: 'Na Gaba', bura: 'Na Gaba' },
  workFieldEvidence: { en: 'Field Evidence', ha: 'Hujjar Aiki', bura: 'Seɗa ar Kǝthlǝr' },

  // Footer
  footerStatement: {
    en: 'Empowering Southern Borno through purposeful legislative excellence.',
    ha: "Karfafa Kudancin Borno ta hanyar kyakkyawan wakilci da gina al'umma.",
    bura: 'Dlar mji shan akwa Borno ar anum ta duna ar majalisa.',
  },
  footerRights: {
    en: 'All Rights Reserved.',
    ha: 'Dukkan Haƙƙoƙi Sun Tsare.',
    bura: 'Hakki shan kǝ kariya.',
  },
  footerSocials: {
    en: 'Connect with Rt. Hon. Muktar Betara',
    ha: 'Tuntubi Rt. Hon. Muktar Betara',
    bura: 'Kǝɓa ka Rt. Hon. Muktar Betara',
  },
  footerInquiries: {
    en: 'Further Inquiries:',
    ha: 'Don Karin Bayani:',
    bura: 'Yuwa ar Damwa:',
  },
};
