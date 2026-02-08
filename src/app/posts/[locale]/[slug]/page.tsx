import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts, getPostBySlug, hasTranslation, Locale } from "@/lib/api";
import markdownToHtml, { extractTocFromMarkdown } from "@/lib/markdownToHtml";
import { calculateReadingTime } from "@/lib/readingTime";
import Container from "@/app/_components/container";
import Header from "@/app/_components/header";
import { PostBody } from "@/app/_components/post-body";
import { PostHeader } from "@/app/_components/post-header";
import { TableOfContents } from "@/app/_components/table-of-contents";

export const dynamicParams = true;

type Props = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

const locales: Locale[] = ["en", "id"];

function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export default async function Post({ params }: Props) {
  const resolvedParams = await params;
  const { locale, slug } = resolvedParams;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const post = getPostBySlug(slug, locale);

  if (!post) {
    notFound();
  }

  const content = await markdownToHtml(post.content || "");
  const tocItems = extractTocFromMarkdown(post.content || "");
  const readingTime = calculateReadingTime(post.content || "");

  // Check if translation exists
  const otherLocale: Locale = locale === "en" ? "id" : "en";
  const translationExists = hasTranslation(slug, otherLocale);

  const switchLabel =
    locale === "en" ? "Baca dalam Bahasa Indonesia" : "Read in English";

  return (
    <main>
      <Container>
        <Header />
        <article className="mb-32">
          <PostHeader
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
            author={post.author}
            readingTime={readingTime}
          />

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Table of Contents - Left Side */}
            <aside className="hidden lg:block lg:w-64 flex-shrink-0">
              <TableOfContents
                items={tocItems}
                translationLink={
                  translationExists
                    ? { href: `/posts/${otherLocale}/${slug}`, label: switchLabel }
                    : undefined
                }
              />
            </aside>

            {/* Content - Right Side */}
            <div className="flex-1 min-w-0">
              {/* Mobile Language Switcher */}
              {translationExists && (
                <div className="lg:hidden mb-8 p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg">
                  <Link
                    href={`/posts/${otherLocale}/${slug}`}
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {switchLabel}
                  </Link>
                </div>
              )}

              <PostBody content={content} />
            </div>
          </div>
        </article>
      </Container>
    </main>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const { locale, slug } = resolvedParams;

  if (!isValidLocale(locale)) return {};

  const post = getPostBySlug(slug, locale);

  if (!post) return {};

  const title = `${post.title} | DIYPROJECTLABS`;

  return {
    title,
    openGraph: {
      title,
      images: [post.ogImage.url],
    },
  };
}

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    const posts = getAllPosts(locale);
    for (const post of posts) {
      params.push({ locale, slug: post.slug });
    }
  }

  return params;
}
