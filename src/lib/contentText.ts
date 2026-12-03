import type { ContentBlock } from "@/data/articles/types";

/** Plain-text version of inline-formatted text (**bold**, [link](/path)). */
export const stripInline = (text: string) =>
  text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");

/** Flattens rich content blocks to plain text — used by site search. */
export function blocksToText(blocks: ContentBlock[] = []): string {
  return blocks
    .map((b) => {
      switch (b.type) {
        case "p":
        case "h3":
        case "note":
          return stripInline(b.text);
        case "list":
          return b.items.map(stripInline).join(" ");
        case "table":
          return [b.caption, ...b.columns, ...b.rows.flat()].map(stripInline).join(" ");
        case "facts":
          return b.items.map((f) => `${f.label} ${stripInline(f.value)}`).join(" ");
        case "image":
          return b.image.alt;
      }
    })
    .join(" ");
}
