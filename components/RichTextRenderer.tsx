import React from "react";

interface LexicalNode {
  type: string;
  tag?: string;
  listType?: "bullet" | "number";
  text?: string;
  format?: number | string;
  style?: string;
  url?: string;
  newTab?: boolean;
  children?: LexicalNode[];
  [key: string]: any;
}

interface RichTextProps {
  content: {
    root?: LexicalNode;
  } | null | undefined;
  className?: string;
}

export function RichTextRenderer({ content, className = "" }: RichTextProps) {
  if (!content || !content.root || !content.root.children) {
    return null;
  }

  const renderNode = (node: LexicalNode, index: number): React.ReactNode => {
    switch (node.type) {
      case "paragraph":
        return (
          <p key={index} className="mb-4 text-zinc-300 leading-relaxed">
            {node.children?.map(renderNode)}
          </p>
        );

      case "heading": {
        const validTag = (["h1", "h2", "h3", "h4"].includes(node.tag || "")
          ? node.tag
          : "h2") as "h1" | "h2" | "h3" | "h4";
        const headingClasses: Record<string, string> = {
          h1: "text-3xl font-extrabold text-white mt-8 mb-4 tracking-tight border-b border-zinc-800 pb-2",
          h2: "text-2xl font-bold text-white mt-6 mb-3 tracking-tight",
          h3: "text-xl font-semibold text-zinc-100 mt-5 mb-2",
          h4: "text-lg font-medium text-zinc-200 mt-4 mb-2",
        };
        const HeadingTag = validTag;
        return (
          <HeadingTag
            key={index}
            className={headingClasses[validTag] || headingClasses.h2}
          >
            {node.children?.map(renderNode)}
          </HeadingTag>
        );
      }

      case "list": {
        const isOrdered = node.listType === "number";
        const ListTag = isOrdered ? "ol" : "ul";
        const listClass = isOrdered
          ? "list-decimal pl-6 mb-4 space-y-1 text-zinc-300"
          : "list-disc pl-6 mb-4 space-y-1 text-zinc-300";
        return (
          <ListTag key={index} className={listClass}>
            {node.children?.map(renderNode)}
          </ListTag>
        );
      }

      case "listitem":
        return <li key={index}>{node.children?.map(renderNode)}</li>;

      case "quote":
        return (
          <blockquote
            key={index}
            className="border-l-4 border-amber-500 pl-4 py-1 my-4 italic text-zinc-400 bg-zinc-900/50 rounded-r"
          >
            {node.children?.map(renderNode)}
          </blockquote>
        );

      case "link":
        return (
          <a
            key={index}
            href={node.url}
            target={node.newTab ? "_blank" : undefined}
            rel={node.newTab ? "noopener noreferrer" : undefined}
            className="text-amber-400 hover:text-amber-300 underline font-medium transition-colors"
          >
            {node.children?.map(renderNode)}
          </a>
        );

      case "text": {
        let textContent: React.ReactNode = node.text || "";
        // Bitmask formatting in Lexical:
        // 1: Bold, 2: Italic, 4: Strikethrough, 8: Underline, 16: Code
        const format = typeof node.format === "number" ? node.format : 0;
        if (format & 1) textContent = <strong>{textContent}</strong>;
        if (format & 2) textContent = <em>{textContent}</em>;
        if (format & 8) textContent = <u>{textContent}</u>;
        if (format & 4) textContent = <del>{textContent}</del>;
        if (format & 16)
          textContent = (
            <code className="px-1.5 py-0.5 rounded bg-zinc-800 text-amber-300 text-sm font-mono">
              {textContent}
            </code>
          );
        return <React.Fragment key={index}>{textContent}</React.Fragment>;
      }

      case "block": {
        // Embedded Payload blocks (e.g. banner, mediaBlock)
        if (node.fields?.blockType === "banner") {
          return (
            <div
              key={index}
              className="my-4 p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200"
            >
              {node.fields.content?.root?.children?.map(renderNode)}
            </div>
          );
        }
        return null;
      }

      default:
        if (node.children) {
          return (
            <span key={index}>{node.children.map(renderNode)}</span>
          );
        }
        return null;
    }
  };

  return (
    <div className={`prose prose-invert max-w-none ${className}`}>
      {content.root.children.map(renderNode)}
    </div>
  );
}
