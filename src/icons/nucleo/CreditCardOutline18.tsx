import type { SVGProps } from "react";

export type CreditCardOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function CreditCardOutline18({
  strokeWidth = 1.5,
  ...props
}: CreditCardOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" data-icon-motion="pop" {...props}><line x1="1.75" y1="7.25" x2="16.25" y2="7.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line><rect x="1.75" y="3.75" width={14.5} height={10.5} rx="2" ry="2" transform="translate(18 18) rotate(180)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></rect><line x1="4.25" y1="11.25" x2="7.25" y2="11.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line><line x1="12.75" y1="11.25" x2="13.75" y2="11.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line></svg>
  );
}
