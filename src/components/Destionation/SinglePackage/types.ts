export interface LuxuryPackage {
    title?: string;
    totalDays?: number;
    price?: string;
    description?: string;
    
    destinations?: {
        city?: string;
        days?: string;
        image?: string;
    }[];
    tripHighlight?: string[];
    activities?: {
        activity?: string;
        image?: string;
    }[];
    inclusions?: string[];
    exclusions?: string[];
    itinerary?: {
        days?: string;
        description?: string;
        title:string;
        photo?: string;
        hotels?:any //eslint-disable-line @typescript-eslint/no-explicit-any
        fineDining?:any //eslint-disable-line @typescript-eslint/no-explicit-any
        links?:{
        text:string;
        url:string;
    }[];
    }[];
    faqs?: {
        question:string
        answer:string
    }[]|undefined
}
