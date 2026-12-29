// Loads the content that several pages share.
import { getCollection } from 'astro:content';
import { parse } from 'yaml';
import { compiledContent as newsHtml } from './content/news.md';
import experienceText from './content/experience.yaml?raw';
import educationText from './content/education.yaml?raw';

export interface NewsItem { date: string; html: string }
export interface Role { place: string; role: string; dates: string; description?: string }

// news.md is one page of Markdown. Each "## date" heading starts a new item.
const [, ...newsParts] = (await newsHtml()).split(/<h2[^>]*>(.*?)<\/h2>/s);
export const news: NewsItem[] = [];
for (let i = 0; i < newsParts.length; i += 2) news.push({ date: newsParts[i], html: newsParts[i + 1] });

export const experience: Role[] = parse(experienceText);
export const education: Role[] = parse(educationText);

export const papers = (await getCollection('papers')).sort((a, b) => +b.data.released - +a.data.released);
export const posts = (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
