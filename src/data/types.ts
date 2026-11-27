export type Language = 'en' | 'ha' | 'bura';

export interface BilingualText {
  en: string;
  ha: string;
  bura?: string;
  [key: string]: string | undefined;
}

export type ProjectCategory = 
  | 'Infrastructure'
  | 'Education'
  | 'Healthcare'
  | 'Water & Energy'
  | 'Commerce'
  | 'Youth & Sports'
  | 'Security'
  | 'Agriculture'
  | 'Empowerment';

export type ProjectStatus = 'Completed' | 'Ongoing' | 'Commissioned';

export type SenatorialDistrict = 
  | 'Biu Federal Division' 
  | 'Bayo Federal Division' 
  | 'Kwaya Kusar Division' 
  | 'Shani Federal Division'
  | 'Borno South'
  | 'Kebbi Central' 
  | 'Kebbi North' 
  | 'Kebbi South';

export interface Project {
  title: BilingualText;
  category: ProjectCategory;
  description: BilingualText;
  status: ProjectStatus;
  ward?: string;
  location?: string;
  metrics?: string;
  year?: string;
  photo?: string;
  photoThumb?: string;
}

export type WorkCategory =
  | 'infrastructure'
  | 'agriculture'
  | 'enterprise'
  | 'legislation'
  | 'grassroots';

export interface WorkGalleryItem {
  id: string;
  category: WorkCategory;
  src: string;
  thumbSrc: string;
  lga: string;
  year: string;
  featured?: boolean;
  aspect: 'landscape' | 'portrait' | 'square';
  title: BilingualText;
  location: BilingualText;
  caption: BilingualText;
}

export interface ConstituencyLGA {
  id: string;
  name: string;
  capital: string;
  senatorialDistrict: SenatorialDistrict;
  description?: BilingualText;
  headquarters: string;
  coordinates: {
    top: string;
    left: string;
  };
  stats?: {
    projectsCount: number;
    solarBoreholes?: number;
    schoolsRenovated?: number;
    roadsKilometers?: string;
    transformers?: number;
  };
  keyProjects: Project[];
}
