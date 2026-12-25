import type { BlogFaqItem } from './approved-blog';

export function decodeBasicEntities(text?: string): string;
export function normalizeFaqMatchText(text?: string): string;
export function formatBlogHtml(html?: string): string;
export function reconcileBlogFaqs(
  faqArray: BlogFaqItem[] | undefined,
  articleHtml?: string
): {
  inHtmlFaqs: BlogFaqItem[];
  fallbackFaqs: BlogFaqItem[];
  schemaFaqs: BlogFaqItem[];
};
