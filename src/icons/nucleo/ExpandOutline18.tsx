import type { SVGProps } from "react";

export type ExpandOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function ExpandOutline18({
  strokeWidth = 1.5,
  ...props
}: ExpandOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" data-icon-motion="pop" {...props}><path d="M11.25,2.75h2c1.105,0,2,.895,2,2v2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></path><path d="M6.75,15.25h-2c-1.105,0-2-.895-2-2v-2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></path><path d="M2.75,6.75v-2c0-1.105,.895-2,2-2h2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path><path d="M15.25,11.25v2c0,1.105-.895,2-2,2h-2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path></svg>
  );
}
