import type { SVGProps } from "react";

export type SquareArrowUpOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function SquareArrowUpOutline18({
  strokeWidth = 1.5,
  ...props
}: SquareArrowUpOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><rect x="2.75" y="2.75" width={12.5} height={12.5} rx="2" ry="2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect> <g data-icon-motion="up"><polyline points="6.5 8.25 9 5.75 11.5 8.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></polyline> <line x1="9" y1="5.75" x2="9" y2="12.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line></g></svg>
  );
}
