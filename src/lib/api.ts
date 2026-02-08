import { Post } from "@/interfaces/post";
import fs from "fs";
import matter from "gray-matter";
import { join } from "path";

export type Locale = "en" | "id";

function getPostsDirectory(locale: Locale) {
  return join(process.cwd(), "_posts", locale);
}

export function getPostSlugs(locale: Locale): string[] {
  const postsDirectory = getPostsDirectory(locale);

  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs.readdirSync(postsDirectory);
}

export function getPostBySlug(slug: string, locale: Locale): Post | null {
  const realSlug = slug.replace(/\.md$/, "");
  const postsDirectory = getPostsDirectory(locale);
  const fullPath = join(postsDirectory, `${realSlug}.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return { ...data, slug: realSlug, content } as Post;
}

export function getAllPosts(locale: Locale = "en"): Post[] {
  const slugs = getPostSlugs(locale);
  const posts = slugs
    .map((slug) => getPostBySlug(slug, locale))
    .filter((post): post is Post => post !== null)
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1));
  return posts;
}

export function hasTranslation(slug: string, locale: Locale): boolean {
  const postsDirectory = getPostsDirectory(locale);
  const fullPath = join(postsDirectory, `${slug}.md`);
  return fs.existsSync(fullPath);
}
