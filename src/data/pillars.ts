import type { Language } from './translations';

type L3 = Record<Language, string>;

export interface Pillar {
  id: string;
  youtubeId?: string;
  videoTitle?: string;
  place: L3;
  title: L3;
  text: L3;
}

/** The mandate pillars, each backed by a documentary film on the official YouTube channel. */
export const PILLARS: Pillar[] = [
  {
    id: 'youth',
    youtubeId: 'eZAZ2abgySo',
    videoTitle: 'Hon. Betara disbursed grants to Overall Youth Group, Team Betara, and Betara Old Boys',
    place: { en: 'Constituency-wide', ha: 'Dukkan Mazaba', bura: 'Mazaba Shan' },
    title: { en: 'Youth Empowerment & Capital Grants', ha: 'Karfafa Matasa da Tallafin Jari', bura: 'Dlar Maɗankyeri ka Kwaba ar Baɗita' },
    text: {
      en: 'Disbursing direct entrepreneurial grants, operational tools, and technology equipment to ensure thousands of youth establish thriving businesses.',
      ha: 'Mun raba tallafin jari da kayan aiki ga kungiyoyin matasa domin su dogara da kansu kuma su gina gaba mai albarka.',
      bura: "Na kwaba ar baɗita, kayan kǝthlǝr, ka fasaha ga maɗankyeri dubu hang don da namta sana'a mai duna ka ɓɗaku.",
    },
  },
  {
    id: 'agriculture',
    youtubeId: 'jCjciakj120',
    videoTitle: 'Constituency empowered with agricultural support and entrepreneurial grants by Hon. Betara',
    place: { en: 'Biu & Bayo', ha: 'Biu da Bayo', bura: 'Biu ka Bayo' },
    title: { en: 'Agricultural Modernisation & Grants', ha: 'Noman Zamani da Tallafin Manoma', bura: 'Bilin Faku ka Kwaba ar Mjir Faku' },
    text: {
      en: 'Delivering mechanised farming inputs, fertiliser consignments, and irrigation grants to empower farming families and sustain food security.',
      ha: 'Samar da takin zamani, kayan aikin gona na zamani da tallafin kudi domin wadata manoman mu da tabbatar da wadar abinci.',
      bura: 'Sǝnta injin ar faku, munya ar ɓɗaku, ka kayan faku na zamani don dlar mjir faku ka wadata susǝma akwa Southern Borno.',
    },
  },
  {
    id: 'women',
    youtubeId: '0xuEr2d4OCw',
    videoTitle: 'MBA Empowerment Programme, Day 4',
    place: { en: 'All four LGAs', ha: 'Kananan Hukumomi 4', bura: 'LGA Nfwar' },
    title: { en: 'Women’s Economic Mobilisation', ha: "Tallafin Mata da Sana'o'in Dogaro da Kai", bura: 'Dlar Mwanki ka Paktǝkǝr ar Kasuwa' },
    text: {
      en: 'Backing women-led small enterprises with zero-interest business grants, sewing machinery, and cooperative capital across every community.',
      ha: "Mun bada tallafi ga mata don gina al'umma mai karfi, jari mara ruwa da sana'o'in dogaro da kai, kuma za mu dore a kai.",
      bura: 'Na kwaba ar baɗita kula riɓa, injin ndǝɓwa, ka kayan sarrafa susǝma ga mwanki ar paktǝkǝr don dlar mjir ki ka bunka gǝna.',
    },
  },
  {
    id: 'bayo',
    youtubeId: 'G8So3uDdWlI',
    videoTitle: 'Betara: Changing the landscape of Bayo LGA, Borno',
    place: { en: 'Bayo LGA', ha: 'Karamar Hukumar Bayo', bura: 'Bayo LGA' },
    title: { en: 'Roads, Lighting & Township Works', ha: 'Sauya Fasalin Karkara da Hanyoyin Mota', bura: 'Namta Lakuyeri ka Haske ar Sola' },
    text: {
      en: 'Building the 12.5 km Guaya road, more than 900 standalone solar streetlights, modern township markets, and new security headquarters.',
      ha: 'Sauya fasalin Karamar Hukumar Bayo ta hanyar gina hanyar Guaya mai tsawon kilomita 12.5, hasken wutar sola sama da 900 da sabbin kasuwanni.',
      bura: 'Namta lakur Guaya ar kilomita 12.5, haske ar sola sama da 900, ka kasukuyeri na zamani akwa Bayo LGA.',
    },
  },
  {
    id: 'education',
    youtubeId: 'MGB7yEhbtOQ',
    videoTitle: 'Betara: Revitalising knowledge, the transformation of Ramat Polytechnic laboratories',
    place: { en: 'Ramat Polytechnic & schools', ha: 'Manyan Makarantu', bura: 'Mbwa Kǝrata' },
    title: { en: 'Science Laboratories & Academic Renewal', ha: 'Inganta Ilimin Kimiyya da Dakunan Gwaje-gwaje', bura: 'Bilin Dakunan Kimiyya ka Mbwa Kǝrata' },
    text: {
      en: 'Modernising polytechnic science laboratories, building model schools, and funding student scholarships.',
      ha: "Farfad'o da dakunan gwaje-gwajen kimiyya a manyan makarantu, gina mega model schools da samar da kudin tallafin karatu ga dalibai.",
      bura: 'Namta dakunan kimiyya na zamani, mega schools, ka dlar maɗankyerimwa ka kwaba ar kǝrata don da sǝnda ilimi mai duna.',
    },
  },
  {
    id: 'shani',
    youtubeId: '3tta0G6mY8s',
    videoTitle: 'Betara: The architect of change, Shani Local Government Area',
    place: { en: 'Shani LGA', ha: 'Karamar Hukumar Shani', bura: 'Shani LGA' },
    title: { en: 'Water Schemes & Township Infrastructure', ha: 'Manyan Rijiyoyin Burtsatse da Ayyukan Shani', bura: 'Jǝbayeri Ola ar Yimi ka Kǝthlǝrayeri akwa Shani' },
    text: {
      en: 'Solar-powered water schemes, township bridges, and public works across every ward of Shani LGA.',
      ha: "Samar da manyan rijiyoyin burtsatse masu aiki da sola, gadojin karkara da ayyukan ci gaban al'umma a dukkan mazabun Karamar Hukumar Shani.",
      bura: "Namta jǝbayeri ola ar yimi ka sola, gadoji, ka manyan kǝthlǝrayeri akwa kowani di ar Shani LGA don dlar al'umma.",
    },
  },
];

/** The covenant film, presented on its own as the page's central statement. */
export const COVENANT = {
  youtubeId: 'qFJbl07aitc',
  quote: {
    en: 'Come rain, come shine, my people come first.',
    ha: "Ruwa ko rana, jama'ata ne a gaba.",
    bura: 'Yimir hyel ko pchi, mjirna ata akǝma.',
  },
  text: {
    en: 'A covenant kept with the people of Southern Borno across five assemblies.',
    ha: "Alkawarin wakilci da muka dade muna gudanarwa cikin zango biyar na sadaukarwa ga al'umma.",
    bura: "Alkawal ar kǝthlǝr ar majalisa akwa zangoyeri ntǝfu don dlar al'umma ka duna.",
  },
};

export const CLOSING = {
  title: { en: 'Of the people, for the people', ha: "Daga Jama'a, Don Jama'a", bura: 'Ar Mji, Don Mji' },
  text: {
    en: 'He has done the work: a leader of the people, by the people, and for the people. The milestones are delivered, and the greatest chapters are yet to come.',
    ha: "Ya tabbatar da kyakkyawan aiki: shugaba na gaskiya daga jama'a, tare da jama'a, kuma don jama'a. Ayyukan tarihi sun bayyana, kuma alherin gaba ya fi na baya yawa.",
    bura: 'Ta kǝ hara kǝthlǝr-ni: kuhyi ar jiri ar mji, ka mji, don mji. Kǝthlǝrayeri ɓɗaku ka duna kǝ kuri—ka alheri mai hang ata akǝma.',
  },
};
