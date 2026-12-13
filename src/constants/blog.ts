import type { BlogPost } from "@src/types/blog";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "reliable-generator-services-in-nigeria-keeping-your-power-on-with-mp-facilities",
    title: "Reliable Generator Services in Nigeria – Keeping Your Power On with MP Facilities",
    excerpt:
      "In a country where consistent power supply remains essential, learn how structured Routine, Preventive, and Corrective O&M keeps 20kVA–1000kVA diesel generators running reliably.",
    category: "Power & Generators",
    author: "MP Engineering Team",
    date: "October 2025",
    readTime: "4 min read",
    image: "/images/services/generator-services.jpeg",
    content: [
      "In Nigeria, where consistent grid power supply remains a challenge for homes, commercial offices, and industrial plants, having a dependable diesel generator is not a luxury — it is an operational necessity.",
      "At MP Facilities Ltd, we understand the critical role generators play in keeping businesses, healthcare facilities, and industries running smoothly. That is why we offer professional diesel generator sales, repairs, and Operation & Maintenance (O&M) service contracts ranging from 20kVA to 1000kVA.",
      "Our engineering teams are strategically positioned across Nigeria — covering the South-South, South-East, South-West, and Northern regions — ensuring that distance is never a barrier to prompt technical response.",
      "Our structured maintenance program combines Routine Maintenance, Planned Preventive Maintenance (PPM), and Corrective Maintenance. By catching wear early, benchmarking power performance, and managing engine lifecycles, we drastically reduce capital repairs and unscheduled shutdowns while extending your equipment's active lifespan.",
    ],
  },
  {
    slug: "expert-ac-services-for-reliable-cooling-performance",
    title: "Expert AC Services for Reliable Cooling Performance",
    excerpt:
      "Clean, reliable indoor air is essential for comfort and productivity. Discover how precision AC servicing lowers utility bills and prevents costly compressor failures.",
    category: "HVAC & Cooling",
    author: "MP Engineering Team",
    date: "October 2025",
    readTime: "4 min read",
    image: "/images/services/ac-servicing.jpeg",
    content: [
      "At MP Facilities Ltd, we understand that clean, reliable indoor air is essential for both comfort and workplace productivity. Whether you manage a commercial complex, industrial facility, healthcare clinic, or residential property, your air-conditioning system plays a vital role.",
      "Our goal is to ensure your AC system performs at its best all year round — delivering optimal cooling while keeping energy consumption low.",
      "During precision AC servicing, our technicians clean the compressor and condenser coils, check refrigerant/coolant levels, tighten electrical connections, and lubricate moving parts.",
      "We service and install all capacities and categories: Central AC plants, Industrial Chillers, Split Units, Window Units, Coldrooms, and Mortuary refrigeration systems across Nigeria.",
    ],
  },
  {
    slug: "the-effect-of-proper-maintenance-of-air-conditioner",
    title: "The Effect of Proper Maintenance of Your Air Conditioner",
    excerpt:
      "Regular preventive AC maintenance improves energy efficiency, extends equipment lifespan, and ensures cleaner indoor air quality year-round.",
    category: "HVAC & Cooling",
    author: "MP Engineering Team",
    date: "May 2024",
    readTime: "3 min read",
    image: "/images/services/chiller-maintenance.jpeg",
    content: [
      "Your cooling system works hard every day, especially in Nigeria's warm tropical climate. Without scheduled maintenance, dust accumulation and minor mechanical wear force compressors to draw more power while delivering less cooling.",
      "Proper maintenance directly reduces monthly electricity and generator fuel costs by restoring heat-exchange efficiency across evaporator and condenser coils.",
      "Scheduled inspections also eliminate unexpected breakdowns during peak business hours and protect indoor air quality for staff, patients, and guests.",
    ],
  },
  {
    slug: "ac-conditional",
    title: "What Parts Make Up Your Air Conditioner and How They Work Together",
    excerpt:
      "A clear technical guide to the core components of a split and central air-conditioning system — from compressor and condenser to evaporator and expansion valve.",
    category: "Technical Guide",
    author: "MP Engineering Team",
    date: "May 2024",
    readTime: "5 min read",
    image: "/images/blog/ac-diagram.jpeg",
    content: [
      "Having a basic understanding of what parts make up your air conditioner and how they work together helps facility managers spot early warning signs before a minor fault becomes a major repair.",
      "1. Compressor: Located in the outdoor unit, the compressor acts as the heart of the system, pressurizing refrigerant gas and circulating it through the cooling loop.",
      "2. Condenser Coil & Fan: Releases absorbed indoor heat to the outside air, turning hot high-pressure gas into a warm liquid.",
      "3. Expansion Valve: Drops the pressure and temperature of the liquid refrigerant before it enters the indoor unit.",
      "4. Evaporator Coil & Blower: Absorbs heat and humidity from indoor air, circulating crisp, cooled air back into your rooms.",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

