// Loads the content that several pages share.
import { getCollection } from 'astro:content';
import { parse } from 'yaml';
import { compiledContent as newsHtml } from './content/news.md';
import experienceText from './content/experience.yaml?raw';
import educationText from './content/education.yaml?raw';
import { previewPapers, previewExperience } from './site';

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

// The home page previews the three entries named in src/site.ts, in that order. Fails loudly
// if a name is unknown, repeated, or the list is not exactly three, so typos never silently drop a preview.
function previews<T>(items: T[], names: string[], nameOf: (item: T) => string, setting: string): T[] {
  if (names.length !== 3) throw new Error(`${setting} must name exactly 3 entries, got ${names.length}: ${names.join(', ')}`);
  return names.map((name) => {
    const found = items.filter((item) => nameOf(item) === name);
    if (found.length !== 1) throw new Error(`${setting}: "${name}" matches ${found.length} entries (expected 1). Check the name in src/site.ts.`);
    return found[0];
  });
}

export const paperPreviews = previews(papers, previewPapers, (p) => p.id.split('/')[0], 'previewPapers');
export const experiencePreviews = previews(experience, previewExperience, (r) => r.place, 'previewExperience');
