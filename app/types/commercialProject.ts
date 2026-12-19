export interface CommercialProject {
    id: number;
    title: string;
    bajada?: string;
    roles?: string;
    slug: string;
    category: string;
    year: number;
    duration?: number;
    country: string;
    status?: string;
    description: string;
    mediaOutlet: string;
    mainImage?: string;
    urlToItem?: string;
    embedUrl?: string;
}
;