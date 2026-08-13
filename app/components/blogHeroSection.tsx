"use client";

import React from "react";
import { merriweather, fraunces, inter } from "../../lib/fonts";
const brand = {
  magenta: "#F10086",
  plum: "#711A75",
  ink: "#180A0A",
  paper: "#FFFFFF",
  muted: "#6B5A63",
  line: "#EDE1E6",
} as const;

// ---------------------------------------------------------------------------
// Icons (inline, no deps)
// ---------------------------------------------------------------------------
const IconArrowUpRight = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconArrowRight = ({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} style={style}>
    <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconFlame = ({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} style={style}>
    <path
      d="M12 2C12 2 7 7 7 12.5C7 15.5 9.2 18 12 18C14.8 18 17 15.5 17 12.5C17 11 16.3 9.7 15.5 8.7C15.5 10.2 14.6 11 13.8 11C14.3 9.5 13.7 7.3 12 5.5C12.3 7.2 11.3 8.3 10.3 9.3C9.3 10.3 8.7 11.4 8.7 12.7C8.7 14.5 10.1 16 12 16"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="currentColor"
      fillOpacity="0.15"
    />
  </svg>
);

const IconPlay = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M8 5.5V18.5L19 12L8 5.5Z" fill="currentColor" />
  </svg>
);

// ---------------------------------------------------------------------------
// Mock content — swap for Puck CMS data
// ---------------------------------------------------------------------------
type Post = {
  category: string;
  date: string;
  title: string;
  excerpt?: string;
  image: string;
};

const heroPost: Post = {
  category: "Growth",
  date: "22 Feb",
  title: "The Five-Tool Starter Kit Every Nairobi SME Needs",
  image:
    "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80",
};

const featuredPost: Post = {
  category: "Marketing",
  date: "18 Feb",
  title: "Digital Marketing Insights for Growing Businesses",
  excerpt:
    "Practical digital marketing knowledge to help businesses build visibility, attract customers, and grow online.",
  image: "",
};

const featuredLinks = [
  "5 Pricing Mistakes Quietly Killing Your Margins",
  "Cash Flow Basics For First-Time Retailers",
];

const sidePost: Post = {
  category: "Tech",
  date: "12 Feb",
  title: "Automating Invoices Without The Headache",
  image:
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=80",
};

const videoPost: Post = {
  category: "Tutorial",
  date: "5 Min · 22 Feb",
  title: "Setting Up M-Pesa Payments In 10 Minutes",
  image:
    "https://www.google.com/imgres?q=video%20placeholder&imgurl=https%3A%2F%2Fwww.biblecenterchurch.com%2Fwp-content%2Fuploads%2F2018%2F10%2Fvideo-placeholder-4453_1080x675.png&imgrefurl=https%3A%2F%2Fwww.biblecenterchurch.com%2Fvideo-placeholder%2F&docid=XRUXlCTDhHrrOM&tbnid=R_GQOWpI-z9HvM&vet=12ahUKEwjBz-fGx5WWAxX1xwIHHa1xD0cQnPAOegQIQxAA..i&w=1080&h=675&hcb=2&ved=2ahUKEwjBz-fGx5WWAxX1xwIHHa1xD0cQnPAOegQIQxAA",
};

const categoryPills = [
  "Marketing",
  "SEO",
  "Website Audit",
  "Online Presence",
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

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
            category?: string
          }
        }
      ],
      zones: any
    }
  },
  createdAt: string,
  updatedAt: Date | string
}

function formatDate(createdAt: any): string {
  if (!createdAt) return "";
  
  // If createdAt is a Date object or number, convert to string
  const dateStr = createdAt instanceof Date ? createdAt.toISOString() : String(createdAt);
  
  if (typeof dateStr.split !== "function") return "";

  return dateStr.split(":")[0].split("-").join("/").slice(0, 10);
}

export default function BlogHeroSection({blogs} : {blogs: any}) {
  const heroPostData:HeroPostProps = blogs[1];
  const sidePostData: HeroPostProps = blogs[0];
  return (
    <main
      className="min-h-screen w-full px-6 py-14 md:px-12 lg:px-20"
      style={{ background: brand.paper, color: brand.ink }}
    >

      <style>{`
        .bento-grid {
          grid-template-columns: 1.35fr 1.25fr 1fr;
          grid-template-rows: 460px 230px;
          grid-template-areas: "hero mid side" "hero video cats";
        }
        @media (max-width: 900px) {
          .bento-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto !important;
            grid-template-areas:
              "hero"
              "mid"
              "side"
              "video"
              "cats" !important;
          }
        }
      `}</style>

      <div className={`${fraunces.className} bento-grid mx-auto grid max-w-6xl gap-5`}>
        {/* Hero card */}
        <HeroCard data={heroPostData} allblogs={blogs} area="hero" />

        {/* Featured tinted card */}
        <FeaturedCard post={featuredPost} allblogs={blogs} links={featuredLinks} area="mid" />

        {/* Side image card */}
        <SideCard data={sidePostData} area="side" />

        {/* Video card */}
        <VideoCard post={videoPost} area="video" />

        {/* Categories pill card */}
        <CategoriesCard pills={categoryPills} area="cats" />
      </div>
    </main>
  );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function HeroCard({ data, area, allblogs }: {data: HeroPostProps, area: string, allblogs:HeroPostProps[]}) {
  const {title, coverImageUrl, category} = data?.data?.data?.content[0]?.props;
  
  const {createdAt} = data;
  const formattedDate = formatDate(createdAt);
  const recent_blogs = allblogs.slice(0, 3).map((b, i) => b?.path.split("/").slice(2, b.path.length));
  // console.log(recent_blogs.map((b, i) => b?.path.split("/").slice(2, b.path.length)));

  return (
    <article
      className="group relative overflow-hidden rounded-xl lg:min-h-[710px]"
      style={{background: brand.ink }}
    >
      <img
        src={coverImageUrl}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      <div
        className="absolute inset-x-0 bottom-0 p-6 pt-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(24,10,10,0) 0%, rgba(24,10,10,0.85) 100%)",
        }}
      >
        <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-white/80">
          Category · {category}
          <span className="mx-2 opacity-60">|</span>
          {formattedDate}
        </p>
        <h3 className={`${inter.className} text-2xl font-black leading-tight text-white md:text-[26px]`}>
          {title}
        </h3>
      </div>
    </article>
  );
}

function FeaturedCard({
  post,
  links,
  area,
  allblogs
}: {
  post: Post;
  links: string[];
  area: string;
  allblogs: HeroPostProps[]
}) {

  const recent_blogs = allblogs?.slice(0, 3).map((b, i) => b?.path.split("/").slice(2, b.path.length));
  console.log(recent_blogs)

  return (
    <article
      className="relative flex flex-col overflow-hidden rounded-[28px] p-6"
      style={{ gridArea: area, background: `${brand.magenta}14` }}
    >
      {/* decorative concentric rings — signature texture */}
      <svg
        className="pointer-events-none absolute -right-10 top-6 h-48 w-48 opacity-[0.18]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="99" stroke={brand.magenta} strokeWidth="1" />
        <circle cx="100" cy="100" r="72" stroke={brand.magenta} strokeWidth="1" />
        <circle cx="100" cy="100" r="45" stroke={brand.magenta} strokeWidth="1" />
      </svg>

      <div className="relative flex items-start justify-between">
        <p
          className={`${inter.className} text-xs font-semibold uppercase tracking-widest`}
          style={{ color: brand.plum }}
        >
          Explore more on · {post.category}
        </p>
        <button
          aria-label="Open article"
          className={`${inter.className} flex h-10 w-10 items-center justify-center rounded-full transition-transform hover:-translate-y-0.5 hover:rotate-45`}
          style={{ background: brand.paper, color: brand.ink }}
        >
          <IconArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      <h3
        className={`${fraunces.className} relative mt-3 text-[26px] font-medium uppercase leading-[1.08]`}
        style={{ color: brand.ink }}
      >
        {post.title}
      </h3>

      <p className={`relative mt-3 text-sm leading-relaxed ${inter.className}`} style={{ color: brand.muted }}>
        {post.excerpt}
        <a
          href="#"
          className="ml-1 font-semibold underline underline-offset-2"
          style={{ color: brand.plum }}
        >
          More
        </a>
      </p>

      {/* link rows */}
      <div className={`${inter.className} relative mt-auto flex flex-col gap-2 pt-6`}>
        {recent_blogs?.map((label, idx) => (
          <a
            key={idx}
            href={`/blogs/${label}`}
            className="group flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-colors"
            style={{ background: brand.paper, color: brand.ink }}
          >
            <span className="uppercase tracking-tight">{label}</span>
            <IconArrowRight
              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
              style={{ color: brand.magenta } as React.CSSProperties}
            />
          </a>
        ))}
      </div>
    </article>
  );
}

function SideCard({ data, area }: { data: HeroPostProps; area: string }) {
  const {coverImageUrl, title, category} = data?.data?.data?.content[0].props;
  const {createdAt} = data;
  const formattedDate = formatDate(createdAt);

  return (
    <article
      className="group relative overflow-hidden rounded-[28px]"
      style={{ gridArea: area, background: brand.plum }}
    >
      <img
        src={coverImageUrl}
        alt={title}
        className="h-full w-full object-cover opacity-90  transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-x-0 top-0 p-5">
        <p className="text-[11px] font-extrabold uppercase tracking-widest text-black/75">
          Category · {category}
        </p>
        <p className="mt-1 text-[11px] font-medium uppercase tracking-widest text-white/60">
          Hot · {formattedDate}
        </p>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h4 className={`${inter.className} text-lg font-extrabold uppercase leading-tight text-black`}>
          {title}
        </h4>
      </div>
    </article>
  );
}

function VideoCard({ post, area }: { post: Post; area: string }) {
  return (
    <article
      className="group relative overflow-hidden rounded-[28px]"
      style={{ gridArea: area, background: brand.ink }}
    >
      <img
        src={post.image}
        alt={post.title}
        className="h-full w-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(24,10,10,0.15) 0%, rgba(24,10,10,0.85) 100%)" }}
      />

      <div className="absolute inset-x-0 top-0 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-white/80">
          Category · {post.category}
        </p>
      </div>

      <button
        aria-label="Play video"
        className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform group-hover:scale-110"
        style={{ background: brand.plum, color: brand.paper }}
      >
        <IconPlay className="h-5 w-5 translate-x-[1px]" />
      </button>

      <div className="absolute inset-x-0 bottom-0 p-5">
        {/* <p className="mb-1 text-[11px] font-medium uppercase tracking-widest text-white/65">
          {post.date}
        </p> */}
        <h4 className={`${inter.className} text-sm font-black uppercase leading-tight text-white`}>
          {post.title}
        </h4>
      </div>
    </article>
  );
}

function CategoriesCard({ pills, area }: { pills: string[]; area: string }) {
  return (
    <article
      className={`flex flex-col justify-between rounded-[28px] p-5 ${inter.className}`}
      style={{ gridArea: area, background: `${brand.plum}` }}
    >
      <div className="flex flex-wrap gap-2">
        {pills.map((label, i) => (
          <span
            key={i}
            className="cursor-default rounded-full px-3 py-1.5 text-xs font-semibold hover:text-black text-black bg-white hover:cursor-pointer hover:bg-[#F10086] hover:text-white"
          >
            {label}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-white">
          View all categories
        </span>
        <button
          aria-label="View all categories"
          className="flex h-10 w-10 items-center justify-center rounded-full transition-transform hover:-translate-y-0.5 bg-white"
        >
          <IconArrowRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}