import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { BlogMeta } from "@/lib/blogs";

interface GlassmorphicBlogCardProps {
  blog: BlogMeta;
}

export default function GlassmorphicBlogCard({
  blog,
}: GlassmorphicBlogCardProps) {
  const formattedDate = new Date(blog.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className="group relative flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105"
    >
      {/* Glassmorphism background - frosted glass effect */}
      <div className="absolute inset-0 bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 rounded-2xl" />

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent dark:from-white/10 dark:to-transparent pointer-events-none rounded-2xl" />

      {/* Animated gradient border on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/20 group-hover:via-primary/10 group-hover:to-primary/5 transition-all duration-500 pointer-events-none" />

      <article className="relative flex flex-col h-full z-10">
        {/* Cover image with glassmorphic overlay */}
        {blog.coverImage && (
          <div className="relative w-full h-[200px] flex-shrink-0 overflow-hidden">
            <Image
              src={blog.coverImage}
              alt={blog.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Glass overlay on image */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30 group-hover:from-black/20 group-hover:to-black/40 transition-all duration-500" />
          </div>
        )}

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow gap-4">
          {/* Meta info - Date and read time */}
          <div className="flex items-center gap-3 text-xs text-white/70 dark:text-white/60">
            <span className="flex items-center gap-1">
              <Icons.calendar className="w-3.5 h-3.5" />
              {formattedDate}
            </span>
            {blog.readingTime && (
              <>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Icons.clock className="w-3.5 h-3.5" />
                  {blog.readingTime}
                </span>
              </>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {blog.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 dark:bg-white/5 text-white/80 dark:text-white/70 border border-white/20 dark:border-white/10 backdrop-blur-sm transition-all duration-300 group-hover:bg-white/20 group-hover:border-white/30"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <div className="flex-grow">
            <h3 className="text-lg font-bold leading-tight text-white/95 dark:text-white/90 group-hover:text-white transition-colors duration-300 line-clamp-2">
              {blog.title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-sm text-white/70 dark:text-white/60 line-clamp-2 group-hover:text-white/80 transition-colors duration-300">
            {blog.description}
          </p>

          {/* Footer - Author and CTA */}
          <div className="flex items-center justify-between pt-2 border-t border-white/10 dark:border-white/5">
            <span className="text-xs text-white/60 dark:text-white/50">
              {blog.author || "Kajal Kumari"}
            </span>
            <Icons.arrowRight className="w-4 h-4 text-white/60 dark:text-white/50 group-hover:text-white transition-all duration-300 translate-x-0 group-hover:translate-x-1" />
          </div>
        </div>
      </article>
    </Link>
  );
}
