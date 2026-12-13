export interface NavSubItem {
  href: string;
  label: string;
  description?: string;
  badge?: string;
  image?: string;
  hasRightArrow?: boolean;
}

export interface NavLinkItem {
  href: string;
  label: string;
  isMegaMenu?: boolean;
  subItems?: NavSubItem[];
}

export interface FooterLink {
  href: string;
  label: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

