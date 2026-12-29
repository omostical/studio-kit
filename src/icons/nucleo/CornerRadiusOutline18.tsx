import type { SVGProps } from "react";

export type CornerRadiusOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function CornerRadiusOutline18({
  strokeWidth = 1.5,
  ...props
}: CornerRadiusOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="draw"><path pathLength={1} d="m2.75,15.25v-6.5c0-3.3137,2.6863-6,6-6h6.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path></g></svg>
  );
}
