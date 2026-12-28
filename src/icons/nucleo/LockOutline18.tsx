import type { SVGProps } from "react";

export type LockOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function LockOutline18({
  strokeWidth = 1.5,
  ...props
}: LockOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="down"><path d="M5.75,8.25v-3.25c0-1.795,1.455-3.25,3.25-3.25h0c1.795,0,3.25,1.455,3.25,3.25v3.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></path></g> <line x1="9" y1="11.75" x2="9" y2="12.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line> <rect x="3.25" y="8.25" width={11.5} height={8} rx="2" ry="2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect></svg>
  );
}
