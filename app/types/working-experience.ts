export type EmploymentType = "Full-time" | "Contract" | "Freelance" | "Part-time";

export interface WorkingExperience {
  companyName: string;
  companyLogoUrl: string;
  companyWebsite: string;
  position: string;
  employmentType: EmploymentType;
  startDate: string; // YYYY-MM
  endDate: string | null; // YYYY-MM, or null for current
  achievements: string[];
  stack?: string[];
  scope?: string[];
}
