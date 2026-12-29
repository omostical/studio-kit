import type { SVGProps } from "react";

export type MenuBarsOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function MenuBarsOutline18({
  strokeWidth = 1.5,
  ...props
}: MenuBarsOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="draw"><line pathLength={1} x1="5.75" y1="9" x2="16.25" y2="9" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line></g> <line x1="1.75" y1="9" x2="2.75" y2="9" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line> <line x1="15.25" y1="3.75" x2="16.25" y2="3.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line> <g data-icon-motion="draw"><line pathLength={1} x1="1.75" y1="3.75" x2="12.25" y2="3.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line></g> <line x1="15.25" y1="14.25" x2="16.25" y2="14.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line> <g data-icon-motion="draw"><line pathLength={1} x1="1.75" y1="14.25" x2="12.25" y2="14.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line></g></svg>
  );
}
