import type { Config } from "@puckeditor/core";
import { useCallback, useEffect, useRef, useState } from "react";
import { dm_sans, fraunces } from "./lib/fonts";

function RichTextField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [toolbar, setToolbar] = useState<{ top: number; left: number } | null>(null);
  const initialized = useRef(false);

  // Set initial content once. We intentionally do NOT re-sync innerHTML on
  // every `value` change — contentEditable is uncontrolled by nature, and
  // re-writing innerHTML on each keystroke would blow away the cursor
  // position and undo history.
  useEffect(() => {
    if (!initialized.current && editorRef.current) {
      editorRef.current.innerHTML = value || "";
      initialized.current = true;
    }
  }, [value]);

  const updateToolbarPosition = useCallback(() => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !editorRef.current || !wrapperRef.current) {
      setToolbar(null);
      return;
    }
    const range = selection.getRangeAt(0);
    if (!editorRef.current.contains(range.commonAncestorContainer)) {
      setToolbar(null);
      return;
    }
    const rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      setToolbar(null);
      return;
    }
    const parentRect = wrapperRef.current.getBoundingClientRect();
    setToolbar({
      top: rect.top - parentRect.top - 42,
      left: rect.left - parentRect.left + rect.width / 2,
    });
  }, []);

  const emitChange = () => {
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  };

  const exec = (command: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    emitChange();
    setToolbar(null);
  };

  const handleLink = () => {
    const url = window.prompt("Link URL");
    if (url) exec("createLink", url);
  };

  return (
    <div ref={wrapperRef} className="relative">
      {toolbar && (
        <div
          className="absolute border z-20 flex -translate-x-1/2 items-center gap-0.5 rounded-lg bg-white text-black px-1 py-1 shadow-lg shadow-black/20"
          style={{ top: toolbar.top, left: toolbar.left }}
        >
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => exec("bold")}
            className="rounded px-2.5 py-1 text-xs font-bold text-black hover:bg-white/15"
            aria-label="Bold"
          >
            B
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={handleLink}
            className="rounded px-2.5 py-1 text-xs font-semibold text-black hover:bg-white/15"
            aria-label="Add link"
          >
            🔗 Link
          </button>
        </div>
      )}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onMouseUp={updateToolbarPosition}
        onKeyUp={updateToolbarPosition}
        onInput={emitChange}
        onBlur={() => {
          emitChange();
          setToolbar(null);
        }}
        className="min-h-[2.75rem] font-sans outline-none text-lg leading-8 text-black bg-white p-2 [&_a]:text-[#F10086] [&_a]:underline [&_a]:decoration-[#F10086]/40 [&_a]:underline-offset-2 [&_strong]:font-bold [&_strong]:text-[#180A0A]"
      />
    </div>
  );
}

// ============================================================================
// 1. PROPS — every block a full-featured blog/article CMS typically needs
// ============================================================================
export type BlogProps = {
  Hero: {
    title: string;
    subtitle: string;
    publishedAt: string;
    readTime?: string;
    category: string;
    coverImageUrl: string;
    authorName: string;
    authorAvatarUrl: string;
    tags: { tag: string }[];
  };
  Breadcrumb: {
    items: { label: string; url: string }[];
  };
  TableOfContents: {
    heading: string;
    items: { label: string; anchorId: string }[];
  };
  KeyTakeaways: {
    heading: string;
    items: { text: string }[];
  };
  HeadingBlock: {
    title: string;
    anchorId: string;
    level: "h1" | "h2" | "h3" | "h4";
  };
  Paragraph: {
    text: string;
  };
  ImageBlock: {
    imageUrl: string;
    altText: string;
    caption?: string;
  };
  Gallery: {
    images: { imageUrl: string; altText: string }[];
    columns: "2" | "3" | "4";
  };
  Callout: {
    type: "info" | "warning" | "success" | "error";
    title?: string;
    text: string;
  };
  Blockquote: {
    quote: string;
    attribution?: string;
  };
  CodeBlock: {
    code: string;
    language: string;
    fileName?: string;
  };
  ListBlock: {
    style: "bulleted" | "numbered" | "checked";
    items: { text: string }[];
  };
  Table: {
    headers: { label: string }[];
    rows: { cells: { value: string }[] }[];
  };
  Divider: {
    style: "line" | "dots" | "space";
  };
  VideoEmbed: {
    provider: "youtube" | "vimeo";
    videoId: string;
    caption?: string;
  };
  SocialEmbed: {
    platform: "twitter" | "instagram" | "tiktok" | "facebook";
    embedUrl: string;
  };
  Columns: {
    leftText: string;
    rightText: string;
  };
  ButtonCTA: {
    label: string;
    url: string;
    style: "primary" | "secondary" | "outline";
    openInNewTab: boolean;
  };
  StatsBlock: {
    stats: { value: string; label: string }[];
  };
  FAQAccordion: {
    heading: string;
    items: { question: string; answer: string }[];
  };
  NewsletterSignup: {
    heading: string;
    subheading: string;
    buttonLabel: string;
  };
  AuthorBio: {
    name: string;
    role: string;
    avatarUrl: string;
    bio: string;
    twitterUrl?: string;
    linkedinUrl?: string;
    websiteUrl?: string;
    facebookUrl?: string;
  };
  SocialShare: {
    heading: string;
  };
  RelatedPosts: {
    heading: string;
    posts: { title: string; imageUrl: string; url: string; category: string }[];
  };
  PostNavigation: {
    prevTitle?: string;
    prevUrl?: string;
    nextTitle?: string;
    nextUrl?: string;
  };
  Comments: {
    heading: string;
    provider: "disqus" | "giscus" | "native";
  };
};

// 2. ROOT / PAGE-LEVEL SETTINGS (SEO, layout, reading UX)
export type RootProps = {
  pageTitle: string;
  metaDescription: string;
  ogImageUrl: string;
  canonicalUrl: string;
  showAuthorAtBottom: boolean;
  showReadingProgressBar: boolean;
};

const today = new Date();

const year = today.getFullYear(); 

const month = today.getMonth() + 1; 

const date = today.getDate();

export const config: Config<BlogProps, RootProps> = {
  // --- ROOT PAGE LAYOUT FRAME ---
  root: {
    fields: {
      pageTitle: { type: "text", label: "Page Title / Meta" },
      metaDescription: { type: "textarea", label: "Meta Description (SEO)" },
      ogImageUrl: { type: "text", label: "Social Share Image (OG Image URL)" },
      canonicalUrl: { type: "text", label: "Canonical URL" },
      showReadingProgressBar: {
        type: "radio",
        label: "Show Reading Progress Bar",
        options: [
          { label: "Yes", value: true },
          { label: "No", value: false },
        ],
      },
      showAuthorAtBottom: {
        type: "radio",
        label: "Show Default Footer",
        options: [
          { label: "Yes", value: true },
          { label: "No", value: false },
        ],
      },
    },
    defaultProps: {
      pageTitle: "Blog Article",
      metaDescription: "",
      ogImageUrl: "",
      canonicalUrl: "",
      showReadingProgressBar: true,
      showAuthorAtBottom: true,
    },
    render: ({ children, showReadingProgressBar }) => {
      return (
        <article className={`${dm_sans.className} min-h-screen bg-white font-sans text-black antialiased`}>
          {showReadingProgressBar && <ReadingProgressBar />}
          <main className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
            <div className="space-y-8">{children}</div>
          </main>
        </article>
      );
    },
  },

  // --- INDIVIDUAL BLOG COMPONENTS ---
  components: {
    Hero: {
      fields: {
        title: { type: "text" },
        subtitle: { type: "textarea" },
        category: { type: "text" },
        publishedAt: { type: "text" },
        readTime: { type: "text" },
        coverImageUrl: { type: "text", label: "Cover Image URL" },
        authorName: { type: "text", label: "Author Name" },
        authorAvatarUrl: { type: "text", label: "Author Avatar URL" },
        tags: {
          type: "array",
          label: "Tags",
          arrayFields: { tag: { type: "text" } },
          getItemSummary: (item) => item.tag || "Tag",
        },
      },
      defaultProps: {
        title: "Building Modern Web Applications",
        subtitle: "A deep dive into block-based CMS architecture and React components.",
        category: "online work",
        publishedAt: `${date} / ${month} / ${year}`,
        // readTime: "5 min read",
        coverImageUrl: "",
        authorName: "Carol Muthoni",
        authorAvatarUrl: "data:image/jpeg;base64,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",
        tags: [{ tag: "React" }, { tag: "CMS" }],
      },
      render: ({ title, subtitle, category, publishedAt, readTime, coverImageUrl, authorName, authorAvatarUrl, tags }) => (
        <header className="space-y-6 pb-10 border-b border-[#180A0A]/10 p-4">
          {category && (
            <span className="inline-flex items-center rounded-md bg-[#F10086]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F10086]">
              {category}
            </span>
          )}
          <h1 className={`${fraunces.className} font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#180A0A] leading-[1.1]`}>
            {title}
          </h1>
          {subtitle && (
            <p className={`${dm_sans.className} text-xl text-[#180A0A]/60 font-normal leading-relaxed`}>{subtitle}</p>
          )}

          <div className={`${dm_sans.className} flex items-center gap-3 pt-1`}>
            {authorAvatarUrl ? (
              <img src={authorAvatarUrl} alt={authorName} className="h-10 w-10 rounded-full object-cover border border-[#180A0A]/10" />
            ) : (
              <div className="h-10 w-10 rounded-full bg-[#711A75]/15 flex items-center justify-center text-sm font-bold text-[#711A75]">
                {authorName?.[0] ?? "A"}
              </div>
            )}
            <div className="text-sm leading-tight">
              <p className="font-semibold text-[#180A0A]">{authorName}</p>
              <p className="text-[#180A0A]/50">
                {publishedAt} · {readTime}
              </p>
            </div>
          </div>

          {tags?.length > 0 && (
            <div className={`${dm_sans.className} flex flex-wrap gap-2`}>
              {tags.map((t, i) => (
                <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#711A75]/8 text-[#711A75]">
                  #{t.tag}
                </span>
              ))}
            </div>
          )}

          {coverImageUrl && (
            <div className="overflow-hidden rounded-2xl border border-[#180A0A]/10 shadow-sm -mx-6 sm:mx-0">
              <img src={coverImageUrl} alt={title} className="w-full h-auto object-cover max-h-[480px]" />
            </div>
          )}
        </header>
      ),
    },

    // 2. Breadcrumb navigation
    Breadcrumb: {
      fields: {
        items: {
          type: "array",
          arrayFields: { label: { type: "text" }, url: { type: "text" } },
          getItemSummary: (item) => item.label || "Item",
        },
      },
      defaultProps: {
        items: [
          { label: "Home", url: "/" },
          { label: "Blog", url: "/blog" },
        ],
      },
      render: ({ items }) => (
        <nav className="text-sm text-[#180A0A]/45" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5">
            {items.map((item, i) => (
              <li key={i} className="flex items-center gap-1.5">
                <a href={item.url} className="hover:text-[#F10086] hover:underline">
                  {item.label}
                </a>
                {i < items.length - 1 && <span className="text-[#180A0A]/20">/</span>}
              </li>
            ))}
          </ol>
        </nav>
      ),
    },

    // 3. Table of Contents — sticky rail on desktop (HubSpot reading aid),
    // stacks inline above the fold on mobile.
    TableOfContents: {
      fields: {
        heading: { type: "text" },
        items: {
          type: "array",
          arrayFields: {
            label: { type: "text" },
            anchorId: { type: "text", label: "Anchor ID (matches a Heading's Anchor ID)" },
          },
          getItemSummary: (item) => item.label || "Link",
        },
      },
      defaultProps: {
        heading: "In this article",
        items: [{ label: "Introduction", anchorId: "introduction" }],
      },
      render: ({ heading, items }) => (
        <nav className="lg:sticky lg:top-8 rounded-2xl border border-[#180A0A]/10 bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#711A75] mb-3">{heading}</p>
          <ol className="space-y-2.5">
            {items.map((item, i) => (
              <li key={i}>
                <a
                  href={`#${item.anchorId}`}
                  className="text-sm text-[#180A0A]/65 hover:text-[#F10086] flex gap-2 leading-snug"
                >
                  <span className="text-[#180A0A]/25 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ),
    },

    // 4. Key Takeaways — the boxed "TL;DR" summary common at the top of
    // long-form HubSpot-style posts.
    KeyTakeaways: {
      fields: {
        heading: { type: "text" },
        items: {
          type: "array",
          arrayFields: { text: { type: "text" } },
          getItemSummary: (item) => item.text || "Takeaway",
        },
      },
      defaultProps: {
        heading: "Key takeaways",
        items: [{ text: "The main point a skimming reader should walk away with." }],
      },
      render: ({ heading, items }) => (
        <div className="rounded-2xl bg-[#711A75]/5 border border-[#711A75]/15 p-6">
          <p className="font-serif text-lg font-bold text-[#711A75] mb-3">{heading}</p>
          <ul className="space-y-2.5">
            {items.map((item, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-[#180A0A]/80">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#F10086]" />
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      ),
    },

    // 5. Headings (H1-H4) with anchor ids for TOC / deep-linking
    HeadingBlock: {
      fields: {
        title: { type: "text" },
        anchorId: { type: "text", label: "Anchor ID (for TOC linking)" },
        level: {
          type: "select",
          options: [
            { label: "Heading 1 (H1)", value: "h1" },
            { label: "Heading 2 (H2)", value: "h2" },
            { label: "Heading 3 (H3)", value: "h3" },
            { label: "Heading 4 (H4)", value: "h4" },
          ],
        },
      },
      defaultProps: { title: "Section Heading", anchorId: "", level: "h2" },
      render: ({ title, anchorId, level }) => {
        const id = anchorId || undefined;
        const base = `${fraunces.className} font-extrabold text-black scroll-mt-24`;
        if (level === "h1") return <h1 id={id} className={`${fraunces.className} font-extrabold text-4xl pt-4`}>{title}</h1>;
        if (level === "h3") return <h3 id={id} className={`${fraunces.className} font-extrabold text-2xl pt-4`}>{title}</h3>;
        if (level === "h4") return <h4 id={id} className={`${fraunces.className} font-extrabold text-xl pt-2`}>{title}</h4>;
        return <h2 id={id} className={`${fraunces.className} text-3xl pt-6 font-extrabold tracking-tight`}>{title}</h2>;
      },
    },

    // 6. Rich Text Paragraph — supports inline Bold + Hyperlink via a
    // floating selection toolbar (highlight text to see it).
    Paragraph: {
      fields: {
        text: {
          type: "custom",
          render: ({ value, onChange }) => (
            <RichTextField value={value ?? ""} onChange={onChange} />
          ),
        },
      },
      defaultProps: {
        text: "text paragraph",
      },
      render: ({ text }) => (
        <p
          className="text-lg mt-2 mb-4 leading-8 text-[#180A0A]/80 font-normal [&_a]:text-[#F10086] [&_a]:underline [&_a]:text-blue-500 [&_a]:underline-offset-2 [&_strong]:font-bold [&_strong]:text-[#180A0A]"
          dangerouslySetInnerHTML={{ __html: text }}
        />
      ),
    },

    // 7. Responsive Image with Caption
    ImageBlock: {
      fields: {
        imageUrl: { type: "text" },
        altText: { type: "text" },
        caption: { type: "text" },
      },
      defaultProps: {
        imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
        altText: "Developer workspace",
        caption: "A clean modern setup for modern engineering.",
      },
      render: ({ imageUrl, altText, caption }) => (
        <figure className="my-8 space-y-2 -mx-6 sm:mx-0">
          <div className="overflow-hidden rounded-2xl border border-[#180A0A]/10 shadow-sm bg-[#180A0A]/5">
            <img src={imageUrl} alt={altText} className="w-full h-auto object-cover max-h-[450px]" />
          </div>
          {caption && <figcaption className="text-center text-sm text-[#180A0A]/45 italic px-6 sm:px-0">{caption}</figcaption>}
        </figure>
      ),
    },

    // 8. Image Gallery Grid
    Gallery: {
      fields: {
        columns: {
          type: "select",
          options: [
            { label: "2 columns", value: "2" },
            { label: "3 columns", value: "3" },
            { label: "4 columns", value: "4" },
          ],
        },
        images: {
          type: "array",
          arrayFields: { imageUrl: { type: "text" }, altText: { type: "text" } },
          getItemSummary: (item) => item.altText || "Image",
        },
      },
      defaultProps: {
        columns: "3",
        images: [{ imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80", altText: "Gallery image" }],
      },
      render: ({ images, columns }) => (
        <div className={`grid gap-3 my-6 grid-cols-2 ${columns === "3" ? "sm:grid-cols-3" : columns === "4" ? "sm:grid-cols-4" : ""}`}>
          {images.map((img, i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-[#180A0A]/10 bg-[#180A0A]/5 aspect-square">
              <img src={img.imageUrl} alt={img.altText} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      ),
    },

    // 9. Callout / Notice Box
    Callout: {
      fields: {
        type: {
          type: "select",
          options: [
            { label: "Info", value: "info" },
            { label: "Warning", value: "warning" },
            { label: "Success", value: "success" },
            { label: "Error", value: "error" },
          ],
        },
        title: { type: "text" },
        text: { type: "textarea" },
      },
      defaultProps: { type: "info", title: "", text: "Pro tip: Always make sure to test your API responses before pushing to production." },
      render: ({ type, title, text }) => {
        const styles: Record<string, string> = {
          info: "bg-[#711A75]/6 border-[#711A75] text-[#711A75]",
          warning: "bg-amber-50 border-amber-400 text-amber-900",
          success: "bg-emerald-50 border-emerald-500 text-emerald-900",
          error: "bg-[#F10086]/6 border-[#F10086] text-[#F10086]",
        };
        return (
          <div className={`p-4 my-4 rounded-r-lg border-l-4 shadow-sm ${styles[type]}`}>
            {title && <p className="font-bold mb-1">{title}</p>}
            <p className="text-base font-medium text-[#180A0A]/80">{text}</p>
          </div>
        );
      },
    },

    // 10. Blockquote / Pull Quote
    Blockquote: {
      fields: { quote: { type: "textarea" }, attribution: { type: "text" } },
      defaultProps: { quote: "Design is not just what it looks like and feels like. Design is how it works.", attribution: "" },
      render: ({ quote, attribution }) => (
        <blockquote className="my-8 border-l-4 border-[#F10086] pl-6 py-1">
          <p className="font-serif text-2xl font-medium text-[#180A0A] italic leading-snug">“{quote}”</p>
          {attribution && <cite className="block mt-3 text-sm not-italic text-[#180A0A]/45">— {attribution}</cite>}
        </blockquote>
      ),
    },

    // 11. Code Block / Snippet Display
    CodeBlock: {
      fields: { language: { type: "text" }, fileName: { type: "text" }, code: { type: "textarea" } },
      defaultProps: { language: "typescript", fileName: "", code: `const greet = (name: string): string => {\n  return \`Hello, \${name}!\`;\n};` },
      render: ({ language, fileName, code }) => (
        <div className="my-6 rounded-xl overflow-hidden bg-[#180A0A] text-[#FFFBF7] font-mono text-sm shadow-md">
          <div className="bg-white/5 px-4 py-1.5 text-xs text-white/40 border-b border-white/10 flex justify-between">
            <span>{fileName || language}</span>
            {fileName && <span>{language}</span>}
          </div>
          <pre className="p-4 overflow-x-auto">
            <code>{code}</code>
          </pre>
        </div>
      ),
    },

    // 12. List Block (bulleted / numbered / checklist)
    ListBlock: {
      fields: {
        style: {
          type: "select",
          options: [
            { label: "Bulleted", value: "bulleted" },
            { label: "Numbered", value: "numbered" },
            { label: "Checklist", value: "checked" },
          ],
        },
        items: {
          type: "array",
          arrayFields: { text: { type: "text" } },
          getItemSummary: (item) => item.text || "List item",
        },
      },
      defaultProps: { style: "bulleted", items: [{ text: "First point" }, { text: "Second point" }] },
      render: ({ style, items }) => {
        if (style === "checked") {
          return (
            <ul className={`space-y-2 my-4 ${dm_sans.className}`}>
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-lg text-[#180A0A]/80">
                  <span className="mt-1.5 w-4 h-4 flex-shrink-0 rounded border border-[#711A75]/40 bg-[#711A75]/10" />
                  {item.text}
                </li>
              ))}
            </ul>
          );
        }
        const Tag = style === "numbered" ? "ol" : "ul";
        return (
          <Tag className={`my-4 pl-6 ${dm_sans.className} space-y-2 text-lg text-[#180A0A]/80 marker:text-[#F10086] ${style === "numbered" ? "list-decimal" : "list-disc"}`}>
            {items.map((item, i) => (
              <li key={i}>{item.text}</li>
            ))}
          </Tag>
        );
      },
    },

    // 13. Table — bug fixed: always renders one <td> per header, seeds new
    // rows with real cells, and self-heals if headers/rows get out of sync.
    Table: {
      fields: {
        headers: {
          type: "array",
          arrayFields: { label: { type: "text" } },
          getItemSummary: (item) => item.label || "Header",
          defaultItemProps: { label: "Column" },
        },
        rows: {
          type: "array",
          arrayFields: {
            cells: {
              type: "array",
              arrayFields: { value: { type: "text" } },
              getItemSummary: (item) => item.value || "Cell",
              defaultItemProps: { value: "" },
            },
          },
          getItemSummary: () => "Row",
          // Seeds a new row with 3 real, editable cells (matching the
          // default 3-column header) instead of an empty array.
          defaultItemProps: { cells: [{ value: "" }, { value: "" }, { value: "" }] },
        },
      },
      defaultProps: {
        headers: [{ label: "Feature" }, { label: "Free" }, { label: "Pro" }],
        rows: [{ cells: [{ value: "Custom domains" }, { value: "No" }, { value: "Yes" }] }],
      },
      render: ({ headers, rows }) => (
        <div className="my-8 overflow-x-auto rounded-xl border border-[#180A0A]/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#711A75]/5">
              <tr>
                {headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 font-semibold text-[#180A0A] border-b border-[#180A0A]/10">
                    {h.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-[#180A0A]/5 last:border-0 hover:bg-[#F10086]/[0.03]">
                  {/* Iterate headers, not row.cells — guarantees column
                      count always matches the header row even if a row
                      was added before a column, or vice versa. */}
                  {headers.map((_, colIndex) => (
                    <td key={colIndex} className="px-4 py-3 text-[#180A0A]/65">
                      {row.cells?.[colIndex]?.value ?? ""}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ),
    },

    // 14. Divider
    Divider: {
      fields: {
        style: {
          type: "select",
          options: [
            { label: "Line", value: "line" },
            { label: "Dots", value: "dots" },
            { label: "Space only", value: "space" },
          ],
        },
      },
      defaultProps: { style: "line" },
      render: ({ style }) => {
        if (style === "dots") {
          return (
            <div className="flex justify-center gap-2 py-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#711A75]/30" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#711A75]/30" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#711A75]/30" />
            </div>
          );
        }
        if (style === "space") return <div className="py-6" />;
        return <hr className="my-8 border-[#180A0A]/10" />;
      },
    },

    // 15. Video Embed (YouTube / Vimeo)
    VideoEmbed: {
      fields: {
        provider: {
          type: "select",
          options: [
            { label: "YouTube", value: "youtube" },
            { label: "Vimeo", value: "vimeo" },
          ],
        },
        videoId: { type: "text", label: "Video ID (not full URL)" },
        caption: { type: "text" },
      },
      defaultProps: { provider: "youtube", videoId: "", caption: "" },
      render: ({ provider, videoId, caption }) => {
        const src = provider === "youtube" ? `https://www.youtube.com/embed/${videoId}` : `https://player.vimeo.com/video/${videoId}`;
        return (
          <figure className="my-8 space-y-2">
            <div className="relative w-full overflow-hidden rounded-2xl border border-[#180A0A]/10 bg-[#180A0A]" style={{ paddingTop: "56.25%" }}>
              {videoId && (
                <iframe
                  src={src}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title="Embedded video"
                />
              )}
            </div>
            {caption && <figcaption className="text-center text-sm text-[#180A0A]/45 italic">{caption}</figcaption>}
          </figure>
        );
      },
    },

    // 16. Social Embed (Twitter / Instagram / TikTok placeholder card)
    SocialEmbed: {
      fields: {
        platform: {
          type: "select",
          options: [
            { label: "Twitter / X", value: "twitter" },
            { label: "Instagram", value: "instagram" },
            { label: "TikTok", value: "tiktok" },
          ],
        },
        embedUrl: { type: "text" },
      },
      defaultProps: { platform: "twitter", embedUrl: "" },
      render: ({ platform, embedUrl }) => (
        <div className="my-6 rounded-xl border border-[#180A0A]/10 p-5 bg-[#711A75]/[0.03] text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#180A0A]/40 mb-2">{platform} post</p>
          <a href={embedUrl} target="_blank" rel="noreferrer" className="text-[#F10086] hover:underline break-all text-sm">
            {embedUrl || "Paste the post URL in settings"}
          </a>
        </div>
      ),
    },

    // 17. Two-column text layout
    Columns: {
      fields: { leftText: { type: "textarea" }, rightText: { type: "textarea" } },
      defaultProps: { leftText: "Left column content...", rightText: "Right column content..." },
      render: ({ leftText, rightText }) => (
        <div className="grid sm:grid-cols-2 gap-8 my-6">
          <p className="text-lg leading-8 text-[#180A0A]/80">{leftText}</p>
          <p className="text-lg leading-8 text-[#180A0A]/80">{rightText}</p>
        </div>
      ),
    },

    // 18. Button / Call to Action
    ButtonCTA: {
      fields: {
        label: { type: "text" },
        url: { type: "text" },
        style: {
          type: "select",
          options: [
            { label: "Primary (Filled)", value: "primary" },
            { label: "Secondary (Soft)", value: "secondary" },
            { label: "Outline", value: "outline" },
          ],
        },
        openInNewTab: {
          type: "radio",
          options: [
            { label: "Yes", value: true },
            { label: "No", value: false },
          ],
        },
      },
      defaultProps: { label: "Read more", url: "#", style: "primary", openInNewTab: false },
      render: ({ label, url, style, openInNewTab }) => {
        const styles: Record<string, string> = {
          primary: "bg-[#F10086] text-white hover:bg-[#d1006f]",
          secondary: "bg-[#F10086]/10 text-[#F10086] hover:bg-[#F10086]/15",
          outline: "border border-[#180A0A]/20 text-[#180A0A] hover:border-[#F10086] hover:text-[#F10086]",
        };
        return (
          <div className="my-6">
            <a
              href={url}
              target={openInNewTab ? "_blank" : undefined}
              rel={openInNewTab ? "noreferrer" : undefined}
              className={`inline-block px-6 py-3 rounded-lg font-semibold text-sm transition-colors ${styles[style]}`}
            >
              {label}
            </a>
          </div>
        );
      },
    },

    // 19. Stats / Key Metrics
    StatsBlock: {
      fields: {
        stats: {
          type: "array",
          arrayFields: { value: { type: "text" }, label: { type: "text" } },
          getItemSummary: (item) => item.label || "Stat",
        },
      },
      defaultProps: { stats: [{ value: "10k+", label: "Developers" }, { value: "99.9%", label: "Uptime" }] },
      render: ({ stats }) => (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 my-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center p-4 rounded-xl bg-[#711A75]/5 border border-[#711A75]/10">
              <p className="font-serif text-3xl font-extrabold text-[#F10086]">{s.value}</p>
              <p className="text-sm text-[#180A0A]/50 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      ),
    },

    // 20. FAQ Accordion
    FAQAccordion: {
      fields: {
        heading: { type: "text" },
        items: {
          type: "array",
          arrayFields: { question: { type: "text" }, answer: { type: "textarea" } },
          getItemSummary: (item) => item.question || "Question",
        },
      },
      defaultProps: { heading: "Frequently asked questions", items: [{ question: "What is this?", answer: "An answer goes here." }] },
      render: ({ heading, items }) => (
        <div className={`my-8 ${dm_sans.className}`}>
          {heading && <h2 className={`${fraunces.className} text-2xl font-bold text-[#180A0A] mb-4 px-4`}>{heading}</h2>}
          <div className="divide-y divide-[#180A0A]/10 border-t border-b border-[#180A0A]/10">
            {items.map((item, i) => (
              <details key={i} className="group py-4 px-8">
                <summary className="cursor-pointer list-none flex justify-between items-center font-semibold text-[#180A0A]">
                  {item.question}
                  <span className="text-[#F10086] group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                </summary>
                <p className="mt-2 text-[#180A0A]/65 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      ),
    },

    // 21. Newsletter Signup
    NewsletterSignup: {
      fields: { heading: { type: "text" }, subheading: { type: "textarea" }, buttonLabel: { type: "text" } },
      defaultProps: { heading: "Enjoyed this article?", subheading: "Get the next one straight to your inbox.", buttonLabel: "Subscribe" },
      render: ({ heading, subheading, buttonLabel }) => (
        <div className={`my-10 rounded-2xl bg-white text-black p-8 text-center space-y-3 ${fraunces.className}`}>
          <h3 className="font-serif text-2xl font-bold">{heading}</h3>
          <p className="text-white/60">{subheading}</p>
          <div className={`flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2 ${dm_sans.className}`}>
            <input type="email" placeholder="you@example.com" className="flex-1 px-4 py-2.5 border border-[#F10086] rounded-lg text-[#180A0A] text-sm outline-none" />
            <button className="px-5 py-2.5 rounded-lg bg-[#F10086] hover:bg-[#d1006f] font-semibold text-sm transition-colors">
              {buttonLabel}
            </button>
          </div>
        </div>
      ),
    },

    // 22. Author Bio Block
    AuthorBio: {
      fields: {
        name: { type: "text" },
        role: { type: "text" },
        avatarUrl: { type: "text" },
        bio: { type: "textarea" },
        facebookUrl: { type: "text" },
        linkedinUrl: { type: "text" },
        websiteUrl: { type: "text" },
      },
      defaultProps: {
        name: "Carol Muthoni",
        role: "Digital Coach",
        avatarUrl: "data:image/jpeg;base64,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",
        bio: "Writes about growing an SME's digital presence, one practical step at a time.",
        facebookUrl: "https://www.facebook.com/share/1Cvv1Vz9gV/",
        linkedinUrl: "https://www.linkedin.com/in/carolyne-muthoni-muiruri?",
        websiteUrl: "https://www.carolthedigitalcoach.com/",
      },
      render: ({ name, role, avatarUrl, bio, twitterUrl, linkedinUrl, facebookUrl, websiteUrl }) => (
        <div className={`flex items-start gap-4 p-6 my-8 rounded-2xl bg-[#711A75]/5 border border-[#711A75]/10 ${dm_sans.className}`}>
          {avatarUrl ? (
            <img src={avatarUrl} alt={name} className="w-14 h-14 rounded-full object-cover border border-[#180A0A]/10 flex-shrink-0" />
          ) : (
            <div className="w-14 h-14 rounded-full bg-[#711A75]/15 flex items-center justify-center font-bold text-[#711A75] flex-shrink-0">
              {name?.[0] ?? "A"}
            </div>
          )}
          <div className="space-y-1">
            <h4 className={`font-bold text-[#180A0A] ${fraunces.className}`}>{name}</h4>
            <p className="text-sm text-[#180A0A]/50">{role}</p>
            {bio && <p className="text-sm text-[#180A0A]/65 mt-1">{bio}</p>}
            <div className="flex gap-3 pt-1 text-xs font-medium text-[#F10086]">
              {twitterUrl && <a href={twitterUrl} className="hover:underline">Twitter</a>}
              {facebookUrl && <a href={facebookUrl} className="hover:underline">Facebook</a>}
              {linkedinUrl && <a href={linkedinUrl} className="hover:underline">LinkedIn</a>}
              {websiteUrl && <a href={websiteUrl} className="hover:underline">Website</a>}
            </div>
          </div>
        </div>
      ),
    },

    // 23. Social Share Bar
    SocialShare: {
      fields: { heading: { type: "text" } },
      defaultProps: { heading: "Share this article" },
      render: ({ heading }) => (
        <div className="flex items-center gap-4 py-6 border-y border-[#180A0A]/10 my-8">
          <span className="text-sm font-semibold text-[#180A0A]/45">{heading}</span>
          <div className="flex gap-2">
            {["X", "in", "f", "🔗"].map((icon, i) => (
              <button
                key={i}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-[#180A0A]/15 text-[#180A0A]/60 hover:border-[#F10086] hover:text-[#F10086] text-sm font-semibold"
                aria-label={`Share (${icon})`}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>
      ),
    },

    // 24. Related Posts Grid
    RelatedPosts: {
      fields: {
        heading: { type: "text" },
        posts: {
          type: "array",
          arrayFields: { title: { type: "text" }, imageUrl: { type: "text" }, url: { type: "text" }, category: { type: "text" } },
          getItemSummary: (item) => item.title || "Post",
        },
      },
      defaultProps: { heading: "You might also like", posts: [] },
      render: ({ heading, posts }) => (
        <div className={`my-10 ${dm_sans.className}`}>
          <h3 className="font-serif text-xl font-bold text-[#180A0A] mb-4">{heading}</h3>
          <div className="grid sm:grid-cols-3 gap-5">
            {posts.map((post, i) => (
              <a key={i} href={post.url} className="group block">
                <div className="overflow-hidden rounded-xl border border-[#180A0A]/10 bg-[#180A0A]/5 aspect-video mb-2">
                  {post.imageUrl && (
                    <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  )}
                </div>
                <p className="text-xs font-semibold text-[#F10086] uppercase tracking-wide">{post.category}</p>
                <p className="text-sm font-semibold text-[#180A0A] group-hover:text-[#F10086] leading-snug">{post.title}</p>
              </a>
            ))}
          </div>
        </div>
      ),
    },

    // 25. Prev / Next Post Navigation
    PostNavigation: {
      fields: { prevTitle: { type: "text" }, prevUrl: { type: "text" }, nextTitle: { type: "text" }, nextUrl: { type: "text" } },
      defaultProps: { prevTitle: "", prevUrl: "", nextTitle: "", nextUrl: "" },
      render: ({ prevTitle, prevUrl, nextTitle, nextUrl }) => (
        <div className="grid sm:grid-cols-2 gap-4 my-10 pt-6 border-t border-[#180A0A]/10">
          {prevTitle && prevUrl ? (
            <a href={prevUrl} className="p-4 rounded-xl border border-[#180A0A]/10 hover:border-[#F10086] group">
              <p className="text-xs text-[#180A0A]/35 mb-1">← Previous</p>
              <p className="font-semibold text-[#180A0A] group-hover:text-[#F10086]">{prevTitle}</p>
            </a>
          ) : (
            <div />
          )}
          {nextTitle && nextUrl && (
            <a href={nextUrl} className="p-4 rounded-xl border border-[#180A0A]/10 hover:border-[#F10086] text-right group">
              <p className="text-xs text-[#180A0A]/35 mb-1">Next →</p>
              <p className="font-semibold text-[#180A0A] group-hover:text-[#F10086]">{nextTitle}</p>
            </a>
          )}
        </div>
      ),
    },

    // 26. Comments Section (placeholder, wire to provider client-side)
    Comments: {
      fields: {
        heading: { type: "text" },
        provider: {
          type: "select",
          options: [
            { label: "Disqus", value: "disqus" },
            { label: "Giscus (GitHub Discussions)", value: "giscus" },
            { label: "Native", value: "native" },
          ],
        },
      },
      defaultProps: { heading: "Comments", provider: "native" },
      render: ({ heading, provider }) => (
        <div className="my-10 pt-8 border-t border-[#180A0A]/10">
          <h3 className="font-serif text-xl font-bold text-[#180A0A] mb-4">{heading}</h3>
          <div className="rounded-xl border border-dashed border-[#180A0A]/15 p-8 text-center text-sm text-[#180A0A]/35">
            {provider === "native" ? "Native comment form renders here at runtime." : `${provider} embed script mounts here at runtime.`}
          </div>
        </div>
      ),
    },
  },
};

function ReadingProgressBar() {
  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-[#180A0A]/5 z-50">
      <div className="h-full bg-[#F10086] " style={{ width: "var(--progress, 0%)" }} />
    </div>
  );
}

export default config;