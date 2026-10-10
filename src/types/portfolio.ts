export type ProjectStatus = 'Implemented' | 'Prototype' | 'In Progress' | 'Research' | 'Concept' | 'Training Simulation';
export type ProjectVisibility = 'published' | 'draft' | 'archived';
export type ProjectCategory = 
  | 'Embedded Systems' 
  | 'Electronics & Hardware' 
  | 'Robotics & Automation' 
  | 'AI & Computer Vision' 
  | 'Web & System Development' 
  | 'Research & Thesis'
  | 'Academic Project'
  | 'Graphic Design & Editorial'
  | 'Virtual Assistance & Customer Support'
  | 'Property Management & Guest Experience';

export interface ComponentSpec {
  name: string;
  category: 'Hardware' | 'Software' | 'Sensor' | 'Actuator' | 'Microcontroller' | 'Database' | 'Interface';
  purpose: string;
  details?: string;
}

export interface CodeSnippet {
  title: string;
  language: string;
  code: string;
  explanation?: string;
}

export interface ProjectImage {
  url: string;
  caption: string;
  alt: string;
  /** When set, links the gallery preview to the full PDF or source file. */
  documentUrl?: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  fullDescription: string;
  category: ProjectCategory;
  tags: string[];
  status: ProjectStatus;
  timeframe: string;
  role: string;
  teamDetails: string;
  featured: boolean;
  visibility: ProjectVisibility;
  
  // Detailed Case Study Sections
  problemStatement: string;
  objectives: string[];
  myContributions: string[];
  systemArchitectureDescription: string;
  architectureDiagram?: {
    type: 'hardware-software' | 'cv-pipeline' | 'web-stack' | 'sensor-actuator';
    nodes: { id: string; label: string; type: 'sensor' | 'mcu' | 'logic' | 'actuator' | 'ui' | 'cloud' | 'model' }[];
    connections: { from: string; to: string; label?: string }[];
  };
  components: ComponentSpec[];
  technicalImplementation: string;
  codeSnippets?: CodeSnippet[];
  challengesAndDecisions: { challenge: string; decision: string; outcome: string }[];
  testingAndValidation: string;
  resultsAndLimitations: {
    implemented: string[];
    tested: string[];
    limitations: string[];
    futureWork: string[];
  };
  lessonsLearned: string[];
  
  // Links & Media
  demoUrl?: string;
  sourceUrl?: string;
  docUrl?: string;
  images: ProjectImage[];
}

export interface SkillItem {
  name: string;
  category: string;
  description: string;
  relatedProjects?: string[];
  level?: 'Advanced' | 'Proficient' | 'Working Knowledge' | 'Exploratory';
  verified: boolean;
}

export interface SkillCategoryGroup {
  category: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  type: 'Internship' | 'Technical Work' | 'Freelance' | 'Employment';
  timeframe: string;
  location: string;
  summary: string;
  responsibilities: string[];
  toolsAndTech: string[];
  keyAccomplishments: string[];
  relatedProjects?: string[];
  verified: boolean;
  notes?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  event: string;
  organizer: string;
  year: string;
  position: string;
  projectTitle: string;
  description: string;
  certificateAvailable: boolean;
  verified: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  timeframe: string;
  location: string;
  highlights: string[];
  thesisTitle?: string;
  thesisDescription?: string;
}

export interface EngineeringNote {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  category: string;
  tags: string[];
  content: string;
  published: boolean;
}

export interface CharacterReference {
  name: string;
  role: string;
  contact: string;
  email: string;
  location: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  degree: string;
  shortBio: string;
  headline: string;
  aboutText: string[];
  philosophyText: string[];
  email: string;
  phone?: string;
  address?: string;
  location: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  resumeFileName: string;
  resumeAvailable: boolean;
  availabilityStatus: string;
  directorsLister?: string[];
  competitions?: string[];
  characterReferences?: CharacterReference[];
}
