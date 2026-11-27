import type { Language } from './translations';

type L3 = Record<Language, string>;

export interface Era {
  id: number;
  start: number;
  end: number | null;
  /** translation key prefix, e.g. era1 → era1Title, era1Desc… */
  key: string;
  portrait: string;
  /** CSS object-position for the arch crop */
  focus: string;
  /** a landscape photograph that needs a wider arch */
  wide?: boolean;
  alt: string;
  /** transparent portrait video (public/assets/video/<name>-android.webm / -iphone.mov) */
  video?: string;
  videoFocus?: string;
  figures: { value: string; label: L3 }[];
}

export const ERAS: Era[] = [
  {
    id: 1,
    start: 2007,
    end: 2011,
    key: 'era1',
    portrait: '/assets/portraits/era_1.webp',
    video: 'era_1',
    videoFocus: '50% 12%',
    focus: '50% 38%',
    alt: 'Rt. Hon. Muktar Betara Aliyu, seated, in a grey kaftan and embroidered cap',
    figures: [
      { value: '1st', label: { en: 'Federal Mandate', ha: 'Zaben Tarayya', bura: 'Wakilci ar Tarayya' } },
      { value: '4', label: { en: 'Local Government Areas', ha: 'Kananan Hukumomi', bura: 'Kananan Hukumomi' } },
      { value: '100%', label: { en: 'Constituency Outreach', ha: "Kula da Al'umma", bura: 'Dlar Mji Shan' } },
    ],
  },
  {
    id: 2,
    start: 2011,
    end: 2015,
    key: 'era2',
    portrait: '/assets/portraits/era_2.webp',
    video: 'era_2',
    videoFocus: '50% 22%',
    focus: '50% 100%',
    alt: 'Rt. Hon. Muktar Betara Aliyu in a red jacket, gesturing as he directs work in the field',
    figures: [
      { value: '45+', label: { en: 'Township Roads', ha: 'Titunan Birane', bura: 'Laku ar Birane' } },
      { value: '120+', label: { en: 'Boreholes Drilled', ha: 'Rijiyoyin Burtsatse', bura: 'Jǝba ar Yimi' } },
      { value: '15k+', label: { en: 'Youth Subsidies', ha: 'Tallafin Matasa', bura: 'Dlar Maɗankyeri' } },
    ],
  },
  {
    id: 3,
    start: 2015,
    end: 2019,
    key: 'era3',
    portrait: '/assets/portraits/era_3.webp',
    video: 'era_3',
    videoFocus: '50% 30%',
    focus: '50% 55%',
    alt: 'Rt. Hon. Muktar Betara Aliyu speaking at a committee table',
    figures: [
      { value: 'Top 3', label: { en: 'Key Committees', ha: 'Kwamitocin Majalisa', bura: 'Kwamitocir Majalisa' } },
      { value: '₦12B+', label: { en: 'Zonal Interventions', ha: 'Ayyukan Yanki', bura: 'Kǝthlǝrayerir Mazaba' } },
    ],
  },
  {
    id: 4,
    start: 2019,
    end: 2023,
    key: 'era4',
    portrait: '/assets/portraits/era_4.webp',
    focus: '50% 4%',
    alt: 'Rt. Hon. Muktar Betara Aliyu smiling, in a sky-blue babban riga',
    figures: [
      { value: '4', label: { en: 'Timely Federal Budgets', ha: 'Kasafin Kudi a Kan Kari', bura: 'Shiri ka Kwaba akwa Saka' } },
      { value: '₦40B+', label: { en: 'Federal Allocations', ha: 'Kudaden Tarayya', bura: 'Kwaba ar Tarayya' } },
    ],
  },
  {
    id: 5,
    start: 2023,
    end: null,
    key: 'era5',
    portrait: '/assets/portraits/era_5.webp',
    focus: '50% 100%',
    alt: 'Rt. Hon. Muktar Betara Aliyu, wearing his national honour medal, in a handshake with a senior dignitary',
    wide: true,
    figures: [
      { value: '5th', label: { en: 'Consecutive Mandate', ha: 'Zango a Jere', bura: 'Zango Ntǝfu akwa Jere' } },
      { value: 'OON', label: { en: 'National Honour', ha: 'Lambar Yabo', bura: 'Seɗa ar Girma' } },
    ],
  },
];
