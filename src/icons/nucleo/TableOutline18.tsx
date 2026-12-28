import type { SVGProps } from "react";

export type TableOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function TableOutline18({
  strokeWidth = 1.5,
  ...props
}: TableOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="draw"><line pathLength={1} x1="1.75" y1="6.75" x2="16.25" y2="6.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line> <line pathLength={1} x1="1.75" y1="11.25" x2="16.25" y2="11.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line> <line pathLength={1} x1="5.75" y1="2.75" x2="5.75" y2="15.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line></g> <rect x="1.75" y="2.75" width={14.5} height={12.5} rx="2" ry="2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect></svg>
  );
}
