import type { SVGProps } from "react";

export type BarsFilterOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function BarsFilterOutline18({
  strokeWidth = 1.5,
  ...props
}: BarsFilterOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="widen"><line x1="5.25" y1="9" x2="12.75" y2="9" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line> <line x1="2.75" y1="4.25" x2="15.25" y2="4.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line> <line x1="8" y1="13.75" x2="10" y2="13.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line></g></svg>
  );
}
