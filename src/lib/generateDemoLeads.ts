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

    const prefix =
      companyPrefixes[Math.floor(Math.random() * companyPrefixes.length)];

    const suffix =
      companySuffixes[Math.floor(Math.random() * companySuffixes.length)];

    const companyName = `${location} ${prefix} ${suffix}`;

    return {
      id: index + 1,
      company: companyName,
      name: firstName,
      role: businessType,
      email: `contact${index}@${prefix.toLowerCase()}${suffix.toLowerCase()}.com`,
      website: `www.${prefix.toLowerCase()}${suffix.toLowerCase()}.com`,
      location,
      industry: businessType,
      employees: Math.floor(Math.random() * 500) + 10,
      verified: Math.random() > 0.3,
      confidence: Math.floor(Math.random() * 40) + 60,
    };
  });
}
