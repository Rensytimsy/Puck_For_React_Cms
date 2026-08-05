"use client";

import type { Data } from "@puckeditor/core";
import { Puck } from "@puckeditor/core";
import config from "../../../puck.config";
import { LoaderCircle } from "lucide-react";
import { use, useState } from "react";
import { usePathname } from "next/navigation";


// import "@measured/puck/puck.css";
import { usePuck } from "@puckeditor/core";
import { isObject } from "util";

// --- Inner Editor Layout styled with Tailwind ---
function EditorLayout({ path }: { path: string }) {
  const { appState, history } = usePuck();
  const  [publish, setPublish] = useState(false);
  const pathname = usePathname()
  const redirectBlogPage = pathname.split("/").slice(0,3).join("/")

  const handlePublish = async () => {
    setPublish(true)
    try {
      const endpoint = `/api/cms${path.startsWith("/") ? path : `/${path}`}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, data: appState.data }),
      });

      if (res.ok) {
        setTimeout(() => {
          alert("Published!")
          window.location.replace(redirectBlogPage)
        }, 1000)
      } else {
        alert("Failed to save layout.");
        setPublish(false)
      }
    } catch (error) {
      console.error("Publish error:", error);
    }
  };

  return (
    <div className="flex h-screen flex-col bg-gray-200 font-sans text-slate-100">
      {/* Top Navbar */}
      <header className="flex h-14 items-center justify-between border-b border-slate-800 bg-[#F10086] px-6">
        <div className="flex items-center gap-3">

        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => history.undo()}
            disabled={!history.canUndo}
            className="rounded bg-white px-3 py-1.5 text-xs text-black font-medium transition-colors hover:bg-white disabled:opacity-40"
          >
            Undo
          </button>
          <button
            type="button"
            onClick={() => history.redo()}
            disabled={!history.canRedo}
            className="rounded bg-white px-3 py-1.5 text-xs text-black font-medium transition-colors hover:bg-white disabled:opacity-40"
          >
            Redo
          </button>
          <button
            type="button"
            onClick={handlePublish}
            className="flex p -2 space-x-8  rounded bg-[#711A75] px-4 py-1.5 text-md font-semibold text-white transition-colors hover:bg-[#711A75]/80"
          >
            Publish
            <LoaderCircle
             size={18} 
             className={`${!publish ? "hidden" : "block mt-1 ml-2 animate-spin"}`}
             />
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Drawer: Drag-and-Drop Blocks */}
        <aside className="w-72 overflow-y-auto border-r border-slate-800 bg-[#711A75] p-4">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Available Blocks
          </h3>
          <Puck.Components />
        </aside>

        {/* Center Canvas */}
        <main className="flex-1 overflow-y-auto bg-white p-6">
          <div className="mx-auto h-[100vh] max-w-5xl  bg-white p-4 shadow-2xl text-slate-900">
            <Puck.Preview />
          </div>
        </main>

        {/* Right Panel: Fields / Props Inspector */}
        <aside className="w-80 overflow-y-auto border-l border-slate-800 bg-[#711A75] p-4">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
            Block Properties
          </h3>
          <Puck.Fields />
        </aside>
      </div>
    </div>
  );
}

// --- Exported Main Client Wrapper ---
export function Client({ path, data }: { path: string; data: Partial<Data> }) {
  console.log(data?.data); //eslint-disable-line

  const initialData = (data?.data || data || { content: [], root: {} }) as Data;

  return (
    <Puck
      config={config}
      data={initialData}
      onPublish={async (publishedData) => {
        
        await fetch(`/api/cms${path.startsWith("/") ? path : `/${path}`}`, {
          method: "post",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path, data: publishedData }),
        });
      }}
    >
      <EditorLayout path={path} />
    </Puck>
  );
}
