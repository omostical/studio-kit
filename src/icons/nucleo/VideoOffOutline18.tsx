import type { SVGProps } from "react";

export type VideoOffOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function VideoOffOutline18({
  strokeWidth = 1.5,
  ...props
}: VideoOffOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><path d="M3.75098 14.25C2.64598 14.25 1.75098 13.355 1.75098 12.25V5.75C1.75098 4.645 2.64598 3.75 3.75098 3.75H10.251C11.356 3.75 12.251 4.645 12.251 5.75" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" fill="none"></path> <path d="M16.51 5.657C16.843 5.474 17.251 5.715 17.251 6.095V11.904C17.251 12.284 16.843 12.525 16.51 12.342L12.251 10V12.25C12.251 13.355 11.356 14.25 10.251 14.25H7.99316" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" fill="none"></path> <path d="M5.00047 7.99899C5.55217 7.99899 5.99997 7.5512 5.99997 6.9995C5.99997 6.4478 5.55217 6 5.00047 6C4.44877 6 4.00098 6.4478 4.00098 6.9995C4.00098 7.5512 4.44877 7.99899 5.00047 7.99899Z" fill="currentColor" data-stroke="none"></path> <g data-icon-motion="draw"><path pathLength={1} d="M2.00098 16L16.001 2" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" data-color="color-2" fill="none"></path></g></svg>
  );
}
