import { ConstituencyLGA } from './types';

export const CONSTITUENCY_LGAS: ConstituencyLGA[] = [
  {
    id: 'lga-biu',
    name: 'Biu',
    capital: 'Biu',
    headquarters: 'Biu Town',
    senatorialDistrict: 'Biu Federal Division',
    coordinates: {
      top: '35%',
      left: '55%',
    },
    description: {
      en: 'Historic commercial, cultural, and administrative heart of Southern Borno, featuring the Mega Referral Hospital, multi-lane dual carriageways, and high-capacity industrial agro-processing facilities.',
      ha: 'Hedkwatar gudanarwa, kasuwanci da al\'ada ta Kudancin Borno, inda aka gina Babban Asibitin Kwararru, hanyoyin kwalta masu fadi, da masana\'antun sarrafa amfanin gona.',
      bura: 'Biu: Di ka kasuku, mji ka kuhyi ka Borno ar anum, da mbwakuzuku ka Kwararru, laku ka duna ka motoci biyu, ka su ka duna ka sarrafa noma.',
    },
    stats: {
      projectsCount: 18,
      solarBoreholes: 42,
      schoolsRenovated: 24,
      roadsKilometers: '32.5 km',
      transformers: 95,
    },
    keyProjects: [
      {
        title: {
          en: 'Zara Diza, Bayan Tasha & Dan Shuwa Arterial Asphalt Network',
          ha: 'Hanyoyin Kwalta na Zara Diza, Bayan Tasha da Dan Shuwa',
          bura: 'Laku ka Kwalta ka Zara Diza, Bayan Tasha ka Dan Shuwa',
        },
        category: 'Infrastructure',
        status: 'Completed',
        ward: 'Dugja Ward',
        location: 'Biu Town',
        metrics: '14.2 km asphalt with concrete drainages & solar streetlights',
        year: '2023 - 2026',
        photo: '/assets/work/asphalt-road-drainage-network.webp',
        photoThumb: '/assets/work/asphalt-road-drainage-network-thumb.webp',
        description: {
          en: 'Comprehensive asphalt construction with reinforced concrete storm drainages, curbing erosion and linking residential hubs directly to the Biu Central Market.',
          ha: 'Cikakken aikin shimfida kwalta tare da magudanan ruwa na kankare, magance zaizayar kasa da hada unguwanni kai tsaye da Babban Kasuwar Biu.',
          bura: 'Namta laku ka kwalta ka magudanan yimi ar hana ambaliya ka haɗa unguwanni kai tsaye da Babban Kasuku ka Biu.',
        },
      },
      {
        title: {
          en: 'Bayan Tasha 40,000-Liter Industrial Solar Water Scheme',
          ha: 'Aikin Ruwan Sha na Solar mai Lita 40,000 a Bayan Tasha',
          bura: 'Tsarin Jeba Yimi ka Sola lita 40,000 akwa Bayan Tasha',
        },
        category: 'Water & Energy',
        status: 'Commissioned',
        ward: 'Dugja Central',
        location: 'Bayan Tasha, Biu',
        metrics: '40,000L capacity serving 500+ households daily',
        year: '2024',
        description: {
          en: 'High-volume motorized borehole powered by solar arrays with elevated steel reservoir tanks, supplying continuous clean potable drinking water to over 500 households.',
          ha: 'Rijiyar burtsatse mai amfani da hasken rana mai tankin koli, tana samar da ruwan sha mai tsafta ga sama da gidaje 500 a kullum.',
          bura: 'Jeba yimi ka injin ka sola mai tanki ka duna, ar hamta yimi ɓɗaku ga mbwa sama ka 500 akai-akai.',
        },
      },
      {
        title: {
          en: 'Dugja Solar-Powered Maternity & Child Care Center',
          ha: 'Cibiyar Kula da Lafiyar Mata Masu Juna Biyu a Dugja',
          bura: 'Mbwakuzuku ar Mwanki ka Maɗankyeri akwa Dugja',
        },
        category: 'Healthcare',
        status: 'Completed',
        ward: 'Dugja Ward',
        location: 'Dugja, Biu',
        metrics: '24/7 solar power, maternity delivery ward & triage suite',
        year: '2023',
        description: {
          en: 'Ultra-modern maternal healthcare clinic equipped with dedicated solar battery backup, labor suites, sterile pediatric bays, and emergency ambulance dispatch.',
          ha: 'Asibitin kula da mata masu juna biyu na zamani da ke aiki da hasken rana ba kakkautawa, da dakin haihuwa da motar daukar marasa lafiya.',
          bura: 'Mbwakuzuku ka bilin mai wutar sola ar kula da mwanki masu haihuwa, maɗankyeri, ka mota ka marasa lapiya.',
        },
      },
      {
        title: {
          en: 'Biu General Hospital Modernization & Ambulance Fleet',
          ha: 'Zamanantar da Babban Asibitin Biu da Motocin Daukar Marasa Lafiya',
          bura: 'Namta Mbwa ka Lapiya ka Biu ka Motocin Asibiti',
        },
        category: 'Healthcare',
        status: 'Completed',
        ward: 'Central Ward',
        location: 'General Hospital Road, Biu',
        metrics: '10+ fully-equipped intensive care ambulances donated',
        year: '2023 - 2025',
        description: {
          en: 'Comprehensive facility upgrade providing modern surgical theaters, diagnostics equipment, and a fleet of over 10 fully equipped emergency ambulances serving all 4 LGAs.',
          ha: 'Cikakken gyara da kayan aikin tiyata na zamani, tare da bayar da motocin asibiti sama da 10 don amfanin dukkan kananan hukumomin yankin.',
          bura: 'Gyara mbwa ka lapiya ka kayan aiki ka bilin ka motocin asibiti sama ka 10 ar dlar kananan hukumomi 4.',
        },
      },
      {
        title: {
          en: 'Bayan Tasha Model Primary & Community School',
          ha: 'Makarantar Firamare ta Zamani a Bayan Tasha da Lashe Money',
          bura: 'Mbwa ka Hyippa ka Firamare ka Bilin akwa Bayan Tasha',
        },
        category: 'Education',
        status: 'Completed',
        ward: 'Bayan Tasha',
        location: 'Lashe Money Corridor, Biu',
        metrics: '12 standard classrooms, admin block, modern sanitation & desks',
        year: '2024',
        description: {
          en: 'Construction and full furnishing of state-of-the-art classroom blocks, teachers staffrooms, pupil desks, and solar-lit learning halls for over 600 students.',
          ha: 'Gina sababbin azuzuwa na zamani da ofisoshin malamai, da kujerun dalibai don yara sama da 600.',
          bura: 'Namta azuzuwa ka bilin, ofishin malamai, kujeru, ka wutar sola don yam ka hyippa sama ka 600.',
        },
      },
      {
        title: {
          en: 'Biu Mini Stadium & Civic Sports Arena Renovation',
          ha: 'Gyara da Zamanantar da Babban Filin Wasa na Biu',
          bura: 'Namta Filin Wasa ka Bilin akwa Biu',
        },
        category: 'Youth & Sports',
        status: 'Completed',
        ward: 'Filin Polo',
        location: 'Biu Township',
        metrics: 'Covered pavilion stands, floodlights & synthetic athletic turf',
        year: '2023',
        description: {
          en: 'Upgrading the historic municipal sports ground into a modern mini-stadium with spectator pavilion roofs, perimeter security walls, and evening sports illumination.',
          ha: 'Zamanantar da filin wasa tare da runfuna don masu kallo, katangar tsaro, da hasken wuta don wasannin dare.',
          bura: 'Namta filin wasa ka bilin tare da rumfa ar mji ka kallo, danga ka tsaro, ka wuta ar wasannin avi.',
        },
      },
      {
        title: {
          en: 'Rural Electrification Transformer Injection Scheme',
          ha: 'Raba Tasfoma na Wutar Lantarki a Unguwannin Karkara',
          bura: 'Raba Tasfoma ka Wutar Lantarki akwa Karkara',
        },
        category: 'Water & Energy',
        status: 'Completed',
        ward: 'Multiple Wards',
        location: 'Dan Shuwa, Galdimari, Zarawuyaku, Mirnga & Buratai',
        metrics: '95+ heavy-duty 33KVA and 500KVA step-down transformers',
        year: '2022 - 2026',
        photo: '/assets/work/transformer-500kva-substation.webp',
        photoThumb: '/assets/work/transformer-500kva-substation-thumb.webp',
        description: {
          en: 'Installation of high-capacity transformers to end decades of voltage drops, powering local grinding mills, artisan workshops, and thousands of households.',
          ha: 'Kafa tasfomomi masu karfin gaske don kawar da matsalar daukewar wuta da bunkasa sana\'o\'in hannu da masana\'antun gida.',
          bura: 'Kafa tasfomomi masu karfi don hamta wuta ar sana\'an hannu, injin nika, ka mbwa akwa karkara.',
        },
      },
    ],
  },
  {
    id: 'lga-bayo',
    name: 'Bayo',
    capital: 'Briyel',
    headquarters: 'Briyel / Fikayel',
    senatorialDistrict: 'Bayo Federal Division',
    coordinates: {
      top: '79%',
      left: '22%',
    },
    description: {
      en: 'Vibrant agrarian corridor in southwestern Borno, home to the iconic 1,500-capacity Briyel Mini Stadium, major regional drainage systems, and agricultural access corridors.',
      ha: 'Yanki mai albarkar noma a kudu maso yammacin Borno, inda aka gina Babban Filin Wasa na Briyel mai daukar mutum 1,500, da magudanan ruwa da tituna.',
      bura: 'Bayo: Di ka noma akwa Borno ar anum ka kudu-yamma, da filin wasa Briyel ka carɓa mji 1,500, magudanan ka duna yimi, ka laku ar faku.',
    },
    stats: {
      projectsCount: 14,
      solarBoreholes: 28,
      schoolsRenovated: 16,
      roadsKilometers: '18.4 km',
      transformers: 48,
    },
    keyProjects: [
      {
        title: {
          en: 'Briyel 1,500-Capacity Modern Mini Stadium',
          ha: 'Babban Filin Wasa na Briyel Mai Daukar Mutum 1,500',
          bura: 'Filin Wasa ka Briyel mai Carɓa Mji 1,500',
        },
        category: 'Youth & Sports',
        status: 'Completed',
        ward: 'Briyel Ward',
        location: 'Briyel Town',
        metrics: '1,500 spectator capacity, perimeter wall & VIP stand',
        year: '2023 - 2024',
        photo: '/assets/work/briyel-stadium-fertilizer-convoy.webp',
        photoThumb: '/assets/work/briyel-stadium-fertilizer-convoy-thumb.webp',
        description: {
          en: 'Landmark youth development infrastructure featuring a 1,500-seat covered grandstand, professional turf, changing rooms, and perimeter fencing to nurture athletic talent.',
          ha: 'Babban aikin raya matasa mai daukar \'yan kallo 1,500, dakin sauya kaya, da katangar kariya don zakulo hazikan matasa a fannin wasanni.',
          bura: 'Filin wasa mai rumfa ka kujeru 1,500, dakin sauya tufa, ka danga don dlar madonkya akwa wasanni.',
        },
      },
      {
        title: {
          en: 'Maina Baba to Main Regional Highway Asphalt Trunk Line',
          ha: 'Hanyar Kwalta daga Maina Baba zuwa Babban Titin Tarayya',
          bura: 'Laku ka Kwalta daga Maina Baba zuwa Babban Laku ka Tarayya',
        },
        category: 'Infrastructure',
        status: 'Completed',
        ward: 'Maina Baba',
        location: 'Maina Baba - Regional Highway',
        metrics: '6.8 km asphalt roadway connecting agrarian settlements',
        year: '2024',
        description: {
          en: 'Direct asphalt connection eliminating mud blockades during torrential rainy seasons, enabling swift evacuation of grains, yam, and livestock to regional markets.',
          ha: 'Hanyar kwalta da ta kawo karshen matsalar laka a damina, tana saukaka kai amfanin gona da dabbobi zuwa kasuwanni cikin sauri.',
          bura: 'Laku ka kwalta ar hana dlar tabo akwa damina, ar saukaka kai amfanin faku ka dabbobi zuwa kasuku.',
        },
      },
      {
        title: {
          en: 'Unguwan Audu Mai Wuta Flood Channel & Concrete Culverts',
          ha: 'Magudanar Ruwan Unguwan Audu Mai Wuta don Hana Ambaliya',
          bura: 'Magudanan Yimi ka Kwalbati akwa Unguwan Audu Mai Wuta',
        },
        category: 'Infrastructure',
        status: 'Completed',
        ward: 'Briyel Ward',
        location: 'Unguwan Audu Mai Wuta, Briyel',
        metrics: '3.2 km reinforced concrete retaining canals & cross culverts',
        year: '2023',
        description: {
          en: 'Engineering intervention constructing deep concrete drainages to protect residential properties from perennial destructive flash floods and gully erosion.',
          ha: 'Gagarumin aikin injiniya na gina kankare don kare gidajen jama\'a daga ambaliyar ruwa da zaizayar kasa a lokacin damina.',
          bura: 'Namta magudanan yimi ka kankare ar kariya mbwa ka mji daga ambaliyar yimi ka zaizaya.',
        },
      },
      {
        title: {
          en: 'Briyel Township & Balbaya Solar Water Grids',
          ha: 'Rijiyoyin Burtsatse na Solar a Briyel da Balbaya',
          bura: 'Tsarin Jeba Yimi ka Sola akwa Briyel ka Balbaya',
        },
        category: 'Water & Energy',
        status: 'Completed',
        ward: 'Balbaya & Fikayel',
        location: 'Briyel, Balbaya, Jara & Fikayel',
        metrics: '12 motorized solar boreholes with distribution tap stands',
        year: '2023 - 2025',
        description: {
          en: 'Network of industrial solar-powered boreholes with multiple public tap heads located across residential wards, eliminating waterborne diseases.',
          ha: 'Kafa rijiyoyin burtsatse masu amfani da hasken rana da bututun raba ruwa ga jama\'a don magance cututtukan da ake samu daga gurbataccen ruwa.',
          bura: 'Jeba yimi ka sola masu bututun yimi ga jama\'a ar hana cututtukan yimi ka hamta yimi ɓɗaku.',
        },
      },
      {
        title: {
          en: 'Bayo Primary Healthcare Centers Modernization & Solar Inverters',
          ha: 'Inganta Asibitocin Farko na Bayo da Hasken Solar',
          bura: 'Gyara Mbwa ka Lapiya ka Farko akwa Bayo ka Wutar Sola',
        },
        category: 'Healthcare',
        status: 'Completed',
        ward: 'Multiple Wards',
        location: 'Briyel & Wuyo',
        metrics: 'Solar inverter cold-chain, delivery beds & essential medicine supply',
        year: '2024',
        description: {
          en: 'Upgrading community clinics with solar inverter systems to preserve vaccines, providing delivery beds, and stocking essential pharmaceuticals.',
          ha: 'Zamanantar da asibitoci tare da sanya inbata na solar don ajiye rigakafi, da gadajen haihuwa da magunguna kyauta.',
          bura: 'Namta mbwa ka lapiya ka inbata ka sola don ajiye rigakafi, gadajen haihuwa, ka magunguna.',
        },
      },
    ],
  },
  {
    id: 'lga-kwayakusar',
    name: 'Kwaya Kusar',
    capital: 'Kwaya Kusar',
    headquarters: 'Kwaya Kusar Town',
    senatorialDistrict: 'Kwaya Kusar Division',
    coordinates: {
      top: '53%',
      left: '28%',
    },
    description: {
      en: 'Educational and agro-industrial crossroad hosting the landmark National Open University of Nigeria (NOUN) Study Centre, Milda road trunk line, and the new 100-bed General Hospital.',
      ha: 'Cibiyar ilimi da noma mai muhimmanci, inda aka kafa Cibiyar Jami\'ar NOUN ta Kasa, babban titin Milda, da aikin Babban Asibiti mai gadaje 100.',
      bura: 'Kwaya Kusar: Mahadar hyippa ka noma ka su ka namta, da mbwa ka hyippa ka duna ar NOUN, mbwa ka duna laku Milda, ka mbwa ka lapiya ka duna mai gadaje 100.',
    },
    stats: {
      projectsCount: 15,
      solarBoreholes: 32,
      schoolsRenovated: 20,
      roadsKilometers: '22.0 km',
      transformers: 54,
    },
    keyProjects: [
      {
        title: {
          en: 'National Open University of Nigeria (NOUN) Study Centre',
          ha: 'Cibiyar Jami\'ar Budaddiyar Kasa ta Najeriya (NOUN) a Kwaya Kusar',
          bura: 'Mbwa ka Hyippa ka Jami\'ar NOUN akwa Kwaya Kusar',
        },
        category: 'Education',
        status: 'Completed',
        ward: 'Central Ward',
        location: 'Kwaya Kusar Metropolis',
        metrics: 'Full campus: e-exam hall, digital library, lecture suites & solar power',
        year: '2023 - 2024',
        description: {
          en: 'Pioneering federal tertiary institution hub constructed to provide accessible university degree programs, digital examinations, and adult education for constituents across southern Borno.',
          ha: 'Gagarumar jami\'ar tarayya da aka gina domin bai wa matasa da ma\'aikata damar samun digiri da ilimin koli cikin sauki a yankin Kudu maso Gabashin Borno.',
          bura: 'Namta jami\'ar Tarayya ar hamta digiri, jarabawa ka kwamfuta, ka hyippa ar mji ka Borno ar anum.',
        },
      },
      {
        title: {
          en: 'Milda to Kwaya Kusar Inter-Community Asphalt Highway',
          ha: 'Babban Titin Kwalta daga Milda zuwa Kwaya Kusar',
          bura: 'Babban Laku ka Kwalta daga Milda zuwa Kwaya Kusar',
        },
        category: 'Infrastructure',
        status: 'Completed',
        ward: 'Milda & Kwaya Kusar',
        location: 'Milda - Kwaya Kusar Corridor',
        metrics: '11.5 km inter-community asphalt highway with stone pitching',
        year: '2023 - 2025',
        description: {
          en: 'Vital inter-district highway linking rural agrarian farm belts of Milda and adjoining settlements directly to commercial terminals in Kwaya Kusar.',
          ha: 'Babbar hanyar kwalta da ta hada kauyukan noma na Milda kai tsaye da kasuwannin Kwaya Kusar don bunkasa cinikayya.',
          bura: 'Babban laku ka kwalta mai haɗa faku ka Milda kai tsaye da kasuku ka Kwaya Kusar ar ciniki.',
        },
      },
      {
        title: {
          en: 'Wada Ward Township Roads (Layin Jagali & Layin Galadima)',
          ha: 'Hanyoyin Kwalta a Wada Ward (Layin Jagali da Layin Galadima)',
          bura: 'Laku ka Kwalta akwa Wada Ward (Layin Jagali ka Layin Galadima)',
        },
        category: 'Infrastructure',
        status: 'Completed',
        ward: 'Wada Ward',
        location: 'Layin Jagali, Layin Galadima & Layin Sarki',
        metrics: '4.5 km township asphalt paving with dual-side drainage',
        year: '2024',
        photo: '/assets/work/township-arterial-roadway.webp',
        photoThumb: '/assets/work/township-arterial-roadway-thumb.webp',
        description: {
          en: 'Urban renewal road pavement with side gutters across the densely populated commercial and residential Wada Ward.',
          ha: 'Aikin zamanantar da titunan cikin gari da magudanan ruwa a unguwannin da ke cike da jama\'a a Wada Ward.',
          bura: 'Namta laku ka kwalta ka magudanan yimi akwa unguwannin kasuku ka mji a Wada Ward.',
        },
      },
      {
        title: {
          en: 'Gusi Village Ultra-Modern Primary Healthcare Center',
          ha: 'Sabuwar Cibiyar Kiwon Lafiya ta Farko a Kauyen Gusi',
          bura: 'Mbwa ka Lapiya ka Bilin akwa Karkara ka Gusi',
        },
        category: 'Healthcare',
        status: 'Completed',
        ward: 'Gusi Ward',
        location: 'Gusi Village',
        metrics: 'Maternity labor unit, immunization wing & solar energy plant',
        year: '2023',
        description: {
          en: 'Purpose-built primary health facility equipped with solar electric power, diagnostic laboratory, delivery room, and staff quarters.',
          ha: 'Sabon asibitin farko da aka gina mai wutar solar, dakin gwaje-gwaje, dakin haihuwa, da gidajen ma\'aikatan jinya a kauyen Gusi.',
          bura: 'Namta mbwa ka lapiya mai wutar sola, dakin gwaji, dakin haihuwa, ka mbwa ka ma\'aikata a Gusi.',
        },
      },
      {
        title: {
          en: 'New 100-Bed Capacity Kwaya Kusar General Hospital Development',
          ha: 'Ginin Sabon Babban Asibiti Mai Gadaje 100 a Kwaya Kusar',
          bura: 'Namta Mbwa ka Lapiya ka Duna mai Gadaje 100 akwa Kwaya Kusar',
        },
        category: 'Healthcare',
        status: 'Ongoing',
        ward: 'Central Ward',
        location: 'Kwaya Kusar',
        metrics: '100-bed inpatient capacity, surgical theaters & emergency wards',
        year: '2024 - 2026',
        description: {
          en: 'Transformational healthcare megaproject appropriating federal funding for a full-scale secondary general hospital to provide advanced surgical and medical care.',
          ha: 'Babban aikin gwamnatin tarayya na gina sabon babban asibiti mai gadaje 100 don kula da manyan tiyata da cututtuka masu tsanani.',
          bura: 'Aiki ka Tarayya ar namta mbwa ka lapiya ka duna mai gadaje 100 don tiyata ka lapiya ka duna.',
        },
      },
      {
        title: {
          en: 'Solar-Powered Industrial Water Schemes in Yawa, Ashira & Kurba',
          ha: 'Rijiyoyin Burtsatse na Solar a Yawa, Ashira da Kurba',
          bura: 'Jeba Yimi ka Sola akwa Yawa, Ashira ka Kurba',
        },
        category: 'Water & Energy',
        status: 'Completed',
        ward: 'Yawa & Ashira',
        location: 'Yawa, Ashira, Kurba & Central Wards',
        metrics: '8 dedicated solar borehole installations with overhead tanks',
        year: '2023 - 2025',
        description: {
          en: 'Sustainable solar-driven water pumping networks delivering reliable year-round potable water to agrarian farming settlements.',
          ha: 'Samar da rijiyoyin burtsatse masu amfani da hasken rana a kauyukan noma don tabbatar da samun ruwan sha a kowane kakar shekara.',
          bura: 'Jeba yimi ka sola ar hamta yimi ɓɗaku a kowane lokaci ar faku ka manoma.',
        },
      },
      {
        title: {
          en: '40 Housing Units Scheme for the Vulnerable & Less Privileged',
          ha: 'Gidajen Gwamnati 40 don Marasa Karfi a Kwaya Kusar',
          bura: 'Mbwa 40 Kyauta ar Marasa Karfi akwa Kwaya Kusar',
        },
        category: 'Infrastructure',
        status: 'Completed',
        ward: 'Kwaya Kusar Metropolis',
        location: 'Kwaya Kusar Town',
        metrics: '40 fully finished residential bungalows with social amenities & access roads',
        year: '2023 - 2024',
        description: {
          en: 'Construction and free allocation of 40 fully completed modern residential housing units to vulnerable households, widows, and less-privileged families in Kwaya Kusar.',
          ha: 'Gina da raba sababbin gidaje 40 na zamani kyauta ga gajiyayyu, gwamaye, da marasa karfi a Karamar Hukumar Kwaya Kusar.',
          bura: 'Namta mbwa 40 ka raba kyauta ga marasa duna, gwamaye, ka iyalai akwa Kwaya Kusar.',
        },
      },
    ],
  },
  {
    id: 'lga-shani',
    name: 'Shani',
    capital: 'Shani',
    headquarters: 'Shani Town',
    senatorialDistrict: 'Shani Federal Division',
    coordinates: {
      top: '87%',
      left: '48%',
    },
    description: {
      en: 'Fertile riverine agrarian hub on the Hawul and Gongola river basin, transformed by 35+ industrial solar boreholes, 1,600+ solar streetlights, modern markets, and the 5.2km Gabu-Kubo highway.',
      ha: 'Yanki mai albarkar noma a gefen kogin Hawul da Gongola, wanda ya sami rijiyoyin burtsatse na solar 35, fitilun titi 1,600, sabuwar kasuwa, da hanyar Gabu-Kubo.',
      bura: 'Shani: Di ka noma akwa bakin Hawul ka Gongola, da jeba yimi ka sola sama ka 35, wuta ar laku ka sola sama ka 1,600, kasuku ka bilin, ka laku Gabu-Kubo ka kilomita 5.2.',
    },
    stats: {
      projectsCount: 19,
      solarBoreholes: 35,
      schoolsRenovated: 22,
      roadsKilometers: '28.6 km',
      transformers: 62,
    },
    keyProjects: [
      {
        title: {
          en: 'Shani Ultra-Modern 16-Shop Commercial Complex & Central Market',
          ha: 'Sabuwar Kasuwar Shani Mai Shaguna 16 na Zamani da Babban Dandalin Ciniki',
          bura: 'Kasuku ka Bilin ka Shani mai Shaguna 16',
        },
        category: 'Commerce',
        status: 'Completed',
        ward: 'Shani Central',
        location: 'Shani Market Road',
        metrics: '16 lock-up shops, open stalls, security post & solar illumination',
        year: '2024',
        photo: '/assets/work/modern-commercial-shops-complex.webp',
        photoThumb: '/assets/work/modern-commercial-shops-complex-thumb.webp',
        description: {
          en: 'Modern commercial trading hub with locked retail stalls, wholesale loading bays, sanitation blocks, and perimeter lighting to drive cross-border trade and local enterprise.',
          ha: 'Ginin shagunan kasuwanci na zamani masu kofa da tsaro, da dakunan bayan gida da hasken solar don bunkasa kasuwancin al\'umma.',
          bura: 'Namta shaguna ka kasuku 16 ka wutar sola ar dlar kasuwanci ka tattalin arziki akwa Shani.',
        },
      },
      {
        title: {
          en: '5.2km Shani to Gabu Community & Kubo Ward Asphalt Highway',
          ha: 'Babban Titin Kwalta na Kilomita 5.2 daga Shani zuwa Gabu da Kubo',
          bura: 'Laku ka Kwalta km 5.2 daga Shani zuwa Gabu ka Kubo',
        },
        category: 'Infrastructure',
        status: 'Completed',
        ward: 'Gabu & Kubo Wards',
        location: 'Shani - Gabu - Kubo Road',
        metrics: '5.2 km heavy asphalt with reinforced bridges & multi-box culverts',
        year: '2023 - 2025',
        description: {
          en: 'Major arterial engineering feat conquering difficult terrain with concrete bridges and asphalt, seamlessly linking Gabu farming communities directly to Shani and Kubo ward.',
          ha: 'Gagarumin aikin hanya mai gadoji da kwalbati na kankare, mai hada al\'ummar Gabu da Kubo kai tsaye da garin Shani ba tare da matsalar ruwa ba.',
          bura: 'Namta laku ka kwalta mai gadoji ka kankare ar haɗa mji ka Gabu ka Kubo kai tsaye da Shani.',
        },
      },
      {
        title: {
          en: '35 Industrial Solar-Powered Motorized Borehole Network',
          ha: 'Aikin Rijiyoyin Burtsatse na Solar 35 a Fadin Karamar Hukumar Shani',
          bura: 'Tsarin Jeba Yimi ka Sola guda 35 akwa Shani',
        },
        category: 'Water & Energy',
        status: 'Completed',
        ward: 'All 10 Wards',
        location: 'Shani, Bargu, Kubo, Gasi, Gora, Kombo & Walama',
        metrics: '35 solar borehole stations with overhead steel distribution towers',
        year: '2023 - 2026',
        description: {
          en: 'Historic water access campaign installing 35 high-yield solar borehole stations across all wards, permanently solving decade-long dry season water scarcity in riverine settlements.',
          ha: 'Gagarumin aikin samar da ruwa da ya kafa rijiyoyin burtsatse na solar guda 35 a dukkan gundumomi, yana kawar da wahalar ruwan rani har abada.',
          bura: 'Namta jeba yimi ka sola 35 akwa gundumomi pat ar ƙare matsalar yimi akwa kakar rani har abada.',
        },
      },
      {
        title: {
          en: '1,600+ High-Lumen Solar-Powered LED Streetlight Grid',
          ha: 'Kafa Fitilun Titi na Solar Sama da 1,600 a Garuruwan Shani',
          bura: 'Fitilun Laku ka Sola sama ka 1,600 akwa Shani',
        },
        category: 'Water & Energy',
        status: 'Completed',
        ward: 'Township & Major Villages',
        location: 'Shani Town, Kubo, Bargu & Transit Arteries',
        metrics: '1,600+ standalone solar streetlight poles with lithium storage',
        year: '2023 - 2025',
        description: {
          en: 'Comprehensive night-illumination project lighting up major thoroughfares, markets, and village squares, drastically reducing evening crime and extending trade hours.',
          ha: 'Aikin sanya fitilun titi na solar sama da 1,600 a manyan tituna da kasuwanni, yana samar da tsaro da ba da damar cinikayya da daddare.',
          bura: 'Namta fitilun laku ka sola 1,600+ ar haskaka laku ka kasuku, ar tsaro ka ciniki ka avi.',
        },
      },
      {
        title: {
          en: 'Shani Divisional Police Headquarters & Modern Officers Quarters',
          ha: 'Hedkwatar \'Yan Sanda ta Yanki da Gidajen Jami\'ai a Shani',
          bura: 'Ofishin \'Yan Sanda ka Mbwa ka Jami\'ai akwa Shani',
        },
        category: 'Security',
        status: 'Completed',
        ward: 'Central Ward',
        location: 'Shani Township',
        metrics: 'Full command building, communication mast, armory & living quarters',
        year: '2024',
        description: {
          en: 'Ultra-modern security infrastructure featuring an administrative command complex, detention cells meeting human rights standards, perimeter security walls, and residential apartments for officers.',
          ha: 'Ginin ofishin \'yan sanda na zamani tare da gidajen kwanan jami\'ai, dakin sadarwa da dakin ajiye kayan aiki don tabbatar da zaman lafiya a yankin.',
          bura: 'Namta ofishin \'yan sanda ka mbwa ka kwanan jami\'ai ar tabbatar da tsaro ka lapiya akwa Shani.',
        },
      },
      {
        title: {
          en: 'Department of State Services (DSS) Divisional Office & Staff Residences',
          ha: 'Ofishin Hukumar Tsaro ta DSS da Gidajen Ma\'aikata a Shani',
          bura: 'Ofishin Tsaro ka DSS ka Mbwa ka Ma\'aikata akwa Shani',
        },
        category: 'Security',
        status: 'Completed',
        ward: 'Administrative Layout',
        location: 'Shani Headquarters',
        metrics: 'Intelligence operations complex & perimeter-fortified staff quarters',
        year: '2024',
        description: {
          en: 'State-of-the-art institutional intelligence outpost built to strengthen civil security, intelligence coordination, and peace along the inter-state boundary.',
          ha: 'Ginin ofishin tsaro na sirri na zamani don inganta bayanan sirri da tsaron kan iyakokin jiha da kare rayukan jama\'a.',
          bura: 'Namta ofishin tsaro ka DSS ar dlar tsaro ka bayanan sirri ka kariya mji akwa kan iyaka.',
        },
      },
      {
        title: {
          en: 'Gora, Bipas & Lamont Township Road Rehabilitation',
          ha: 'Gyara da Bunkasa Hanyoyin Gora, Bipas da Lamont',
          bura: 'Gyaran Laku ka Gora, Bipas ka Lamont',
        },
        category: 'Infrastructure',
        status: 'Completed',
        ward: 'Gora & Lamont Wards',
        location: 'Gora, Bipas & Lamont Roads',
        metrics: '8.1 km cleared roadway and stabilized stone-pitching',
        year: '2023 - 2025',
        description: {
          en: 'Critical township road opening and resurfacing connecting remote agricultural wards to the central transport corridors of Shani.',
          ha: 'Aikin bude hanyoyi da shimfida dutse da kwalta a kauyukan noma don hada su da babban garin Shani.',
          bura: 'Gyara laku ka faku ar haɗa kauyukan manoma kai tsaye da babban di ka Shani.',
        },
      },
    ],
  },
];

// Helper maps & coordinates
export const CONSTITUENCY_COORDINATES: Record<string, { top: string; left: string }> = {
  'Biu': { top: '35%', left: '55%' },
  'Kwaya Kusar': { top: '53%', left: '28%' },
  'Bayo': { top: '79%', left: '22%' },
  'Shani': { top: '87%', left: '48%' },
};

// Ward Landmarks for secondary map pins when zoomed or filtered
export interface WardLandmark {
  id: string;
  name: string;
  lgaName: string;
  category: 'Healthcare' | 'Education' | 'Infrastructure' | 'Water & Energy' | 'Commerce' | 'Youth & Sports';
  top: string;
  left: string;
  projectHighlight: string;
}

export const WARD_LANDMARKS: WardLandmark[] = [
  // Biu landmarks
  { id: 'biu-dugja', name: 'Dugja Ward (Bayan Tasha)', lgaName: 'Biu', category: 'Infrastructure', top: '33%', left: '57%', projectHighlight: '40,000L Solar Water & Arterial Asphalt' },
  { id: 'biu-hosp', name: 'Biu General Hospital Complex', lgaName: 'Biu', category: 'Healthcare', top: '37%', left: '53%', projectHighlight: '10+ Ambulances & Modern Referral Center' },
  { id: 'biu-stadium', name: 'Biu Mini Stadium', lgaName: 'Biu', category: 'Youth & Sports', top: '31%', left: '54%', projectHighlight: 'Covered Pavilion & Sports Arena' },
  
  // Kwaya Kusar landmarks
  { id: 'kk-noun', name: 'NOUN Study Centre', lgaName: 'Kwaya Kusar', category: 'Education', top: '51%', left: '29%', projectHighlight: 'Full University Study Campus' },
  { id: 'kk-milda', name: 'Milda Corridor', lgaName: 'Kwaya Kusar', category: 'Infrastructure', top: '48%', left: '25%', projectHighlight: '11.5km Inter-Community Highway' },
  { id: 'kk-wada', name: 'Wada Ward', lgaName: 'Kwaya Kusar', category: 'Infrastructure', top: '56%', left: '31%', projectHighlight: 'Layin Jagali & Galadima Asphalt' },

  // Bayo landmarks
  { id: 'bayo-briyel', name: 'Briyel Mini Stadium', lgaName: 'Bayo', category: 'Youth & Sports', top: '78%', left: '24%', projectHighlight: '1,500-Capacity Sports Complex' },
  { id: 'bayo-maina', name: 'Maina Baba Highway', lgaName: 'Bayo', category: 'Infrastructure', top: '82%', left: '19%', projectHighlight: '6.8km Asphalt Trunk Line' },
  
  // Shani landmarks
  { id: 'shani-mkt', name: 'Shani Ultra-Modern Market', lgaName: 'Shani', category: 'Commerce', top: '86%', left: '46%', projectHighlight: '16-Shop Commercial Complex' },
  { id: 'shani-gabu', name: 'Gabu - Kubo Highway', lgaName: 'Shani', category: 'Infrastructure', top: '89%', left: '52%', projectHighlight: '5.2km Asphalt Highway & Bridges' },
  { id: 'shani-solar', name: 'Shani Solar Water Central', lgaName: 'Shani', category: 'Water & Energy', top: '85%', left: '50%', projectHighlight: '35 Solar Boreholes & 1,600+ Streetlights' },
];

export const TOTAL_CONSTITUENCY_STATS = {
  totalLgas: 4,
  totalProjects: 66,
  transformers: '289+',
  solarBoreholes: '117+',
  classroomsBlocks: '48+',
  primaryHealthCenters: '20+',
  solarStreetlights: '1,600+',
  roadKilometers: '100+ km',
};

// Aliased export for backwards compatibility
export const KEBBI_LGAS = CONSTITUENCY_LGAS;
