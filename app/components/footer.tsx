"use client"
import { fraunces,dm_sans  } from "../../lib/fonts"


export default function Footer(){
    return(
        <footer className={`bg-[#F10086] px-6 md:px-12 py-8  min-w-8xl ${dm_sans.className}`}>
          <div className="flex flex-col items-center justify-between gap-4 text-xs text-white md:flex-row">
            <p className="text-md font-bold">© {new Date().getFullYear()} — All rights reserved.</p>
            <p className="font-mono-brand text-md font-bold">Built with care, one issue at a time.</p>
            <p className="font-mono-brand text-md font-bold">Powered By RtStudio Tech</p>
          </div>
        </footer>
    )
}