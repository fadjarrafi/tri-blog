"use client";

import { type Author } from "@/interfaces/author";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import DateFormatter from "./date-formatter";
import { calculateReadingTime } from "@/lib/readingTime";

type Props = {
  title: string;
  coverImage: string;
  date: string;
  excerpt: string;
  author: Author;
  slug: string;
  content?: string;
};

export function HeroPost({
  title,
  coverImage,
  date,
  excerpt,
  author,
  slug,
  content,
}: Props) {
  const readingTime = calculateReadingTime(content || "");

  return (
    <section className="mb-16 md:mb-24">
      <Link href={`/posts/en/${slug}`} className="block">
        <motion.div
          className="bg-white dark:bg-slate-800 border-2 border-black dark:border-white overflow-hidden"
          whileHover={{
            x: -6,
            y: -6,
            boxShadow: "12px 12px 0px 0px rgba(0,0,0,1)",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          style={{
            boxShadow: "6px 6px 0px 0px rgba(0,0,0,1)",
          }}
        >
          {/* Image */}
          <div className="relative aspect-[21/9] overflow-hidden border-b-2 border-black dark:border-white">
            <Image
              src={coverImage}
              alt={`Cover for ${title}`}
              fill
              className="object-cover"
              priority
            />
            {/* Featured Badge */}
            <div className="absolute top-4 left-4">
              <span className="inline-block px-3 py-1 text-sm font-bold bg-blue-500 text-white border-2 border-black">
                FEATURED
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-block px-2 py-1 text-xs font-bold bg-yellow-300 dark:bg-yellow-400 text-black border border-black">
                {readingTime} MIN READ
              </span>
              <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                <DateFormatter dateString={date} />
              </span>
            </div>

            <h2 className="text-2xl md:text-4xl font-bold mb-4 line-clamp-2">
              {title}
            </h2>

            <p className="text-neutral-700 dark:text-neutral-300 mb-6 line-clamp-2 md:line-clamp-3">
              {excerpt}
            </p>

            {/* Author & Read More */}
            <div className="flex items-center justify-between pt-4 border-t-2 border-black dark:border-white">
              <div className="flex items-center gap-3">
                <img
                  src={author.picture}
                  alt={author.name}
                  className="w-10 h-10 rounded-full border-2 border-black"
                />
                <span className="font-bold">{author.name}</span>
              </div>
              <span className="font-bold flex items-center gap-2">
                Read Article
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  whileHover={{ x: 4 }}
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </motion.svg>
              </span>
            </div>
          </div>
        </motion.div>
      </Link>
    </section>
  );
}
