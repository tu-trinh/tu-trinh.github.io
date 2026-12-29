// Loads the content that several pages share.
import { getCollection } from 'astro:content';
import { parse } from 'yaml';
import newsText from './content/news.yaml?raw';
import experienceText from './content/experience.yaml?raw';
import educationText from './content/education.yaml?raw';

export interface NewsItem { date: string; text: string; url?: string }
export interface Role { place: string; role: string; dates: string; description?: string }

export const news: NewsItem[] = parse(newsText);
export const experience: Role[] = parse(experienceText);
export const education: Role[] = parse(educationText);

export const papers = (await getCollection('papers')).sort((a, b) => a.data.order - b.data.order);
export const posts = (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
