import type { SVGProps } from "react";

export type BookmarkOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function BookmarkOutline18({
  strokeWidth = 1.5,
  ...props
}: BookmarkOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" data-icon-motion="pop" {...props}><path d="M14.25,16.25l-5.25-3.5-5.25,3.5V3.75c0-1.105,.895-2,2-2h6.5c1.105,0,2,.895,2,2v12.5Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path></svg>
  );
}
