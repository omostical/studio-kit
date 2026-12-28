import type { SVGProps } from "react";

export type CalendarOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function CalendarOutline18({
  strokeWidth = 1.5,
  ...props
}: CalendarOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="down"><line x1="5.75" y1="3.25" x2="5.75" y2="1.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line> <line x1="12.25" y1="3.25" x2="12.25" y2="1.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line></g> <rect x="2.25" y="3.25" width={13.5} height={12.5} rx="2" ry="2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect> <line x1="2.25" y1="6.75" x2="15.75" y2="6.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line></svg>
  );
}
