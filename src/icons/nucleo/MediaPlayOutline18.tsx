import type { SVGProps } from "react";

export type MediaPlayOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function MediaPlayOutline18({
  strokeWidth = 1.5,
  ...props
}: MediaPlayOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" data-icon-motion="right" {...props}><path d="M5.245,2.878l9.492,5.256c.685,.379,.685,1.353,0,1.732L5.245,15.122c-.669,.371-1.495-.108-1.495-.866V3.744c0-.758,.825-1.237,1.495-.866Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path></svg>
  );
}
