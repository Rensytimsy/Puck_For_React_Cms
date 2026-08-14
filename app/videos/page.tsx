"use client"

import { useState, type FormEvent } from "react";


export type ComingSoonPageProps = {
  /** What the visitor was trying to reach, e.g. "This article" or "The video library" */
  subject?: string;
  /** Optional short reason, e.g. "We're still writing this one." */
  note?: string;
  /** Rough timing hint — keep it soft, CMS timelines slip. */
  eta?: string;
  backHref?: string;
  backLabel?: string;
  /** Called with the submitted email. If omitted, the form still renders but no-ops. */
  onNotify?: (email: string) => Promise<void> | void;
};

// ---------------------------------------------------------------------------
// Icon
// ---------------------------------------------------------------------------

function ArrowLeftIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 10H4M9 5l-5 5 5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="4.5" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3.5 5.5l6.5 5 6.5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}


function SkeletonArticle() {
  return (
    <div
      className="relative rounded-[24px] border-2 border-dashed border-[#EDE1E6] bg-[#FFFDFE] px-7 py-8 sm:px-10 sm:py-10 w-full max-w-md"
      aria-hidden="true"
    >
      <span
        className="absolute -top-3 left-7 bg-white px-2.5 text-[10px] tracking-[0.08em] uppercase text-[#F10086] font-semibold"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        Draft
      </span>

      <div className="h-3 w-20 rounded-full bg-[#EDE1E6] mb-4" />
      <div className="h-5 w-full rounded-full bg-[#EDE1E6] mb-2.5" />
      <div className="h-5 w-4/5 rounded-full bg-[#EDE1E6] mb-6" />

      <div className="flex items-center gap-2 mb-6">
        <div className="w-7 h-7 rounded-full bg-[#EDE1E6]" />
        <div className="h-2.5 w-24 rounded-full bg-[#EDE1E6]" />
      </div>

      <div className="space-y-2.5">
        <div className="h-2.5 w-full rounded-full bg-[#EDE1E6]" />
        <div className="h-2.5 w-full rounded-full bg-[#EDE1E6]" />
        <div className="h-2.5 w-2/3 rounded-full bg-[#EDE1E6]" />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function ComingSoonPage({
  subject = "This page",
  note = "We're still writing this one — check back soon.",
  eta,
  backHref = "/journal",
  backLabel = "Back to the Journal",
  onNotify,
}: ComingSoonPageProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("submitting");
    try {
      // TODO: wire to the real subscribe endpoint (Puck CMS / mailing list
      // provider). onNotify is left optional so this page works standalone
      // before that's built.
      await onNotify?.(email.trim());
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-5xl mx-auto px-6 sm:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div className="order-2 lg:order-1">

            <h1
              className="text-[#180A0A] text-[2rem] sm:text-[2.4rem] leading-[1.1] font-semibold mb-4"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {subject} isn't ready yet
            </h1>

            <p className="text-[#6B5A63] text-[1.05rem] leading-relaxed mb-2 max-w-[42ch]">
              {note}
            </p>

            {/* {eta && (
              <p className="text-[#6B5A63] text-sm mb-8">
                Expected around{" "}
                <span className="text-[#180A0A] font-medium">{eta}</span>.
              </p>
            )}
            {!eta && <div className="mb-8" />}

            {status === "done" ? (
              <div className="inline-flex items-center gap-2 text-[#180A0A] font-medium">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#F10086] text-white">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                We'll email you when it's live.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-8 max-w-md">
                <label htmlFor="notify-email" className="sr-only">
                  Email address
                </label>
                <div className="relative flex-1">
                  <MailIcon className="w-4 h-4 text-[#6B5A63] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="notify-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@business.co.ke"
                    className="w-full pl-10 pr-3 py-2.5 rounded-full border border-[#EDE1E6] text-sm text-[#180A0A] placeholder:text-[#6B5A63]/70 outline-none focus:border-[#711A75] transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="rounded-full bg-[#F10086] text-white text-sm font-semibold px-5 py-2.5 hover:bg-[#711A75] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? "Sending…" : "Notify me"}
                </button>
              </form>
            )}
            {status === "error" && (
              <p className="text-sm text-[#F10086] -mt-5 mb-8">
                Something went wrong — try again in a moment.
              </p>
            )} */}

            <a
              href={"/"}
              className="group inline-flex items-center gap-2 text-[#711A75] font-semibold text-sm"
            >
              <ArrowLeftIcon className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Back to home page
            </a>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <SkeletonArticle />
          </div>
        </div>
      </div>
    </div>
  );
}
