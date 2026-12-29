import type { SVGProps } from "react";

export type TextOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function TextOutline18({
  strokeWidth = 1.5,
  ...props
}: TextOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="draw"><line pathLength={1} x1="9" y1="2.75" x2="9" y2="15.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line></g> <line x1="14.25" y1="2.75" x2="3.75" y2="2.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line></svg>
  );
}
