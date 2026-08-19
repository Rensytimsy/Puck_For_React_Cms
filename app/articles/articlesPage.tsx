"use client"

import { useMemo, useState } from "react";
import { dm_sans, fraunces } from "../../lib/fonts";

export type JournalPost = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  coverImage: string;
  category: string;
  author: {
    name: string;
    initials: string;
  };
  publishedAt: string; // ISO date
  readingTimeMinutes: number;
  isJustPublished?: boolean;
};

type JournalIndexPageProps = {
  featuredPost?: JournalPost;
  posts?: JournalPost[];
};




type HeroPostProps = {
  path: string,
  id: number,
  data: {
    path: string,
    data: {
      root: any,
      content: [
        {
          type: string,
          props: {
            anchorId?: string,
            id?: string,
            level?: string,
            title?: string,
            type?: string,
            text?: string,
            coverImageUrl: string,
            category?: string,
            subtitle?: string,
            name?: string,
          }
        }
      ],
      zones: any
    }
  },
  createdAt: string | Date,
  updatedAt: Date | string
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// ---------------------------------------------------------------------------
// Icons (inline, no icon library)
// ---------------------------------------------------------------------------

function ArrowRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 10h12M11 5l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon({
  direction,
  className = "",
}: {
  direction: "left" | "right";
  className?: string;
}) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d={direction === "left" ? "M12 5l-5 5 5 5" : "M8 5l5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10 6v4.2l2.6 1.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


function FloatingMetaCard({
  label,
  value,
  barColor,
  className = "",
}: {
  label: string;
  value: string;
  barColor: string;
  className?: string;
}) {
  return (
    <div
      className={`${fraunces.className} absolute font-extrabold rounded-xl bg-white backdrop-blur-sm shadow-[0_12px_32px_-8px_rgba(24,10,10,0.25)] px-4 py-3 w-[168px] ${className}`}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span
          className="text-[10px] tracking-[0.08em] uppercase text-[#6B5A63]"
        >
          {label}
        </span>
      </div>
      <div
        className={`${dm_sans.className} text-[#180A0A] text-xl font-semibold leading-none mb-2`}
      >
        {value}
      </div>
      <div className="h-1 w-full rounded-full bg-[#EDE1E6] overflow-hidden">
        <div className="h-full rounded-full" style={{ width: "62%", backgroundColor: barColor }} />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Hero: featured post
// ---------------------------------------------------------------------------

function FeaturedPost({ post }: { post: HeroPostProps[] }) {
    const {id, path, data, createdAt, updatedAt} = post[post.length - 1];
    // const current_date = new Date().getDate();

  return (
    <section className={`absolute top-0 min-h-[500px] p-4 sm:p-6 left-0 right-0 bg-white lg:bg-[#711A75] mb-20 flex items-center justify-center ${fraunces.className}`}>
    <div className="flex flex-row justify-center items-center w-full">
        <div className="flex flex-col lg:flex-row p-4 sm:p-6 lg:p-8 rounded-xl bg-white w-full max-w-7xl items-center justify-center gap-8 lg:gap-16">

            <div className="relative w-full max-w-[600px]">
                <div className="rounded-[28px] w-full overflow-hidden shadow-[0_24px_60px_-20px_rgba(24,10,10,0.35)]">
                <img
                    src={data.data.content[0]?.props.coverImageUrl}
                    alt=""
                    className="w-full h-[260px] xs:h-[300px] sm:h-[400px] object-cover"
                />
                </div>

                <FloatingMetaCard
                label="Read time"
                value={`${20} min`}
                barColor="#F10086"
                className="-top-5 right-2 sm:right-6 rotate-[-2deg]"
                /> 
                <FloatingMetaCard
                label="Category"
                value={data.data.content[0]?.props.category}
                barColor="#711A75"
                className={`${dm_sans.className} top-[46%] -right-3 sm:-right-6 hidden sm:block rotate-[1.5deg]`}
                />
                <FloatingMetaCard
                label="Published"
                value={formatDate(String(createdAt))}
                barColor="#F10086"
                className={`${dm_sans.className} -bottom-5 sm:-bottom-6 left-2 sm:left-6 rotate-[-1deg]`}
                />
            </div>

            <div className={`w-full lg:w-auto pt-4 lg:pt-0 ${dm_sans.className}`}>
                {/* {String(current_date) === uploaded_date && (
                <div className="inline-flex items-center gap-2 mb-5">
                    <span
                    className="inline-flex items-center rounded-full  text-black text-[11px] font-semibold px-3 py-1 tracking-wide"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                    Latest Upload
                    </span>
                </div>
                )} */}

                <h1
                className="text-black text-[1.6rem] xs:text-[2rem] sm:text-[2.6rem] leading-[1.1] font-semibold mb-3 sm:mb-5"
                style={{ fontFamily: "'Fraunces', serif" }}
                >
                {data.data.content[0]?.props.title}
                </h1>

                <p className="text-black/80 text-[0.95rem] sm:text-[1.05rem] leading-relaxed mb-6 max-w-[46ch]">
                {data.data.content[0]?.props.subtitle.slice(0, 200)} ...
                </p>

                
                <a  href={`${path}`}
                className="group inline-flex items-center bg-[#F10086] px-5 py-2.5 rounded-full text-white gap-2 hover:text-white font-semibold"
                >
                Read article
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
            </div>
        </div>
    </div>
</section>
  );
}


function PostCard({ post }: { post: HeroPostProps }) {
  return (
    <article className={`group ${dm_sans.className}`}>
      <a href={`${post.path}`} className="block p-2 min-h-96">
        <div className="rounded-2xl overflow-hidden mb-4">
          <img
            src={post.data?.data?.content[0]?.props?.coverImageUrl}
            alt=""
            className="w-full h-[190px] object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </div>

        <div className="flex items-center gap-2 mb-2.5">
          <span
            className="text-black text-[11px] font-semibold tracking-[0.06em] uppercase"
          >
            #{post.data?.data?.content[0]?.props?.category}
          </span>
          <span className="text-[#EDE1E6]">·</span>
          {/* <span className="text-[#6B5A63] text-[11px]">{formatDate(post.createdAt)}</span> */}
        </div>

        <h3
          className="text-black hover:text-[#180A0A] text-[1.2rem] leading-snug font-semibold mb-2 group-hover:text-[#711A75] transition-colors"
        >
          {post.data?.data?.content[0]?.props?.title}
        </h3>

        <p className="text-[#6B5A63] text-sm leading-relaxed mb-4 line-clamp-2">
          {post.data?.data?.content[0]?.props?.subtitle}
        </p>
      </a>

      <div className={`flex items-center justify-between ${dm_sans.className}`}>
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#711A75] text-white text-[11px] font-semibold">
            {post.data?.data?.content.filter((c) => c.type == "AuthorBio")[0]?.props?.name.split(" ").map((n) => n[0])}
          </span>
          <span className="text-[#180A0A] text-sm font-medium">{post.data?.data?.content.filter((c) => c.type == "AuthorBio")[0]?.props?.name}</span>
        </div>
        
          <a href={`${post.path}`}
          className="group/link inline-flex items-center rounded-full bg-[#711A75] p-2 gap-1.5 text-white text-sm font-semibold"
        >
          Read more
          <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
        </a>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function JournalIndexPage({
  blogs
}: { blogs: any } ) {
  const PAGE_SIZE = 3;
  const [page, setPage] = useState(0);

  const posts = blogs;
  const featuredPost:HeroPostProps[] =blogs;


  const pageCount = Math.max(1, Math.ceil(blogs.length / PAGE_SIZE));
  const visiblePosts = useMemo(
    () => blogs.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE),
    [posts, page]
  );

  return (
    <div className="relative min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-16 sm:py-20">
        <FeaturedPost post={featuredPost} />

        <section className="mt-[190%] lg:mt-120">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2
                className={`text-[#180A0A] text-[1.7rem] font-semibold mb-1.5 ${dm_sans.className}`}
                
              >
                Our Recent Articles
              </h2>
              <p className="text-[#6B5A63] text-sm">
                Practical tips for running a business online.
              </p>
            </div>

            {pageCount > 1 && (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  aria-label="Previous articles"
                  className="w-9 h-9 rounded-full border border-[#EDE1E6] flex items-center justify-center text-[#180A0A] disabled:opacity-30 disabled:cursor-not-allowed hover:border-[#711A75] transition-colors"
                >
                  <ChevronIcon direction="left" className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
                  disabled={page === pageCount - 1}
                  aria-label="Next articles"
                  className="w-9 h-9 rounded-full border border-[#EDE1E6] flex items-center justify-center text-[#180A0A] disabled:opacity-30 disabled:cursor-not-allowed hover:border-[#711A75] transition-colors"
                >
                  <ChevronIcon direction="right" className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {blogs.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

        </section>
      </div>
    </div>
  );
}