import type { SVGProps } from "react";

export type BookmarkPlusOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function BookmarkPlusOutline18({
  strokeWidth = 1.5,
  ...props
}: BookmarkPlusOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><path d="m14.25,16.25l-5.25-3.5-5.25,3.5V3.75c0-1.105.895-2,2-2h6.5c1.105,0,2,.895,2,2v12.5Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path> <g data-icon-motion="turn-90"><line x1="9" y1="9.5" x2="9" y2="5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line> <line x1="6.75" y1="7.25" x2="11.25" y2="7.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line></g></svg>
  );
}
