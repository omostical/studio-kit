import type { SVGProps } from "react";

export type VolumeOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function VolumeOutline18({
  strokeWidth = 1.5,
  ...props
}: VolumeOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" data-icon-motion="pop" {...props}><path d="M8,5.75h-3.75c-.828,0-1.5,.672-1.5,1.5v3.5c0,.828,.672,1.5,1.5,1.5h3.75l5.48,3.508c.333,.213,.77-.026,.77-.421V2.664c0-.395-.437-.634-.77-.421l-5.48,3.508Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path></svg>
  );
}
