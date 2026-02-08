"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Post } from "@/interfaces/post";
import Link from "next/link";
import Image from "next/image";
import DateFormatter from "./date-formatter";
import { calculateReadingTime } from "@/lib/readingTime";

const POSTS_PER_PAGE = 9;

type Props = {
  posts: Post[];
};

export function PostsGrid({ posts }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter posts based on search query
  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return posts;

    const query = searchQuery.toLowerCase();
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query)
    );
  }, [posts, searchQuery]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  // Reset to page 1 when search changes
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  return (
    <section className="mb-32">
      <h1 className="text-5xl md:text-6xl font-bold tracking-tighter leading-tight mb-8">
        All Posts
      </h1>

      {/* Search Bar - Neubrutalism Style */}
      <div className="mb-10">
        <div className="relative inline-block">
          <input
            type="text"
            placeholder="Search posts..."
            value={searchQuery}
            onChange={handleSearch}
            className="w-full md:w-96 px-4 py-3 pl-12 border-2 border-black dark:border-white bg-white dark:bg-slate-800 focus:outline-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] focus:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:focus:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] focus:translate-x-[2px] focus:translate-y-[2px] transition-all"
          />
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-600 dark:text-neutral-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <p className="mt-3 text-sm font-medium">
          {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"} found
        </p>
      </div>

      {/* Posts Grid */}
      {paginatedPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {paginatedPosts.map((post, index) => (
            <PostCard key={post.slug} post={post} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border-2 border-dashed border-neutral-300 dark:border-neutral-700">
          <p className="text-lg font-medium">
            No posts found matching "{searchQuery}"
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </section>
  );
}

function PostCard({ post, index }: { post: Post; index: number }) {
  const readingTime = calculateReadingTime(post.content || "");

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="h-full"
    >
      <Link href={`/posts/en/${post.slug}`} className="block h-full">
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
              src={post.coverImage}
              alt={`Cover for ${post.title}`}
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

            <h2 className="text-xl font-bold mb-2 line-clamp-2 h-14">
              {post.title}
            </h2>

            <div className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-3">
              <DateFormatter dateString={post.date} />
            </div>

            <p className="text-neutral-700 dark:text-neutral-300 line-clamp-2 text-sm flex-grow">
              {post.excerpt}
            </p>

            {/* Read more */}
            <div className="mt-4 pt-4 border-t-2 border-black dark:border-white">
              <span className="font-bold text-sm flex items-center gap-2 group">
                Read Article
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
                  className="inline-block"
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
    </motion.article>
  );
}

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const showEllipsisStart = currentPage > 3;
    const showEllipsisEnd = currentPage < totalPages - 2;

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (showEllipsisStart) {
        pages.push("...");
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) {
          pages.push(i);
        }
      }

      if (showEllipsisEnd) {
        pages.push("...");
      }

      if (!pages.includes(totalPages)) {
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <nav className="flex justify-center items-center gap-3">
      <motion.button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-2 border-2 border-black dark:border-white bg-white dark:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed font-bold"
        whileHover={currentPage !== 1 ? { x: -2, y: -2, boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)" } : {}}
        whileTap={currentPage !== 1 ? { x: 0, y: 0, boxShadow: "0px 0px 0px 0px rgba(0,0,0,1)" } : {}}
        style={{ boxShadow: "2px 2px 0px 0px rgba(0,0,0,1)" }}
        aria-label="Previous page"
      >
        <svg
          className="w-5 h-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </motion.button>

      {getPageNumbers().map((page, index) =>
        page === "..." ? (
          <span
            key={`ellipsis-${index}`}
            className="px-3 py-2 font-bold"
          >
            ...
          </span>
        ) : (
          <motion.button
            key={page}
            onClick={() => onPageChange(page as number)}
            className={`px-4 py-2 border-2 border-black dark:border-white font-bold ${
              currentPage === page
                ? "bg-black dark:bg-white text-white dark:text-black"
                : "bg-white dark:bg-slate-800"
            }`}
            whileHover={
              currentPage !== page
                ? { x: -2, y: -2, boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)" }
                : {}
            }
            whileTap={{ x: 0, y: 0, boxShadow: "0px 0px 0px 0px rgba(0,0,0,1)" }}
            style={{
              boxShadow:
                currentPage === page
                  ? "0px 0px 0px 0px rgba(0,0,0,1)"
                  : "2px 2px 0px 0px rgba(0,0,0,1)",
            }}
          >
            {page}
          </motion.button>
        )
      )}

      <motion.button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-2 border-2 border-black dark:border-white bg-white dark:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed font-bold"
        whileHover={currentPage !== totalPages ? { x: -2, y: -2, boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)" } : {}}
        whileTap={currentPage !== totalPages ? { x: 0, y: 0, boxShadow: "0px 0px 0px 0px rgba(0,0,0,1)" } : {}}
        style={{ boxShadow: "2px 2px 0px 0px rgba(0,0,0,1)" }}
        aria-label="Next page"
      >
        <svg
          className="w-5 h-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </motion.button>
    </nav>
  );
}
