export interface Project {
    slug: string;
    name: string;
    description: string;
    link: string;
    techStack: string[];
    accentColor: string;
    featuredInfo?: string[];
    extraInfo?: string[];
}
