// src/lib/industryTemplates.ts
/**
 * Templates for generating company names based on industry (business type).
 * Use placeholders {city} and {keyword} which will be replaced.
 */
export const industryTemplates: Record<string, string[]> = {
  "marketing agency": [
    "{city} {keyword} Media",
    "{keyword} {city} Agency",
    "{city} {keyword} Labs",
    "{keyword} Branding Studio",
    "{city} {keyword} Solutions"
  ],
  gym: [
    "{city} {keyword} Club",
    "{keyword} Fitness Studio",
    "{city} {keyword} Center",
    "{keyword} Strength Club",
    "{city} {keyword} Lab"
  ],
  restaurant: [
    "{city} {keyword} Bistro",
    "{keyword} Kitchen",
    "{city} {keyword} Grill",
    "{keyword} Eatery",
    "{city} {keyword} Dine"
  ],
  lawyer: [
    "{city} {keyword} Law",
    "{keyword} Legal Services",
    "{city} {keyword} Attorneys",
    "{keyword} & Partners",
    "{city} {keyword} Chambers"
  ],
  dentist: [
    "{city} {keyword} Dental",
    "{keyword} Dental Care",
    "{city} {keyword} Smiles",
    "{keyword} Oral Health",
    "{city} {keyword} Clinic"
  ],
  ecommerce: [
    "{city} {keyword} Store",
    "{keyword} Online",
    "{city} {keyword} Marketplace",
    "{keyword} Shop",
    "{city} {keyword} Goods"
  ],
  startup: [
    "{city} {keyword} Labs",
    "{keyword} Ventures",
    "{city} {keyword} Innovations",
    "{keyword} Hub",
    "{city} {keyword} Co"
  ],
  consultant: [
    "{city} {keyword} Consulting",
    "{keyword} Advisory",
    "{city} {keyword} Partners",
    "{keyword} Solutions",
    "{city} {keyword} Group"
  ]
};
