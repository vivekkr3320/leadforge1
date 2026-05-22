// src/lib/generateDemoLeads.ts
import { Lead } from "@/types/lead";

const firstNames = [
  "Amit",
  "Rahul",
  "Priya",
  "Neha",
  "Arjun",
  "Vikram",
  "Karan",
];

const companyPrefixes = [
  "Nova",
  "Pixel",
  "Titan",
  "Urban",
  "Skyline",
  "Alpha",
  "Metro",
];

const companySuffixes = [
  "Solutions",
  "Media",
  "Technologies",
  "Labs",
  "Systems",
  "Agency",
  "Traders",
];

export function generateDemoLeads(
  businessType: string,
  location: string
): Lead[] {
  return Array.from({ length: 20 }).map((_, index) => {
    const firstName =
      firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName =
      firstNames[Math.floor(Math.random() * firstNames.length)]; // reuse list for simplicity
    const fullName = `${firstName} ${lastName}`;
    const prefix =
      companyPrefixes[Math.floor(Math.random() * companyPrefixes.length)];
    const suffix =
      companySuffixes[Math.floor(Math.random() * companySuffixes.length)];
    const companyName = `${location} ${prefix} ${suffix}`;
    const employees = Math.floor(Math.random() * 500) + 10;
    const jobTitle = generateJobTitle(businessType);

    return {
      id: index + 1,
      firstName,
      lastName,
      fullName,
      company: companyName,
      email: `contact${index}@${prefix.toLowerCase()}${suffix.toLowerCase()}.com`,
      website: `www.${prefix.toLowerCase()}${suffix.toLowerCase()}.com`,
      jobTitle,
      location,
      industry: businessType,
      employees,
      verified: Math.random() > 0.3,
      confidence: Math.floor(Math.random() * 40) + 60,
      linkedin: `https://linkedin.com/in/${firstName.toLowerCase()}-${lastName.toLowerCase()}`,
      size: `${employees}+`,
    };
  });
}

function generateJobTitle(businessType: string): string {
  const titlesMap: Record<string, string[]> = {
    "marketing agency": ["Founder", "Creative Director", "SEO Manager"],
    "gym": ["Owner", "Fitness Coach", "Operations Manager"],
    "trader": ["Managing Director", "Procurement Head", "Sales Executive"],
    "restaurant": ["Restaurant Owner", "Operations Lead", "Marketing Head"],
    "lawyer": ["Partner", "Senior Associate", "Legal Advisor"],
    "dentist": ["Chief Dentist", "Orthodontist", "Practice Manager"],
    "ecommerce": ["Founder", "Product Manager", "Growth Lead"],
    "startup": ["CEO", "CTO", "Co‑Founder"],
    "consultant": ["Principal Consultant", "Senior Analyst", "Engagement Manager"],
  };
  const options = titlesMap[businessType.toLowerCase()] || ["Director", "Manager", "Lead"];
  return options[Math.floor(Math.random() * options.length)];
}
