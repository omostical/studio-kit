import type { SVGProps } from "react";

export type ArrowsOppositeDirectionYOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function ArrowsOppositeDirectionYOutline18({
  strokeWidth = 1.5,
  ...props
}: ArrowsOppositeDirectionYOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="down"><polyline points="8.5 12.5 11.75 15.75 15 12.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></polyline> <line x1="11.75" y1="15.75" x2="11.75" y2="7.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line></g> <g data-icon-motion="up"><polyline points="3 5.5 6.25 2.25 9.5 5.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></polyline> <line x1="6.25" y1="2.25" x2="6.25" y2="10.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line></g></svg>
  );
}
