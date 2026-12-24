export interface SocialLink {
  label: string;
  href: string;
  platform: "github" | "linkedin" | "email";
}

export interface SpeechMessage {
  id: number;
  text: string;
}

export interface SkillGroup {
  category: "Frontend" | "Backend" | "Database" | "Tools";
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  details: string;
  technologies: string[];
  screenshot?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

