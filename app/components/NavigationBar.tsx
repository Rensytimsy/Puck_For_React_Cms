"use client"
import React from "react"
import { C } from "../layout"


const NavigationBar = (): React.ReactNode => {
    return (
            <nav
                style={{ background: `linear-gradient(135deg, ${C.magenta} 0%, ${C.plum} 65%, ${C.ink} 130%)` }}
                className="sticky left-0 right-0 top-0 z-100 flex max-w-8xl flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-12">
                <div className="flex items-center gap-2">
                    <span className="font-display text-lg font-semibold text-white h-10">
                        <img src="/assets/cd-logo-transparent.png" className="w-24 -mt-7" />
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-white">
                    <a href="#" className="hover:text-white">Home</a>
                    <span className="flex items-center gap-1 hover:text-white">
                        <a href="#articles">Blogs</a>
                    </span>
                    <span className="flex items-center gap-1 hover:text-white">
                        Articles
                    </span>
                    <a href="#" className="hover:text-white">Videos</a>
                </div>

                <button
                    onClick={() => {
                        return window.location.replace("https://carolthedigitalcoach.com")
                    }}
                    className="rounded-lg border border-white/40 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10">
                    Digital Coach
                </button>
            </nav>
    )
}

export default NavigationBar;