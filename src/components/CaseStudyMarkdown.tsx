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
            className="text-[#60a5fa] hover:text-white underline underline-offset-4 font-medium inline-flex items-center gap-1 transition-colors"
          >
            <span>{linkMatch[1]}</span>
            <ExternalLink size={12} className="inline shrink-0" />
          </a>
        );
      }
    } else if (raw.startsWith("**") && raw.endsWith("**")) {
      tokens.push(
        <strong key={key} className="font-semibold text-white">
          {raw.slice(2, -2)}
        </strong>
      );
    } else if (raw.startsWith("*") && raw.endsWith("*")) {
      tokens.push(
        <em key={key} className="italic text-white/85">
          {raw.slice(1, -1)}
        </em>
      );
    } else if (raw.startsWith("`") && raw.endsWith("`")) {
      tokens.push(
        <code
          key={key}
          className="font-mono text-xs px-2 py-0.5 bg-white/[0.08] border border-white/15 text-[#60a5fa] rounded"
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
    <article className="space-y-7 text-white/75 leading-[1.7] text-[16px] sm:text-[17px]">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        // 1. Horizontal Divider
        if (trimmed === "---") {
          return (
            <div key={idx} className="py-4">
              <hr className="border-t border-white/10" />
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
              className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#121212]"
            >
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-[#0b0b0b]">
                <Image
                  src={imgUrl}
                  alt={altText || "Case Study Visual"}
                  fill
                  sizes="(max-width: 1200px) 100vw, 900px"
                  className="object-cover object-top"
                  unoptimized={
                    imgUrl.endsWith(".gif") || imgUrl.startsWith("data:")
                  }
                />
              </div>
              {altText && (
                <figcaption className="px-4 py-2.5 bg-[#121212] border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/50">
                  <span>{altText}</span>
                  <span className="text-[#60a5fa]/70">Visual Frame</span>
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
              className="my-6 p-6 rounded-xl bg-white/[0.04] border-l-4 border-[#2563eb] text-white/90 font-editorial italic text-xl sm:text-2xl leading-relaxed"
            >
              {renderInlineText(quoteText)}
            </blockquote>
          );
        }

        // 4. Section Header: ### Title
        if (trimmed.startsWith("### ")) {
          const title = trimmed.replace("### ", "");
          return (
            <div key={idx} className="pt-8 pb-3 border-b border-white/10">
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#2563eb] shrink-0" />
                <span>{renderInlineText(title)}</span>
              </h3>
            </div>
          );
        }

        // 5. Subsection Header: #### Title
        if (trimmed.startsWith("#### ")) {
          const subTitle = trimmed.replace("#### ", "");
          return (
            <div key={idx} className="pt-3">
              <h4 className="text-lg sm:text-xl font-medium tracking-tight text-white flex items-center gap-2">
                <span className="text-[#60a5fa] font-mono text-sm">&rarr;</span>
                <span>{renderInlineText(subTitle)}</span>
              </h4>
            </div>
          );
        }

        // 6. Bullet List: - item or * item
        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          const lines = trimmed
            .split("\n")
            .filter(
              (line) =>
                line.trim().startsWith("- ") || line.trim().startsWith("* ")
            );

          return (
            <ul key={idx} className="space-y-3 my-4 pl-1">
              {lines.map((line, lIdx) => {
                const itemContent = line.replace(/^[-*]\s+/, "");
                return (
                  <li key={lIdx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#60a5fa] mt-2.5 shrink-0" />
                    <span className="text-white/75 font-normal leading-relaxed text-[16px] sm:text-[17px]">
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
            <ol key={idx} className="space-y-3.5 my-4 pl-1">
              {lines.map((line, lIdx) => {
                const match = line.match(/^(\d+)\.\s*(.*)$/);
                const num = match ? match[1] : `${lIdx + 1}`;
                const text = match ? match[2] : line;

                return (
                  <li key={lIdx} className="flex items-start gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-white/[0.08] border border-white/15 text-[#60a5fa] text-xs font-mono flex items-center justify-center shrink-0 mt-0.5">
                      {num}
                    </span>
                    <span className="text-white/75 font-normal leading-relaxed text-[16px] sm:text-[17px]">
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
            className="text-white/75 font-normal leading-[1.7] text-[16px] sm:text-[17px]"
          >
            {renderInlineText(trimmed)}
          </p>
        );
      })}
    </article>
  );
}
