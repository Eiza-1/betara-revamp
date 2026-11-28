export type WalkthroughAudioLang = 'ha' | 'en';

/**
 * The three English narrators, all from the open-source Kokoro-82M voice set
 * (Apache-2.0, see scripts/voices_en.py). Hausa is YarnGPT2, also open source.
 */
export type EnVoice = 'heart' | 'michael' | 'george';
export const EN_VOICES: { id: EnVoice; label: { en: string; ha: string } }[] = [
  { id: 'heart', label: { en: 'Woman', ha: 'Mace' } },
  { id: 'michael', label: { en: 'Man', ha: 'Namiji' } },
  { id: 'george', label: { en: 'Man, slower', ha: 'Namiji, a hankali' } },
];

/** The script split into the lines shown as captions while the narrator speaks. */
export const captionLines = (script: string) => script.split(/(?<=[.!?:])\s+/).filter(Boolean);

export interface WalkthroughChapter {
  id: string;
  order: number;
  /** id of the section the page moves to when this chapter starts */
  scrollTargetId: string;
  title: { ha: string; en: string };
  summary: { ha: string; en: string };
  audioSrc: { ha: string; en: Record<EnVoice, string> };
  /** What the narrator says. Every fact here comes from the site's own data files. */
  script: { ha: string; en: string };
}

/**
 * Clips are MP3s saved as `.mp3.txt`: download managers (IDM and others) hook the browser
 * and seize anything served as audio, which pops a download box and silences the guide.
 * Served as plain text, they are left alone; the Narrator turns them back into audio.
 */
const audio = (n: string) => ({
  ha: `/assets/audio/v2/ha/${n}.mp3.txt`,
  en: {
    heart: `/assets/audio/v2/en/heart/${n}.mp3.txt`,
    michael: `/assets/audio/v2/en/michael/${n}.mp3.txt`,
    george: `/assets/audio/v2/en/george/${n}.mp3.txt`,
  },
});

/**
 * The guided tour follows the page from top to bottom and tells the visitor
 * what to press, using the exact button labels on screen in each language.
 * Regenerate the clips with `npm run voices:en` (and scripts/voices_ha.py) after editing any script.
 */
export const WALKTHROUGH_CHAPTERS: WalkthroughChapter[] = [
  {
    id: 'welcome',
    order: 1,
    scrollTargetId: 'top',
    title: { ha: 'Barka da zuwa', en: 'Welcome' },
    summary: {
      ha: 'Gajeriyar gabatarwa.',
      en: 'A short introduction.',
    },
    audioSrc: audio('01-welcome'),
    script: {
      ha: "Barka da zuwa. Wannan shi ne labarin Mai Girma Onarabul Muktar Betara Aliyu, wanda al'ummar Biu, Bayo, Kwaya Kusar da Shani suka zaɓa sau biyar a jere zuwa Majalisar Wakilai. Mu fara.",
      en: "Welcome. This is the story of the Right Honourable Muktar Betara Aliyu, elected five times in a row by the people of Biu, Bayo, Kwaya Kusar and Shani. Let's begin.",
    },
  },
  {
    id: 'era-1',
    order: 2,
    scrollTargetId: 'era-1',
    title: { ha: 'Zango na farko: 2007 zuwa 2011', en: 'First term: 2007 to 2011' },
    summary: {
      ha: 'Zaɓe na farko: rijiyoyin burtsatse, asibitoci da tallafin karatu.',
      en: 'The first election: boreholes, clinics and student bursaries.',
    },
    audioSrc: audio('02-era-1'),
    script: {
      ha: "Labarin ya fara ne a shekarar dubu biyu da bakwai, lokacin da jama'arsa suka tura shi Majalisa a karon farko. A wannan zango ya haƙa rijiyoyin burtsatse a ƙauyuka, ya gina asibitocin kula da lafiya na matakin farko, ya kuma ba ɗalibai tallafin karatu a dukkan ƙananan hukumomi huɗu.",
      en: "It began in two thousand and seven, when his people first sent him to the House. In that first term, he drilled boreholes in rural communities, built primary health clinics, and gave bursaries to students across all four local governments.",
    },
  },
  {
    id: 'era-2',
    order: 3,
    scrollTargetId: 'era-2',
    title: { ha: 'Zango na biyu: 2011 zuwa 2015', en: 'Second term: 2011 to 2015' },
    summary: {
      ha: 'Titunan gari, ruwan sha da tallafin matasa.',
      en: 'Township roads, clean water and support for young people.',
    },
    audioSrc: audio('03-era-2'),
    script: {
      ha: "A zango na biyu, daga dubu biyu da goma sha ɗaya, hankali ya koma kan hanyoyi da ruwan sha. An gina titunan gari sama da arba'in da biyar, an haƙa rijiyoyin burtsatse sama da ɗari da ashirin, kuma matasa sama da dubu goma sha biyar sun sami tallafi.",
      en: "In his second term, from two thousand and eleven, the focus turned to roads and water. More than forty-five township roads were built, more than one hundred and twenty boreholes were drilled, and over fifteen thousand young people received support.",
    },
  },
  {
    id: 'era-3',
    order: 4,
    scrollTargetId: 'era-3',
    title: { ha: 'Zango na uku: 2015 zuwa 2019', en: 'Third term: 2015 to 2019' },
    summary: {
      ha: 'Sa ido kan tsaro, ƙananan asibitoci da koyon sana’o’i.',
      en: 'Security oversight, cottage hospitals and skills centres.',
    },
    audioSrc: audio('04-era-3'),
    script: {
      ha: "Daga dubu biyu da goma sha biyar, Arewa maso Gabas ta shiga mawuyacin hali na tsaro. A Majalisa, ya ba da gudummawa wajen sa ido kan harkokin tsaro. A gida kuma, ya gina ƙananan asibitoci a ƙauyuka, ya kuma buɗe cibiyoyin koyon sana'o'i.",
      en: "From two thousand and fifteen, the North East went through hard years of insecurity. In the House, he helped steer defence oversight. At home, he built cottage hospitals and set up skills training centres for young people.",
    },
  },
  {
    id: 'era-4',
    order: 5,
    scrollTargetId: 'era-4',
    title: { ha: 'Zango na huɗu: 2019 zuwa 2023', en: 'Fourth term: 2019 to 2023' },
    summary: {
      ha: 'Shugaban Kwamitin Kasafin Kuɗi na Majalisar Wakilai.',
      en: 'Chairman of the House Committee on Appropriations.',
    },
    audioSrc: audio('05-era-4'),
    script: {
      ha: "A zango na huɗu, ya zama shugaban Kwamitin Kasafin Kuɗi na Majalisar Wakilai. A ƙarƙashin shugabancinsa, kasafin kuɗin tarayya ya koma tsarin Janairu zuwa Disamba. Kuma kuɗaɗen tarayya sun isa Kudancin Barno, domin babban asibitin ƙwararru da kwalejojin fasaha.",
      en: "In his fourth term, he became Chairman of the House Committee on Appropriations. Under his leadership, the federal budget returned to a January to December cycle, and federal funds reached Southern Borno for a major medical centre and technical colleges.",
    },
  },
  {
    id: 'era-5',
    order: 6,
    scrollTargetId: 'era-5',
    title: { ha: 'Zango na biyar: 2023 zuwa yau', en: 'Fifth term: 2023 to today' },
    summary: {
      ha: 'Zango na biyar a jere, da lambar girma ta ƙasa.',
      en: 'A fifth consecutive term, and a national honour.',
    },
    audioSrc: audio('06-era-5'),
    script: {
      ha: "A yau yana wa'adinsa na biyar a jere, kuma yana riƙe da lambar girma ta ƙasa. Yanzu an fi mai da hankali kan makoma: wutar hasken rana, sarrafa amfanin gona na zamani, da koyar da matasa fasahar zamani.",
      en: "Today he serves his fifth consecutive term, and holds the national honour of Officer of the Order of the Niger. The focus now is the future: solar power, modern agro-processing, and digital skills for the next generation.",
    },
  },
  {
    id: 'your-lga',
    order: 7,
    scrollTargetId: 'lga',
    title: { ha: 'Ayyuka a karamar hukumarku', en: 'The work in your LGA' },
    summary: {
      ha: 'Ku zaɓi Biu, Bayo, Kwaya Kusar ko Shani don ganin ayyukan yankinku.',
      en: 'Choose Biu, Bayo, Kwaya Kusar or Shani to see the projects in your area.',
    },
    audioSrc: audio('07-your-lga'),
    script: {
      ha: "Yanzu, yankinku. Ku zaɓi Biu, Bayo, Kwaya Kusar ko Shani, don ganin ayyukan da aka yi a can. A Bayo, misali, akwai filin wasa na Briyel mai ɗaukar mutum dubu ɗaya da ɗari biyar. A Shani kuma, fitilun titi masu amfani da hasken rana sama da dubu ɗaya da ɗari shida.",
      en: "Now, your own community. Choose Biu, Bayo, Kwaya Kusar or Shani to see the work done there. In Bayo, for example, there is the fifteen-hundred-seat Briyel Mini Stadium. In Shani, more than sixteen hundred solar streetlights.",
    },
  },
  {
    id: 'covenant',
    order: 8,
    scrollTargetId: 'covenant',
    title: { ha: 'Alƙawarinsa ga jama’a', en: 'His promise to the people' },
    summary: {
      ha: '“Ruwa ko rana, jama’ata ne a gaba.”',
      en: '“Come rain, come shine, my people come first.”',
    },
    audioSrc: audio('08-covenant'),
    script: {
      ha: "Alƙawarinsa ga jama'a a bayyane yake: Ruwa ko rana, jama'ata ne a gaba.",
      en: "His promise to the people is simple: Come rain, come shine, my people come first.",
    },
  },
  {
    id: 'films',
    order: 9,
    scrollTargetId: 'films',
    title: { ha: 'Ayyuka a bidiyo', en: 'The work, on film' },
    summary: {
      ha: 'Bidiyon kowane ɓangare na aikinsa.',
      en: 'A documentary for each pillar of his mandate.',
    },
    audioSrc: audio('09-films'),
    script: {
      ha: "Kowane ɓangare na aikinsa yana da nasa bidiyo: tallafin jari ga matasa, noma, tallafin mata, hanyoyi da fitilu, dakunan gwaje-gwajen kimiyya, da ayyukan ruwa. Kuna iya kallon kowanne a nan.",
      en: "Each part of his work has its own film: grants for young people, agriculture, support for women, roads and lighting, science laboratories, and water schemes. You can watch any of them right here.",
    },
  },
  {
    id: 'archive',
    order: 10,
    scrollTargetId: 'archive',
    title: { ha: 'Hotunan ayyuka', en: 'The field record' },
    summary: {
      ha: 'Hotuna talatin da uku daga Abuja da ƙananan hukumomi huɗu.',
      en: 'Thirty-three photographs from Abuja and the four LGAs.',
    },
    audioSrc: audio('10-archive'),
    script: {
      ha: "Waɗannan hotuna talatin da uku ne daga Abuja da kuma ƙananan hukumomi huɗu. Ku danna kowane hoto don ganinsa a girma.",
      en: "These are thirty-three photographs from Abuja and the four local governments. Tap any one to see it full size.",
    },
  },
  {
    id: 'farewell',
    order: 11,
    scrollTargetId: 'contact',
    title: { ha: 'Bibiya da godiya', en: 'Follow and farewell' },
    summary: {
      ha: 'Shafukansa na hukuma, da kuma godiya.',
      en: 'His official pages, and thank you.',
    },
    audioSrc: audio('11-farewell'),
    script: {
      ha: "Don bibiyar ayyukansa, shafukansa na sada zumunta suna nan ƙasa: Facebook, YouTube, X, Instagram da TikTok. Mun gode da ziyararku. Allah ya ƙara wa Barno zaman lafiya da ci gaba.",
      en: "To follow his work, his official pages are right here: Facebook, YouTube, X, Instagram and TikTok. Thank you for visiting, and may peace and progress continue across Borno State.",
    },
  },
];
