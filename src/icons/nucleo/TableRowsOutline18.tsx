import type { SVGProps } from "react";

export type TableRowsOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function TableRowsOutline18({
  strokeWidth = 1.5,
  ...props
}: TableRowsOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="widen"><line x1="15.25" y1="9" x2="2.75" y2="9" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line></g> <rect x="2.75" y="2.75" width={12.5} height={12.5} rx="2" ry="2" transform="translate(18) rotate(90)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect></svg>
  );
}
