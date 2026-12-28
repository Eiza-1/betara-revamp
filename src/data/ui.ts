/**
 * Interface strings written for the new site.
 * Where `bura` is omitted, the Hausa string is shown to Babur-Bura readers
 * until a Babur-Bura translation is supplied (see README → Translations).
 */
export interface UiString {
  en: string;
  ha: string;
  bura?: string;
}

export const UI = {
  skip: { en: 'Skip to content', ha: 'Tsallaka zuwa abin ciki' },
  navMandates: { en: 'Mandates', ha: 'Zango', bura: 'Zango' },
  navFilms: { en: 'Films', ha: 'Bidiyo' },
  navArchive: { en: 'Archive', ha: 'Hotuna', bura: 'Kakaɗur Fwata' },
  navLga: { en: 'Your LGA', ha: 'Karamar Hukumarka' },
  navContact: { en: 'Contact', ha: 'Tuntuɓa', bura: 'Kǝɓa' },
  menu: { en: 'Menu', ha: 'Jerin Shafuka', bura: 'Jerin Shafuka' },
  closeMenu: { en: 'Close menu', ha: 'Rufe jeri' },
  language: { en: 'Language', ha: 'Harshe' },
  motion: { en: 'Effects', ha: 'Motsi' },
  motionOn: { en: 'On', ha: 'A kunne' },
  motionOff: { en: 'Off', ha: 'A kashe' },
  motionTurnOn: { en: 'Turn effects on: moving portraits, the chamber walk and animations', ha: 'Kunna motsin shafi: hotuna masu motsi da sauransu' },
  motionTurnOff: { en: 'Turn effects off for a still, lighter page', ha: 'Kashe motsin shafi don shafi mai sauƙi' },

  role: {
    en: 'Member, Federal House of Representatives',
    ha: 'Dan Majalisar Wakilai ta Tarayya',
    bura: 'Majalisar Wakilai ar Tarayya',
  },
  constituency: {
    en: 'Biu, Bayo, Kwaya Kusar & Shani Federal Constituency, Borno State',
    ha: 'Mazabar Tarayya ta Biu, Bayo, Kwaya Kusar da Shani, Jihar Borno',
  },
  credMandates: { en: 'Five consecutive mandates since 2007', ha: 'Zango biyar a jere tun 2007' },
  credAppropriations: {
    en: 'Former Chairman, House Committee on Appropriations',
    ha: 'Tsohon Shugaban Kwamitin Kasafin Kudi na Majalisa',
  },
  credFct: { en: 'Chairman, House Committee on FCT', ha: 'Shugaban Kwamitin FCT na Majalisa' },
  credOon: { en: 'Officer of the Order of the Niger', ha: 'Lambar Girma ta OON' },
  findLga: { en: 'Find your LGA', ha: 'Nemo karamar hukumarka' },
  listen: { en: 'Listen', ha: 'Saurara' },
  listenLong: { en: 'Listen to the guided tour', ha: 'Saurari bayanin shafin' },

  chamberPlace: {
    en: 'The Green Chamber, House of Representatives, Abuja',
    ha: 'Zauren Majalisar Wakilai, Abuja',
    bura: 'Mbwa ar Majalisa ar Tarayya, Abuja',
  },
  scrollCue: { en: 'Scroll to enter', ha: 'Gungura don shiga' },
  corridorTitle: { en: 'Five mandates, one constituency', ha: 'Zango biyar, mazaba daya' },
  corridorIntro: {
    en: 'Since 2007 the people of Biu, Bayo, Kwaya Kusar and Shani have returned him to the House five times in a row. Walk the record, term by term.',
    ha: 'Tun 2007 jama’ar Biu, Bayo, Kwaya Kusar da Shani suka zabe shi sau biyar a jere. Bi tarihin wakilcinsa, zango bayan zango.',
  },
  present: { en: 'Today', ha: 'Yau', bura: 'Yau' },
  assembly: { en: 'Assembly', ha: 'Majalisa' },

  filmsTitle: { en: 'The work, on film', ha: 'Ayyuka a bidiyo' },
  filmsIntro: {
    en: 'Each pillar of the mandate is documented on the official channel. Press play to watch here.',
    ha: 'An dauki kowane bangare na ayyukan a bidiyo. Danna don kallo a nan.',
  },
  watch: { en: 'Watch the film', ha: 'Kalli bidiyon' },
  watchOnYoutube: { en: 'Open on YouTube', ha: 'Bude a YouTube' },

  archiveTitle: { en: 'The field record', ha: 'Hotunan ayyuka' },
  archiveIntro: {
    en: '33 photographs from Abuja and the four LGAs. Choose a photograph to see it full size.',
    ha: 'Hotuna 33 daga Abuja da kananan hukumomi hudu. Zabi hoto don ganinsa a girma.',
  },
  photoOf: { en: 'of', ha: 'cikin', bura: 'cikin' },

  roomsTitle: { en: 'Find the work in your LGA', ha: 'Ayyuka a karamar hukumarka' },
  stats: {
    projects: { en: 'Projects', ha: 'Ayyuka', bura: 'Kǝthlǝrayeri' },
    boreholes: { en: 'Solar boreholes', ha: 'Rijiyoyin sola' },
    schools: { en: 'Schools renovated', ha: 'Makarantun da aka gyara' },
    roads: { en: 'Roads built', ha: 'Hanyoyin da aka gina' },
    transformers: { en: 'Transformers', ha: 'Tasfomomi' },
  },
  keyProjects: { en: 'Key projects', ha: 'Muhimman ayyuka' },
  ward: { en: 'Ward', ha: 'Mazaba' },
  share: { en: 'Share', ha: 'Tura' },
  copied: { en: 'Link copied', ha: 'An kwafi adireshi' },
  shareWhatsapp: { en: 'Send on WhatsApp', ha: 'Tura ta WhatsApp' },

  closeTitle: { en: 'Follow his work', ha: 'Ku bibiyi ayyukansa' },
  otherEnquiries: { en: 'Other enquiries', ha: 'Sauran tambayoyi' },
  builtBy: { en: 'Built by', ha: 'Built by' },
  follow: { en: 'Follow', ha: 'Bi shi a' },
  rights: { en: 'All rights reserved.', ha: 'Dukkan haƙƙoƙi sun tsare.', bura: 'Hakki shan kǝ kariya.' },
  backToTop: { en: 'Back to the door', ha: 'Koma farko' },

  close: { en: 'Close', ha: 'Rufe', bura: 'Harta' },
  prev: { en: 'Previous', ha: 'Na baya', bura: 'Na Baya' },
  next: { en: 'Next', ha: 'Na gaba', bura: 'Na Gaba' },

  guide: { en: 'Audio guide', ha: 'Jagorar sauti' },
  guideLang: { en: 'Narration', ha: 'Harshen sauti' },
  narratorVoice: { en: 'Voice', ha: 'Murya' },
  minimise: { en: 'Make the guide smaller', ha: 'Rage girman jagorar' },
  expand: { en: 'Show the full guide', ha: 'Nuna cikakkiyar jagorar' },
  captions: { en: 'Captions', ha: 'Rubutun sauti' },
  chapterOf: { en: 'Chapter {n} of {total}: {title}', ha: 'Sashe na {n} cikin {total}: {title}' },
  play: { en: 'Play', ha: 'Fara' },
  pause: { en: 'Pause', ha: 'Dakata' },
  chapter: { en: 'Chapter', ha: 'Sashe' },
  followPage: { en: 'Move the page with the narration', ha: 'Shafin ya bi sautin' },
  haPending: {
    en: 'Hausa narration is being recorded. Playing English for now.',
    ha: 'Ana kan naɗar sautin Hausa. Za a kunna na Turanci a yanzu.',
  },
  audioError: { en: 'The narration could not be played. Try again.', ha: 'Ba a iya kunna sauti ba. Sake gwadawa.' },
} satisfies Record<string, UiString | Record<string, UiString>>;
