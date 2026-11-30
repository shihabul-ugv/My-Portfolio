import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

interface CaseStudyMarkdownProps {
  content: string;
}

// Helper to parse inline markdown: [link](url), **bold**, *italic*, `code`
function renderInlineText(text: string): React.ReactNode {
  const tokens: React.ReactNode[] = [];
  const regex = /(\[.*?\]\(.*?\)|\*\*.*?\*\*|\*.*?\*|`.*?`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    const raw = match[0];
    const key = `${match.index}-${raw}`;

    if (raw.startsWith("[") && raw.includes("](") && raw.endsWith(")")) {
      const linkMatch = raw.match(/^\[(.*?)\]\((.*?)\)$/);
      if (linkMatch) {
        tokens.push(
          <a
            key={key}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 underline font-bold inline-flex items-center gap-1 transition"
          >
            <span>{linkMatch[1]}</span>
            <ExternalLink size={12} className="inline shrink-0" />
          </a>
        );
      }
    } else if (raw.startsWith("**") && raw.endsWith("**")) {
      tokens.push(
        <strong key={key} className="font-semibold text-zinc-900">
          {raw.slice(2, -2)}
        </strong>
      );
    } else if (raw.startsWith("*") && raw.endsWith("*")) {
      tokens.push(
        <em key={key} className="italic text-zinc-800">
          {raw.slice(1, -1)}
        </em>
      );
    } else if (raw.startsWith("`") && raw.endsWith("`")) {
      tokens.push(
        <code
          key={key}
          className="font-mono text-xs px-2 py-0.5 bg-zinc-200/80 border border-zinc-300 text-blue-700 font-bold rounded"
        >
          {raw.slice(1, -1)}
        </code>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens.length > 0 ? tokens : text;
}

export function CaseStudyMarkdown({ content }: CaseStudyMarkdownProps) {
  if (!content) return null;

  const blocks = content.split(/\n\s*\n/);

  return (
    <article className="space-y-8 font-sans text-zinc-700 leading-relaxed text-base sm:text-lg">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        // 1. Horizontal Divider
        if (trimmed === "---") {
          return (
            <div key={idx} className="py-6">
              <hr className="border-t-2 border-zinc-300" />
            </div>
          );
        }

        // 2. Markdown Image: ![alt](url)
        const imgMatch = trimmed.match(/^!\[(.*?)\]\((.*?)\)$/);
        if (imgMatch) {
          const altText = imgMatch[1];
          const imgUrl = imgMatch[2];
          return (
            <figure
              key={idx}
              className="my-10 overflow-hidden border-4 border-zinc-900 shadow-[10px_10px_0px_0px_rgba(24,24,27,1)] bg-zinc-100 group"
            >
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-zinc-900">
                <Image
                  src={imgUrl}
                  alt={altText || "Case Study Visual"}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1100px"
                  className="object-cover object-top"
                  unoptimized={imgUrl.endsWith(".gif") || imgUrl.startsWith("data:")}
                />
              </div>
              {altText && (
                <figcaption className="px-4 py-2.5 bg-[#f8f8f5] border-t-2 border-zinc-900 flex items-center justify-between text-xs font-mono font-bold text-zinc-600 uppercase tracking-wider">
                  <span>{altText}</span>
                  <span className="text-zinc-400">❖ Visual Proof</span>
                </figcaption>
              )}
            </figure>
          );
        }

        // 3. Blockquote: > text
        if (trimmed.startsWith("> ")) {
          const quoteText = trimmed.replace(/^>\s*/gm, "");
          return (
            <blockquote
              key={idx}
              className="my-6 p-6 sm:p-8 bg-blue-50/70 border-l-8 border-blue-600 border-y-2 border-r-2 border-zinc-900 shadow-[4px_4px_0px_0px_rgba(24,24,27,1)] text-zinc-900 font-medium text-lg sm:text-xl italic leading-relaxed"
            >
              {renderInlineText(quoteText)}
            </blockquote>
          );
        }

        // 4. Section Header: ### Title
        if (trimmed.startsWith("### ")) {
          const title = trimmed.replace("### ", "");
          return (
            <div key={idx} className="pt-8 pb-3 border-b-4 border-zinc-900">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-zinc-900 flex items-center gap-3">
                <span className="w-3 h-3 bg-blue-600 inline-block shrink-0 shadow-sm" />
                <span>{renderInlineText(title)}</span>
              </h3>
            </div>
          );
        }

        // 5. Subsection Header: #### Title
        if (trimmed.startsWith("#### ")) {
          const subTitle = trimmed.replace("#### ", "");
          return (
            <div key={idx} className="pt-4 pb-1">
              <h4 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-zinc-900 flex items-center gap-2">
                <span className="text-blue-600 font-mono text-sm">→</span>
                <span>{renderInlineText(subTitle)}</span>
              </h4>
            </div>
          );
        }

        // 6. Bullet List: - item or * item
        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          const lines = trimmed
            .split("\n")
            .filter((line) => line.trim().startsWith("- ") || line.trim().startsWith("* "));

          return (
            <ul key={idx} className="space-y-3.5 my-4 pl-1">
              {lines.map((line, lIdx) => {
                const itemContent = line.replace(/^[-*]\s+/, "");
                return (
                  <li key={lIdx} className="flex items-start gap-3.5">
                    <span className="w-2 h-2 rounded-full bg-blue-600 mt-2.5 shrink-0 shadow-xs" />
                    <span className="text-zinc-700 font-normal leading-relaxed text-base sm:text-lg">
                      {renderInlineText(itemContent)}
                    </span>
                  </li>
                );
              })}
            </ul>
          );
        }

        // 7. Numbered List: 1. item
        if (/^\d+\.\s/.test(trimmed)) {
          const lines = trimmed
            .split("\n")
            .filter((line) => /^\d+\.\s/.test(line.trim()));

          return (
            <ol key={idx} className="space-y-4 my-4 pl-1">
              {lines.map((line, lIdx) => {
                const match = line.match(/^(\d+)\.\s*(.*)$/);
                const num = match ? match[1] : `${lIdx + 1}`;
                const text = match ? match[2] : line;

                return (
                  <li key={lIdx} className="flex items-start gap-4">
                    <span className="w-7 h-7 rounded-full bg-zinc-900 text-white border-2 border-zinc-900 text-xs font-mono font-black flex items-center justify-center shrink-0 mt-0.5 shadow-[2px_2px_0px_0px_rgba(37,99,235,1)]">
                      {num}
                    </span>
                    <span className="text-zinc-700 font-normal leading-relaxed text-base sm:text-lg">
                      {renderInlineText(text)}
                    </span>
                  </li>
                );
              })}
            </ol>
          );
        }

        // 8. Regular Prose Paragraph
        return (
          <p
            key={idx}
            className="text-zinc-700 font-normal leading-relaxed text-base sm:text-lg"
          >
            {renderInlineText(trimmed)}
          </p>
        );
      })}
    </article>
  );
}
