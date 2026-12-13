import aboutJson from './about.json'

export interface About {
    title: string;
    content: string;
}

export const ABOUT: About[] = aboutJson;
