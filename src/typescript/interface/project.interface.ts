export interface ProjectAddInterface {
    title: string;
    overview: string;
    problem_statement: string;
    decision: string;
    key_features: string;
    implements: string;
    outcome: string;
    git_url: string;
    live_url: string;
    stack: string;
    preview: FileList | null;
    isPublic: boolean;
    isProduction: boolean;
} 

export interface ProjectInterface {
    id: number;
    created_at: string;
    title: string;
    overview: string;
    problem_statement: string;
    decisions: string;
    key_features: string;
    tech_implements: string[];
    outcome_roadmap: string;
    git_url: string;
    live_url: string;
    tech_stack: string[];
    preview_image: string;
    isPublic: boolean;
    isProduction: boolean;
} 