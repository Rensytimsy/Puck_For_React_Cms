import React from "react"
import { Metadata } from "next"
import { SquareArrowRightExit } from 'lucide-react';
import "./styles.css"
import { ChevronDown } from "lucide-react";
import NavigationBar from "./components/NavigationBar";


export const C = {
  magenta: "#F10086",
  plum: "#711A75",
  ink: "#180A0A",
  paper: "#FFFFFF",
  muted: "#6B5A63",
  line: "#EDE1E6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NavigationBar />
        <div>
          {children}
        </div>
      </body>
    </html>
  )
}