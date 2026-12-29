import type { SVGProps } from "react";

export type ResizeYOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function ResizeYOutline18({
  strokeWidth = 1.5,
  ...props
}: ResizeYOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><line x1="2.75" y1="15.75" x2="15.25" y2="15.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line> <g data-icon-motion="pop"><polyline points="6.75 10.75 9 13 11.25 10.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></polyline></g> <line x1="2.75" y1="2.25" x2="15.25" y2="2.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line> <g data-icon-motion="pop"><polyline points="6.75 7.25 9 5 11.25 7.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></polyline></g></svg>
  );
}
