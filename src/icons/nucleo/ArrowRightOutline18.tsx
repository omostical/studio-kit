import type { SVGProps } from "react";

export type ArrowRightOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function ArrowRightOutline18({
  strokeWidth = 1.5,
  ...props
}: ArrowRightOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" data-icon-motion="right" {...props}><line x1="15.25" y1="9" x2="2.75" y2="9" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line><polyline points="11 4.75 15.25 9 11 13.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></polyline></svg>
  );
}
