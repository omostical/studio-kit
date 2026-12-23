import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * MediaCard — Figma: StudioKIT 2.0 › Media Card (15492:1640). Description: docs/figma-descriptions/media-card.md
 *
 * A card led by an image or video (articles, templates, clips, products). Use Card when there is no media.
 * Figma property → prop:  Ratio (16:9 · 1:1 · 21:9) → ratio · Container → container · Header → title (+ meta) ·
 * Description → description.
 * Boxed like Card: bg/surface, Shadow/Default ring, Corner Radius/Container/lg; the media runs edge to edge at the
 * top, cropped to the ratio (object-cover, never stretched), then 16px (Gap/9) padding with 12px (Gap/7) between the
 * parts. Title Label/Strong/Small, meta Caption/Medium and description Body/Medium in text/secondary.
 * `container={false}`: no box; the media keeps Corner Radius/Container/md and the text sits 12px under it.
 * The title is a heading (`titleAs`, h3 by default: media cards usually sit in a titled grid).
 * To make the whole card open something, pass `href`: the title becomes the link and its hit area covers the card.
 */
export type MediaCardRatio = "16:9" | "1:1" | "21:9";

const ratioClass: Record<MediaCardRatio, string> = {
  "16:9": "aspect-video",
  "1:1": "aspect-square",
  "21:9": "aspect-[21/9]",
};

export interface MediaCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma "Ratio" of the media: `16:9` (default) · `1:1` · `21:9`. */
  ratio?: MediaCardRatio;
  /** Figma "Container": `true` (default) draws the card box; `false` for cards on a grey background. */
  container?: boolean;
  /** The image URL. Use `media` instead for a video or a custom preview. */
  src?: string;
  /** Alt text for the image. Describe informative images; pass `""` for decorative ones. */
  alt?: string;
  /** A custom media element (a `<video>`, a Thumbnail, an illustration) that fills the ratio box. */
  media?: React.ReactNode;
  /** Something over the media's top-left corner, e.g. a duration or "New" Badge. */
  overlay?: React.ReactNode;
  /** Figma "Header": the card title. Keep it short. */
  title: React.ReactNode;
  /** Heading level of the title. Default `h3`. */
  titleAs?: "h2" | "h3" | "h4" | "p";
  /** A short line under the title: author, date, duration, size. */
  meta?: React.ReactNode;
  /** Figma "Description": one or two lines of text. */
  description?: React.ReactNode;
  /** Tags or Badges under the text. */
  tags?: React.ReactNode;
  /** One clear action (a Button or a "More" menu) at the end of the title row. */
  action?: React.ReactNode;
  /** Makes the card open this link: the title becomes the link and covers the whole card. */
  href?: string;
}

/** Card led by an image or video (Figma Media Card). Crop media to the ratio; one action per card. */
const MediaCard = React.forwardRef<HTMLElement, MediaCardProps>(
  (
    { className, ratio = "16:9", container = true, src, alt = "", media, overlay, title, titleAs: Title = "h3", meta, description, tags, action, href, ...props },
    ref
  ) => (
    <article
      ref={ref}
      className={cn(
        "relative flex flex-col text-primary",
        container ? "overflow-hidden rounded-container-lg bg-surface shadow-default" : "gap-gap-7",
        href && "transition-shadow duration-fast has-[a:focus-visible]:transition-none has-[a:focus-visible]:shadow-focus-base hover:shadow-elevation-medium",
        className
      )}
      {...props}
    >
      <div className={cn("relative w-full overflow-hidden bg-surface-muted", ratioClass[ratio], !container && "rounded-container-md")}>
        {media ??
          (src ? (
            // eslint-disable-next-line @next/next/no-img-element -- the kit runs outside Next too; next/image needs configured domains
            <img src={src} alt={alt} className="size-full object-cover" />
          ) : null)}
        {overlay != null && <div className="absolute left-gap-5 top-gap-5 flex gap-gap-3">{overlay}</div>}
      </div>
      <div className={cn("flex flex-col gap-gap-5", container && "p-gap-9")}>
        <div className="flex items-start justify-between gap-gap-5">
          <div className="flex min-w-0 flex-col gap-gap-2">
            <Title className="m-0 truncate type-label-strong-small text-primary">
              {href ? (
                <a href={href} className="outline-none after:absolute after:inset-0 after:content-['']">
                  {title}
                </a>
              ) : (
                title
              )}
            </Title>
            {meta != null && <p className="m-0 truncate type-caption-medium text-secondary">{meta}</p>}
          </div>
          {action != null && <div className="relative z-10 shrink-0">{action}</div>}
        </div>
        {description != null && <p className="m-0 line-clamp-2 type-body-medium text-secondary">{description}</p>}
        {tags != null && <div className="flex flex-wrap gap-gap-3">{tags}</div>}
      </div>
    </article>
  )
);
MediaCard.displayName = "MediaCard";

export { MediaCard };
