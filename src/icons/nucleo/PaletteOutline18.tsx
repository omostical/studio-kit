import type { SVGProps } from "react";

export type PaletteOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function PaletteOutline18({
  strokeWidth = 1.5,
  ...props
}: PaletteOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="draw"><line pathLength={1} x1="15.25" y1="6.75" x2="2.75" y2="6.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line> <line pathLength={1} x1="15.25" y1="11.25" x2="2.75" y2="11.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line></g> <rect x="2.75" y="2.75" width={12.5} height={12.5} rx="2" ry="2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect></svg>
  );
}
