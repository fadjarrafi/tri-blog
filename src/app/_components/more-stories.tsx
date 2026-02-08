"use client";

import { Post } from "@/interfaces/post";
import { PostPreview } from "./post-preview";
import Link from "next/link";
import { motion } from "framer-motion";

const MAX_POSTS = 4;

type Props = {
  posts: Post[];
};

export function MoreStories({ posts }: Props) {
  const displayedPosts = posts.slice(0, MAX_POSTS);
  const hasMorePosts = posts.length > MAX_POSTS;

  return (
    <section className="mb-32">
      <h2 className="mb-8 text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
        More Article
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {displayedPosts.map((post, index) => (
          <PostPreview
            key={post.slug}
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
            author={post.author}
            slug={post.slug}
            excerpt={post.excerpt}
            content={post.content}
            index={index}
          />
        ))}
      </div>

      {/* See More Button */}
      <div className="flex justify-center">
        <Link href="/posts">
          <motion.button
            className="px-8 py-4 bg-black dark:bg-white text-white dark:text-black font-bold text-lg border-2 border-black dark:border-white"
            whileHover={{
              x: -4,
              y: -4,
              boxShadow: "8px 8px 0px 0px rgba(0,0,0,1)",
            }}
            whileTap={{
              x: 0,
              y: 0,
              boxShadow: "0px 0px 0px 0px rgba(0,0,0,1)",
            }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            style={{
              boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)",
            }}
          >
            See All Articles
            <motion.span
              className="inline-block ml-2"
              whileHover={{ x: 4 }}
            >
              →
            </motion.span>
          </motion.button>
        </Link>
      </div>
    </section>
  );
}
