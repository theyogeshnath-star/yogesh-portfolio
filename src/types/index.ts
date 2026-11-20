export interface Profile {
  name: string;
  shortName: string;
  role: string;
  subtitles: string[];
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  avatar: string;
  resumeUrl: string;
  availability: string;
  experienceYears: string;
  domainsCount: number;
  summary: string;
  philosophy: string;
  stats: {
    label: string;
    value: string;
    description: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  client?: string | null;
  domain: string;
  period: string;
  duration: string;
  badge?: string;
  shortDescription: string;
  expandedOverview?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  organization: string;
  client?: string | null;
  domain: string;
  timeline: string;
  duration?: string;
  featured: boolean;
  badge: string;
  category: string;
  summary: string;
  businessProblem: string;
  solution: string;
  architecture: {
    pattern: string;
    flow: {
      step: string;
      detail: string;
    }[];
    infrastructure: string;
  };
  technologies: string[];
  myContribution: string[];
  resultsAndValue: string[];
  keyMetrics: {
    label: string;
    value: string;
  }[];
}

export type AcademyType = 'certification' | 'learning';

export interface CertificationItem {
  id: string;
  name: string;
  type?: AcademyType;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  verifyUrl?: string;
  mediaType?: 'image' | 'pdf' | 'none';
  mediaUrl?: string;
  skills?: string[];
  description?: string;
  highlights?: string[];
  bullet?: string;
}

export interface SkillItem {
  name: string;
  level: string;
  highlight?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  badge: string;
  icon: string;
  skills: SkillItem[];
}

export interface RagPillar {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  metrics: string;
}

export interface RagData {
  title: string;
  subtitle: string;
  description: string;
  pillars: RagPillar[];
  llmEcosystem: {
    category: string;
    items: string[];
  }[];
}

export interface AgenticPattern {
  name: string;
  framework: string;
  tag: string;
  description: string;
  features: string[];
}

export interface AgentRosterItem {
  agent: string;
  role: string;
  duty: string;
}

export interface AgenticData {
  title: string;
  subtitle: string;
  description: string;
  patterns: AgenticPattern[];
  agentRoster: AgentRosterItem[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  graduationDate: string;
  grade: string;
  highlights: string[];
}

export interface NavNode {
  id: string;
  targetId: string;
  num: string;
  code: string;
  title: string;
  subtitle: string;
  icon: string;
  accent: string;
  xPercent: number; // desktop coordinate
  yPercent: number;
}
