import type { SVGProps } from "react";

export type ScaleFromBottomLeftOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function ScaleFromBottomLeftOutline18({
  strokeWidth = 1.5,
  ...props
}: ScaleFromBottomLeftOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="pop"><path d="M8.25,15.25v-4.5c0-.552-.448-1-1-1H2.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></path></g> <rect x="2.75" y="2.75" width={12.5} height={12.5} rx="2" ry="2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect></svg>
  );
}
