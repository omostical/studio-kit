import type { SVGProps } from "react";

export type SidebarRightShowOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function SidebarRightShowOutline18({
  strokeWidth = 1.5,
  ...props
}: SidebarRightShowOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><line x1="11.75" y1="2.75" x2="11.75" y2="15.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line> <g data-icon-motion="left"><polyline points="7.75 6.5 5.25 9 7.75 11.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></polyline></g> <rect x="1.75" y="2.75" width={14.5} height={12.5} rx="2" ry="2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect></svg>
  );
}
