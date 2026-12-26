import matter from 'gray-matter';
import type { Post } from '../types/content';

const modules = import.meta.glob('../content/blog/*.md', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;

function readingTime(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}

export const posts: Post[] = Object.entries(modules).map(([path, raw]) => {
  const parsed = matter(raw);
  const slug = path.split('/').pop()?.replace(/\.md$/, '') ?? '';
  return {
    slug,
    title: String(parsed.data.title ?? 'Untitled'),
    date: String(parsed.data.date ?? ''),
    excerpt: String(parsed.data.excerpt ?? ''),
    tags: Array.isArray(parsed.data.tags) ? parsed.data.tags.map(String) : [],
    readingTime: readingTime(parsed.content),
    content: parsed.content,
  };
}).sort((a, b) => b.date.localeCompare(a.date));
