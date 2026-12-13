import ReactMarkdown from "react-markdown";
import React from "react";
import rehypeRaw from "rehype-raw";
import Image from "next/image";
import fs from "fs";
import path from "path";
import { imageSize } from "image-size";

// Post column is max-w-xl (576px) minus px-4 padding = 544px of content.
// Below 640px, grids collapse to a single column (see globals.css).
const FULL_WIDTH_SIZES = "(max-width: 640px) 100vw, 544px";
const GRID_2_SIZES = "(max-width: 640px) 100vw, 270px";
const GRID_3_SIZES = "(max-width: 640px) 100vw, 180px";

const imageDimensionsCache = new Map<string, { width: number; height: number }>();

function getLocalImageDimensions(
  src: string,
): { width: number; height: number } | null {
  if (!src.startsWith("/")) return null;
  if (imageDimensionsCache.has(src)) return imageDimensionsCache.get(src)!;

  try {
    const filePath = path.join(process.cwd(), "public", src);
    const buffer = fs.readFileSync(filePath);
    const { width, height } = imageSize(buffer);
    const dimensions = { width, height };
    imageDimensionsCache.set(src, dimensions);
    return dimensions;
  } catch {
    return null;
  }
}

function getText(node: React.ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getText).join("");
  if (React.isValidElement(node) && (node.props as any).children) {
    return getText((node.props as any).children);
  }
  return "";
}

function generateId(children: React.ReactNode): string {
  return getText(children)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

interface MarkdownWithIdsProps {
  children: string;
}

export default function MarkdownWithIds({ children }: MarkdownWithIdsProps) {
  const components = {
    h1: ({ children, ...props }: React.ComponentPropsWithoutRef<"h1">) => {
      const id = generateId(children);
      return (
        <h1 id={id} {...props}>
          {children}
        </h1>
      );
    },
    h2: ({ children, ...props }: React.ComponentPropsWithoutRef<"h2">) => {
      const id = generateId(children);
      return (
        <h2 id={id} {...props}>
          {children}
        </h2>
      );
    },
    h3: ({ children, ...props }: React.ComponentPropsWithoutRef<"h3">) => {
      const id = generateId(children);
      return (
        <h3 id={id} {...props}>
          {children}
        </h3>
      );
    },
    h4: ({ children, ...props }: React.ComponentPropsWithoutRef<"h4">) => {
      const id = generateId(children);
      return (
        <h4 id={id} {...props}>
          {children}
        </h4>
      );
    },
    h5: ({ children, ...props }: React.ComponentPropsWithoutRef<"h5">) => {
      const id = generateId(children);
      return (
        <h5 id={id} {...props}>
          {children}
        </h5>
      );
    },
    h6: ({ children, ...props }: React.ComponentPropsWithoutRef<"h6">) => {
      const id = generateId(children);
      return (
        <h6 id={id} {...props}>
          {children}
        </h6>
      );
    },
    strong: ({
      children,
      ...props
    }: React.ComponentPropsWithoutRef<"strong">) => {
      const text = getText(children);
      // Only add ID if the text is longer than 3 characters (likely a heading)
      if (text && text.length > 3) {
        const id = generateId(children);
        return (
          <strong id={id} {...props}>
            {children}
          </strong>
        );
      }
      return <strong {...props}>{children}</strong>;
    },
    a: ({ href, children, ...props }: React.ComponentPropsWithoutRef<"a">) => {
      // Check if it's a Loom video URL
      if (href && href.includes("loom.com/embed")) {
        return (
          <div
            style={{
              position: "relative",
              paddingBottom: "56.25%",
              height: 0,
              margin: "2rem 0",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow:
                "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
            }}
          >
            <iframe
              src={href}
              frameBorder="0"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                borderRadius: "8px",
              }}
            />
          </div>
        );
      }

      // Regular link
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
          {children}
        </a>
      );
    },
    p: ({
      children,
      className,
      node: _node,
      ...props
    }: React.ComponentPropsWithoutRef<"p"> & { node?: unknown }) => {
      // A paragraph that is only **bold text** acts as a section label.
      // CSS :only-child can't see text nodes, so detect it here instead.
      const kids = React.Children.toArray(children).filter(
        (c) => !(typeof c === "string" && c.trim() === ""),
      );
      const isLabel =
        kids.length === 1 &&
        React.isValidElement(kids[0]) &&
        kids[0].type === components.strong;
      return (
        <p
          className={[className, isLabel && "label"].filter(Boolean).join(" ") || undefined}
          {...props}
        >
          {children}
        </p>
      );
    },
    div: ({
      children,
      className,
      node: _node,
      ...props
    }: React.ComponentPropsWithoutRef<"div"> & { node?: unknown }) => {
      // Grid photos render much narrower than the column, so tell the
      // browser their real width to avoid downloading oversized files.
      const gridSizes = className?.includes("photo-grid--3")
        ? GRID_3_SIZES
        : className?.includes("photo-grid--2")
          ? GRID_2_SIZES
          : null;
      const content = gridSizes
        ? React.Children.map(children, (child) =>
            React.isValidElement(child)
              ? React.cloneElement(child as React.ReactElement<{ sizes?: string }>, {
                  sizes: gridSizes,
                })
              : child,
          )
        : children;
      return (
        <div className={className} {...props}>
          {content}
        </div>
      );
    },
    img: ({
      src,
      alt,
      className,
      sizes,
    }: React.ComponentPropsWithoutRef<"img">) => {
      if (!src || typeof src !== "string") return null;

      const dimensions = getLocalImageDimensions(src);
      if (!dimensions) {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={src} alt={alt ?? ""} className={className} />;
      }

      return (
        <Image
          src={src}
          alt={alt ?? ""}
          width={dimensions.width}
          height={dimensions.height}
          className={className}
          sizes={sizes ?? FULL_WIDTH_SIZES}
        />
      );
    },
  };

  return (
    <ReactMarkdown
      components={components}
      remarkPlugins={[]}
      rehypePlugins={[rehypeRaw]}
    >
      {children}
    </ReactMarkdown>
  );
}
