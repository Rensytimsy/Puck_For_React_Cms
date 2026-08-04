"use client";

import type { Data } from "@puckeditor/core";
import { Puck } from "@puckeditor/core";
import config from "../../../puck.config";


// import "@measured/puck/puck.css";
import { usePuck } from "@puckeditor/core";

// --- Inner Editor Layout styled with Tailwind ---
function EditorLayout({ path }: { path: string }) {
  const { appState, history } = usePuck();

  const handlePublish = async () => {
    try {
      const endpoint = `/api/cms${path.startsWith("/") ? path : `/${path}`}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, data: appState.data }),
      });

      if (res.ok) {
        alert("Published successfully!");
      } else {
        alert("Failed to save layout.");
      }
    } catch (error) {
      console.error("Publish error:", error);
    }
  };

  return (
    <div className="flex h-screen flex-col bg-blue-300 font-sans text-slate-100">
      {/* Top Navbar */}
      <header className="flex h-14 items-center justify-between border-b border-slate-800 bg-slate-900 px-6">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold tracking-wide text-blue-400">
            CD
          </span>
          <span className="rounded bg-slate-800 px-2.5 py-0.5 text-xs text-slate-400">
            Path: {path || "/"}
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => history.undo()}
            disabled={!history.canUndo}
            className="rounded bg-slate-800 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-slate-700 disabled:opacity-40"
          >
            Undo
          </button>
          <button
            type="button"
            onClick={() => history.redo()}
            disabled={!history.canRedo}
            className="rounded bg-slate-800 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-slate-700 disabled:opacity-40"
          >
            Redo
          </button>
          <button
            type="button"
            onClick={handlePublish}
            className="rounded bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Publish
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Drawer: Drag-and-Drop Blocks */}
        <aside className="w-72 overflow-y-auto border-r border-slate-800 bg-slate-900 p-4">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Available Blocks
          </h3>
          <Puck.Components />
        </aside>

        {/* Center Canvas */}
        <main className="flex-1 overflow-y-auto bg-slate-950 p-6">
          <div className="mx-auto h-[100vh] max-w-5xl  bg-white p-4 shadow-2xl text-slate-900">
            <Puck.Preview />
          </div>
        </main>

        {/* Right Panel: Fields / Props Inspector */}
        <aside className="w-80 overflow-y-auto border-l border-slate-800 bg-slate-900 p-4">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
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
        console.log(publishedData);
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
