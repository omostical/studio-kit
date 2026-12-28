import type { SVGProps } from "react";

export type ChevronExpandYOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function ChevronExpandYOutline18({
  strokeWidth = 1.5,
  ...props
}: ChevronExpandYOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="up"><polyline points="12.5 6.25 9 2.75 5.5 6.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></polyline></g> <g data-icon-motion="down"><polyline points="12.5 11.75 9 15.25 5.5 11.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></polyline></g></svg>
  );
}
