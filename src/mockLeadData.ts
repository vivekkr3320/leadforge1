export type Lead = {
  id: string;
  company: string;
  name: string;
  email: string;
  verified: boolean;
  size: string;
  linkedin: string;
  businessType?: string;
  location?: string;
};

export const mockLeads: Lead[] = [
  {
    id: "1",
    company: "Acme Corp",
    name: "John Doe",
    email: "john.doe@acme.com",
    verified: true,
    size: "100-200",
    linkedin: "https://linkedin.com/in/johndoe",
    businessType: "Marketing Agency",
    location: "San Francisco",
  },
  {
    id: "2",
    company: "Beta LLC",
    name: "Jane Smith",
    email: "jane.smith@beta.com",
    verified: false,
    size: "50-100",
    linkedin: "https://linkedin.com/in/janesmith",
    businessType: "SaaS Provider",
    location: "New York",
  },
  {
    id: "3",
    company: "Gamma Inc",
    name: "Carlos Ruiz",
    email: "carlos.ruiz@gamma.com",
    verified: true,
    size: "200-500",
    linkedin: "https://linkedin.com/in/carlosruiz",
    businessType: "E-commerce",
    location: "Chicago",
  },
  // Add more mock leads as needed
];
