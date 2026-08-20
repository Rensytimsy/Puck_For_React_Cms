// export { default, generateMetadata } from "./[...puckPath]/page";


"use client";

import { useState, useEffect } from "react";
import { GetBlogs } from "../lib/get_cms_data";
import { ArrowRight } from "lucide-react";
import { dm_sans, dm_serif_text, space_grotesk, merriweather, fraunces } from "../lib/fonts";
import BlogHeroSection from "./components/blogHeroSection";
import { Metadata } from "next";
import { getLoggedInUser } from "../auth.config";

const metadata:Metadata = {
  title: {
    default: "Digital Marketing Insights, SEO & Growth Strategies",
    template: "%s | Digital Marketing Agency"
  },
  description: "Stay ahead with practical insights on SEO, digital marketing, lead generation, content strategy, AI, websites, and online business growth."
}

import {
  ArrowUpRight,
  Search,
  Clock,
  Mail,
  TrendingUp,
  Sparkles,
} from "lucide-react";


export interface Author {
  name: string;
  avatar: string;
}

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: Author;
}

export interface TrendingItem {
  id: string;
  rank: string; // "01", "02" — order matters here, it's a ranked list
  title: string;
  category: string;
}

export interface HomePageProps {
  categories?: string[];
  featuredPost?: Post;
  posts?: Post[];
  trending?: TrendingItem[];
}


const C = {
  magenta: "#F10086",
  plum: "#711A75",
  ink: "#180A0A",
  paper: "#FFFFFF",
  muted: "#6B5A63",
  line: "#EDE1E6",
};



export default function HomePage({
  blogs,
  authDetails
}: any) {


  const [activeCategory, setActiveCategory] = useState(0);
  const [newBlog, setNewBlog] = useState<boolean>(false);
  const [contentTitle, setContentTitle] = useState<string>("")
  const [contentCategory, setContentCategory] = useState<string[]>(["videos", "articles", "blogs"]);
  const [selectedCategory, setSelectedCategory] = useState<string>("")

  const {message, user} = authDetails;

  const formatted_content_title = contentTitle
  .trim()
  .match(/\w+/g)
  ?.join("-") ?? "";



  return (
    <div className="min-h-screen w-8xl flex justify-center align-center bg-white text-black">

      <div className="min-h-screen w-7xl justify-center align-center bg-white text-black">
        {/* Preview-only font import — remove once next/font is set up */}
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
          .font-display { font-family: 'Fraunces', serif; }
          .font-mono-brand { font-family: 'JetBrains Mono', monospace; }
        `}</style>
        {user?.super_user && <div className="relative mt-1">
          <button
            onClick={() => setNewBlog(true)}
            className={`${dm_sans.className} absolute right-0 border p-2 bg-[#711A75] text-white hover:cursor-pointer hover:bg-[#711A75]/70 rounded-md`}>Add Content</button>
        </div>}

        {/* Create new blog div modal */}
        {newBlog && (
          <div
            onClick={() => setNewBlog(false)}
            className={`${dm_sans.className} fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4`}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl border border-gray-100 transition-all"
            >

              {/* Modal Header */}
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Add New Content</h3>
                <button onClick={() => setNewBlog(false)} className="text-gray-400 hover:text-gray-600">&times;</button>
              </div>

              <div className="space-y-4">
                {/* Content Type Selector */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">
                    Content Type
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-white px-3 py-2 text-sm text-gray-900 outline-none border-b-2 border-b-[#711A75] capitalize"
                  >
                    {contentCategory.map((c, i) => (
                      <option key={i} value={c} className="capitalize">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Content Title Input */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    placeholder="Provide content name..."
                    className="w-full outline-none border-b-2 border-b-[#711A75] px-3 py-2 text-sm text-gray-900 placeholder-gray-400 "
                    onChange={(e) => setContentTitle(e.target.value)}
                  />
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex justify-end gap-2">
                  <a href={`/${selectedCategory}/${formatted_content_title}/edit`}>
                    <button
                      className="w-full rounded-lg bg-[#711A75] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#F10086]/80 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors">
                      Proceed to Edit
                    </button>
                  </a>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Blog hero section field  */}
        <BlogHeroSection blogs={blogs} />



        {/* ── FEATURED POST (signature element) ───────────────────────── */}
        <section className="px-6 md:px-12 pb-20">

          {/* gradient-border wrapper */}
          <div className={`rounded-lg bg-gradient-to-br from-[#F10086] via-[#711A75] to-[#180A0A] p-[1.5px] ${space_grotesk.className}`}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-[26.5px] bg-[#1F0D14]">
              <div className="relative h-52 lg:h-full min-h-[320px] overflow-hidden">
                <img
                  src={blogs[blogs.length - 1].data.data.content[0].props.coverImageUrl}
                  alt={blogs[blogs.length - 1].data.data.content[0].props.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#180A0A]/70 via-transparent to-transparent lg:bg-gradient-to-r" />
              </div>

              <div className="flex flex-col justify-center p-8 md:p-12">
                <div className="flex items-center gap-3">
                  <span className={`font-mono-brand rounded-full  px-3 py-1 underline text-md uppercase tracking-wider text-blue-400 hover:cursor-pointer ${merriweather.className}`}>
                    #{blogs[blogs.length - 1].data.data.content[0].props.category}
                  </span>
                  <span className="font-mono-brand text-md text-white">
                    {blogs[blogs.length - 1].data.data.content[0].props.publishedAt}
                  </span>
                </div>

                <h2 className={`font-display mt-5 text-3xl text-white md:text-4xl font-semibold leading-tight ${space_grotesk.className}`}>
                  {blogs[blogs.length - 1].data.data.content[0].props.title}
                </h2>

                <p className={`mt-4 text-white leading-relaxed ${merriweather.className}`}>
                  {blogs[blogs.length - 1].data.data.content[0].props.subtitle.slice(0, 250)} ....
                </p>

                <div className="mt-8 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={blogs[blogs.length - 1].data.data.content ? blogs[blogs.length - 1].data.data.content.filter(item => item?.type === 'AuthorBio')[0].props.avatarUrl : "data:image/jpeg;base64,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"}
                      alt={blogs[blogs.length - 1].data.data.content ? blogs[blogs.length - 1].data.data.content.filter(item => item?.type === 'AuthorBio')[0].props.avatarUrl : "data:image/jpeg;base64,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"}
                      className="h-9 w-9 rounded-full object-cover ring-1 text-white ring-[#F582A7]/30"
                    />
                    <div>
                      <p className={`${merriweather.className} text-sm font-medium text-white`}>{blogs[blogs.length - 1].data.data.content ? blogs[blogs.length - 1].data.data.content.filter(item => item?.type === 'AuthorBio')[0].props.name : "Carol Muiruri"}</p>
                      <p className="flex items-center gap-1 text-xs text-white">
                        <Clock size={11} /> {blogs[1].data.data.content[0].props.readTime}
                      </p>
                    </div>
                  </div>

                  <a href={blogs[blogs.length - 1].data.path}>
                    <button className="group flex h-11 w-11 items-center justify-center rounded-full bg-[#F10086] transition-transform hover:scale-105">
                      <ArrowUpRight
                        size={18}
                        className="transition-transform group-hover:rotate-45"
                      />
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CATEGORY FILTER ──────────────────────────────────────────── */}
        <section className={`${space_grotesk.className} px-6 md:px-12 pb-8`}>
          <div className="flex flex-wrap gap-2">
            {blogs.map((b) => {
              // b.data.data.content[0].props.category
              const categories = b.data.data.content[0].props.category
              return (
                <button
                  key={categories}
                  onClick={() => setActiveCategory(categories)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-colors hover:cursor-pointer ${categories
                    ? "bg-[#711A75] text-white"
                    : "bg-white/[0.03] text-[#711A75] border border-[#711A75] hover:border-[#F582A7]/40 hover:text-[#711A75]"
                    }`}
                >
                  {categories}
                </button>
              );
            })}
          </div>
        </section>

        {/* ── LATEST ARTICLES GRID ─────────────────────────────────────── */}
        <section className={`${merriweather.className} px-6 md:px-12 pb-20`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((post) => (
              <a
                href={post.data.path}
                key={post.data.data.id}
              >
                <article
                  key={post.data.data.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#F582A7]/12 bg-white/[0.02] transition-colors hover:border-[#F582A7]/35"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={post.data.data.content[0].props.coverImageUrl}
                      alt={post.data.data.content[0].props.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="font-mono-brand absolute left-4 top-4 rounded-full bg-[#180A0A]/70 px-3 py-1 text-[11px] uppercase tracking-wider text-[#F582A7] backdrop-blur-sm">
                      {post.data.data.content[0].props.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 ">
                    <p className="font-mono-brand text-[11px] text-black">
                      {post.date}
                    </p>
                    <h3 className="font-display mt-3 text-xl font-semibold text-black leading-snug">
                      {post.data.data.content[0].props.date}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-black leading-relaxed">
                      {post.data.data.content[0].props.subtitle.slice(0, 90)} ...
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-[#F582A7]/10 pt-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <img
                            src={post.data.data.content.filter(item => item?.type === 'AuthorBio')[0]?.props.avatarUrl}
                            alt={post.data.data.content.filter(item => item?.type === 'AuthorBio')[0]?.props.name}
                            className="h-7 w-7 rounded-full object-cover"
                          />
                          <span className="text-sm text-black">
                            {post.data.data.content.filter(item => item?.type === 'AuthorBio')[0]?.props.name}
                          </span>
                        </div>
                        <span className="flex items-center gap-1 text-xs text-black">
                          <Clock size={11} /> {post.data.data.content[0].props.readTime}
                        </span>
                      </div>
                      <div className="flex">
                        <button
                          className="group inline-flex items-center gap-2 rounded-full bg-[#711A75] px-5 py-3 text-white font-medium transition-all duration-300 hover:bg-[#F582A7] hover:gap-3"
                        >
                          <span>Read</span>
                          <ArrowRight
                            size={20}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </a>
            ))}
          </div>

          {blogs.length === 0 && (
            <p className="py-16 text-center text-[#F6ECEF]/40">
              No posts in this category yet.
            </p>
          )}
        </section>

        {/* ── TRENDING RAIL ────────────────────────────────────────────── */}


        {/* ── NEWSLETTER BAND ──────────────────────────────────────────── */}
        <section className={`${space_grotesk.className} px-6 md:px-12 pb-20`}>
          <div className="relative overflow-hidden rounded-[28px] bg-[#F10086]  px-8 py-14 md:px-16">
            <div className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-[#F10086]/30 blur-[90px]" />

            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-md">
                <h3 className="font-display text-3xl font-semibold text-white">
                  Get new stories in your inbox.
                </h3>
                <p className="mt-3 text-white">
                  One email a week. No noise, just the pieces worth your time.
                </p>
              </div>

              <form className="flex w-full max-w-sm items-center gap-2 rounded-full bg-[#180A0A]/60 p-1.5 pl-5 ring-1 ring-white/10">
                <Mail size={16} className="shrink-0 text-[#F582A7]/70" />
                <input
                  type="email"
                  placeholder="you@email.com"
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/35 outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#F10086] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#F582A7]"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

