import type { SVGProps } from "react";

export type RecordOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function RecordOutline18({
  strokeWidth = 1.5,
  ...props
}: RecordOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><circle cx="9" cy="9" r="7.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></circle> <g data-icon-motion="pop"><circle cx="9" cy="9" r="4.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></circle></g></svg>
  );
}
