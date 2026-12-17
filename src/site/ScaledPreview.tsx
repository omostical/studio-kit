"use client";

import * as React from "react";

/** The narrowest width a preview is drawn at: below it, the page is drawn this wide and scaled down to fit. */
const MIN_WIDTH = 1024;

/**
 * A live page in a frame, always drawn at desktop width. A frame narrower than 1024px would show the page's phone
 * layout (the Sidebar, for one, becomes a rail below 768px and hides its labels), so the page is drawn 1024px wide
 * and scaled down to fit. "Open full screen" on the same page shows it at the real size.
 */
export function ScaledPreview({ src, title }: { src: string; title: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(1);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / MIN_WIDTH)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative aspect-3/4 w-full overflow-hidden sm:aspect-16/10">
      <iframe
        src={src}
        title={title}
        className="absolute left-0 top-0 block origin-top-left"
        style={{ width: `${100 / scale}%`, height: `${100 / scale}%`, transform: `scale(${scale})` }}
      />
    </div>
  );
}
