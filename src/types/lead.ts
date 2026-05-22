export interface Lead {
  id: number;
  company: string;
  firstName: string;
  lastName: string;
  fullName: string;
  jobTitle: string;
  email: string;
  website: string;
  location: string;
  employees: number;
  verified: boolean;
  confidence: number;
  industry: string;
}
