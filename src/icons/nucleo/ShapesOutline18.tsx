import type { SVGProps } from "react";

export type ShapesOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function ShapesOutline18({
  strokeWidth = 1.5,
  ...props
}: ShapesOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="pop"><circle cx="13.5" cy="6" r="3.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></circle></g> <rect x="4.75" y="10.75" width={5.5} height={5.5} rx="1" ry="1" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect> <path d="M3.818,1.99L1.189,6.498c-.194,.333,.046,.752,.432,.752H6.879c.386,0,.626-.419,.432-.752L4.682,1.99c-.193-.331-.671-.331-.864,0Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path></svg>
  );
}
