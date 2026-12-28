import type { SVGProps } from "react";

export type RulerOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function RulerOutline18({
  strokeWidth = 1.5,
  ...props
}: RulerOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><g data-icon-motion="draw"><path pathLength={1} d="M8.263 14.334L6.495 12.566" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" data-color="color-2" fill="none"></path> <path pathLength={1} d="M10.3766 12.2204L9.28992 11.1337" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" data-color="color-2" fill="none"></path> <path pathLength={1} d="M12.4902 10.1068L10.7222 8.33881" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" data-color="color-2" fill="none"></path></g> <path d="M12 5.5C12.414 5.5 12.75 5.164 12.75 4.75C12.75 4.336 12.414 4 12 4C11.586 4 11.25 4.336 11.25 4.75C11.25 5.164 11.586 5.5 12 5.5Z" fill="currentColor" data-stroke="none"></path> <path d="M11.298 2.10599L2.10599 11.2979C1.71499 11.689 1.71499 12.322 2.10599 12.712L5.28799 15.894C5.67799 16.285 6.31099 16.285 6.70199 15.894L15.894 6.702C16.285 6.3109 16.285 5.678 15.894 5.288L12.712 2.10599C12.322 1.71499 11.689 1.71499 11.298 2.10599Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" fill="none"></path></svg>
  );
}
