"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { APPEAR_SPRING } from "@/lib/motion";
import { formatPostDate, type Post } from "@/lib/data/posts";

/**
 * Source "Blog Card": white gradient card radius 7, cover image, 50×40
 * backdrop-blur icon box top-right holding two 16px arrow icons that
 * swap positions on hover (spring bounce .2 / .4).
 */
export default function BlogCard({ post }: { post: Post }) {
  const [hovered, setHovered] = useState(false);
  const pos = (i: 0 | 1) => {
    // icon a starts left, icon b right; they swap on hover
    const left = (i === 0) === !hovered;
    return left ? "left-1/2 -translate-x-full" : "left-1/2";
  };

  return (
    <Link
      href={`/news#${post.slug}`}
      data-blog-card
      data-cursor="read-more"
      className="group block rounded-[7px] bg-[linear-gradient(180deg,#ffffff_0%,#f5f5f5_100%)] p-[15px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[1.3043/1] overflow-hidden rounded-[7px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.cover}
          alt={post.title}
          width={480}
          height={368}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div
          data-arrows-hovered={String(hovered)}
          className="absolute right-[10px] top-[10px] flex h-10 w-[50px] items-center justify-center overflow-hidden rounded-[20px] bg-black/20 backdrop-blur-xl"
        >
          {([0, 1] as const).map((i) => (
            <motion.span
              key={i}
              data-arrow-icon={i === 0 ? "a" : "b"}
              className="absolute h-4 w-4"
              animate={{
                x: hovered ? (i === 0 ? 15 : 0) : i === 0 ? -15 : 0,
                opacity: hovered ? (i === 0 ? 0 : 1) : i === 0 ? 1 : 0,
              }}
              transition={APPEAR_SPRING}
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4 fill-white">
                <path d="M5 2h9v9h-2V5.4L4.7 13 3.4 11.7 11 4H5V2z" />
              </svg>
            </motion.span>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-col gap-2.5">
        <time
          dateTime={post.date}
          className="text-[13px] font-medium text-ink/50"
        >
          {formatPostDate(post.date)}
        </time>
        <h3 className="max-w-[85%] text-[17px] font-semibold leading-snug tracking-tight">
          {post.title}
        </h3>
      </div>
    </Link>
  );
}
