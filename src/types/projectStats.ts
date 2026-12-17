export interface ProjectStats {
    releaseDate?: string;
    users?: string;
    languages?: {
        label: string;
        id: string;
    }[];
}
