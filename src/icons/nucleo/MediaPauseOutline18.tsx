import type { SVGProps } from "react";

export type MediaPauseOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function MediaPauseOutline18({
  strokeWidth = 1.5,
  ...props
}: MediaPauseOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="left"><rect x="2.75" y="2.75" width={3.5} height={12.5} rx="1" ry="1" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect></g> <g data-icon-motion="right"><rect x="11.75" y="2.75" width={3.5} height={12.5} rx="1" ry="1" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></rect></g></svg>
  );
}
