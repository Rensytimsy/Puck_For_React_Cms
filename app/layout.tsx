import React from "react"
import {Metadata} from "next"
import { SquareArrowRightExit } from 'lucide-react';
import "./styles.css"




export default function RootLayout({children} : {children : React.ReactNode}){
    return (
        <html lang="en">
            <body>
                <div className="bg-[#F10086] border-b-2 border-[#711A75] sticky top-0 p-4 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <a href="/">
                <h1 className="text-xl font-bold text-gray-900">
                  <img 
                  src="/assets/cd-logo-transparent.png"
                  className="h-58"
                  />
                </h1>
              </a>
              <nav className="hidden md:flex space-x-2 text-sm">
                <a href="/carolthedigitalcoach.com" className="text-black text-xl hover:text-gray-900">DigitalCoach</a>
                <SquareArrowRightExit size={24} className="mt-1"/>
              </nav>
            </div>
          </div>
        </div>
        <div>
            {children}
        </div>
            </body>
        </html>
    )
}