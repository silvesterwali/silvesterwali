export type ProjectStatus = "Live" | "Internal / NDA" | "Open source";

export interface ProjectShowcase {
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  outcome: string;
  imageUrl: string;
  imageAlt: string;
  projectUrl?: string;
  codeUrl?: string;
  status: ProjectStatus;
  year?: string;
  role: string;
  technologies: string[];
  scope?: string[];
  note?: string;
}
