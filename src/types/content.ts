export interface Project {
  number: string; title: string; category: string; summary: string; description: string;
  stack: string[]; slug: string; featured?: boolean; status?: string;
}
export interface Post {
  slug: string; title: string; date: string; excerpt: string; tags: string[];
  readingTime: string; content: string;
}
