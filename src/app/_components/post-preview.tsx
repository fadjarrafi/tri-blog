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
  index?: number;
};

export function PostPreview({
  title,
  coverImage,
  date,
  excerpt,
  author,
  slug,
  content,
  index = 0,
}: Props) {
  const readingTime = calculateReadingTime(content || "");

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="h-full"
    >
      <Link href={`/posts/en/${slug}`} className="block h-full">
        <motion.div
          className="bg-white dark:bg-slate-800 border-2 border-black dark:border-white overflow-hidden h-full flex flex-col"
          whileHover={{
            x: -4,
            y: -4,
            boxShadow: "8px 8px 0px 0px rgba(0,0,0,1)",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          style={{
            boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)",
          }}
        >
          {/* Image */}
          <div className="relative aspect-[16/9] overflow-hidden border-b-2 border-black dark:border-white flex-shrink-0">
            <Image
              src={coverImage}
              alt={`Cover for ${title}`}
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-5 flex flex-col flex-grow">
            {/* Reading time badge */}
            <div className="mb-3">
              <span className="inline-block px-2 py-1 text-xs font-bold bg-yellow-300 dark:bg-yellow-400 text-black border border-black">
                {readingTime} MIN READ
              </span>
            </div>

            <h3 className="text-xl font-bold mb-2 line-clamp-2 h-14">
              {title}
            </h3>

            <div className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-3">
              <DateFormatter dateString={date} />
            </div>

            <p className="text-neutral-700 dark:text-neutral-300 line-clamp-2 text-sm flex-grow">
              {excerpt}
            </p>

            {/* Author & Read More */}
            <div className="mt-4 pt-4 border-t-2 border-black dark:border-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src={author.picture}
                  alt={author.name}
                  className="w-8 h-8 rounded-full border border-black"
                />
                <span className="text-sm font-bold">{author.name}</span>
              </div>
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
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
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.article>
  );
}
