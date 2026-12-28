import type { SVGProps } from "react";

export type HashtagOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function HashtagOutline18({
  strokeWidth = 1.5,
  ...props
}: HashtagOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="draw"><line pathLength={1} x1="3.75" y1="6.25" x2="15.25" y2="6.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line> <line pathLength={1} x1="2.75" y1="11.75" x2="14.25" y2="11.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line></g> <line x1="7.633" y1="2.75" x2="5.289" y2="15.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line> <line x1="12.711" y1="2.75" x2="10.367" y2="15.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line></svg>
  );
}
