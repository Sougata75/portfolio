export interface EducationImage {
  src: string;
  alt: string;
  caption: string;
}

export interface EducationMilestone {
  year: string;
  degree: string;
  level: string;
  institution: string;
  location: string;
  highlight?: string;
  description: string;
  tags: string[];
  images: EducationImage[];
}