import type { SVGProps } from "react";

export type EyeOpenOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function EyeOpenOutline18({
  strokeWidth = 1.5,
  ...props
}: EyeOpenOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><path d="M1.859,8c1.815-1.851,4.344-3,7.141-3s5.326,1.148,7.141,3" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path> <g data-icon-motion="pop"><circle cx="9" cy="10.5" r="2.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></circle></g> <line x1="4.021" y1="6.328" x2="2.75" y2="4.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line> <line x1="7.3" y1="5.144" x2="6.823" y2="2.769" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line> <line x1="13.979" y1="6.328" x2="15.25" y2="4.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line> <line x1="10.7" y1="5.144" x2="11.177" y2="2.769" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line></svg>
  );
}
