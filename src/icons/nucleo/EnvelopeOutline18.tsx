import type { SVGProps } from "react";

export type EnvelopeOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function EnvelopeOutline18({
  strokeWidth = 1.5,
  ...props
}: EnvelopeOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" data-icon-motion="pop" {...props}><path d="M1.75,5.75l6.767,3.733c.301,.166,.665,.166,.966,0l6.767-3.733" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></path><rect x="1.75" y="3.25" width={14.5} height={11.5} rx="2" ry="2" transform="translate(18 18) rotate(180)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect></svg>
  );
}
