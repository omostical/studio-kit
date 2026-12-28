import type { SVGProps } from "react";

export type DoubleChevronRightOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function DoubleChevronRightOutline18({
  strokeWidth = 1.5,
  ...props
}: DoubleChevronRightOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" data-icon-motion="right" {...props}><polyline points="9.75 4.75 14 9 9.75 13.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></polyline><polyline points="5 4.75 9.25 9 5 13.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></polyline></svg>
  );
}
