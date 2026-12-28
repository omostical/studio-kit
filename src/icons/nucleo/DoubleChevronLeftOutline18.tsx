import type { SVGProps } from "react";

export type DoubleChevronLeftOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function DoubleChevronLeftOutline18({
  strokeWidth = 1.5,
  ...props
}: DoubleChevronLeftOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" data-icon-motion="left" {...props}><polyline points="8.25 13.25 4 9 8.25 4.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></polyline><polyline points="13 13.25 8.75 9 13 4.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></polyline></svg>
  );
}
