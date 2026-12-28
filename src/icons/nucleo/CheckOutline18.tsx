import type { SVGProps } from "react";

export type CheckOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function CheckOutline18({
  strokeWidth = 1.5,
  ...props
}: CheckOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="draw"><polyline pathLength={1} points="2.75 9.25 6.75 14.25 15.25 3.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></polyline></g></svg>
  );
}
