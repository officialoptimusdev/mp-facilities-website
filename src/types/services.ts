export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  summary: string;
  image: string;
  gallery: string[];
  capabilities: string[];
  benefits: ServiceFeature[];
  processSteps?: ServiceFeature[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: "Air Conditioning" | "Diesel Generators" | "Mechanical & Electrical" | "MP-X Motors";
  location: string;
  description: string;
  image: string;
}

