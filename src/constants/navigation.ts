import type { FooterSection, NavLinkItem } from "@src/types/navigation";

export const NAV_LINKS: NavLinkItem[] = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "/about",
    label: "Company",
    subItems: [
      {
        href: "/about",
        label: "About Us",
        description: "Our story, engineering leadership, and nationwide presence since 2012.",
        hasRightArrow: true,
      },
      {
        href: "/process",
        label: "Our Process",
        description: "How we execute preventive, predictive, and corrective maintenance.",
        hasRightArrow: true,
      },
      {
        href: "/clients",
        label: "Our Clients",
        description: "Enterprise, healthcare, industrial, and public-sector partners.",
        hasRightArrow: true,
      },
      {
        href: "/careers",
        label: "Careers",
        description: "Join our certified field engineering and operations teams.",
        hasRightArrow: true,
      },
      {
        href: "/faq",
        label: "FAQ",
        description: "Answers on SLAs, generator O&M, HVAC, and fleet care.",
        hasRightArrow: true,
      },
    ],
  },
  {
    href: "/services",
    label: "Services",
    isMegaMenu: true,
    subItems: [
      {
        href: "/services",
        label: "All Services",
        description: "Complete overview of MP Facilities engineering & maintenance divisions.",
        hasRightArrow: true,
      },
      {
        href: "/services/air-conditioner-services",
        label: "Air-Conditioner Services",
        description:
          "Central AC, Chillers, Split & Window units, Coldroom & Mortuary installation and maintenance.",
        image: "/images/services/ac-servicing.jpeg",
        hasRightArrow: true,
      },
      {
        href: "/services/generator-services",
        label: "Generator Services",
        description:
          "20kVA to 1000kVA diesel generator sales, routine, preventive & corrective O&M contracts.",
        image: "/images/services/generator-services.jpeg",
        hasRightArrow: true,
      },
      {
        href: "/services/mp-x-motor-services",
        label: "MP-X Motor Services",
        description:
          "Preventive fleet maintenance, diagnostics, ignition, chassis, A/C & collision repairs.",
        image: "/images/services/motor-servicing.jpeg",
        hasRightArrow: true,
      },
    ],
  },
  {
    href: "/portfolio",
    label: "Portfolio",
  },
  {
    href: "/blog",
    label: "Blog",
  },
  {
    href: "/contact",
    label: "Contact",
  },
];

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: "Services",
    links: [
      { href: "/services", label: "All Services" },
      { href: "/services/air-conditioner-services", label: "Air-Conditioner Services" },
      { href: "/services/generator-services", label: "Generator Services" },
      { href: "/services/mp-x-motor-services", label: "MP-X Motor Services" },
      { href: "/process", label: "Our Process" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/clients", label: "Our Clients" },
      { href: "/portfolio", label: "Our Portfolio" },
      { href: "/careers", label: "Careers" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/book-service", label: "Book a Service" },
      { href: "/blog", label: "Engineering Blog" },
      { href: "/contact", label: "Lagos — Lekki HQ" },
      { href: "/contact", label: "Abuja — Mabuchi" },
      { href: "/contact", label: "24/7 Emergency Help" },
    ],
  },
];
