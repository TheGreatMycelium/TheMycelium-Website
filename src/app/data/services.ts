import servicesJson from './services.json';

export interface Service {
    title: string;
    besoin: string;
    imageUrl: string;
    features: string[];
    solutions: string[];
}

export const SERVICES: Service[] = servicesJson;
