export type Category =
  | "Philippines"
  | "International Travel"
  | "Family Travel"
  | "Food and Culture"
  | "Gaming Journeys"
  | "Budget Travel"
  | "Personal Reflections"
  | "Lifestyle";

export interface ArticleImage {
  src: string;
  alt: string;
  caption?: string;
  dimensions: string;
}

/**
 * Rich content blocks for sections that need more than plain paragraphs.
 * Text fields support light inline formatting: **bold** and [link text](/path).
 */
export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; caption: string; columns: string[]; rows: string[][] }
  | { type: "facts"; items: { label: string; value: string }[] }
  | { type: "image"; image: ArticleImage }
  | { type: "note"; title?: string; text: string };

export interface ArticleSection {
  heading: string;
  /** Plain paragraphs rendered first. */
  paragraphs: string[];
  /** Optional rich blocks rendered after `paragraphs`, before `image`. */
  blocks?: ContentBlock[];
  image?: ArticleImage;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Article {
  title: string;
  seoTitle: string;
  metaDescription: string;
  slug: string;
  /** Route section the article lives under, e.g. "travel-stories" */
  basePath: "travel-stories" | "gaming-journeys";
  excerpt: string;
  destination: string;
  country: string;
  travelDate: string;
  travelYear: number;
  publishedDate: string; // ISO placeholder — update on publish
  updatedDate: string; // ISO placeholder — update when edited
  category: Category;
  categories: Category[];
  tags: string[];
  featuredImage: ArticleImage;
  readingTime: number; // minutes
  featured: boolean;
  intro: string[];
  sections: ArticleSection[];
  /** Show a linked table of contents after the intro (good for long guides). */
  showToc?: boolean;
  /** Optional H2 for the reflection box; defaults to an eyebrow-only "Looking back". */
  reflectionHeading?: string;
  reflection: string[];
  faqs: Faq[];
  related: string[]; // slugs
}

export const articleUrl = (a: Pick<Article, "basePath" | "slug">) =>
  `/${a.basePath}/${a.slug}`;
