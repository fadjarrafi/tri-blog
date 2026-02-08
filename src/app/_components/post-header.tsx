import Avatar from "./avatar";
import CoverImage from "./cover-image";
import DateFormatter from "./date-formatter";
import { PostTitle } from "@/app/_components/post-title";
import { type Author } from "@/interfaces/author";

type Props = {
  title: string;
  coverImage: string;
  date: string;
  author: Author;
  readingTime: number;
};

export function PostHeader({ title, coverImage, date, author, readingTime }: Props) {
  return (
    <>
      <PostTitle>{title}</PostTitle>

      {/* Author info with date and reading time */}
      <div className="flex items-center gap-4 mb-8 md:mb-12">
        <img
          src={author.picture}
          className="w-12 h-12 rounded-full"
          alt={author.name}
        />
        <div>
          <div className="text-lg font-bold">{author.name}</div>
          <div className="text-sm text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
            <DateFormatter dateString={date} />
            <span>·</span>
            <span>{readingTime} min read</span>
          </div>
        </div>
      </div>

      <div className="mb-8 md:mb-16 sm:mx-0">
        <CoverImage title={title} src={coverImage} />
      </div>
    </>
  );
}
