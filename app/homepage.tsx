// export { default, generateMetadata } from "./[...puckPath]/page";


"use client";

import { useState, useEffect } from "react";
import { GetBlogs } from "../lib/get_cms_data";
import { ArrowRight } from "lucide-react";
import { dm_sans, dm_serif_text, space_grotesk, merriweather } from "../lib/fonts";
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




export default function HomePage({
    blogs
}: any) {
    

    const [activeCategory, setActiveCategory] = useState(0);

    // console.log(blogs)


  return (
    <div className="min-h-screen bg-white text-black font-[Inter,sans-serif]">
      {/* Preview-only font import — remove once next/font is set up */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-display { font-family: 'Fraunces', serif; }
        .font-mono-brand { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className={`${space_grotesk.className} relative space-around space-x-4 overflow-hidden flex flex-col lg:flex-row px-6 md:px-12 pt-20 pb-24`}>
        <div className="w-5xl space-y-4">
            {blogs.slice(0, 2).map((b) => (
    <div className="relative w-[320px] h-[350px] bg-[url('/assets/blog-bg.png')] bg-cover bg-center overflow-hidden rounded-[28px] cursor-pointer">
    {/* Background Image */}
    <img
        src={b.data.data.content[0].props.coverImageUrl}
        alt={b.data.data.content[0].props.title}
        className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
    />

    {/* Dark Overlay */}
    {/* <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" /> */}

    {/* Top Pills */}
    <div className="absolute top-4 left-4 right-4 flex justify-between z-10">
        <span className="rounded-full border border-white/40 bg-[#F10086] px-4 py-1 text-xs text-white backdrop-blur-md">
        {b.data.data.content[0].props.category}
        </span>

        <span className="rounded-full border border-white/40 bg-[#F10086] px-4 py-1 text-xs text-white backdrop-blur-md">
        {b.data.data.content[0].props.publishedAt}
        </span>
    </div>

    {/* Bottom Content */}
    <div className="absolute bottom-5 left-5  right-10 z-10 text-white">

        <h2 className="text-xl w-2/3 text-black font-semibold leading-tight">
        {b.data.data.content[0].props.title}
        </h2>
    </div>

    {/* Arrow Button */}
    <a href={b.data.path}>
        <button className="absolute right-2 bottom-2 flex h-20 w-20 items-center justify-center rounded-full bg-[#180A0A] shadow-xl transition group-hover:scale-105">
            <ArrowUpRight className="h-7 w-7 text-white" />
        </button>
    </a>
    </div>
            ))}
        </div>
        <div className="w-7xl">
            <div className="relative max-w-3xl">

            <h1 className="font-display mt-6 text-5xl md:text-7xl font-semibold leading-[1.05] tracking-tight">
                Learn Inspire
                <br />
                Educate and Build
            </h1>

            <p className={`${merriweather.className} mt-6 max-w-xl text-base md:text-lg text-black leading-relaxed`}>
                Essays, guides, and conversations on craft, discipline, and the
                work that happens between the headlines. New pieces every week.
            </p>

            {/* search */}
            <div className="mt-8 flex max-w-sm items-center gap-3 rounded-full border border-black bg-white/[0.03] px-5 py-3.5 backdrop-blur-sm transition-colors focus-within:border-[#F10086]/60">
                <Search size={18} className="text-black shrink-0" />
                <input
                type="text"
                placeholder="Search articles, guides, episodes…"
                className="w-full bg-transparent text-sm text-black placeholder:text-[#F6ECEF]/35 outline-none"
                />
            </div>
            </div>

            {/* stats row */}
            <div className={`${merriweather.className} relative mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-[#F582A7]/15 pt-8`}>
            {[
                { label: "published", value: blogs.length },
                { label: "readers", value: "0" },
                // { label: "Episodes released", value: "0" },
            ].map((stat) => (
                <div key={stat.label}>
                <p className=" text-3xl font-semibold text-black">
                    {stat.value}
                </p>
                <p className={`${space_grotesk.className} font-mono-brand text-[11px] tracking-wider text-black mt-1`}>
                    {stat.label}
                </p>
                </div>
            ))}
            </div>
        </div>
        <div className="w-2xl hidden lg:block">
            <img src="/assets/cd-logo.png"/>
        </div>
      </section>

      {/* ── FEATURED POST (signature element) ───────────────────────── */}
      <section className="px-6 md:px-12 pb-20">

        {/* gradient-border wrapper */}
        <div className={`rounded-lg bg-gradient-to-br from-[#F10086] via-[#711A75] to-[#180A0A] p-[1.5px] ${space_grotesk.className}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-[26.5px] bg-[#1F0D14]">
            <div className="relative h-52 lg:h-full min-h-[320px] overflow-hidden">
              <img
                src={blogs[0].data.data.content[0].props.coverImageUrl}
                alt={blogs[0].data.data.content[0].props.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#180A0A]/70 via-transparent to-transparent lg:bg-gradient-to-r" />
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12">
              <div className="flex items-center gap-3">
                <span className={`font-mono-brand rounded-full  px-3 py-1 underline text-md uppercase tracking-wider text-blue-400 hover:cursor-pointer ${merriweather.className}`}>
                  #{blogs[0].data.data.content[0].props.category}
                </span>
                <span className="font-mono-brand text-md text-white">
                  {blogs[0].data.data.content[0].props.publishedAt}
                </span>
              </div>

              <h2 className={`font-display mt-5 text-3xl text-white md:text-4xl font-semibold leading-tight ${space_grotesk.className}`}>
                {blogs[0].data.data.content[0].props.title}
              </h2>

              <p className={`mt-4 text-white leading-relaxed ${merriweather.className}`}>
                {blogs[0].data.data.content[0].props.subtitle}
              </p>

              <div className="mt-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={blogs[0].data.data.content.filter(item => item?.type === 'AuthorBio')[0].props.avatarUrl}
                    alt={blogs[0].data.data.content.filter(item => item?.type === 'AuthorBio')[0].props}
                    className="h-9 w-9 rounded-full object-cover ring-1 text-white ring-[#F582A7]/30"
                  />
                  <div>
                    <p className={`${merriweather.className} text-sm font-medium text-white`}>{blogs[0].data.data.content.filter(item => item?.type === 'AuthorBio')[0].props.name}</p>
                    <p className="flex items-center gap-1 text-xs text-white">
                      <Clock size={11} /> {blogs[0].data.data.content[0].props.readTime}
                    </p>
                  </div>
                </div>

                <a href={blogs[0].data.path}>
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
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors hover:cursor-pointer ${
                  categories
                    ? "bg-[#F10086] text-white"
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
                    {post.data.data.content[0].props.subtitle}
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
                        className="group inline-flex items-center gap-2 rounded-full bg-[#F10086] px-5 py-3 text-white font-medium transition-all duration-300 hover:bg-[#F582A7] hover:gap-3"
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
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#F10086] to-[#711A75] px-8 py-14 md:px-16">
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

      {/* ── FOOTER STRIP ─────────────────────────────────────────────── */}
      <footer className="bg-black px-6 md:px-12 py-8">
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-white md:flex-row">
          <p>© {new Date().getFullYear()} — All rights reserved.</p>
          <p className="font-mono-brand">Built with care, one issue at a time.</p>
          <p className="font-mono-brand">Powered By RtStudio Tech</p>
        </div>
      </footer>
    </div>
  );
}

