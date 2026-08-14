import type { Config } from "@puckeditor/core";

// ============================================================================
// 1. PROPS — every block a full-featured blog/article CMS typically needs
// ============================================================================
export type BlogProps = {
  Hero: {
    title: string;
    subtitle: string;
    publishedAt: string;
    readTime: string;
    category: string;
    coverImageUrl: string;
    tags: { tag: string }[];
  };
  Breadcrumb: {
    items: { label: string; url: string }[];
  };
  TableOfContents: {
    heading: string;
    items: { label: string; anchorId: string }[];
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
    platform: "twitter" | "instagram" | "tiktok";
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
    render: ({ children, showAuthorAtBottom, showReadingProgressBar }) => {
      return (
        <article className="min-h-screen bg-white text-slate-900 font-sans antialiased">
          {showReadingProgressBar && <ReadingProgressBar />}

          <main className="max-w-3xl mx-auto px-6 py-12 space-y-8">
            {children}
          </main>
{/* 
          {showAuthorAtBottom && (
            <footer className="max-w-3xl mx-auto px-6 pb-16 pt-8 border-t border-slate-100 text-center text-sm text-slate-500">
              <p>Thanks for reading!, from carol the digital coach</p>
            </footer>
          )} */}
        </article>
      );
    },
  },

  // --- INDIVIDUAL BLOG COMPONENTS ---
  components: {
    // 1. Hero / Article Title Section
    Hero: {
      fields: {
        title: { type: "text" },
        subtitle: { type: "textarea" },
        category: { type: "text" },
        publishedAt: { type: "text" },
        readTime: { type: "text" },
        coverImageUrl: { type: "text", label: "Cover Image URL" },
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
        category: "Engineering",
        publishedAt: "July 30, 2026",
        readTime: "5 min read",
        coverImageUrl: "",
        tags: [{ tag: "React" }, { tag: "CMS" }],
      },
      render: ({ title, subtitle, category, publishedAt, readTime, coverImageUrl, tags }) => (
        <header className="space-y-4 pb-8 border-b border-slate-200">
          <div className="flex items-center gap-3 text-sm font-semibold text-indigo-600">
            <span className="uppercase tracking-wider">{category}</span>
            <span>•</span>
            <span className="text-slate-500 font-normal">{publishedAt}</span>
            <span>•</span>
            <span className="text-slate-500 font-normal">{readTime}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl text-slate-600 font-normal leading-relaxed">
              {subtitle}
            </p>
          )}
          {tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {tags.map((t, i) => (
                <span
                  key={i}
                  className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600"
                >
                  #{t.tag}
                </span>
              ))}
            </div>
          )}
          {coverImageUrl && (
            <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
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
          arrayFields: {
            label: { type: "text" },
            url: { type: "text" },
          },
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
        <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5">
            {items.map((item, i) => (
              <li key={i} className="flex items-center gap-1.5">
                <a href={item.url} className="hover:text-indigo-600 hover:underline">
                  {item.label}
                </a>
                {i < items.length - 1 && <span className="text-slate-300">/</span>}
              </li>
            ))}
          </ol>
        </nav>
      ),
    },

    // 3. Table of Contents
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
        <nav className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500 mb-3">{heading}</p>
          <ol className="space-y-2">
            {items.map((item, i) => (
              <li key={i}>
                <a
                  href={`#${item.anchorId}`}
                  className="text-sm text-indigo-600 hover:underline flex gap-2"
                >
                  <span className="text-slate-400">{i + 1}.</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ),
    },

    // 4. Headings (H1-H4) with anchor ids for TOC / deep-linking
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
      defaultProps: {
        title: "Section Heading",
        anchorId: "",
        level: "h2",
      },
      render: ({ title, anchorId, level }) => {
        const id = anchorId || undefined;
        if (level === "h1") {
          return <h1 id={id} className="text-4xl font-extrabold text-slate-900 pt-4 scroll-mt-24">{title}</h1>;
        }
        if (level === "h3") {
          return <h3 id={id} className="text-2xl font-bold text-slate-800 pt-4 scroll-mt-24">{title}</h3>;
        }
        if (level === "h4") {
          return <h4 id={id} className="text-xl font-semibold text-slate-800 pt-2 scroll-mt-24">{title}</h4>;
        }
        return <h2 id={id} className="text-3xl font-bold tracking-tight text-slate-900 pt-6 scroll-mt-24">{title}</h2>;
      },
    },

    // 5. Rich Text Paragraph / Body Copy
    Paragraph: {
      fields: {
        text: { type: "textarea" },
      },
      defaultProps: {
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      },
      render: ({ text }) => (
        <p className="text-lg leading-8 text-slate-700 font-normal">{text}</p>
      ),
    },

    // 6. Responsive Image with Caption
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
        <figure className="my-8 space-y-2">
          <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm bg-slate-100">
            <img src={imageUrl} alt={altText} className="w-full h-auto object-cover max-h-[450px]" />
          </div>
          {caption && (
            <figcaption className="text-center text-sm text-slate-500 italic">{caption}</figcaption>
          )}
        </figure>
      ),
    },

    // 7. Image Gallery Grid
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
          arrayFields: {
            imageUrl: { type: "text" },
            altText: { type: "text" },
          },
          getItemSummary: (item) => item.altText || "Image",
        },
      },
      defaultProps: {
        columns: "3",
        images: [
          { imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80", altText: "Gallery image" },
        ],
      },
      render: ({ images, columns }) => (
        <div className={`grid gap-3 my-6 grid-cols-2 ${columns === "3" ? "sm:grid-cols-3" : columns === "4" ? "sm:grid-cols-4" : ""}`}>
          {images.map((img, i) => (
            <div key={i} className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100 aspect-square">
              <img src={img.imageUrl} alt={img.altText} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      ),
    },

    // 8. Callout / Notice Box
    Callout: {
      fields: {
        type: {
          type: "select",
          options: [
            { label: "Info (Blue)", value: "info" },
            { label: "Warning (Yellow)", value: "warning" },
            { label: "Success (Green)", value: "success" },
            { label: "Error (Red)", value: "error" },
          ],
        },
        title: { type: "text" },
        text: { type: "textarea" },
      },
      defaultProps: {
        type: "info",
        title: "",
        text: "Pro tip: Always make sure to test your API responses before pushing to production.",
      },
      render: ({ type, title, text }) => {
        const styles = {
          info: "bg-blue-50 border-blue-400 text-blue-900",
          warning: "bg-amber-50 border-amber-400 text-amber-900",
          success: "bg-emerald-50 border-emerald-400 text-emerald-900",
          error: "bg-red-50 border-red-400 text-red-900",
        };
        return (
          <div className={`p-4 my-4 rounded-r-lg border-l-4 shadow-sm ${styles[type]}`}>
            {title && <p className="font-bold mb-1">{title}</p>}
            <p className="text-base font-medium">{text}</p>
          </div>
        );
      },
    },

    // 9. Blockquote / Pull Quote
    Blockquote: {
      fields: {
        quote: { type: "textarea" },
        attribution: { type: "text" },
      },
      defaultProps: {
        quote: "Design is not just what it looks like and feels like. Design is how it works.",
        attribution: "",
      },
      render: ({ quote, attribution }) => (
        <blockquote className="my-8 border-l-4 border-indigo-400 pl-6 py-1">
          <p className="text-2xl font-medium text-slate-800 italic leading-snug">“{quote}”</p>
          {attribution && <cite className="block mt-3 text-sm not-italic text-slate-500">— {attribution}</cite>}
        </blockquote>
      ),
    },

    // 10. Code Block / Snippet Display
    CodeBlock: {
      fields: {
        language: { type: "text" },
        fileName: { type: "text" },
        code: { type: "textarea" },
      },
      defaultProps: {
        language: "typescript",
        fileName: "",
        code: `const greet = (name: string): string => {\n  return \`Hello, \${name}!\`;\n};`,
      },
      render: ({ language, fileName, code }) => (
        <div className="my-6 rounded-lg overflow-hidden bg-slate-900 text-slate-100 font-mono text-sm shadow-md">
          <div className="bg-slate-800 px-4 py-1.5 text-xs text-slate-400 border-b border-slate-700 flex justify-between">
            <span>{fileName || language}</span>
            {fileName && <span>{language}</span>}
          </div>
          <pre className="p-4 overflow-x-auto">
            <code>{code}</code>
          </pre>
        </div>
      ),
    },

    // 11. List Block (bulleted / numbered / checklist)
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
      defaultProps: {
        style: "bulleted",
        items: [{ text: "First point" }, { text: "Second point" }],
      },
      render: ({ style, items }) => {
        if (style === "checked") {
          return (
            <ul className="space-y-2 my-4">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-lg text-slate-700">
                  <span className="mt-1 w-4 h-4 flex-shrink-0 rounded border border-slate-400 bg-emerald-50" />
                  {item.text}
                </li>
              ))}
            </ul>
          );
        }
        const Tag = style === "numbered" ? "ol" : "ul";
        return (
          <Tag className={`my-4 pl-6 space-y-2 text-lg text-slate-700 ${style === "numbered" ? "list-decimal" : "list-disc"}`}>
            {items.map((item, i) => (
              <li key={i}>{item.text}</li>
            ))}
          </Tag>
        );
      },
    },

    // 12. Table
    Table: {
      fields: {
        headers: {
          type: "array",
          arrayFields: { label: { type: "text" } },
          getItemSummary: (item) => item.label || "Header",
        },
        rows: {
          type: "array",
          arrayFields: {
            cells: {
              type: "array",
              arrayFields: { value: { type: "text" } },
              getItemSummary: (item) => item.value || "Cell",
            },
          },
          getItemSummary: () => "Row",
        },
      },
      defaultProps: {
        headers: [{ label: "Feature" }, { label: "Free" }, { label: "Pro" }],
        rows: [
          { cells: [{ value: "Custom domains" }, { value: "No" }, { value: "Yes" }] },
        ],
      },
      render: ({ headers, rows }) => (
        <div className="my-6 overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                {headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">
                    {h.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-slate-100 last:border-0">
                  {row.cells.map((cell, j) => (
                    <td key={j} className="px-4 py-3 text-slate-600">{cell.value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ),
    },

    // 13. Divider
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
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
            </div>
          );
        }
        if (style === "space") return <div className="py-6" />;
        return <hr className="my-8 border-slate-200" />;
      },
    },

    // 14. Video Embed (YouTube / Vimeo)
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
        const src =
          provider === "youtube"
            ? `https://www.youtube.com/embed/${videoId}`
            : `https://player.vimeo.com/video/${videoId}`;
        return (
          <figure className="my-8 space-y-2">
            <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-black" style={{ paddingTop: "56.25%" }}>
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
            {caption && <figcaption className="text-center text-sm text-slate-500 italic">{caption}</figcaption>}
          </figure>
        );
      },
    },

    // 15. Social Embed (Twitter / Instagram / TikTok placeholder card)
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
        <div className="my-6 rounded-xl border border-slate-200 p-5 bg-slate-50 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-2">{platform} post</p>
          <a href={embedUrl} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline break-all text-sm">
            {embedUrl || "Paste the post URL in settings"}
          </a>
        </div>
      ),
    },

    // 16. Two-column text layout
    Columns: {
      fields: {
        leftText: { type: "textarea" },
        rightText: { type: "textarea" },
      },
      defaultProps: { leftText: "Left column content...", rightText: "Right column content..." },
      render: ({ leftText, rightText }) => (
        <div className="grid sm:grid-cols-2 gap-8 my-6">
          <p className="text-lg leading-8 text-slate-700">{leftText}</p>
          <p className="text-lg leading-8 text-slate-700">{rightText}</p>
        </div>
      ),
    },

    // 17. Button / Call to Action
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
        const styles = {
          primary: "bg-indigo-600 text-white hover:bg-indigo-700",
          secondary: "bg-indigo-50 text-indigo-700 hover:bg-indigo-100",
          outline: "border border-slate-300 text-slate-700 hover:border-indigo-400 hover:text-indigo-600",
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

    // 18. Stats / Key Metrics
    StatsBlock: {
      fields: {
        stats: {
          type: "array",
          arrayFields: { value: { type: "text" }, label: { type: "text" } },
          getItemSummary: (item) => item.label || "Stat",
        },
      },
      defaultProps: {
        stats: [
          { value: "10k+", label: "Developers" },
          { value: "99.9%", label: "Uptime" },
        ],
      },
      render: ({ stats }) => (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 my-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-3xl font-extrabold text-indigo-600">{s.value}</p>
              <p className="text-sm text-slate-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      ),
    },

    // 19. FAQ Accordion (static, expand-all rendering — wire up interactivity client-side)
    FAQAccordion: {
      fields: {
        heading: { type: "text" },
        items: {
          type: "array",
          arrayFields: { question: { type: "text" }, answer: { type: "textarea" } },
          getItemSummary: (item) => item.question || "Question",
        },
      },
      defaultProps: {
        heading: "Frequently asked questions",
        items: [{ question: "What is this?", answer: "An answer goes here." }],
      },
      render: ({ heading, items }) => (
        <div className="my-8">
          {heading && <h2 className="text-2xl font-bold text-slate-900 mb-4">{heading}</h2>}
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {items.map((item, i) => (
              <details key={i} className="group py-4">
                <summary className="cursor-pointer list-none flex justify-between items-center font-semibold text-slate-800">
                  {item.question}
                  <span className="text-slate-400 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                </summary>
                <p className="mt-2 text-slate-600 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      ),
    },

    // 20. Newsletter Signup
    NewsletterSignup: {
      fields: {
        heading: { type: "text" },
        subheading: { type: "textarea" },
        buttonLabel: { type: "text" },
      },
      defaultProps: {
        heading: "Enjoyed this article?",
        subheading: "Get the next one straight to your inbox.",
        buttonLabel: "Subscribe",
      },
      render: ({ heading, subheading, buttonLabel }) => (
        <div className="my-10 rounded-2xl bg-slate-900 text-white p-8 text-center space-y-3">
          <h3 className="text-2xl font-bold">{heading}</h3>
          <p className="text-slate-300">{subheading}</p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 px-4 py-2.5 rounded-lg text-slate-900 text-sm outline-none"
            />
            <button className="px-5 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 font-semibold text-sm transition-colors">
              {buttonLabel}
            </button>
          </div>
        </div>
      ),
    },

    // 21. Author Bio Block (expanded with bio + social links)
    AuthorBio: {
      fields: {
        name: { type: "text" },
        role: { type: "text" },
        avatarUrl: { type: "text" },
        bio: { type: "textarea" },
        twitterUrl: { type: "text" },
        linkedinUrl: { type: "text" },
        websiteUrl: { type: "text" },
      },
      defaultProps: {
        name: "Alex Rivera",
        role: "Senior Staff Engineer",
        avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        bio: "Writes about frontend architecture, developer experience, and design systems.",
        twitterUrl: "",
        linkedinUrl: "",
        websiteUrl: "",
      },
      render: ({ name, role, avatarUrl, bio, twitterUrl, linkedinUrl, websiteUrl }) => (
        <div className="flex items-start gap-4 p-6 my-8 rounded-xl bg-slate-50 border border-slate-200">
          <img src={avatarUrl} alt={name} className="w-14 h-14 rounded-full object-cover border flex-shrink-0" />
          <div className="space-y-1">
            <h4 className="font-bold text-slate-900">{name}</h4>
            <p className="text-sm text-slate-600">{role}</p>
            {bio && <p className="text-sm text-slate-600 mt-1">{bio}</p>}
            <div className="flex gap-3 pt-1 text-xs font-medium text-indigo-600">
              {twitterUrl && <a href={twitterUrl} className="hover:underline">Twitter</a>}
              {linkedinUrl && <a href={linkedinUrl} className="hover:underline">LinkedIn</a>}
              {websiteUrl && <a href={websiteUrl} className="hover:underline">Website</a>}
            </div>
          </div>
        </div>
      ),
    },

    // 22. Social Share Bar
    SocialShare: {
      fields: {
        heading: { type: "text" },
      },
      defaultProps: { heading: "Share this article" },
      render: ({ heading }) => (
        <div className="flex items-center gap-4 py-6 border-y border-slate-200 my-8">
          <span className="text-sm font-semibold text-slate-500">{heading}</span>
          <div className="flex gap-2">
            {["X", "in", "f", "🔗"].map((icon, i) => (
              <button
                key={i}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-slate-300 text-slate-600 hover:border-indigo-400 hover:text-indigo-600 text-sm font-semibold"
                aria-label={`Share (${icon})`}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>
      ),
    },

    // 23. Related Posts Grid
    RelatedPosts: {
      fields: {
        heading: { type: "text" },
        posts: {
          type: "array",
          arrayFields: {
            title: { type: "text" },
            imageUrl: { type: "text" },
            url: { type: "text" },
            category: { type: "text" },
          },
          getItemSummary: (item) => item.title || "Post",
        },
      },
      defaultProps: {
        heading: "You might also like",
        posts: [],
      },
      render: ({ heading, posts }) => (
        <div className="my-10">
          <h3 className="text-xl font-bold text-slate-900 mb-4">{heading}</h3>
          <div className="grid sm:grid-cols-3 gap-5">
            {posts.map((post, i) => (
              <a key={i} href={post.url} className="group block">
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100 aspect-video mb-2">
                  {post.imageUrl && (
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  )}
                </div>
                <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">{post.category}</p>
                <p className="text-sm font-semibold text-slate-800 group-hover:text-indigo-600 leading-snug">
                  {post.title}
                </p>
              </a>
            ))}
          </div>
        </div>
      ),
    },

    // 24. Prev / Next Post Navigation
    PostNavigation: {
      fields: {
        prevTitle: { type: "text" },
        prevUrl: { type: "text" },
        nextTitle: { type: "text" },
        nextUrl: { type: "text" },
      },
      defaultProps: { prevTitle: "", prevUrl: "", nextTitle: "", nextUrl: "" },
      render: ({ prevTitle, prevUrl, nextTitle, nextUrl }) => (
        <div className="grid sm:grid-cols-2 gap-4 my-10 pt-6 border-t border-slate-200">
          {prevTitle && prevUrl ? (
            <a href={prevUrl} className="p-4 rounded-lg border border-slate-200 hover:border-indigo-400 group">
              <p className="text-xs text-slate-400 mb-1">← Previous</p>
              <p className="font-semibold text-slate-800 group-hover:text-indigo-600">{prevTitle}</p>
            </a>
          ) : (
            <div />
          )}
          {nextTitle && nextUrl && (
            <a href={nextUrl} className="p-4 rounded-lg border border-slate-200 hover:border-indigo-400 text-right group">
              <p className="text-xs text-slate-400 mb-1">Next →</p>
              <p className="font-semibold text-slate-800 group-hover:text-indigo-600">{nextTitle}</p>
            </a>
          )}
        </div>
      ),
    },

    // 25. Comments Section (placeholder, wire to provider client-side)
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
        <div className="my-10 pt-8 border-t border-slate-200">
          <h3 className="text-xl font-bold text-slate-900 mb-4">{heading}</h3>
          <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-sm text-slate-400">
            {provider === "native"
              ? "Native comment form renders here at runtime."
              : `${provider} embed script mounts here at runtime.`}
          </div>
        </div>
      ),
    },
  },
};

// Simple fixed reading-progress bar for the root layout.
// Ships as inert markup in the editor; hook up a scroll listener in your
// actual app shell (not inside Puck's render) to animate `--progress`.
function ReadingProgressBar() {
  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-slate-100 z-50">
      <div className="h-full bg-indigo-600" style={{ width: "var(--progress, 0%)" }} />
    </div>
  );
}

export default config;