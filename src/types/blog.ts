export interface PostFrontmatter {
  title: string;
  description: string;
  date: string; // ISO
  category: string;
  tags: string[];
  draft?: boolean;
}

export interface PostMeta extends PostFrontmatter {
  slug: string;
  readingTime: string;
}

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export interface Post extends PostMeta {
  content: string; // raw MDX body
  toc: TocItem[];
}
