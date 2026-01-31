export interface Product {
  id: string;
  name: string;
  model: string;
  image: string;
  description: string;
  features: string[];
  mercadoLivreUrl: string;
}

export interface Software {
  id: string;
  name: string;
  version: string;
  compatibility: string[];
  description: string;
  downloadUrl: string;
  fileSize: string;
  status?: 'available' | 'development';
}

export interface PageContent {
  hero: {
    headline: string;
    subheadline: string;
  };
  sections: {
    whoWeAre: string;
    howItWorks: string[];
    advantages: string[];
  };
}
