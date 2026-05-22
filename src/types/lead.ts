export interface Lead {
  id: number;

  firstName: string;
  lastName: string;
  fullName: string;

  company: string;

  email: string;
  website: string;

  jobTitle: string;

  location: string;
  industry: string;

  employees: number;

  verified: boolean;

  confidence: number;

  linkedin: string;
  size: string;
}
