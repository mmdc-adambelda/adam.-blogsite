import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import type { ArticleImage, ContentBlock } from "@/data/articles/types";
import ImagePlaceholder from "@/components/ImagePlaceholder";

/**
 * Renders light inline formatting inside article text:
 * **bold** and [link text](/path or https://…). Everything else is plain text.
 */
export function InlineText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1] !== undefined) {
      parts.push(
        <strong key={match.index} className="font-semibold text-cream">
          {match[1]}
        </strong>
      );
    } else {
      const href = match[3];
      const cls = "font-medium text-sand underline decoration-sand/40 underline-offset-2 hover:text-ember";
      parts.push(
        href.startsWith("/") ? (
          <Link key={match.index} href={href} className={cls}>
            {match[2]}
          </Link>
        ) : (
          <a key={match.index} href={href} className={cls} rel="noopener" target="_blank">
            {match[2]}
          </a>
        )
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>;
}

export function ArticleFigure({
  image,
  subject,
  constrainPortrait = false,
}: {
  image: ArticleImage;
  subject?: string;
  /** Cap portrait photos at a comfortable reading width instead of full column width. */
  constrainPortrait?: boolean;
}) {
  const [w, h] = image.dimensions.split("x").map((n) => parseInt(n, 10));
  const portrait = constrainPortrait && h > w;
  return (
    <figure className={`mt-6 ${portrait ? "mx-auto max-w-md" : ""}`}>
      <ImagePlaceholder
        src={image.src}
        filename={image.src}
        dimensions={image.dimensions}
        alt={image.alt}
        subject={subject}
        sizes={portrait ? "(max-width: 768px) 100vw, 448px" : undefined}
      />
      {image.caption && (
        <figcaption className="mt-2 text-center text-sm text-cream/45">{image.caption}</figcaption>
      )}
    </figure>
  );
}

export default function ContentBlocks({
  blocks,
  subject,
}: {
  blocks: ContentBlock[];
  subject?: string;
}) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className="mt-4 leading-relaxed text-cream/70">
                <InlineText text={b.text} />
              </p>
            );
          case "h3":
            return (
              <h3 key={i} className="h-display mt-8 text-xl font-semibold text-cream sm:text-2xl">
                {b.text}
              </h3>
            );
          case "list": {
            const ListTag = b.ordered ? "ol" : "ul";
            return (
              <ListTag
                key={i}
                className={`mt-4 space-y-2 pl-6 leading-relaxed text-cream/70 marker:text-ember ${
                  b.ordered ? "list-decimal" : "list-disc"
                }`}
              >
                {b.items.map((item) => (
                  <li key={item.slice(0, 48)} className="pl-1">
                    <InlineText text={item} />
                  </li>
                ))}
              </ListTag>
            );
          }
          case "table":
            return (
              <div key={i} className="mt-6 overflow-x-auto rounded-2xl border border-white/[0.07]">
                <table className="w-full min-w-[320px] border-collapse text-left text-sm">
                  <caption className="px-4 py-3 text-left text-xs uppercase tracking-[0.14em] text-sand">
                    {b.caption}
                  </caption>
                  <thead className="bg-white/[0.04] text-cream">
                    <tr>
                      {b.columns.map((c) => (
                        <th key={c} scope="col" className="px-4 py-3 font-semibold">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-cream/70">
                    {b.rows.map((row) => (
                      <tr key={row.join("|")}>
                        {row.map((cell, ci) =>
                          ci === 0 ? (
                            <th key={ci} scope="row" className="px-4 py-3 font-medium text-cream/85">
                              <InlineText text={cell} />
                            </th>
                          ) : (
                            <td key={ci} className="px-4 py-3">
                              <InlineText text={cell} />
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "facts":
            return (
              <dl
                key={i}
                className="mt-6 grid gap-x-6 gap-y-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 sm:grid-cols-2"
              >
                {b.items.map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs uppercase tracking-[0.14em] text-sand">{f.label}</dt>
                    <dd className="mt-1 text-cream/80">
                      <InlineText text={f.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            );
          case "image":
            return <ArticleFigure key={i} image={b.image} subject={subject} constrainPortrait />;
          case "note":
            return (
              <aside key={i} className="mt-6 rounded-2xl border border-ember/30 bg-ember/[0.06] p-5">
                {b.title && <p className="font-semibold text-cream">{b.title}</p>}
                <p className={`${b.title ? "mt-1" : ""} text-sm leading-relaxed text-cream/70`}>
                  <InlineText text={b.text} />
                </p>
              </aside>
            );
        }
      })}
    </>
  );
}
