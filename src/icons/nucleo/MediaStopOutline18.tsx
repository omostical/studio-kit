import type { SVGProps } from "react";

export type MediaStopOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function MediaStopOutline18({
  strokeWidth = 1.5,
  ...props
}: MediaStopOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" data-icon-motion="pop" {...props}><rect x="2.75" y="2.75" width={12.5} height={12.5} rx="2" ry="2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect></svg>
  );
}
