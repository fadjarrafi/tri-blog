import { remark } from "remark";
import html from "remark-html";

export type TocItem = {
  id: string;
  text: string;
  level: number;
};

function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function extractTocFromMarkdown(markdown: string): TocItem[] {
  const headingRegex = /^(#{2,4})\s+(.+)$/gm;
  const items: TocItem[] = [];
  let match;

  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    const id = generateSlug(text);

    items.push({ id, text, level });
  }

  return items;
}

export default async function markdownToHtml(markdown: string) {
  // Add IDs to headings in markdown before processing
  const markdownWithIds = markdown.replace(
    /^(#{2,4})\s+(.+)$/gm,
    (match, hashes, text) => {
      const id = generateSlug(text.trim());
      return `${hashes} ${text.trim()} {#${id}}`;
    }
  );

  const result = await remark().use(html).process(markdown);
  let htmlContent = result.toString();

  // Add IDs to heading tags in the HTML output
  htmlContent = htmlContent.replace(
    /<h([2-4])>(.+?)<\/h[2-4]>/g,
    (match, level, text) => {
      const id = generateSlug(text.replace(/<[^>]*>/g, "").trim());
      return `<h${level} id="${id}">${text}</h${level}>`;
    }
  );

  return htmlContent;
}
